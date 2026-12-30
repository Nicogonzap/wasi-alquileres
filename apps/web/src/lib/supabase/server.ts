// Cliente de Supabase para Server Components, Route Handlers y Server Actions.
import { createServerClient } from "@supabase/ssr";
import type { Database } from "@wasi/db-types";
import { cookies } from "next/headers";
import { supabasePublishableKey, supabaseUrl } from "./env";

export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient<Database>(supabaseUrl, supabasePublishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // Se llamó desde un Server Component, donde no se pueden escribir cookies.
          // Es seguro ignorarlo: el proxy refresca la sesión.
        }
      },
    },
  });
}
