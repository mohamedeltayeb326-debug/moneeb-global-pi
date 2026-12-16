-- طلب تجريبي مدفوع لتصوير الفيديو: صفحة /track/SD-48291
-- شغّله بعد schema.sql. هذا طلب تجريبي، احذفه بعد التصوير.
insert into public.orders
  (status, stage, tracking_code, pi_uid, pi_username, buyer_name, buyer_phone, country, city,
   product, quantity, unit, total_pi, payment_id, txid, paid_at)
select 'paid', 3, 'SD-48291', 'demo-uid', 'demo_user', 'Demo Buyer', '+000000000', 'Demo', 'Demo',
       'white-sesame', 2.5, 'ton', 8.125, 'demo-payment-48291', 'demo-txid-48291', now()
where not exists (select 1 from public.orders where tracking_code = 'SD-48291');
