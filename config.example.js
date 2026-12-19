/**
 * Public frontend configuration for Liqu[span_26](start_span)[span_26](end_span)[span_28](start_span)[span_28](end_span)id Glass Conlang Dictionary.
 * Copy this file to `config.js` and insert your PUBLIC Supabase credentials.
 *
 * SECURITY:
 * - Only use your Publishable key (`sb_publishable_...`).
 * - NEVER put a Secret key (`sb_secret_...`) or legacy `service_role` key in frontend code.
 */
window.CONLANG_CONFIG = {
  // Replace with your Supabase Project URL, e.g. "https://abcdefghijkl.supabase.co"
  supabaseUrl: "https://xmhmsgtdnbwcjtqrhivt.supabase.co",

  // Replace with your Supabase Publishable key, e.g. "sb_publishable_..."
  supabasePublishableKey: "sb_publishable_ukTG1S-7fqhNTZcOjs_l9w_4-p4Lnmv",

  // Optional default branding (overridden by database `dictionary_settings` when connected)
  dictionaryTitle: "Velarion Lexicon",
  dictionarySubtitle: "A Constructed Language Reference",

  // Default URL for collaborator invitation redirects (defaults to current origin + pathname)
  siteUrl: "https://xmhmsgtdnbwcjtqrhivt.supabase.co/auth/v1/.well-known/jwks.json",
};
