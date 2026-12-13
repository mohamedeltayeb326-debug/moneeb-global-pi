-- شحنة تجريبية لتصوير فيديو الهاكاثون (صفحة /track/SD-48291)
-- شغّله في Supabase SQL Editor. إن كان جدولاك يحتويان أعمدة إلزامية إضافية فأضفها هنا.
insert into public.shipments (code, crop_name, current_stage)
select 'SD-48291', 'White Sesame', 3
where not exists (select 1 from public.shipments where code = 'SD-48291');

insert into public.escrow_payments (shipment_code, stage, percent, status)
select 'SD-48291', 'agreement', 30, 'released'
where not exists (select 1 from public.escrow_payments where shipment_code = 'SD-48291' and stage = 'agreement');

insert into public.escrow_payments (shipment_code, stage, percent, status)
select 'SD-48291', 'shipping', 40, 'pending'
where not exists (select 1 from public.escrow_payments where shipment_code = 'SD-48291' and stage = 'shipping');
