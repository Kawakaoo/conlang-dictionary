import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function jsonResponse(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function getSecretKey(): string | undefined {
  const newKeysJson = Deno.env.get("SUPABASE_SECRET_KEYS");
  if (newKeysJson) {
    try {
      const parsed = JSON.parse(newKeysJson) as Record<string, string>;
      if (parsed["default"]) return parsed["default"];
    } catch {
      // Fall through to legacy env var
    }
  }
  return Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
}

function getPublishableKey(): string | undefined {
  const pubKeysJson = Deno.env.get("SUPABASE_PUBLISHABLE_KEYS");
  if (pubKeysJson) {
    try {
      const parsed = JSON.parse(pubKeysJson) as Record<string, string>;
      if (parsed["default"]) return parsed["default"];
    } catch {
      // Fall through to legacy env var
    }
  }
  return Deno.env.get("SUPABASE_ANON_KEY");
}

Deno.serve(async (req: Request) => {
  // Always handle CORS preflight first
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const secretKey = getSecretKey();
    const publishableKey = getPublishableKey();

    if (!supabaseUrl || !secretKey || !publishableKey) {
      return jsonResponse({ error: "Server Supabase environment variables are missing." }, 500);
    }

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return jsonResponse({ error: "Missing Authorization header." }, 401);
    }

    // 1. Verify the caller's session JWT
    const userClient = createClient(supabaseUrl, publishableKey, {
      global: { headers: { Authorization: authHeader } },
    });

    const { data: userData, error: userErr } = await userClient.auth.getUser();
    if (userErr || !userData?.user) {
      return jsonResponse({ error: "Invalid or expired user session." }, 401);
    }

    // 2. Admin client (bypasses RLS) — strictly server-side
    const adminClient = createClient(supabaseUrl, secretKey);

    // 3. Enforce owner-only authorization inside the database
    const { data: ownerRow, error: ownerErr } = await adminClient
      .from("dictionary_members")
      .select("role, status")
      .eq("user_id", userData.user.id)
      .eq("status", "active")
      .eq("role", "owner")
      .maybeSingle();

    if (ownerErr || !ownerRow) {
      return jsonResponse({ error: "Forbidden: only the dictionary owner can invite collaborators." }, 403);
    }

    // 4. Validate request payload
    const body = await req.json();
    const email = String(body?.email ?? "").trim().toLowerCase();
    const role = String(body?.role ?? "viewer").trim().toLowerCase();
    const redirectTo = body?.redirectTo ? String(body.redirectTo).trim() : undefined;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse({ error: "Please provide a valid email address." }, 400);
    }

    if (role !== "editor" && role !== "viewer") {
      return jsonResponse({ error: "Role must be either 'editor' or 'viewer'." }, 400);
    }

    // 5. Invite user via Supabase Auth Admin API
    const { data: inviteData, error: inviteErr } = await adminClient.auth.admin.inviteUserByEmail(email, {
      redirectTo,
      data: { invited_role: role },
    });

    if (inviteErr) {
      return jsonResponse({ error: inviteErr.message }, 400);
    }

    // 6. Record collaborator membership as active (owner-approved on invite)
    const { error: upsertErr } = await adminClient
      .from("dictionary_members")
      .upsert(
        {
          user_id: inviteData.user?.id ?? null,
          email,
          role,
          status: "active",
          invited_by: userData.user.id,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "email" }
      );

    if (upsertErr) {
      return jsonResponse({ error: upsertErr.message }, 500);
    }

    return jsonResponse({
      ok: true,
      message: `Invitation sent to ${email} as ${role}.`,
      userId: inviteData.user?.id ?? null,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unexpected server error";
    return jsonResponse({ error: msg }, 500);
  }
});
