// Lee y valida las variables de entorno públicas de Supabase.
// Se referencian de forma literal para que Next las incluya en el bundle del cliente.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!url) {
  throw new Error(
    "Falta la variable de entorno NEXT_PUBLIC_SUPABASE_URL. Configurala en apps/web/.env.local.",
  );
}
if (!publishableKey) {
  throw new Error(
    "Falta la variable de entorno NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. Configurala en apps/web/.env.local.",
  );
}

export const supabaseUrl: string = url;
export const supabasePublishableKey: string = publishableKey;
