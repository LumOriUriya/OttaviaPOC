// Ottavia admin: Google sign-in (LumOriUriya only), dishes CRUD, reservations list.
(function () {
  const ADMIN_EMAIL = "lumoriuriya@gmail.com";
  const sb = window.supabase.createClient(window.DB.url, window.DB.key);
  const db = () => sb.schema(window.DB.schema);
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const L = [["he", "עברית", "rtl"], ["en", "English", "ltr"], ["ru", "Русский", "ltr"], ["ar", "العربية", "rtl"]];
  const J = ["name", "line", "ingredients"];
  let dishes = [], editing = null;

  function toast(t) { const el = $("toast"); el.textContent = t; el.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), 2200); }

  async function route() {
    const { data } = await sb.auth.getSession();
    const email = data.session?.user?.email?.toLowerCase();
    if (email && email !== ADMIN_EMAIL) { await sb.auth.signOut(); $("loginMsg").textContent = `${email} לא מורשה לניהול האתר.`; return route(); }
    $("loginView").hidden = !!email; $("appView").hidden = !email;
    if (email) { loadDishes(); loadRes(); }
  }
  $("googleBtn").onclick = async () => {
    const { error } = await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + location.pathname, queryParams: { login_hint: ADMIN_EMAIL, prompt: "select_account" } } });
    if (error) $("loginMsg").textContent = error.message;
  };
  $("logoutBtn").onclick = async () => { await sb.auth.signOut(); route(); };

  document.querySelector(".tabs").onclick = (e) => {
    const b = e.target.closest(".tab"); if (!b) return;
    document.querySelectorAll(".tab").forEach((t) => { t.classList.toggle("on", t === b); t.setAttribute("aria-pressed", t === b); });
    $("dishesView").hidden = b.dataset.tab !== "dishes"; $("resView").hidden = b.dataset.tab !== "res";
  };

  // ---------- dishes ----------
  async function loadDishes() {
    const { data, error } = await db().from("dishes").select("*").order("sort");
    if (error) { $("dishMsg").textContent = "הטבלה עוד לא קיימת: צריך להריץ את supabase/setup.sql ולהוסיף את ottavia ל-Exposed schemas."; dishes = []; render(); return; }
    dishes = data; $("dishMsg").textContent = `${dishes.length} מנות · ${dishes.filter((d) => d.available).length} מוצגות באתר`; render();
  }
  function render() {
    $("dishList").innerHTML = dishes.map((d) => `<button type="button" class="item${d.available ? "" : " off"}" data-slug="${esc(d.slug)}" aria-label="עריכת ${esc(d.name?.he || d.italian)}">
      <span class="sw" style="background:${esc(d.color)}"></span><b>${esc(d.name?.he || d.italian)}</b><span lang="it" dir="ltr">${esc(d.italian)}</span><span>₪${esc(d.price)}${d.available ? "" : " · מוסתר"}</span></button>`).join("");
  }
  $("dishList").onclick = (e) => { const it = e.target.closest(".item"); if (it) openEdit(dishes.find((d) => d.slug === it.dataset.slug)); };
  J.forEach((k) => { $("g_" + k).innerHTML = L.map(([l, n, dir]) => `<label>${n}<input id="f_${k}_${l}" dir="${dir}" lang="${l}" /></label>`).join(""); });
  function openEdit(d) {
    editing = d;
    ["italian", "price", "color", "sort"].forEach((k) => ($("f_" + k).value = d[k] ?? ""));
    J.forEach((k) => L.forEach(([l]) => ($(`f_${k}_${l}`).value = d[k]?.[l] || "")));
    document.querySelectorAll("input.alg").forEach((c) => (c.checked = (d.allergens || []).includes(c.value)));
    $("f_vegetarian").checked = !!d.vegetarian; $("f_available").checked = !!d.available;
    $("dlgMsg").textContent = ""; $("dlg").showModal();
  }
  $("cancelBtn").onclick = () => $("dlg").close();
  $("dishForm").onsubmit = async (e) => {
    e.preventDefault();
    const rec = { italian: $("f_italian").value.trim(), price: Math.round(+$("f_price").value || 0), color: $("f_color").value.trim(), sort: Math.round(+$("f_sort").value || 0),
      vegetarian: $("f_vegetarian").checked, allergens: [...document.querySelectorAll("input.alg:checked")].map((c) => c.value), available: $("f_available").checked, updated_at: new Date().toISOString() };
    J.forEach((k) => { rec[k] = {}; L.forEach(([l]) => { const v = $(`f_${k}_${l}`).value.trim(); if (v) rec[k][l] = v; }); });
    const { error } = await db().from("dishes").update(rec).eq("slug", editing.slug);
    if (error) { $("dlgMsg").textContent = error.message; return; }
    $("dlg").close(); toast("נשמר — מופיע באתר"); loadDishes();
  };

  // ---------- reservations ----------
  async function loadRes() {
    const { data, error } = await db().from("reservations").select("*").order("created_at", { ascending: false }).limit(300);
    if (error) { $("resMsg").textContent = "הטבלה עוד לא קיימת: צריך להריץ את supabase/setup.sql."; return; }
    $("resMsg").textContent = `${data.length} הזמנות`;
    const ST = { new: "חדשה", confirmed: "אושרה", cancelled: "בוטלה" };
    $("resBody").innerHTML = data.map((r) => `<tr><td>${esc(new Date(r.created_at).toLocaleString("he-IL"))}</td><td>${esc(r.name)}</td><td dir="ltr">${esc(r.email)}</td><td>${esc(r.date)}</td><td dir="ltr">${esc(r.time)}</td><td>${esc(r.party)}</td><td>${esc(r.note)}</td>
      <td><select data-id="${r.id}" aria-label="מצב ההזמנה של ${esc(r.name)}">${Object.entries(ST).map(([k, v]) => `<option value="${k}"${r.status === k ? " selected" : ""}>${v}</option>`).join("")}</select></td></tr>`).join("");
  }
  $("resBody").onchange = async (e) => {
    const s = e.target.closest("select"); if (!s) return;
    const { error } = await db().from("reservations").update({ status: s.value }).eq("id", +s.dataset.id);
    toast(error ? error.message : "עודכן");
  };

  sb.auth.onAuthStateChange(() => {});
  route();
})();
