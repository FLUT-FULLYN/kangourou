-- ============================================================
--  Boutique en ligne des Kangourous — à lancer UNE fois
--  dans Supabase > SQL Editor (après schema.sql, déjà en place).
--  Rien à modifier : coller tout, puis Run.
-- ============================================================

-- 1) Nouvelles colonnes : origine de la commande, e-mail, « vu par le scout »
alter table public.sales_orders add column if not exists source text not null default 'app';
alter table public.sales_orders add column if not exists email  text;
alter table public.sales_orders add column if not exists seen   boolean not null default true;

-- 2) L'app des scouts garde ces nouvelles infos quand elle modifie une vente
create or replace function public.sales_save(p_code text, p_order jsonb)
returns public.sales_orders
language plpgsql security definer set search_path = public as $$
declare
  r  public.sales_orders;
  ls jsonb := coalesce(p_order->'lines', '[]'::jsonb);
begin
  if not public.sales_check(p_code) then
    raise exception 'code invalide';
  end if;
  if jsonb_typeof(ls) <> 'array' then
    raise exception 'lignes invalides';
  end if;

  insert into public.sales_orders as o
    (id, seller, customer, address, phone, email, note, lines, total, paid, pay_method, delivered, seen, created_at, updated_at)
  values (
    (p_order->>'id')::uuid,
    coalesce(nullif(trim(p_order->>'seller'), ''), '?'),
    coalesce(trim(p_order->>'customer'), ''),
    nullif(trim(p_order->>'address'), ''),
    nullif(trim(p_order->>'phone'), ''),
    nullif(trim(p_order->>'email'), ''),
    nullif(trim(p_order->>'note'), ''),
    ls,
    (select coalesce(sum((l->>'qte')::int * (l->>'prix')::numeric), 0) from jsonb_array_elements(ls) l),
    nullif(p_order->>'pay_method', '') is not null,
    nullif(p_order->>'pay_method', ''),
    coalesce((p_order->>'delivered')::boolean, false),
    coalesce((p_order->>'seen')::boolean, true),
    coalesce((p_order->>'created_at')::timestamptz, now()),
    now()
  )
  on conflict (id) do update set
    seller     = excluded.seller,
    customer   = excluded.customer,
    address    = excluded.address,
    phone      = excluded.phone,
    email      = excluded.email,
    note       = excluded.note,
    lines      = excluded.lines,
    total      = excluded.total,
    paid       = excluded.paid,
    pay_method = excluded.pay_method,
    delivered  = excluded.delivered,
    seen       = excluded.seen,
    updated_at = now()
  returning * into r;
  return r;
end $$;

-- 3) Commande passée depuis la boutique (publique : ajoute seulement, ne lit rien)
create or replace function public.sales_shop_order(p_order jsonb)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  ls     jsonb := coalesce(p_order->'lines', '[]'::jsonb);
  v_id   uuid  := gen_random_uuid();
  v_sel  text  := trim(coalesce(p_order->>'seller', ''));
  v_cus  text  := trim(coalesce(p_order->>'customer', ''));
  v_tel  text  := trim(coalesce(p_order->>'phone', ''));
  v_mail text  := trim(coalesce(p_order->>'email', ''));
  v_pairs int;
  v_total numeric;
begin
  if v_sel = '' or length(v_sel) > 40 then raise exception 'Choisis le scout pour qui tu commandes.'; end if;
  if v_cus = '' or length(v_cus) > 80 then raise exception 'Indique ton nom.'; end if;
  if v_tel = '' and v_mail = '' then raise exception 'Indique un GSM ou un e-mail.'; end if;
  if jsonb_typeof(ls) <> 'array' or jsonb_array_length(ls) = 0 or jsonb_array_length(ls) > 40 then
    raise exception 'Ton panier est vide.';
  end if;
  if exists (
    select 1 from jsonb_array_elements(ls) l
    where coalesce((l->>'qte')::int, 0) not between 1 and 30
       or (l->>'prix')::numeric not in (7.90, 8.90, 9.90, 9.99, 10.90, 11.90, 12.90, 14.99, 19.99)
       or length(coalesce(l->>'ref', '')) not between 3 and 10
  ) then
    raise exception 'Une ligne du panier est invalide.';
  end if;
  select sum((l->>'qte')::int), sum((l->>'qte')::int * (l->>'prix')::numeric)
    into v_pairs, v_total from jsonb_array_elements(ls) l;
  if v_pairs > 60 then raise exception 'Maximum 60 paires par commande.'; end if;
  -- frein anti-abus : pas plus de 40 commandes en ligne par quart d'heure
  if (select count(*) from public.sales_orders where source = 'web' and created_at > now() - interval '15 minutes') >= 40 then
    raise exception 'Beaucoup de commandes en même temps, réessaie dans quelques minutes.';
  end if;

  insert into public.sales_orders
    (id, seller, customer, address, phone, email, note, lines, total, paid, pay_method, delivered, source, seen, created_at, updated_at)
  values (
    v_id, v_sel, v_cus,
    left(nullif(trim(p_order->>'address'), ''), 160),
    left(nullif(v_tel, ''), 40),
    left(nullif(v_mail, ''), 120),
    left(nullif(trim(p_order->>'note'), ''), 300),
    ls, v_total, false, null, false, 'web', false, now(), now()
  );
  return jsonb_build_object('id', v_id, 'pairs', v_pairs, 'total', v_total);
end $$;

-- 4) Compteurs publics (seulement le nombre de paires par scout, aucune donnée client)
create or replace function public.sales_progress()
returns table (seller text, pairs bigint)
language sql stable security definer set search_path = public as $$
  select o.seller, coalesce(sum((l->>'qte')::int), 0)::bigint
  from public.sales_orders o, jsonb_array_elements(o.lines) l
  group by o.seller;
$$;

revoke execute on function public.sales_shop_order(jsonb) from public;
revoke execute on function public.sales_progress()        from public;
grant  execute on function public.sales_shop_order(jsonb) to anon, authenticated;
grant  execute on function public.sales_progress()        to anon, authenticated;
