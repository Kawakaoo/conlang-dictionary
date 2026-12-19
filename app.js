/**
 * Liquid Glass Conlang Dictionary — Frontend Application
 * Uses vanilla ES Modules + @supabase/supabase-js@2.120.1 via jsDelivr CDN.
 */
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/+esm";

const STORAGE_KEYS = {
  theme: "conlang_theme",
  glass: "conlang_glass",
  favorites: "conlang_favorites",
  recent: "conlang_recent",
  searchHistory: "conlang_search_history",
};

const DEMO_ENTRIES = [
  {
    id: "demo-kalenor",
    headword: "kálenor",
    ipa: "/ˈkaː.lɛ.nɔɾ/",
    phonemic: "/kaːlenɔɾ/",
    phonetic: "[ˈkʰaː.lɛ.nɔɾ̥]",
    pos: "Noun",
    gender: "Animate · Celestial",
    grammatical_notes: "Triggers soft mutation on a following attributive adjective.",
    short_gloss: "persistent dawn starlight",
    tags: ["astronomy", "poetic", "core"],
    dialect: "High Velarion",
    morphology: "kál- (“radiance”) + -en- (abstract) + -or (celestial class)",
    roots_affixes: ["kál-", "-en-", "-or"],
    etymology: "From Proto-Valiric *kāle-nōr (“dawn-shine”), cognate with Old Aeren kalnōr and Southern Valiric kālnō.",
    derivations: ["kálenora (v. to glow faintly)", "kálith (adj. luminous)"],
    senses: [
      {
        definition: "Starlight that persists after dawn; the pale silver luminescence of the early morning sky.",
        register: "poetic, literary",
        examples: [
          {
            sentence: "Vénas tíla kálenor sárë.",
            gloss: "linger-PST.3SG pale starlight-NOM ridge-LOC",
            translation: "The pale starlight lingered over the ridge.",
          },
        ],
      },
      {
        definition: "A lingering memory or omen associated with hope.",
        register: "figurative",
        examples: [],
      },
    ],
    inflections: [
      { label: "Nominative sg. / pl.", form: "kálenor / kálenori" },
      { label: "Accusative sg. / pl.", form: "kálenon / kálenorin" },
      { label: "Genitive sg. / pl.", form: "kálenos / kálenorō" },
      { label: "Locative sg. / pl.", form: "kálenorë / kálenorēn" },
    ],
    synonyms: ["síren", "aulë"],
    antonyms: ["móren"],
    related: ["vénas", "sárë", "tílë"],
    usage_notes: "Almost exclusively singular in poetic prose; the plural refers to discrete constellations.",
    linguistic_notes: "Final tap /ɾ/ devoices phrase-finally in northern dialects.",
    is_published: true,
  },
  {
    id: "demo-thalira",
    headword: "þálira",
    ipa: "/ˈθaː.li.ɾa/",
    phonemic: "/θaːliɾa/",
    phonetic: "[ˈθaː.li.ɾə]",
    pos: "Verb",
    gender: "",
    grammatical_notes: "Class II transitive verb; takes dative experiencer in the passive.",
    short_gloss: "to remember fondly",
    tags: ["cognition", "emotion", "core"],
    dialect: "Standard Velarion",
    morphology: "þál- (“hearth, warmth”) + -ir- (mental process) + -a (infinitive)",
    roots_affixes: ["þál-", "-ir-", "-a"],
    etymology: "Derived from the ancient compound *θāl-hira (“to keep warm inside”).",
    derivations: ["þálir (n. fond memory)", "þálirion (n. keepsake)"],
    senses: [
      {
        definition: "To recall a person, place, or season with quiet affection.",
        register: "general",
        examples: [
          {
            sentence: "Ní þálirōn mírë sálas.",
            gloss: "1SG recall-PRS.1SG old harbor-ACC",
            translation: "I fondly remember the old harbor.",
          },
        ],
      },
    ],
    inflections: [
      { label: "1sg. present", form: "þálirōn" },
      { label: "2sg. present", form: "þálirās" },
      { label: "3sg. present", form: "þáliret" },
      { label: "Past participle", form: "þálirë" },
    ],
    synonyms: ["mírna"],
    antonyms: ["lósira"],
    related: ["þálir", "mírë"],
    usage_notes: "Contrasts with neutral kénira (“to recall a fact”).",
    linguistic_notes: "Preserves Proto-Valiric dental fricative /θ/ in all recorded registers.",
    is_published: true,
  },
  {
    id: "demo-vernos",
    headword: "vérnōs",
    ipa: "/ˈveɾ.noːs/",
    phonemic: "/veɾnoːs/",
    phonetic: "[ˈveɾ.noːs]",
    pos: "Adjective",
    gender: "Agrees in animacy & case",
    grammatical_notes: "Forms comparative with -ier and superlative with -istë.",
    short_gloss: "sea-worn, weathered",
    tags: ["nature", "maritime"],
    dialect: "Coastal Velarion",
    morphology: "vér- (“salt tide”) + -nōs (resultative adjective)",
    roots_affixes: ["vér-", "-nōs"],
    etymology: "From Old Coastal *wernōts, back-formed from the noun *wern (“driftwood”).",
    derivations: ["vérnōsë (adv. weatheredly)"],
    senses: [
      {
        definition: "Smoothed, bleached, or aged by wind and salt water.",
        register: "literal",
        examples: [
          {
            sentence: "Ólë vérnōs táva.",
            gloss: "stone-NOM weathered rest-PRS.3SG",
            translation: "The sea-worn stone rests there.",
          },
        ],
      },
      {
        definition: "Experienced and resilient after long hardship.",
        register: "idiomatic",
        examples: [],
      },
    ],
    inflections: [
      { label: "Positive", form: "vérnōs" },
      { label: "Comparative", form: "vérnōsier" },
      { label: "Superlative", form: "vérnōsistë" },
    ],
    synonyms: ["sálenōs"],
    antonyms: ["núlë"],
    related: ["vérë", "sálas"],
    usage_notes: "Commonly modifies nouns for stone, timber, sails, and elders.",
    linguistic_notes: "Long close-mid /oː/ resists diphthongization before /s/.",
    is_published: true,
  },
  {
    id: "demo-shamel",
    headword: "ʃaˈmɛl",
    ipa: "/ʃaˈmɛl/",
    phonemic: "/ʃamɛl/",
    phonetic: "[ʃaˈmɛɫ]",
    pos: "Particle",
    gender: "",
    grammatical_notes: "Clause-final evidential particle.",
    short_gloss: "reportedly, it is said",
    tags: ["grammar", "evidentiality"],
    dialect: "Eastern Border",
    morphology: "Unanalyzable root (from archaic verb “to hear”)",
    roots_affixes: ["ʃaˈmɛl"],
    etymology: "Grammaticalized from Middle Velarion *ʃamélon (“they heard”).",
    derivations: [],
    senses: [
      {
        definition: "Marks hearsay or secondhand knowledge without asserting personal certainty.",
        register: "colloquial & narrative",
        examples: [
          {
            sentence: "Rénas kóma ʃaˈmɛl.",
            gloss: "winter-NOM arrive-PRS.3SG EVID.REP",
            translation: "Winter is coming early, so they say.",
          },
        ],
      },
    ],
    inflections: [],
    synonyms: [],
    antonyms: [],
    related: ["rénas"],
    usage_notes: "Optional in casual conversation; mandatory in formal historical chronicles.",
    linguistic_notes: "Demonstrates direct Unicode IPA orthographic retention.",
    is_published: true,
  },
];

