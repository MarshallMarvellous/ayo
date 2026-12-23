-- checks for 0002 (run after security_tests.sql)
insert into gifts(wish_id,gifter,gifter_name,gift_type,qty,amount_kobo,to_wish_kobo,to_platform_kobo,paystack_ref)
  select id,'bbbbbbbb-0000-0000-0000-000000000002','Bob','tree',2,1000000,500000,500000,'ayo_00000000000000000000000000000001' from wishes where status='live' limit 1;
update gifts set status='paid' where paystack_ref='ayo_00000000000000000000000000000001';
select t('stranger sees gift counts','anon',null,'select * from wish_gift_counts',false,1);
select t('bob sees own gift in my_gifts','authenticated','bbbbbbbb-0000-0000-0000-000000000002','select * from my_gifts',false,1);
select t('alice does not see bob gifts','authenticated','aaaaaaaa-0000-0000-0000-000000000001','select * from my_gifts',false,0);
select t('stranger cannot read my_gifts','anon',null,'select * from my_gifts',true);
select t('user cannot call admin_stats','authenticated','aaaaaaaa-0000-0000-0000-000000000001','select admin_stats()',true);
select t('stranger cannot call admin_stats','anon',null,'select admin_stats()',true);
select t('admin reads admin_stats','authenticated','cccccccc-0000-0000-0000-000000000003','select admin_stats()',false,1);
select t('voice path must be in own folder','authenticated','aaaaaaaa-0000-0000-0000-000000000001',$$insert into wishes(owner,person_name,wish,need,goal_kobo,pay_to,voice_path) values ('aaaaaaaa-0000-0000-0000-000000000001','Alice Obi','x wish','need',100000,'shop','bbbbbbbb-0000-0000-0000-000000000002/a.webm')$$,true);
select t('voice path in own folder is fine','authenticated','aaaaaaaa-0000-0000-0000-000000000001',$$insert into wishes(owner,person_name,wish,need,goal_kobo,pay_to,voice_path,voice_seconds,status) values ('aaaaaaaa-0000-0000-0000-000000000001','Alice Obi','x wish','need',100000,'shop','aaaaaaaa-0000-0000-0000-000000000001/z.webm',9,'live')$$,false);
select t('voice seconds capped','authenticated','aaaaaaaa-0000-0000-0000-000000000001',$$insert into wishes(owner,person_name,wish,need,goal_kobo,pay_to,voice_seconds) values ('aaaaaaaa-0000-0000-0000-000000000001','Alice Obi','x wish','need',100000,'shop',500)$$,true);
select t('voice bucket limited to 2MB','postgres',null,$$select 1 from storage.buckets where id='voices' and file_size_limit=2097152$$,false,1);
select label, case when ok then 'PASS' else 'FAIL' end as result, note from test_log where not ok;
select count(*) filter (where not ok) as failures, count(*) as total from test_log;
