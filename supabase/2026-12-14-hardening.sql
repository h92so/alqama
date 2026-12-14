-- تقوية دوال Supabase (المشروع المشترك ويا فلافلي). ما انطبق بعد: ينطبق بس بعد موافقة حسين على النشر.
-- ما يغيّر أي جدول ولا يمس بيانات، بس يبدّل تعريف دالتين.

-- 1) التقييم: يقبل بس رقم طلب مدفوع فعلاً بهذا المحل (مزامَن بجدول docs)، بدل أي رقم عشوائي.
create or replace function public.pos_rate(p_pub text, p_order text, p_stars integer, p_note text)
returns boolean language plpgsql security definer set search_path to '' as $function$
declare s uuid;
begin
  select store_id into s from public.public_menus where pub=p_pub;
  if s is null then raise exception 'no store'; end if;
  if p_order !~ '^[A-Za-z0-9_-]{4,40}$' or p_stars not between 1 and 5 or length(coalesce(p_note,''))>300 then raise exception 'bad'; end if;
  if not exists (select 1 from public.docs d where d.store_id=s and d.kind='order' and d.id=p_order
                 and not d.deleted and d.data->>'status'='paid'
                 and d.updated_at > now()-interval '3 days') then raise exception 'unknown order'; end if;
  insert into public.ratings(store_id,order_id,stars,note) values (s,p_order,p_stars,nullif(p_note,'')) on conflict (store_id,order_id) do nothing;
  return true;
end $function$;

-- 2) إنشاء محل: حد عام 10 محلات بالساعة، حتى ما أحد يعبّي القاعدة بمحلات وهمية.
create or replace function public.pos_create_store(p_key text, p_name text)
returns boolean language plpgsql security definer set search_path to '' as $function$
begin
  if length(p_key) < 20 then raise exception 'weak key'; end if;
  if (select count(*) from public.stores where created_at > now()-interval '1 hour') >= 10 then raise exception 'busy'; end if;
  insert into public.stores(key_hash,name) values (encode(extensions.digest(p_key,'sha256'),'hex'), left(p_name,100))
  on conflict (key_hash) do nothing;
  return true;
end $function$;