// ---- State ----
const cfg = window.CONLANG_CONFIG || {};
const hasSupabaseConfig =
  Boolean(cfg.supabaseUrl && cfg.supabasePublishableKey) &&
  cfg.supabaseUrl.startsWith("https://");

const supabase = hasSupabaseConfig
  ? createClient(cfg.supabaseUrl, cfg.supabasePublishableKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

const state = {
  isDemoMode: !supabase,
  session: null,
  user: null,
  role: "visitor", // "owner" | "editor" | "viewer" | "visitor"
  settings: {
    dictionary_title: cfg.dictionaryTitle || "Velarion Lexicon",
    dictionary_subtitle: cfg.dictionarySubtitle || "A Constructed Language Reference",
    is_public: true,
  },
  entries: [],
  selectedId: null,
  activeTab: "index", // "index" | "favorites" | "recent"
  activeAlpha: "",
  activePos: "",
  activeCategory: "",
  searchQuery: "",
  favorites: loadJson(STORAGE_KEYS.favorites, []),
  recent: loadJson(STORAGE_KEYS.recent, []),
  searchHistory: loadJson(STORAGE_KEYS.searchHistory, []),
  collaborators: [],
  pendingImport: null,
  editingId: null,
  draftSenses: [],
  draftForms: [],
  isInviteFlow: false,
};

// ---- Helpers ----
function $(id) {
  return document.getElementById(id);
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizeText(value) {
  return String(value ?? "").normalize("NFC");
}

function splitCsvList(value) {
  return normalizeText(value)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function showToast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.add("hidden"), 2400);
}

/**
 * Synchronous iOS Safari-safe clipboard write with in-viewport execCommand fallback.
 * Never await anything before calling navigator.clipboard.writeText().
 */
function copyToClipboard(text, label = "Copied to clipboard") {
  const value = String(text ?? "");
  if (!value) return;

  if (navigator.clipboard && window.isSecureContext) {
    try {
      const p = navigator.clipboard.writeText(value);
      if (p && typeof p.then === "function") {
        p.then(() => showToast(label)).catch(() => fallbackCopy(value, label));
        return;
      }
    } catch {
      fallbackCopy(value, label);
      return;
    }
  }
  fallbackCopy(value, label);
}

function fallbackCopy(value, label) {
  const ta = document.createElement("textarea");
  ta.value = value;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.top = "0";
  ta.style.left = "0";
  ta.style.opacity = "0";
  ta.style.width = "1px";
  ta.style.height = "1px";
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  ta.setSelectionRange(0, ta.value.length);
  try {
    const ok = document.execCommand("copy");
    showToast(ok ? label : "Could not copy on this browser");
  } catch {
    showToast("Could not copy on this browser");
  } finally {
    document.body.removeChild(ta);
  }
}

/**
 * OWASP CSV injection mitigation:
 * Prefix dangerous formula-starting characters (including full-width variants and control chars)
 * with a tab inside double quotes (observed to stay neutral in Microsoft Excel).
 */
function csvCell(value) {
  let str = String(value ?? "");
  if (/^[=+\-@\t\r\n\uFF1D\uFF0B\uFF0D\uFF20]/.test(str)) {
    str = "\t" + str;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ---- Appearance ----
function initAppearance() {
  const savedTheme = loadJson(STORAGE_KEYS.theme, null);
  const preferredDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = savedTheme || (preferredDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);

  const savedGlass = loadJson(STORAGE_KEYS.glass, "on");
  document.documentElement.setAttribute("data-glass", savedGlass);
  $("btn-glass-toggle").setAttribute("aria-pressed", String(savedGlass === "off"));
}

function toggleTheme() {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  saveJson(STORAGE_KEYS.theme, next);
}

function toggleGlass() {
  const current = document.documentElement.getAttribute("data-glass");
  const next = current === "off" ? "on" : "off";
  document.documentElement.setAttribute("data-glass", next);
  saveJson(STORAGE_KEYS.glass, next);
  $("btn-glass-toggle").setAttribute("aria-pressed", String(next === "off"));
  showToast(next === "off" ? "Reduced transparency enabled" : "Liquid Glass enabled");
}

// ---- Supabase Data & Auth ----
async function bootstrap() {
  initAppearance();
  bindEvents();

  if (state.isDemoMode) {
    state.entries = [...DEMO_ENTRIES];
    state.selectedId = state.entries[0]?.id || null;
    updateBranding();
    renderStatusBanner("Demo Preview Mode — Configure config.js with your Supabase project URL and publishable key to enable live persistence, login, and collaborator editing.");
    renderAll();
    return;
  }

  // Detect invite / recovery hash before Supabase clears it
  if (window.location.hash.includes("type=invite") || window.location.hash.includes("type=recovery")) {
    state.isInviteFlow = true;
  }

  const { data: sessionData } = await supabase.auth.getSession();
  state.session = sessionData?.session || null;
  state.user = state.session?.user || null;

  supabase.auth.onAuthStateChange(async (event, session) => {
    state.session = session;
    state.user = session?.user || null;
    if (event === "PASSWORD_RECOVERY" || event === "USER_UPDATED") {
      state.isInviteFlow = event === "PASSWORD_RECOVERY";
    }
    await refreshRoleAndData();
  });

  await refreshRoleAndData();

  if (state.isInviteFlow && state.user) {
    openModal("modal-auth");
  }
}

async function refreshRoleAndData() {
  await loadRole();
  await loadSettings();
  await loadEntries();
  updateAuthUI();
  updateBranding();
  renderAll();
}

async function loadRole() {
  if (!supabase || !state.user) {
    state.role = "visitor";
    return;
  }
  const { data, error } = await supabase
    .from("dictionary_members")
    .select("role, status")
    .eq("user_id", state.user.id)
    .eq("status", "active")
    .maybeSingle();

  if (error || !data) {
    state.role = "visitor";
    return;
  }
  state.role = data.role;
}

async function loadSettings() {
  if (!supabase) return;
  const { data } = await supabase
    .from("dictionary_settings")
    .select("dictionary_title, dictionary_subtitle, is_public")
    .eq("id", 1)
    .maybeSingle();
  if (data) {
    state.settings = data;
  }
}

async function loadEntries() {
  if (!supabase) return;
  const { data, error } = await supabase
    .from("entries")
    .select("*")
    .order("headword", { ascending: true });

  if (error) {
    state.entries = [];
    renderStatusBanner("Unable to load entries. If this dictionary is private, please sign in.");
    return;
  }

  state.entries = data || [];
  if (!state.entries.length && !state.settings.is_public && state.role === "visitor") {
    renderStatusBanner("This dictionary is private. Sign in with an authorized account to browse.");
  } else {
    renderStatusBanner("");
  }

  if (!state.entries.some((e) => e.id === state.selectedId)) {
    state.selectedId = state.entries[0]?.id || null;
  }
}

function updateBranding() {
  const title = state.settings.dictionary_title || "Velarion Lexicon";
  const subtitle = state.settings.dictionary_subtitle || "A Constructed Language Reference";
  $("dict-title").textContent = title;
  $("dict-subtitle").textContent = subtitle;
  document.title = `${title} — Conlang Dictionary`;
}

function renderStatusBanner(msg) {
  const el = $("status-banner");
  if (!msg) {
    el.classList.add("hidden");
    el.textContent = "";
    return;
  }
  el.textContent = msg;
  el.classList.remove("hidden");
}

function canOpenStudio() {
  return ["owner", "editor", "viewer"].includes(state.role);
}

function canEditEntries() {
  return ["owner", "editor"].includes(state.role);
}

function isOwner() {
  return state.role === "owner";
}

function updateAuthUI() {
  const authLabel = $("auth-label");
  const manageBtn = $("btn-manage");
  const signedOut = $("auth-signed-out-view");
  const signedIn = $("auth-signed-in-view");
  const setPwdForm = $("form-set-password");

  if (state.user) {
    authLabel.textContent = state.role === "visitor" ? "Account" : state.role.charAt(0).toUpperCase() + state.role.slice(1);
    signedOut.classList.add("hidden");
    signedIn.classList.remove("hidden");
    $("account-email").textContent = state.user.email || "";
    $("account-role-badge").textContent = state.role.toUpperCase();
    setPwdForm.classList.toggle("hidden", !state.isInviteFlow);
  } else {
    authLabel.textContent = "Sign In";
    signedOut.classList.remove("hidden");
    signedIn.classList.add("hidden");
    setPwdForm.classList.add("hidden");
  }

  manageBtn.classList.toggle("hidden", !canOpenStudio());
  $("manage-role-subtitle").textContent = `Role: ${state.role.toUpperCase()}${canEditEntries() ? " · Read & write access" : " · Read-only studio access"}`;
  $("btn-new-entry").classList.toggle("hidden", !canEditEntries());
  $("collab-owner-only-note").classList.toggle("hidden", isOwner());
  $("form-invite-collab").classList.toggle("hidden", !isOwner());
  $("btn-save-settings").classList.toggle("hidden", !isOwner());
  $("set-title").disabled = !isOwner();
  $("set-subtitle").disabled = !isOwner();
  $("set-public").disabled = !isOwner();
}

// ---- Filtering & Rendering ----
function getFilteredEntries() {
  const q = normalizeText(state.searchQuery).trim().toLowerCase();
  let list = [...state.entries];

  if (state.activeTab === "favorites") {
    list = list.filter((e) => state.favorites.includes(e.id));
  } else if (state.activeTab === "recent") {
    const map = new Map(list.map((e) => [e.id, e]));
    list = state.recent.map((id) => map.get(id)).filter(Boolean);
  }

  if (state.activePos) {
    list = list.filter((e) => (e.pos || "").toLowerCase() === state.activePos.toLowerCase());
  }

  if (state.activeCategory) {
    list = list.filter((e) => (e.tags || []).includes(state.activeCategory));
  }

  if (state.activeAlpha) {
    list = list.filter((e) => {
      const ch = normalizeText(e.headword).trim().charAt(0).toUpperCase();
      return ch === state.activeAlpha;
    });
  }

  if (q) {
    list = list.filter((e) => {
      const hay = [
        e.headword,
        e.ipa,
        e.phonemic,
        e.phonetic,
        e.short_gloss,
        e.pos,
        e.etymology,
        (e.tags || []).join(" "),
        (e.senses || []).map((s) => s.definition).join(" "),
      ]
        .join(" ")
        .normalize("NFC")
        .toLowerCase();
      return hay.includes(q);
    });
  }

  if (state.activeTab !== "recent") {
    list.sort((a, b) => a.headword.localeCompare(b.headword, undefined, { sensitivity: "accent" }));
  }

  return list;
}

function renderAll() {
  populateFilterOptions();
  renderAlphaStrip();
  renderWordList();
  renderCurrentEntry();
}

function populateFilterOptions() {
  const posSet = new Set();
  const catSet = new Set();
  state.entries.forEach((e) => {
    if (e.pos) posSet.add(e.pos);
    (e.tags || []).forEach((t) => catSet.add(t));
  });

  const posSel = $("filter-pos");
  const curPos = state.activePos;
  posSel.innerHTML = `<option value="">All parts of speech</option>` +
    [...posSet].sort().map((p) => `<option value="${escapeHtml(p)}"${p === curPos ? " selected" : ""}>${escapeHtml(p)}</option>`).join("");

  const catSel = $("filter-category");
  const curCat = state.activeCategory;
  catSel.innerHTML = `<option value="">All categories</option>` +
    [...catSet].sort().map((c) => `<option value="${escapeHtml(c)}"${c === curCat ? " selected" : ""}>${escapeHtml(c)}</option>`).join("");
}

function renderAlphaStrip() {
  const letters = new Set();
  state.entries.forEach((e) => {
    const first = normalizeText(e.headword).trim().charAt(0).toUpperCase();
    if (first) letters.add(first);
  });
  const sorted = [...letters].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "accent" }));
  const el = $("alpha-strip");
  el.innerHTML = sorted
    .map((l) => `<button type="button" class="alpha-btn${state.activeAlpha === l ? " active" : ""}" data-alpha="${escapeHtml(l)}">${escapeHtml(l)}</button>`)
    .join("");
}

