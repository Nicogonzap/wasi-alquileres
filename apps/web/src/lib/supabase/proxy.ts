// Refresca la sesión de Supabase en cada request y propaga las cookies actualizadas.
import { createServerClient } from "@supabase/ssr";
import type { Database } from "@wasi/db-types";
import { NextResponse, type NextRequest } from "next/server";
import { supabasePublishableKey, supabaseUrl } from "./env";

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient<Database>(supabaseUrl, supabasePublishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
      },
    },
  });

  // No ejecutar código entre createServerClient y getClaims: refresca el token.
  await supabase.auth.getClaims();

  // Todavía no se redirige a ingreso: no hay pantallas de login.
  return response;
}
