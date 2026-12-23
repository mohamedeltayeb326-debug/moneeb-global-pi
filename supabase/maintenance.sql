-- صيانة دورية (شغّلها من SQL Editor عند الحاجة)

-- 1) إلغاء الطلبات والدفعات المعلّقة منذ أكثر من يوم (محاولات لم تكتمل)
update public.orders set status = 'cancelled'
where status = 'pending' and created_at < now() - interval '1 day';

update public.pi_payments set status = 'cancelled'
where status = 'approved' and created_at < now() - interval '1 day';

-- 2) ملخص سريع
select status, count(*) as orders, coalesce(sum(total_pi), 0) as total_pi
from public.orders group by status order by status;