function renderWordList() {
  const list = getFilteredEntries();
  $("word-count").textContent = `${list.length} ${list.length === 1 ? "entry" : "entries"}`;
  const hasFilters = Boolean(state.activeAlpha || state.activePos || state.activeCategory || state.searchQuery);
  $("btn-reset-filters").classList.toggle("hidden", !hasFilters);

  const el = $("word-list");
  if (!list.length) {
    el.innerHTML = `<div class="empty-state small">No matching entries.</div>`;
    return;
  }

  el.innerHTML = list
    .map((e) => {
      const gloss = e.short_gloss || e.senses?.[0]?.definition || "";
      return `
        <button type="button" class="word-item${e.id === state.selectedId ? " active" : ""}" data-entry-id="${escapeHtml(e.id)}">
          <div class="word-item-top">
            <span class="word-item-headword">${escapeHtml(e.headword)}</span>
            <span class="word-item-pos">${escapeHtml(e.pos || "")}</span>
          </div>
          <span class="word-item-gloss">${escapeHtml(gloss)}</span>
        </button>
      `;
    })
    .join("");
}

function buildEntryHtml(entry, isPreview = false) {
  if (!entry) {
    return `<div class="empty-state"><h2 class="font-gentium">No entry selected</h2><p>Choose a word from the index or try a search.</p></div>`;
  }

  const isFav = state.favorites.includes(entry.id);
  const pronItems = [];
  if (entry.ipa) pronItems.push({ label: "IPA", val: entry.ipa });
  if (entry.phonemic) pronItems.push({ label: "Phonemic", val: entry.phonemic });
  if (entry.phonetic) pronItems.push({ label: "Phonetic", val: entry.phonetic });

  const badges = [];
  if (entry.pos) badges.push(`<span class="badge">${escapeHtml(entry.pos)}</span>`);
  if (entry.gender) badges.push(`<span class="badge neutral">${escapeHtml(entry.gender)}</span>`);
  if (entry.dialect) badges.push(`<span class="badge neutral">${escapeHtml(entry.dialect)}</span>`);
  (entry.tags || []).forEach((t) => badges.push(`<span class="badge neutral">#${escapeHtml(t)}</span>`));

  const sensesHtml = (entry.senses || []).length
    ? `
      <section class="entry-section">
        <h3 class="entry-section-title">Definitions</h3>
        <ol class="sense-list">
          ${entry.senses
            .map(
              (s) => `
            <li>
              <p class="sense-def">
                ${s.register ? `<span class="sense-register">(${escapeHtml(s.register)})</span>` : ""}
                ${escapeHtml(s.definition)}
              </p>
              ${(s.examples || [])
                .map(
                  (ex) => `
                <div class="example-block">
                  <p class="example-target">${escapeHtml(ex.sentence)}</p>
                  ${ex.gloss ? `<p class="example-gloss">${escapeHtml(ex.gloss)}</p>` : ""}
                  ${ex.translation ? `<p class="example-trans">${escapeHtml(ex.translation)}</p>` : ""}
                </div>
              `
                )
                .join("")}
            </li>
          `
            )
            .join("")}
        </ol>
      </section>
    `
    : "";

  const inflectionsHtml = (entry.inflections || []).length || entry.grammatical_notes
    ? `
      <section class="entry-section">
        <h3 class="entry-section-title">Grammar &amp; Inflectional Forms</h3>
        ${entry.grammatical_notes ? `<p class="entry-prose" style="margin-bottom:10px">${escapeHtml(entry.grammatical_notes)}</p>` : ""}
        ${(entry.inflections || []).length
          ? `<div class="inflection-table-wrap"><table class="inflection-table"><tbody>
              ${entry.inflections
                .map((f) => `<tr><th>${escapeHtml(f.label)}</th><td class="font-gentium">${escapeHtml(f.form)}</td></tr>`)
                .join("")}
            </tbody></table></div>`
          : ""}
      </section>
    `
    : "";

  const morphHtml = entry.morphology || (entry.roots_affixes || []).length || (entry.derivations || []).length
    ? `
      <section class="entry-section">
        <h3 class="entry-section-title">Morphology &amp; Derivation</h3>
        ${entry.morphology ? `<p class="entry-prose"><strong>Decomposition:</strong> ${escapeHtml(entry.morphology)}</p>` : ""}
        ${(entry.roots_affixes || []).length ? `<p class="entry-prose"><strong>Roots &amp; affixes:</strong> ${entry.roots_affixes.map(escapeHtml).join(" · ")}</p>` : ""}
        ${(entry.derivations || []).length ? `<p class="entry-prose"><strong>Derived forms:</strong> ${entry.derivations.map(escapeHtml).join(", ")}</p>` : ""}
      </section>
    `
    : "";

  const etymHtml = entry.etymology
    ? `
      <section class="entry-section">
        <h3 class="entry-section-title">Etymology</h3>
        <p class="entry-prose">${escapeHtml(entry.etymology)}</p>
      </section>
    `
    : "";

  const chipList = (arr) =>
    arr.map((w) => `<button type="button" class="chip-link" data-jump-word="${escapeHtml(w)}">${escapeHtml(w)}</button>`).join("");

  const relationsHtml =
    (entry.synonyms || []).length || (entry.antonyms || []).length || (entry.related || []).length
      ? `
      <section class="entry-section">
        <h3 class="entry-section-title">Relations</h3>
        ${(entry.synonyms || []).length ? `<div style="margin-bottom:8px"><span class="pron-label">Synonyms</span><div class="chip-row" style="margin-top:4px">${chipList(entry.synonyms)}</div></div>` : ""}
        ${(entry.antonyms || []).length ? `<div style="margin-bottom:8px"><span class="pron-label">Antonyms</span><div class="chip-row" style="margin-top:4px">${chipList(entry.antonyms)}</div></div>` : ""}
        ${(entry.related || []).length ? `<div><span class="pron-label">Related</span><div class="chip-row" style="margin-top:4px">${chipList(entry.related)}</div></div>` : ""}
      </section>
    `
      : "";

  const notesHtml = entry.usage_notes || entry.linguistic_notes
    ? `
      <section class="entry-section">
        <h3 class="entry-section-title">Notes</h3>
        ${entry.usage_notes ? `<p class="entry-prose" style="margin-bottom:8px"><strong>Usage:</strong> ${escapeHtml(entry.usage_notes)}</p>` : ""}
        ${entry.linguistic_notes ? `<p class="entry-prose"><strong>Linguistic notes:</strong> ${escapeHtml(entry.linguistic_notes)}</p>` : ""}
      </section>
    `
    : "";

  return `
    <div class="entry-header">
      <div>
        <h2 class="entry-headword">${escapeHtml(entry.headword)}</h2>
        ${badges.length ? `<div class="entry-meta-badges">${badges.join("")}</div>` : ""}
      </div>
      ${
        isPreview
          ? ""
          : `
        <div class="entry-actions">
          <button type="button" class="pill-btn" id="btn-copy-def" title="Copy headword and primary definition">Copy</button>
          <button type="button" class="pill-btn${isFav ? " accent" : ""}" id="btn-toggle-fav" aria-pressed="${isFav}" title="Bookmark word">${isFav ? "Saved" : "Save"}</button>
          ${canEditEntries() ? `<button type="button" class="pill-btn" id="btn-edit-current">Edit</button>` : ""}
        </div>
      `
      }
    </div>
    ${
      pronItems.length
        ? `
      <div class="pronunciation-bar">
        ${pronItems
          .map(
            (p) => `
          <div class="pron-item">
            <span class="pron-label">${escapeHtml(p.label)}</span>
            <span class="font-gentium">${escapeHtml(p.val)}</span>
            ${isPreview ? "" : `<button type="button" class="copy-mini" data-copy-val="${escapeHtml(p.val)}">Copy</button>`}
          </div>
        `
          )
          .join("")}
      </div>
    `
        : ""
    }
    ${sensesHtml}
    ${inflectionsHtml}
    ${morphHtml}
    ${etymHtml}
    ${relationsHtml}
    ${notesHtml}
  `;
}

