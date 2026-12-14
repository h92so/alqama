-- تقوية دوال Supabase (المشروع المشترك ويا فلافلي).
-- انطبق 2026-12-14 بموافقة حسين (migration: alqama_pos_rate_require_paid_order). ما يغيّر أي جدول ولا يمس بيانات.

-- 1) التقييم: للقمة بس، يقبل رقم طلب مدفوع فعلاً ومزامَن بآخر 3 أيام. فلافلي ما تغيّر عليه شي.
create or replace function public.pos_rate(p_pub text, p_order text, p_stars integer, p_note text)
returns boolean language plpgsql security definer set search_path to '' as $function$
declare s uuid;
begin
  select store_id into s from public.public_menus where pub=p_pub;
  if s is null then raise exception 'no store'; end if;
  if p_order !~ '^[A-Za-z0-9_-]{4,40}$' or p_stars not between 1 and 5 or length(coalesce(p_note,''))>300 then raise exception 'bad'; end if;
  if exists (select 1 from public.stores st where st.id=s and st.name like 'alqama:%')
     and not exists (select 1 from public.docs d where d.store_id=s and d.kind='order' and d.id=p_order
                     and not d.deleted and d.data->>'status'='paid' and d.updated_at > now()-interval '3 days') then
    raise exception 'unknown order';
  end if;
  insert into public.ratings(store_id,order_id,stars,note) values (s,p_order,p_stars,nullif(p_note,'')) on conflict (store_id,order_id) do nothing;
  return true;
end $function$;

-- 2) إنشاء محل: ما انطبق، لأن فلافلي سبق وحط حد (20 محل بالساعة ويتجاوز الحد إذا المفتاح موجود)، وهذا أحسن من نسختنا.
