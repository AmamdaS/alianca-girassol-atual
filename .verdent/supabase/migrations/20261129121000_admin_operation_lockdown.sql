revoke all on function public.ag_is_admin() from public, anon;
revoke all on function public.ag_admin_operation_jobs(text) from public, anon;
grant execute on function public.ag_is_admin() to authenticated;
grant execute on function public.ag_admin_operation_jobs(text) to authenticated;