function renderCurrentEntry() {
  const entry = state.entries.find((e) => e.id === state.selectedId) || null;
  const container = $("entry-container");
  container.innerHTML = buildEntryHtml(entry, false);

  if (!entry) return;

  $("btn-toggle-fav")?.addEventListener("click", () => {
    if (state.favorites.includes(entry.id)) {
      state.favorites = state.favorites.filter((id) => id !== entry.id);
      showToast("Removed from saved words");
    } else {
      state.favorites.unshift(entry.id);
      showToast("Saved to bookmarks");
    }
    saveJson(STORAGE_KEYS.favorites, state.favorites);
    renderWordList();
    renderCurrentEntry();
  });

  $("btn-copy-def")?.addEventListener("click", () => {
    const firstDef = entry.senses?.[0]?.definition || entry.short_gloss || "";
    const text = `${entry.headword}${entry.ipa ? " " + entry.ipa : ""} (${entry.pos}): ${firstDef}`;
    copyToClipboard(text, "Definition copied");
  });

  $("btn-edit-current")?.addEventListener("click", () => {
    openStudio("editor");
    loadEntryIntoEditor(entry);
  });

  container.querySelectorAll("[data-copy-val]").forEach((btn) => {
    btn.addEventListener("click", () => copyToClipboard(btn.dataset.copyVal, "Transcription copied"));
  });

  container.querySelectorAll("[data-jump-word]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.jumpWord.toLowerCase();
      const match = state.entries.find((e) => e.headword.toLowerCase() === target);
      if (match) {
        selectEntry(match.id);
      } else {
        state.searchQuery = btn.dataset.jumpWord;
        $("search-input").value = state.searchQuery;
        $("btn-clear-search").classList.remove("hidden");
        renderWordList();
      }
    });
  });
}

function selectEntry(id) {
  state.selectedId = id;
  state.recent = [id, ...state.recent.filter((r) => r !== id)].slice(0, 20);
  saveJson(STORAGE_KEYS.recent, state.recent);
  renderWordList();
  renderCurrentEntry();
  closeMobileSidebar();
  $("reader-area").scrollTop = 0;
}

