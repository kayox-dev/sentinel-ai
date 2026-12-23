import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const getCurrentProfile = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("profiles")
      .select("id, full_name, created_at")
      .eq("id", context.userId)
      .maybeSingle();

    if (error) return { data: null, error: "Não foi possível carregar seu perfil." } as const;
    return { data, error: null } as const;
  });
