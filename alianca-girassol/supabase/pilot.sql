create table public.ag_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  user_type text not null check (user_type in ('mae','empresa')),
  name text not null check (length(trim(name)) between 2 and 120),
  data jsonb not null default '{}'::jsonb check (jsonb_typeof(data) = 'object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.ag_jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.ag_profiles(user_id),
  company text not null,
  title text not null check (length(trim(title)) between 3 and 120),
  description text not null check (length(trim(description)) between 20 and 5000),
  area text not null,
  format text not null check (format in ('Remoto','Híbrido','Presencial')),
  city text not null,
  salary numeric not null check (salary > 0),
  weekly_hours integer not null check (weekly_hours between 1 and 44),
  contract text not null check (contract in ('CLT','PJ','Autônomo','Estágio')),
  skills text[] not null check (cardinality(skills) > 0),
  windows text[] not null check (cardinality(windows) > 0),
  flexibility text not null check (length(trim(flexibility)) >= 10),
  response_days integer not null check (response_days between 1 and 60),
  status text not null default 'open' check (status in ('open','closed')),
  created_at timestamptz not null default now()
);
create table public.ag_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.ag_profiles(user_id),
  job_id uuid not null references public.ag_jobs(id),
  consent_contact boolean not null default false,
  contact_updated_at timestamptz not null default now(),
  status text not null default 'screening' check (status in ('screening','interview','offer','hired','retained','withdrawn')),
  created_at timestamptz not null default now(),
  interview_at timestamptz,
  offer_at timestamptz,
  hired_at timestamptz,
  retained_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (user_id,job_id)
);
create table public.ag_consent_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  consents jsonb not null,
  created_at timestamptz not null default now()
);
create table public.ag_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  kind text not null check (kind in ('access','correction','deletion','report')),
  detail text not null check (length(trim(detail)) between 3 and 2000),
  status text not null default 'pending' check (status in ('pending','resolved')),
  created_at timestamptz not null default now()
);
create index on public.ag_jobs(user_id);
create index on public.ag_applications(job_id);
create index on public.ag_requests(user_id);
alter table public.ag_profiles enable row level security;
alter table public.ag_jobs enable row level security;
alter table public.ag_applications enable row level security;
alter table public.ag_consent_events enable row level security;
alter table public.ag_requests enable row level security;
revoke all on public.ag_profiles, public.ag_jobs, public.ag_applications, public.ag_consent_events, public.ag_requests from anon, authenticated;
grant select, insert, update on public.ag_profiles, public.ag_jobs, public.ag_applications to authenticated;
grant select on public.ag_consent_events to authenticated;
grant select, insert on public.ag_requests to authenticated;
create policy profile_read on public.ag_profiles for select to authenticated using (auth.uid() = user_id);
create policy profile_create on public.ag_profiles for insert to authenticated with check (auth.uid() = user_id);
create policy profile_update on public.ag_profiles for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy jobs_read on public.ag_jobs for select to authenticated using (status = 'open' or auth.uid() = user_id or exists (select 1 from public.ag_applications application where application.job_id = ag_jobs.id and application.user_id = auth.uid()));
create policy jobs_create on public.ag_jobs for insert to authenticated with check (auth.uid() = user_id and exists (select 1 from public.ag_profiles where user_id = auth.uid() and user_type = 'empresa'));
create policy jobs_update on public.ag_jobs for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create function public.ag_owns_job(target uuid) returns boolean language sql stable security definer set search_path = '' as $$ select exists(select 1 from public.ag_jobs where id = target and user_id = auth.uid()); $$;
revoke all on function public.ag_owns_job(uuid) from public;
grant execute on function public.ag_owns_job(uuid) to authenticated;
create policy application_read on public.ag_applications for select to authenticated using (auth.uid() = user_id or public.ag_owns_job(job_id));
create policy application_create on public.ag_applications for insert to authenticated with check (auth.uid() = user_id and exists (select 1 from public.ag_profiles where user_id = auth.uid() and user_type = 'mae' and data->>'consent_profile' = 'true') and exists (select 1 from public.ag_jobs where id = job_id and status = 'open'));
create policy application_update on public.ag_applications for update to authenticated using (auth.uid() = user_id or public.ag_owns_job(job_id)) with check (auth.uid() = user_id or public.ag_owns_job(job_id));
create policy consent_read on public.ag_consent_events for select to authenticated using (auth.uid() = user_id);
create policy requests_read on public.ag_requests for select to authenticated using (auth.uid() = user_id);
create policy requests_create on public.ag_requests for insert to authenticated with check (auth.uid() = user_id and status = 'pending');
create function public.ag_guard_profile() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'UPDATE' and (new.user_id <> old.user_id or new.user_type <> old.user_type or new.created_at <> old.created_at) then raise exception 'Tipo de conta e titular não podem ser alterados.'; end if;
  if new.data->>'pilot_terms' is distinct from 'true' then raise exception 'Aceite o termo de participação no piloto.'; end if;
  new.updated_at := now();
  if tg_op = 'INSERT' or (new.data->'consent_care',new.data->'consent_profile',new.data->'consent_community') is distinct from (old.data->'consent_care',old.data->'consent_profile',old.data->'consent_community') then
    insert into public.ag_consent_events(user_id,consents) values(new.user_id,jsonb_build_object('care',coalesce(new.data->'consent_care','false'::jsonb),'profile',coalesce(new.data->'consent_profile','false'::jsonb),'community',coalesce(new.data->'consent_community','false'::jsonb),'policy_version','2026-11'));
  end if;
  if new.data->>'consent_care' is distinct from 'true' then new.data := new.data - 'care_intensity' - 'care_blocks' - 'unpredictability'; end if;
  return new;