// ---- Search Suggestions ----
function renderSuggestions() {
  const pop = $("search-suggestions");
  const q = normalizeText($("search-input").value).trim().toLowerCase();

  if (!q) {
    if (!state.searchHistory.length) {
      pop.classList.add("hidden");
      return;
    }
    pop.innerHTML =
      `<div class="suggestion-section-label">Recent Searches</div>` +
      state.searchHistory
        .map((h) => `<button type="button" class="suggestion-item" data-history="${escapeHtml(h)}"><span>${escapeHtml(h)}</span><span class="suggestion-meta">History</span></button>`)
        .join("");
    pop.classList.remove("hidden");
    return;
  }

  const matches = getFilteredEntries().slice(0, 8);
  if (!matches.length) {
    pop.innerHTML = `<div class="suggestion-section-label">No matches for “${escapeHtml(q)}”</div>`;
    pop.classList.remove("hidden");
    return;
  }

  pop.innerHTML =
    `<div class="suggestion-section-label">Suggestions</div>` +
    matches
      .map(
        (m) => `
      <button type="button" class="suggestion-item" data-suggest-id="${escapeHtml(m.id)}">
        <span class="suggestion-word">${escapeHtml(m.headword)}</span>
        <span class="suggestion-meta">${escapeHtml(m.ipa || "")} ${escapeHtml(m.short_gloss || m.pos || "")}</span>
      </button>
    `
      )
      .join("");
  pop.classList.remove("hidden");
}

function recordSearchHistory(term) {
  const clean = normalizeText(term).trim();
  if (!clean) return;
  state.searchHistory = [clean, ...state.searchHistory.filter((t) => t !== clean)].slice(0, 8);
  saveJson(STORAGE_KEYS.searchHistory, state.searchHistory);
}

// ---- Modals & Mobile Sidebar ----
function openModal(id) {
  $(id).classList.remove("hidden");
}

function closeModal(id) {
  $(id).classList.add("hidden");
}

function openMobileSidebar() {
  $("sidebar").classList.add("open");
  $("sidebar-scrim").classList.remove("hidden");
  $("btn-toggle-sidebar").setAttribute("aria-expanded", "true");
}

function closeMobileSidebar() {
  $("sidebar").classList.remove("open");
  $("sidebar-scrim").classList.add("hidden");
  $("btn-toggle-sidebar").setAttribute("aria-expanded", "false");
}

function confirmAction(title, message) {
  return new Promise((resolve) => {
    $("confirm-title").textContent = title;
    $("confirm-message").textContent = message;
    openModal("modal-confirm");

    const cleanup = (result) => {
      closeModal("modal-confirm");
      $("btn-confirm-ok").removeEventListener("click", onOk);
      $("btn-confirm-cancel").removeEventListener("click", onCancel);
      resolve(result);
    };
    const onOk = () => cleanup(true);
    const onCancel = () => cleanup(false);

    $("btn-confirm-ok").addEventListener("click", onOk);
    $("btn-confirm-cancel").addEventListener("click", onCancel);
  });
}

// ---- Management Studio ----
function openStudio(tabName = "entries") {
  if (!canOpenStudio()) {
    showToast("Sign in with an editor or owner account to open Studio.");
    return;
  }
  openModal("modal-manage");
  switchStudioTab(tabName);
  renderManageTable();
  loadSettingsForm();
  loadCollaborators();
}

function switchStudioTab(tabName) {
  document.querySelectorAll(".studio-tab").forEach((b) => {
    b.classList.toggle("active", b.dataset.studioTab === tabName);
  });
  document.querySelectorAll(".studio-panel").forEach((p) => {
    p.classList.toggle("hidden", p.id !== `studio-panel-${tabName}`);
  });
}

function switchEditorSection(sec) {
  document.querySelectorAll(".subtab").forEach((b) => {
    b.classList.toggle("active", b.dataset.editorSec === sec);
  });
  document.querySelectorAll(".editor-sec").forEach((el) => {
    el.classList.toggle("hidden", el.dataset.sec !== sec);
  });
  if (sec === "preview") {
    $("editor-preview-card").innerHTML = buildEntryHtml(collectEditorPayload(), true);
  }
}

function renderManageTable() {
  const q = ($("manage-search").value || "").toLowerCase().trim();
  const rows = state.entries.filter(
    (e) =>
      !q ||
      e.headword.toLowerCase().includes(q) ||
      (e.pos || "").toLowerCase().includes(q) ||
      (e.short_gloss || "").toLowerCase().includes(q)
  );

  $("manage-entries-tbody").innerHTML = rows
    .map(
      (e) => `
    <tr>
      <td class="font-gentium"><strong>${escapeHtml(e.headword)}</strong></td>
      <td class="font-gentium">${escapeHtml(e.ipa || "")}</td>
      <td>${escapeHtml(e.pos || "")}</td>
      <td class="font-gentium">${escapeHtml(e.short_gloss || e.senses?.[0]?.definition || "")}</td>
      <td>
        ${
          canEditEntries()
            ? `<button type="button" class="link-btn" data-edit-id="${escapeHtml(e.id)}">Edit</button>`
            : `<button type="button" class="link-btn" data-view-id="${escapeHtml(e.id)}">View</button>`
        }
      </td>
    </tr>
  `
    )
    .join("");

  $("manage-entries-tbody").querySelectorAll("[data-edit-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const entry = state.entries.find((e) => e.id === btn.dataset.editId);
      if (entry) {
        switchStudioTab("editor");
        loadEntryIntoEditor(entry);
      }
    });
  });

  $("manage-entries-tbody").querySelectorAll("[data-view-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeModal("modal-manage");
      selectEntry(btn.dataset.viewId);
    });
  });
}

function loadEntryIntoEditor(entry = null) {
  state.editingId = entry?.id || null;
  $("entry-id").value = entry?.id || "";
  $("ed-headword").value = entry?.headword || "";
  $("ed-pos").value = entry?.pos || "";
  $("ed-ipa").value = entry?.ipa || "";
  $("ed-phonemic").value = entry?.phonemic || "";
  $("ed-phonetic").value = entry?.phonetic || "";
  $("ed-gloss").value = entry?.short_gloss || "";
  $("ed-tags").value = (entry?.tags || []).join(", ");
  $("ed-dialect").value = entry?.dialect || "";
  $("ed-published").checked = entry ? entry.is_published !== false : true;
  $("ed-gender").value = entry?.gender || "";
  $("ed-gram-notes").value = entry?.grammatical_notes || "";
  $("ed-morphology").value = entry?.morphology || "";
  $("ed-roots").value = (entry?.roots_affixes || []).join(", ");
  $("ed-etymology").value = entry?.etymology || "";
  $("ed-derived").value = (entry?.derivations || []).join(", ");
  $("ed-synonyms").value = (entry?.synonyms || []).join(", ");
  $("ed-antonyms").value = (entry?.antonyms || []).join(", ");
  $("ed-related").value = (entry?.related || []).join(", ");
  $("ed-usage").value = entry?.usage_notes || "";
  $("ed-notes").value = entry?.linguistic_notes || "";

  state.draftSenses = entry?.senses?.length
    ? JSON.parse(JSON.stringify(entry.senses))
    : [{ definition: "", register: "", examples: [{ sentence: "", gloss: "", translation: "" }] }];
  state.draftForms = entry?.inflections?.length
    ? JSON.parse(JSON.stringify(entry.inflections))
    : [];

  renderDraftSenses();
  renderDraftForms();

  $("btn-delete-entry").classList.toggle("hidden", !state.editingId || !canEditEntries());
  $("btn-save-entry").disabled = !canEditEntries();
  switchEditorSection("core");
}

