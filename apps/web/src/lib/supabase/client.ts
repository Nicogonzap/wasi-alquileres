// Cliente de Supabase para componentes de cliente (navegador).
import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@wasi/db-types";
import { supabasePublishableKey, supabaseUrl } from "./env";

export function createClient() {
  return createBrowserClient<Database>(supabaseUrl, supabasePublishableKey);
}