end $$;
create trigger ag_profile_guard before insert or update on public.ag_profiles for each row execute function public.ag_guard_profile();
create function public.ag_guard_job() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'UPDATE' and (new.id <> old.id or new.user_id <> old.user_id or new.created_at <> old.created_at) then raise exception 'Identidade da vaga não pode ser alterada.'; end if;
  select name into new.company from public.ag_profiles where user_id = new.user_id and user_type = 'empresa';
  if new.company is null then raise exception 'Perfil empresarial obrigatório.'; end if;
  if new.format = 'Remoto' then new.city := 'Qualquer cidade'; end if;
  return new;
end $$;
create trigger ag_job_guard before insert or update on public.ag_jobs for each row execute function public.ag_guard_job();
create function public.ag_guard_application() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    new.status := 'screening'; new.created_at := now(); new.contact_updated_at := now();
    new.interview_at := null; new.offer_at := null; new.hired_at := null; new.retained_at := null;
  else
    if (new.id,new.user_id,new.job_id,new.created_at) is distinct from (old.id,old.user_id,old.job_id,old.created_at) then raise exception 'Identidade da candidatura não pode ser alterada.'; end if;
    new.interview_at := old.interview_at; new.offer_at := old.offer_at; new.hired_at := old.hired_at; new.retained_at := old.retained_at;
    new.contact_updated_at := old.contact_updated_at;
    if auth.uid() = old.user_id then
      if new.status <> old.status and new.status <> 'withdrawn' then raise exception 'Etapa reservada à empresa responsável.'; end if;
      if new.consent_contact is distinct from old.consent_contact then new.contact_updated_at := now(); end if;
    else
      if new.consent_contact is distinct from old.consent_contact then raise exception 'Consentimento pertence à candidata.'; end if;
      if new.status <> old.status then
        if old.status = 'screening' and new.status = 'interview' then new.interview_at := now();
        elsif old.status = 'interview' and new.status = 'offer' then new.offer_at := now();
        elsif old.status = 'offer' and new.status = 'hired' then new.hired_at := now();
        elsif old.status = 'hired' and new.status = 'retained' and old.hired_at <= now() - interval '30 days' then new.retained_at := now();
        else raise exception 'Transição inválida. Retenção exige 30 dias desde a contratação.'; end if;
      end if;
    end if;
  end if;
  new.updated_at := now();
  return new;
end $$;
create trigger ag_application_guard before insert or update on public.ag_applications for each row execute function public.ag_guard_application();
create function public.ag_candidate_cards() returns table(application_id uuid, name text, city text, skills jsonb, email text) language sql stable security definer set search_path = '' as $$
  select application.id, case when profile.data->>'consent_profile' = 'true' then profile.name else 'Perfil não compartilhado' end,
    case when profile.data->>'consent_profile' = 'true' then profile.data->>'city' else null end,
    case when profile.data->>'consent_profile' = 'true' then profile.data->'skills' else '[]'::jsonb end,
    case when profile.data->>'consent_profile' = 'true' and application.consent_contact and application.status <> 'withdrawn' then account.email else null end
  from public.ag_applications application join public.ag_jobs job on job.id = application.job_id
  join public.ag_profiles profile on profile.user_id = application.user_id join auth.users account on account.id = application.user_id
  where job.user_id = auth.uid();
$$;
revoke all on function public.ag_candidate_cards() from public;
grant execute on function public.ag_candidate_cards() to authenticated;
revoke all on function public.ag_guard_profile(), public.ag_guard_job(), public.ag_guard_application() from public;