function renderDraftSenses() {
  const wrap = $("senses-list");
  wrap.innerHTML = state.draftSenses
    .map(
      (s, i) => `
    <div class="dynamic-card" data-sense-idx="${i}">
      <div class="section-head-row" style="margin:0">
        <strong>Sense ${i + 1}</strong>
        <button type="button" class="link-btn" data-remove-sense="${i}">Remove</button>
      </div>
      <label class="field">
        <span>Definition *</span>
        <textarea class="font-gentium" rows="2" data-sense-field="definition" data-idx="${i}">${escapeHtml(s.definition)}</textarea>
      </label>
      <label class="field">
        <span>Register / Domain (optional)</span>
        <input type="text" data-sense-field="register" data-idx="${i}" value="${escapeHtml(s.register || "")}" placeholder="e.g. poetic, archaic, figurative" />
      </label>
      ${(s.examples || [])
        .map(
          (ex, j) => `
        <div class="grid-2" style="padding-top:6px;border-top:1px solid var(--divider)">
          <label class="field full-span">
            <span>Example Sentence ${j + 1}</span>
            <input class="font-gentium" type="text" data-ex-field="sentence" data-s="${i}" data-e="${j}" value="${escapeHtml(ex.sentence || "")}" />
          </label>
          <label class="field">
            <span>Gloss (optional)</span>
            <input type="text" data-ex-field="gloss" data-s="${i}" data-e="${j}" value="${escapeHtml(ex.gloss || "")}" />
          </label>
          <label class="field">
            <span>English Translation</span>
            <input class="font-gentium" type="text" data-ex-field="translation" data-s="${i}" data-e="${j}" value="${escapeHtml(ex.translation || "")}" />
          </label>
        </div>
      `
        )
        .join("")}
      <div class="btn-row">
        <button type="button" class="link-btn" data-add-ex="${i}">+ Add Example</button>
      </div>
    </div>
  `
    )
    .join("");

  wrap.querySelectorAll("[data-sense-field]").forEach((el) => {
    el.addEventListener("input", () => {
      state.draftSenses[Number(el.dataset.idx)][el.dataset.senseField] = el.value;
    });
  });

  wrap.querySelectorAll("[data-ex-field]").forEach((el) => {
    el.addEventListener("input", () => {
      const s = Number(el.dataset.s);
      const e = Number(el.dataset.e);
      state.draftSenses[s].examples[e][el.dataset.exField] = el.value;
    });
  });

  wrap.querySelectorAll("[data-add-ex]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const s = Number(btn.dataset.addEx);
      if (!state.draftSenses[s].examples) state.draftSenses[s].examples = [];
      state.draftSenses[s].examples.push({ sentence: "", gloss: "", translation: "" });
      renderDraftSenses();
    });
  });

  wrap.querySelectorAll("[data-remove-sense]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.draftSenses.splice(Number(btn.dataset.removeSense), 1);
      renderDraftSenses();
    });
  });
}

function renderDraftForms() {
  const wrap = $("forms-list");
  wrap.innerHTML = state.draftForms
    .map(
      (f, i) => `
    <div class="dynamic-card">
      <div class="grid-2">
        <label class="field">
          <span>Category / Slot</span>
          <input type="text" data-form-field="label" data-idx="${i}" value="${escapeHtml(f.label || "")}" placeholder="e.g. Nominative sg., 1sg. past" />
        </label>
        <label class="field">
          <span>Form</span>
          <input class="font-gentium" type="text" data-form-field="form" data-idx="${i}" value="${escapeHtml(f.form || "")}" placeholder="e.g. kálenor" />
        </label>
      </div>
      <div class="btn-row">
        <button type="button" class="link-btn" data-remove-form="${i}">Remove</button>
      </div>
    </div>
  `
    )
    .join("");

  wrap.querySelectorAll("[data-form-field]").forEach((el) => {
    el.addEventListener("input", () => {
      state.draftForms[Number(el.dataset.idx)][el.dataset.formField] = el.value;
    });
  });

  wrap.querySelectorAll("[data-remove-form]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.draftForms.splice(Number(btn.dataset.removeForm), 1);
      renderDraftForms();
    });
  });
}

function collectEditorPayload() {
  const cleanSenses = state.draftSenses
    .map((s) => ({
      definition: normalizeText(s.definition).trim(),
      register: normalizeText(s.register).trim(),
      examples: (s.examples || []).filter((ex) => ex.sentence?.trim() || ex.translation?.trim()),
    }))
    .filter((s) => s.definition);

  const cleanForms = state.draftForms
    .map((f) => ({ label: normalizeText(f.label).trim(), form: normalizeText(f.form).trim() }))
    .filter((f) => f.label && f.form);

  return {
    headword: normalizeText($("ed-headword").value).trim(),
    pos: normalizeText($("ed-pos").value).trim(),
    ipa: normalizeText($("ed-ipa").value).trim(),
    phonemic: normalizeText($("ed-phonemic").value).trim(),
    phonetic: normalizeText($("ed-phonetic").value).trim(),
    short_gloss: normalizeText($("ed-gloss").value).trim(),
    tags: splitCsvList($("ed-tags").value),
    dialect: normalizeText($("ed-dialect").value).trim(),
    is_published: $("ed-published").checked,
    gender: normalizeText($("ed-gender").value).trim(),
    grammatical_notes: normalizeText($("ed-gram-notes").value).trim(),
    morphology: normalizeText($("ed-morphology").value).trim(),
    roots_affixes: splitCsvList($("ed-roots").value),
    etymology: normalizeText($("ed-etymology").value).trim(),
    derivations: splitCsvList($("ed-derived").value),
    synonyms: splitCsvList($("ed-synonyms").value),
    antonyms: splitCsvList($("ed-antonyms").value),
    related: splitCsvList($("ed-related").value),
    usage_notes: normalizeText($("ed-usage").value).trim(),
    linguistic_notes: normalizeText($("ed-notes").value).trim(),
    senses: cleanSenses,
    inflections: cleanForms,
  };
}

async function saveEntry(ev) {
  ev.preventDefault();
  if (!canEditEntries() || !supabase) return;

  const payload = collectEditorPayload();
  if (!payload.headword || !payload.pos) {
    showToast("Headword and part of speech are required.");
    return;
  }

  payload.updated_by = state.user?.id || null;
  let result;

  if (state.editingId) {
    result = await supabase.from("entries").update(payload).eq("id", state.editingId).select().single();
  } else {
    payload.created_by = state.user?.id || null;
    result = await supabase.from("entries").insert(payload).select().single();
  }

  if (result.error) {
    showToast(`Save failed: ${result.error.message}`);
    return;
  }

  await loadEntries();
  state.selectedId = result.data.id;
  renderAll();
  renderManageTable();
  switchStudioTab("entries");
  showToast(state.editingId ? "Entry updated" : "Entry created");
}

async function deleteCurrentEditingEntry() {
  if (!state.editingId || !canEditEntries() || !supabase) return;
  const target = state.entries.find((e) => e.id === state.editingId);
  const ok = await confirmAction("Delete Entry", `Permanently delete “${target?.headword || "this entry"}”?`);
  if (!ok) return;

  const { error } = await supabase.from("entries").delete().eq("id", state.editingId);
  if (error) {
    showToast(`Delete failed: ${error.message}`);
    return;
  }

  await loadEntries();
  renderAll();
  renderManageTable();
  switchStudioTab("entries");
  showToast("Entry deleted");
}

