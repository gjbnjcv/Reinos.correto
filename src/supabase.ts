import { createClient } from '@supabase/supabase-js';

// Dados do projeto. A chave publishable é pública.
// Use somente a chave "publishable" (ou "anon"). NUNCA a chave "secret" ou "service_role".
const URL_DO_PROJETO = 'https://gdenrdinmjfcigoknrch.supabase.co';
const CHAVE_PUBLICA = 'sb_publishable_8FI92xXcgEj2IS3ogWl6vw_cq-NideR';

export const supabase =
  URL_DO_PROJETO && CHAVE_PUBLICA ? createClient(URL_DO_PROJETO, CHAVE_PUBLICA) : null;
