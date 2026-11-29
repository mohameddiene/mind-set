/* Mind-Set — administration des livres PDF.
   Sécurité : la vérification d'admin et les droits d'écriture sont appliqués CÔTÉ SERVEUR (Supabase : fonction is_admin() + RLS).
   Ce fichier n'est qu'une interface ; masquer ou modifier cette page ne donne aucun droit. */
(function () {
  "use strict";
  var cfg = window.MINDSET_CONFIG || {};
  var $ = function (id) { return document.getElementById(id); };
  var VIEWS = ["viewSetup", "viewLogin", "viewReset", "viewDenied", "viewAdmin"];
  function show(id) { VIEWS.forEach(function (v) { $(v).hidden = v !== id; }); }
  function say(el, text, kind) { el.textContent = text; el.className = "msg" + (kind ? " " + kind : ""); }
  if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY || !window.supabase) { show("viewSetup"); return; }

  var sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
  var BASE = cfg.SUPABASE_URL.replace(/\/$/, "") + "/storage/v1/object/public/library/";
  var recovery = /type=recovery/.test(location.hash);

  function friendly(err) {
    var m = (err && err.message) || "Erreur inconnue";
    if (/Invalid login credentials/i.test(m)) return "Email ou mot de passe incorrect.";
    if (/Email not confirmed/i.test(m)) return "Cet email n'est pas confirmé dans Supabase.";
    if (/row-level security|permission denied|not authorized/i.test(m)) return "Action refusée : ce compte n'est pas administrateur.";
    if (/Failed to fetch|NetworkError/i.test(m)) return "Pas de connexion Internet.";
    return m;
  }

  async function start() {
    var s = (await sb.auth.getSession()).data.session;
    if (!s) { show("viewLogin"); return; }
    var r = await sb.rpc("is_admin");
    if (r.error || r.data !== true) { show("viewDenied"); return; }
    $("adminEmail").textContent = s.user.email;
    show("viewAdmin");
    loadList();
  }

  sb.auth.onAuthStateChange(function (event) { if (event === "PASSWORD_RECOVERY") show("viewReset"); });

  $("loginForm").addEventListener("submit", async function (e) {
    e.preventDefault(); var b = $("loginBtn"); b.disabled = true; say($("loginMsg"), "Connexion…");
    var r = await sb.auth.signInWithPassword({ email: $("email").value.trim(), password: $("password").value });
    b.disabled = false; $("password").value = "";
    if (r.error) { say($("loginMsg"), friendly(r.error), "err"); return; }
    say($("loginMsg"), ""); start();
  });
  $("forgotBtn").addEventListener("click", async function () {
    var em = $("email").value.trim();
    if (!em) { say($("loginMsg"), "Écris d'abord ton adresse email ci-dessus.", "err"); return; }
    var r = await sb.auth.resetPasswordForEmail(em, { redirectTo: location.origin + location.pathname });
    say($("loginMsg"), r.error ? friendly(r.error) : "Si cette adresse existe, un email de réinitialisation vient d'être envoyé.", r.error ? "err" : "ok");
  });
  $("resetForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    var r = await sb.auth.updateUser({ password: $("newPassword").value });
    if (r.error) { say($("resetMsg"), friendly(r.error), "err"); return; }
    history.replaceState(null, "", location.pathname); start();
  });
  function out() { sb.auth.signOut().then(function () { show("viewLogin"); }); }
  $("logoutBtn").addEventListener("click", out); $("deniedOut").addEventListener("click", out);

  function ext(file) { return file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg"; }

  $("bookForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    var msg = $("bookMsg"), btn = $("saveBtn");
    var title = $("title").value.trim(), pdf = $("pdf").files[0], cover = $("cover").files[0];
    if (title.length < 3) return say(msg, "Le titre doit contenir au moins 3 caractères.", "err");
    if (!pdf) return say(msg, "Choisis le fichier PDF.", "err");
    if (pdf.type !== "application/pdf") return say(msg, "Le livre doit être un fichier PDF.", "err");
    if (pdf.size > 50 * 1024 * 1024) return say(msg, "Le PDF dépasse 50 Mo.", "err");
    if (cover && (!/^image\/(png|jpeg|webp)$/.test(cover.type) || cover.size > 5 * 1024 * 1024)) return say(msg, "La couverture doit être une image PNG, JPG ou WebP de 5 Mo maximum.", "err");
    btn.disabled = true; say(msg, "Envoi du PDF en cours… ne ferme pas la page.");
    var id = crypto.randomUUID(), pdfPath = "pdf/" + id + ".pdf", coverPath = cover ? "covers/" + id + "." + ext(cover) : null, up = [];
    try {
      var r = await sb.storage.from("library").upload(pdfPath, pdf, { contentType: "application/pdf", upsert: false });
      if (r.error) throw r.error; up.push(pdfPath);
      if (cover) { r = await sb.storage.from("library").upload(coverPath, cover, { contentType: cover.type, upsert: false }); if (r.error) throw r.error; up.push(coverPath); }
      r = await sb.from("library_books").insert({ id: id, title: title, author: $("author").value.trim() || "Mind-Set", category: $("category").value.trim() || "Bibliothèque", description: $("description").value.trim(), pdf_path: pdfPath, cover_path: coverPath, published: $("published").checked });
      if (r.error) throw r.error;
      say(msg, "Livre ajouté ✓", "ok"); $("bookForm").reset(); $("author").value = "Mind-Set"; $("category").value = "Développement personnel"; $("published").checked = true;
      loadList();
    } catch (err) {
      if (up.length) await sb.storage.from("library").remove(up);
      say(msg, friendly(err), "err");
    }
    btn.disabled = false;
  });

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }

  async function loadList() {
    var box = $("list"), r = await sb.from("library_books").select("*").order("created_at", { ascending: false });
    box.textContent = "";
    if (r.error) { box.appendChild(el("p", "msg err", friendly(r.error))); return; }
    if (!r.data.length) { box.appendChild(el("p", "hint", "Aucun livre ajouté pour l'instant.")); return; }
    r.data.forEach(function (b) {
      var row = el("div", "item"), th = el("div", "thumb");
      if (b.cover_path) { var im = document.createElement("img"); im.alt = ""; im.src = BASE + b.cover_path; th.appendChild(im); }
      var info = el("div", "info"), t = el("b", null, b.title); t.appendChild(el("span", "tag " + (b.published ? "on" : "off"), b.published ? "Publié" : "Masqué"));
      info.appendChild(t); info.appendChild(el("span", null, (b.author || "") + " · " + (b.category || "")));
      var act = el("div", "actions"), open = el("a", "btn ghost", "PDF"); open.href = BASE + b.pdf_path; open.target = "_blank"; open.rel = "noopener";
      var tg = el("button", "ghost", b.published ? "Masquer" : "Publier");
      tg.onclick = async function () { var u = await sb.from("library_books").update({ published: !b.published }).eq("id", b.id); if (u.error) alert(friendly(u.error)); loadList(); };
      var del = el("button", "danger", "Supprimer");
      del.onclick = async function () {
        if (!confirm("Supprimer définitivement « " + b.title + " » ? Cette action est irréversible.")) return;
        var files = [b.pdf_path]; if (b.cover_path) files.push(b.cover_path);
        var d = await sb.from("library_books").delete().eq("id", b.id);
        if (d.error) { alert(friendly(d.error)); return; }
        await sb.storage.from("library").remove(files); loadList();
      };
      act.appendChild(open); act.appendChild(tg); act.appendChild(del);
      row.appendChild(th); row.appendChild(info); row.appendChild(act); box.appendChild(row);
    });
  }

  if (recovery) show("viewReset"); else start();
})();