// ---- Collaborators ----
async function loadCollaborators() {
  if (!supabase || !canOpenStudio()) return;
  const { data, error } = await supabase
    .from("dictionary_members")
    .select("id, user_id, email, role, status, created_at")
    .order("created_at", { ascending: true });

  if (error) {
    $("collaborators-tbody").innerHTML = `<tr><td colspan="5" class="muted-text">${escapeHtml(error.message)}</td></tr>`;
    return;
  }

  state.collaborators = data || [];
  $("collaborators-tbody").innerHTML = state.collaborators
    .map((c) => {
      const canManageRow = isOwner() && c.role !== "owner";
      return `
      <tr>
        <td>${escapeHtml(c.email)}</td>
        <td>
          ${
            canManageRow
              ? `<select class="glass-select" data-role-member="${escapeHtml(c.id)}">
                  <option value="editor"${c.role === "editor" ? " selected" : ""}>editor</option>
                  <option value="viewer"${c.role === "viewer" ? " selected" : ""}>viewer</option>
                </select>`
              : `<span class="badge">${escapeHtml(c.role)}</span>`
          }
        </td>
        <td>${escapeHtml(c.status)}</td>
        <td>${new Date(c.created_at).toLocaleDateString()}</td>
        <td>
          ${
            canManageRow
              ? `<button type="button" class="link-btn" data-remove-member="${escapeHtml(c.id)}" style="color:var(--danger)">Revoke</button>`
              : "—"
          }
        </td>
      </tr>
    `;
    })
    .join("");

  $("collaborators-tbody").querySelectorAll("[data-role-member]").forEach((sel) => {
    sel.addEventListener("change", async () => {
      const { error: err } = await supabase.from("dictionary_members").update({ role: sel.value }).eq("id", sel.dataset.roleMember);
      if (err) showToast(`Role update failed: ${err.message}`);
      else showToast("Collaborator role updated");
      await loadCollaborators();
    });
  });

  $("collaborators-tbody").querySelectorAll("[data-remove-member]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const ok = await confirmAction("Revoke Access", "Remove this collaborator from the dictionary?");
      if (!ok) return;
      const { error: err } = await supabase.from("dictionary_members").delete().eq("id", btn.dataset.removeMember);
      if (err) showToast(`Revoke failed: ${err.message}`);
      else showToast("Collaborator removed");
      await loadCollaborators();
    });
  });
}

async function inviteCollaborator(ev) {
  ev.preventDefault();
  if (!isOwner() || !supabase) return;

  const email = $("invite-email").value.trim().toLowerCase();
  const role = $("invite-role").value;
  if (!email) return;

  const redirectTo = cfg.siteUrl || `${window.location.origin}${window.location.pathname}`;
  const { data, error } = await supabase.functions.invoke("invite-collaborator", {
    body: { email, role, redirectTo },
  });

  if (error) {
    showToast(`Invitation failed: ${error.message}`);
    return;
  }

  $("invite-email").value = "";
  showToast(data?.message || `Invitation sent to ${email}`);
  await loadCollaborators();
}

// ---- Settings ----
function loadSettingsForm() {
  $("set-title").value = state.settings.dictionary_title || "";
  $("set-subtitle").value = state.settings.dictionary_subtitle || "";
  $("set-public").checked = state.settings.is_public !== false;
}

async function saveSettings(ev) {
  ev.preventDefault();
  if (!isOwner() || !supabase) return;

  const next = {
    dictionary_title: normalizeText($("set-title").value).trim() || "Conlang Dictionary",
    dictionary_subtitle: normalizeText($("set-subtitle").value).trim(),
    is_public: $("set-public").checked,
  };

  const { error } = await supabase.from("dictionary_settings").update(next).eq("id", 1);
  if (error) {
    showToast(`Settings update failed: ${error.message}`);
    return;
  }

  state.settings = next;
  updateBranding();
  showToast("Dictionary settings saved");
}

// ---- Import / Export ----
function exportJson() {
  const payload = {
    exported_at: new Date().toISOString(),
    dictionary_title: state.settings.dictionary_title,
    entries: state.entries,
  };
  downloadFile("conlang-dictionary-backup.json", JSON.stringify(payload, null, 2), "application/json;charset=utf-8");
  showToast("JSON backup downloaded");
}

function exportCsv() {
  const headers = ["headword", "ipa", "phonemic", "phonetic", "pos", "gender", "short_gloss", "definitions", "morphology", "etymology", "dialect", "tags", "synonyms", "antonyms", "related"];
  const lines = [headers.map(csvCell).join(",")];
  state.entries.forEach((e) => {
    const defs = (e.senses || []).map((s) => s.definition).join(" | ");
    lines.push(
      [
        e.headword,
        e.ipa,
        e.phonemic,
        e.phonetic,
        e.pos,
        e.gender,
        e.short_gloss,
        defs,
        e.morphology,
        e.etymology,
        e.dialect,
        (e.tags || []).join("; "),
        (e.synonyms || []).join("; "),
        (e.antonyms || []).join("; "),
        (e.related || []).join("; "),
      ]
        .map(csvCell)
        .join(",")
    );
  });
  // Prepend UTF-8 BOM so Excel preserves IPA & diacritics accurately
  downloadFile("conlang-dictionary.csv", "\uFEFF" + lines.join("\r\n"), "text/csv;charset=utf-8");
  showToast("CSV exported with UTF-8 BOM");
}

function handleImportFile(ev) {
  const file = ev.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const log = $("import-validation-log");
    try {
      const parsed = JSON.parse(String(reader.result));
      const arr = Array.isArray(parsed) ? parsed : parsed.entries;
      if (!Array.isArray(arr)) throw new Error("Expected a JSON array or an object with an `entries` array.");

      const valid = [];
      let skipped = 0;
      arr.forEach((item) => {
        if (item && typeof item.headword === "string" && item.headword.trim() && typeof item.pos === "string" && item.pos.trim()) {
          valid.push({
            headword: normalizeText(item.headword).trim(),
            pos: normalizeText(item.pos).trim(),
            ipa: normalizeText(item.ipa || "").trim(),
            phonemic: normalizeText(item.phonemic || "").trim(),
            phonetic: normalizeText(item.phonetic || "").trim(),
            short_gloss: normalizeText(item.short_gloss || "").trim(),
            gender: normalizeText(item.gender || "").trim(),
            grammatical_notes: normalizeText(item.grammatical_notes || "").trim(),
            morphology: normalizeText(item.morphology || "").trim(),
            roots_affixes: Array.isArray(item.roots_affixes) ? item.roots_affixes : [],
            etymology: normalizeText(item.etymology || "").trim(),
            derivations: Array.isArray(item.derivations) ? item.derivations : [],
            senses: Array.isArray(item.senses) ? item.senses : [],
            inflections: Array.isArray(item.inflections) ? item.inflections : [],
            synonyms: Array.isArray(item.synonyms) ? item.synonyms : [],
            antonyms: Array.isArray(item.antonyms) ? item.antonyms : [],
            related: Array.isArray(item.related) ? item.related : [],
            tags: Array.isArray(item.tags) ? item.tags : [],
            dialect: normalizeText(item.dialect || "").trim(),
            usage_notes: normalizeText(item.usage_notes || "").trim(),
            linguistic_notes: normalizeText(item.linguistic_notes || "").trim(),
            is_published: item.is_published !== false,
          });
        } else {
          skipped++;
        }
      });

      state.pendingImport = valid;
      log.textContent = `Validated ${valid.length} entries (${skipped} skipped due to missing headword or pos).`;
      log.classList.remove("hidden");
      $("btn-import-merge").classList.toggle("hidden", !valid.length || !canEditEntries());
      $("btn-import-clear").classList.remove("hidden");
    } catch (err) {
      state.pendingImport = null;
      log.textContent = `Invalid JSON: ${err.message}`;
      log.classList.remove("hidden");
      $("btn-import-merge").classList.add("hidden");
      $("btn-import-clear").classList.remove("hidden");
    }
  };
  reader.readAsText(file, "utf-8");
}

