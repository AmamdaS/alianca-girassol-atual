import { createClient } from "@supabase/supabase-js";
import { createVerdentAuth } from "@verdent/auth-js";

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL ||
    "https://supabase-api-prod.verdent.ai/p/p33c0e361a315c2c7e7c4",
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJhdXRoZW50aWNhdGVkIiwiZXhwIjoyMTExMDUwMDU0LCJpYXQiOjE3OTU0MzA4NTQsImlzcyI6InN1cGFiYXNlIiwicHJvamVjdF9yZWYiOiJwMzNjMGUzNjFhMzE1YzJjN2U3YzQiLCJyb2xlIjoiYW5vbiJ9.Z_n28M7IXXEgvukpnpvB0K-q09K1K9VXzgC97CtH8gg",
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  },
);

export const accountAuth = createVerdentAuth({
  supabase,
  oauth: {
    authorizeUrl:
      import.meta.env.VITE_VERDENT_OAUTH_INITIATE_URL ||
      "https://cloud-oauth.verdent.ai/app/initiate",
  },
});
