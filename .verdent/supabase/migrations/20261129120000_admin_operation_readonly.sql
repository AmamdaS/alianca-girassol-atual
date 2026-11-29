create table if not exists public.ag_admin_members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.ag_admin_members enable row level security;
revoke all on public.ag_admin_members from anon, authenticated;

create or replace function public.ag_is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select auth.uid() is not null
    and exists (
      select 1
      from public.ag_admin_members member
      where member.user_id = auth.uid()
    );
$$;

create or replace function public.ag_admin_operation_jobs(search text default null)
returns table (
  job_id uuid,
  company text,
  job_title text,
  job_created_at timestamptz,
  application_count bigint,
  last_application_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  term text := case
    when search is null or btrim(search) = '' then null
    else left(btrim(search), 120)
  end;
begin
  if not public.ag_is_admin() then
    raise exception 'Acesso restrito à equipe autorizada.' using errcode = '42501';
  end if;

  return query
    select
      job.id,
      job.company,
      job.title,
      job.created_at,
      (select count(*) from public.ag_applications application where application.job_id = job.id),
      (select max(application.created_at) from public.ag_applications application where application.job_id = job.id)
    from public.ag_jobs job
    where term is null
      or job.company ilike '%' || term || '%'
      or job.title ilike '%' || term || '%'
    order by job.created_at desc, job.id
    limit 200;
end;
$$;

revoke all on function public.ag_is_admin() from public;
revoke all on function public.ag_admin_operation_jobs(text) from public;
grant execute on function public.ag_is_admin() to authenticated;
grant execute on function public.ag_admin_operation_jobs(text) to authenticated;

comment on table public.ag_admin_members is 'Contas da equipe autorizadas a consultar indicadores operacionais mínimos. A associação é feita apenas por administração privilegiada do banco.';
comment on function public.ag_admin_operation_jobs(text) is 'Consulta administrativa somente leitura: empresa, vaga, data e quantidade de candidaturas; não retorna dados pessoais das candidatas.';
