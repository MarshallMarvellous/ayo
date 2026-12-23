create table test_log(label text, ok boolean, note text);
create or replace function t(label text, r text, uid text, q text, want_err boolean, want_rows int default null) returns void language plpgsql as $f$
declare n int; failed boolean := false; msg text;
begin
  perform set_config('request.jwt.claim.sub', coalesce(uid,''), true);
  execute 'set local role '||r;
  begin
    if want_rows is not null then execute 'select count(*) from ('||q||') s' into n; else execute q; end if;
  exception when others then failed := true; msg := sqlerrm; end;
  reset role;
  insert into test_log values (label, (failed = want_err) and (want_rows is null or failed or n = want_rows), coalesce(msg, 'rows='||coalesce(n::text,'-')));
end $f$;

insert into auth.users(id,email,raw_user_meta_data) values
 ('aaaaaaaa-0000-0000-0000-000000000001','alice@x.ng','{"name":"Alice <b>Obi</b>"}'),
 ('bbbbbbbb-0000-0000-0000-000000000002','bob@x.ng','{}'),
 ('cccccccc-0000-0000-0000-000000000003','admin@x.ng','{"name":"Ada Min"}');
insert into admins(user_id) values ('cccccccc-0000-0000-0000-000000000003');

select t('profile name is cleaned of tags','postgres',null,$$select 1 from profiles where display_name='Alice Obi'$$,false,1);
select t('stranger cannot read wishes table','anon',null,'select * from wishes',true);
select t('stranger cannot read gifts table','anon',null,'select * from gifts',true);
select t('stranger cannot read admins','anon',null,'select * from admins',true);
select t('stranger cannot create wish','anon',null,$$insert into wishes(owner,person_name,wish,need,goal_kobo,pay_to) values ('aaaaaaaa-0000-0000-0000-000000000001','Eve','x wish','need',100000,'shop')$$,true);
select t('user posts own wish and it goes live','authenticated','aaaaaaaa-0000-0000-0000-000000000001',$$insert into wishes(owner,person_name,wish,need,goal_kobo,pay_to,status) values ('aaaaaaaa-0000-0000-0000-000000000001','Alice Obi','Fix my tablet','Repair',3800000,'Merry Christmas','live')$$,false);
select t('user cannot create wish for someone else','authenticated','aaaaaaaa-0000-0000-0000-000000000001',$$insert into wishes(owner,person_name,wish,need,goal_kobo,pay_to) values ('bbbbbbbb-0000-0000-0000-000000000002','Bob','x wish','need',100000,'shop')$$,true);
select t('user cannot self-verify','authenticated','aaaaaaaa-0000-0000-0000-000000000001',$$insert into wishes(owner,person_name,wish,need,goal_kobo,pay_to,verified,badge) values ('aaaaaaaa-0000-0000-0000-000000000001','Alice Obi','x wish','need',100000,'shop',true,'Verified person')$$,true);
select t('user cannot fake raised amount','authenticated','aaaaaaaa-0000-0000-0000-000000000001',$$insert into wishes(owner,person_name,wish,need,goal_kobo,pay_to,raised_kobo) values ('aaaaaaaa-0000-0000-0000-000000000001','Alice Obi','x wish','need',100000,'shop',999999)$$,true);
select t('user cannot post a closed wish','authenticated','aaaaaaaa-0000-0000-0000-000000000001',$$insert into wishes(owner,person_name,wish,need,goal_kobo,pay_to,status) values ('aaaaaaaa-0000-0000-0000-000000000001','Alice Obi','x wish','need',100000,'shop','closed')$$,true);
select t('goal above limit rejected','authenticated','aaaaaaaa-0000-0000-0000-000000000001',$$insert into wishes(owner,person_name,wish,need,goal_kobo,pay_to) values ('aaaaaaaa-0000-0000-0000-000000000001','Alice Obi','x wish','need',99999999999,'shop')$$,true);
select t('user cannot edit a wish','authenticated','aaaaaaaa-0000-0000-0000-000000000001',$$update wishes set verified=true$$,true);
select t('user cannot delete a wish','authenticated','aaaaaaaa-0000-0000-0000-000000000001',$$delete from wishes$$,true);
select t('owner sees own wish','authenticated','aaaaaaaa-0000-0000-0000-000000000001','select * from wishes',false,1);
select t('other user does not see it','authenticated','bbbbbbbb-0000-0000-0000-000000000002','select * from wishes',false,0);
select t('posted wish shows in public view','anon',null,'select * from wishes_public',false,1);
select t('user cannot call admin badge function','authenticated','aaaaaaaa-0000-0000-0000-000000000001',$$select admin_set_wish((select id from wishes limit 1),'live','Verified student')$$,true);
select t('user cannot add self to admins','authenticated','aaaaaaaa-0000-0000-0000-000000000001',$$insert into admins values ('aaaaaaaa-0000-0000-0000-000000000001')$$,true);
select t('stranger cannot call admin function','anon',null,$$select admin_set_wish(gen_random_uuid(),'live','Verified person')$$,true);
select t('admin sees all wishes','authenticated','cccccccc-0000-0000-0000-000000000003','select * from wishes',false,1);
select t('admin gives badge and goes live','authenticated','cccccccc-0000-0000-0000-000000000003',$$select admin_set_wish((select id from wishes limit 1),'live','Verified student')$$,false);
select t('admin rejects made-up badge','authenticated','cccccccc-0000-0000-0000-000000000003',$$select admin_set_wish((select id from wishes limit 1),'live','Super Verified')$$,true);
select t('admin action is logged','authenticated','cccccccc-0000-0000-0000-000000000003','select * from admin_actions',false,1);
select t('user cannot read audit log','authenticated','aaaaaaaa-0000-0000-0000-000000000001','select * from admin_actions',false,0);
select t('stranger sees live wish in public view','anon',null,'select * from wishes_public',false,1);
select t('public view hides owner and docs','postgres',null,$$select 1 from information_schema.columns where table_name='wishes_public' and column_name in ('owner','docs')$$,false,0);
select t('user cannot insert gift','authenticated','bbbbbbbb-0000-0000-0000-000000000002',$$insert into gifts(wish_id,gifter_name,gift_type,qty,amount_kobo,to_wish_kobo,to_platform_kobo,paystack_ref,status) select id,'Bob','tree',1,500000,250000,250000,'hack1','paid' from wishes$$,true);
select t('stranger cannot insert gift','anon',null,$$insert into gifts(wish_id,gifter_name,gift_type,qty,amount_kobo,to_wish_kobo,to_platform_kobo,paystack_ref,status) select id,'x','tree',1,500000,250000,250000,'hack2','paid' from wishes$$,true);
select t('server creates pending gift','service_role',null,$$insert into gifts(wish_id,gifter_name,anonymous,gift_type,qty,amount_kobo,to_wish_kobo,to_platform_kobo,paystack_ref) select id,'Chidi O.',false,'tree',2,1000000,500000,500000,'ref-1' from wishes$$,false);
select t('pending gift does not raise totals','postgres',null,$$select 1 from wishes where raised_kobo=0 and gifters=0$$,false,1);
select t('server marks gift paid','service_role',null,$$update gifts set status='paid' where paystack_ref='ref-1'$$,false);
select t('totals raised once by half','postgres',null,$$select 1 from wishes where raised_kobo=500000 and gifters=1$$,false,1);
select t('paying twice does not double count','service_role',null,$$update gifts set status='paid', message='hi' where paystack_ref='ref-1'$$,false);
select t('still counted once','postgres',null,$$select 1 from wishes where raised_kobo=500000 and gifters=1$$,false,1);
select t('same reference cannot be reused','service_role',null,$$insert into gifts(wish_id,gifter_name,gift_type,qty,amount_kobo,to_wish_kobo,to_platform_kobo,paystack_ref) select id,'x','tree',1,500000,250000,250000,'ref-1' from wishes$$,true);
select t('split must add up','service_role',null,$$insert into gifts(wish_id,gifter_name,gift_type,qty,amount_kobo,to_wish_kobo,to_platform_kobo,paystack_ref) select id,'x','tree',1,500000,300000,100000,'ref-2' from wishes$$,true);
select t('stranger sees wall, name shown','anon',null,$$select * from gift_wall where gifter_name='Chidi O.'$$,false,1);
select t('stranger cannot read gifts table','anon',null,'select * from gifts',true);
select t('gifter sees own gifts only (none for bob)','authenticated','bbbbbbbb-0000-0000-0000-000000000002','select * from gifts',false,0);
select t('stranger reads gift prices','anon',null,'select * from gift_types',false,7);
select t('stranger cannot change prices','anon',null,$$update gift_types set price_kobo=1$$,true);
select t('user cannot change prices','authenticated','aaaaaaaa-0000-0000-0000-000000000001',$$update gift_types set price_kobo=1$$,true);
select t('user uploads voice into own folder','authenticated','aaaaaaaa-0000-0000-0000-000000000001',$$insert into storage.objects(bucket_id,name) values ('voices','aaaaaaaa-0000-0000-0000-000000000001/a.webm')$$,false);
select t('user cannot upload into another folder','authenticated','aaaaaaaa-0000-0000-0000-000000000001',$$insert into storage.objects(bucket_id,name) values ('voices','bbbbbbbb-0000-0000-0000-000000000002/a.webm')$$,true);
select t('user cannot upload a script file','authenticated','aaaaaaaa-0000-0000-0000-000000000001',$$insert into storage.objects(bucket_id,name) values ('voices','aaaaaaaa-0000-0000-0000-000000000001/a.html')$$,true);

update wishes set voice_path='aaaaaaaa-0000-0000-0000-000000000001/a.webm' where status='live';
select t('stranger can listen to live wish voice','anon',null,$$select * from storage.objects where name='aaaaaaaa-0000-0000-0000-000000000001/a.webm'$$,false,1);
insert into storage.objects(bucket_id,name) values ('voices','aaaaaaaa-0000-0000-0000-000000000001/private.webm');
select t('stranger cannot listen to an unlinked voice file','anon',null,$$select * from storage.objects where name like '%private.webm'$$,false,0);
select label, case when ok then 'PASS' else 'FAIL' end as result, note from test_log order by 1;
select count(*) filter (where not ok) as failures, count(*) as total from test_log;
