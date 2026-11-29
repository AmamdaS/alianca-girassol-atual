alter table public.ag_jobs
  add column if not exists requirements text,
  add column if not exists work_days text,
  add column if not exists schedule_details text;

alter table public.ag_jobs
  drop constraint if exists ag_jobs_salary_check;

alter table public.ag_jobs
  add constraint ag_jobs_salary_check check (salary >= 0);

comment on column public.ag_jobs.salary is 'Remuneração mensal em reais; zero representa remuneração a combinar.';
comment on column public.ag_jobs.requirements is 'Requisitos profissionais apresentados antes da candidatura.';
comment on column public.ag_jobs.work_days is 'Dias de trabalho informados pela empresa.';
comment on column public.ag_jobs.schedule_details is 'Horários detalhados, incluindo compromissos fixos e possibilidade de combinação.';