async function runImportMerge() {
  if (!state.pendingImport?.length || !supabase || !canEditEntries()) return;
  const rows = state.pendingImport.map((r) => ({ ...r, created_by: state.user?.id || null, updated_by: state.user?.id || null }));
  const { error } = await supabase.from("entries").insert(rows);
  if (error) {
    showToast(`Import failed: ${error.message}`);
    return;
  }
  state.pendingImport = null;
  $("import-file-input").value = "";
  $("import-validation-log").classList.add("hidden");
  $("btn-import-merge").classList.add("hidden");
  $("btn-import-clear").classList.add("hidden");
  await loadEntries();
  renderAll();
  renderManageTable();
  showToast(`Imported ${rows.length} entries`);
}

// ---- Events ----
function bindEvents() {
  $("btn-theme-toggle").addEventListener("click", toggleTheme);
  $("btn-glass-toggle").addEventListener("click", toggleGlass);
  $("btn-toggle-sidebar").addEventListener("click", openMobileSidebar);
  $("btn-close-sidebar").addEventListener("click", closeMobileSidebar);
  $("sidebar-scrim").addEventListener("click", closeMobileSidebar);

  $("btn-random").addEventListener("click", () => {
    if (!state.entries.length) return;
    const pool = state.entries.filter((e) => e.id !== state.selectedId);
    const pick = (pool.length ? pool : state.entries)[Math.floor(Math.random() * (pool.length || state.entries.length))];
    selectEntry(pick.id);
  });

  $("btn-auth").addEventListener("click", () => openModal("modal-auth"));
  $("btn-manage").addEventListener("click", () => openStudio("entries"));

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });

  // Search
  const searchInput = $("search-input");
  searchInput.addEventListener("input", () => {
    state.searchQuery = searchInput.value;
    $("btn-clear-search").classList.toggle("hidden", !searchInput.value);
    renderWordList();
    renderSuggestions();
  });
  searchInput.addEventListener("focus", renderSuggestions);
  searchInput.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter") {
      recordSearchHistory(searchInput.value);
      $("search-suggestions").classList.add("hidden");
    } else if (ev.key === "Escape") {
      $("search-suggestions").classList.add("hidden");
    }
  });
  $("btn-clear-search").addEventListener("click", () => {
    searchInput.value = "";
    state.searchQuery = "";
    $("btn-clear-search").classList.add("hidden");
    renderWordList();
    $("search-suggestions").classList.add("hidden");
    searchInput.focus();
  });

  $("search-suggestions").addEventListener("click", (ev) => {
    const idBtn = ev.target.closest("[data-suggest-id]");
    const histBtn = ev.target.closest("[data-history]");
    if (idBtn) {
      recordSearchHistory(searchInput.value);
      selectEntry(idBtn.dataset.suggestId);
      $("search-suggestions").classList.add("hidden");
    } else if (histBtn) {
      searchInput.value = histBtn.dataset.history;
      state.searchQuery = searchInput.value;
      $("btn-clear-search").classList.remove("hidden");
      renderWordList();
      $("search-suggestions").classList.add("hidden");
    }
  });

  document.addEventListener("click", (ev) => {
    if (!ev.target.closest(".search-wrap")) {
      $("search-suggestions").classList.add("hidden");
    }
  });

  // Sidebar tabs, filters, alpha, list
  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeTab = btn.dataset.tab;
      document.querySelectorAll(".seg-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderWordList();
    });
  });

  $("filter-pos").addEventListener("change", (ev) => {
    state.activePos = ev.target.value;
    renderWordList();
  });
  $("filter-category").addEventListener("change", (ev) => {
    state.activeCategory = ev.target.value;
    renderWordList();
  });
  $("btn-reset-filters").addEventListener("click", () => {
    state.activeAlpha = "";
    state.activePos = "";
    state.activeCategory = "";
    state.searchQuery = "";
    $("search-input").value = "";
    $("btn-clear-search").classList.add("hidden");
    renderAll();
  });

  $("alpha-strip").addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-alpha]");
    if (!btn) return;
    state.activeAlpha = state.activeAlpha === btn.dataset.alpha ? "" : btn.dataset.alpha;
    renderAlphaStrip();
    renderWordList();
  });

  $("word-list").addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-entry-id]");
    if (btn) selectEntry(btn.dataset.entryId);
  });

  // Auth forms
  $("form-login").addEventListener("submit", async (ev) => {
    ev.preventDefault();
    if (!supabase) {
      showToast("Supabase is not configured yet. See README.md.");
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({
      email: $("login-email").value.trim(),
      password: $("login-password").value,
    });
    if (error) {
      showToast(error.message);
      return;
    }
    closeModal("modal-auth");
    showToast("Signed in");
  });

  $("btn-magic-link").addEventListener("click", async () => {
    if (!supabase) return showToast("Supabase is not configured yet.");
    const email = $("login-email").value.trim();
    if (!email) return showToast("Enter your email address first.");
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: cfg.siteUrl || `${window.location.origin}${window.location.pathname}` },
    });
    if (error) showToast(error.message);
    else showToast("Magic sign-in link sent to your email.");
  });

  $("form-set-password").addEventListener("submit", async (ev) => {
    ev.preventDefault();
    if (!supabase) return;
    const { error } = await supabase.auth.updateUser({ password: $("new-password-input").value });
    if (error) return showToast(error.message);
    state.isInviteFlow = false;
    $("form-set-password").classList.add("hidden");
    showToast("Password saved.");
  });

  $("btn-sign-out").addEventListener("click", async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    closeModal("modal-auth");
    showToast("Signed out");
  });

  // Studio tabs & actions
  document.querySelectorAll(".studio-tab").forEach((b) => {
    b.addEventListener("click", () => switchStudioTab(b.dataset.studioTab));
  });
  document.querySelectorAll(".subtab").forEach((b) => {
    b.addEventListener("click", () => switchEditorSection(b.dataset.editorSec));
  });
  $("manage-search").addEventListener("input", renderManageTable);
  $("btn-new-entry").addEventListener("click", () => {
    switchStudioTab("editor");
    loadEntryIntoEditor(null);
  });
  $("btn-add-sense").addEventListener("click", () => {
    state.draftSenses.push({ definition: "", register: "", examples: [{ sentence: "", gloss: "", translation: "" }] });
    renderDraftSenses();
  });
  $("btn-add-form").addEventListener("click", () => {
    state.draftForms.push({ label: "", form: "" });
    renderDraftForms();
  });
  $("btn-cancel-edit").addEventListener("click", () => switchStudioTab("entries"));
  $("btn-delete-entry").addEventListener("click", deleteCurrentEditingEntry);
  $("form-entry").addEventListener("submit", saveEntry);
  $("form-invite-collab").addEventListener("submit", inviteCollaborator);
  $("form-settings").addEventListener("submit", saveSettings);

  $("btn-export-json").addEventListener("click", exportJson);
  $("btn-export-csv").addEventListener("click", exportCsv);
  $("import-file-input").addEventListener("change", handleImportFile);
  $("btn-import-merge").addEventListener("click", runImportMerge);
  $("btn-import-clear").addEventListener("click", () => {
    state.pendingImport = null;
    $("import-file-input").value = "";
    $("import-validation-log").classList.add("hidden");
    $("btn-import-merge").classList.add("hidden");
    $("btn-import-clear").classList.add("hidden");
  });
}

bootstrap();
