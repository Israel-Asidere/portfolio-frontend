/* Renders the project lists and project pages from projects.js. No build step needed. */
(function () {
  "use strict";

  var projects = window.PROJECTS || [];
  var page = document.body.getAttribute("data-page");

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function projectUrl(p) {
    return "/projects/" + p.slug + "/";
  }

  function allTech(p) {
    return p.tech.reduce(function (list, g) { return list.concat(g.items); }, []);
  }

  function chips(items) {
    return '<ul class="chips">' + items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>";
  }

  /* Images that don't exist yet become a grey box showing the file name to add. */
  function img(src, alt, cls) {
    return '<img class="' + cls + '" src="' + esc(src) + '" alt="' + esc(alt) +
      '" loading="lazy" data-src-label="' + esc(src) + '">';
  }

  function watchImages(root) {
    root.querySelectorAll("img[data-src-label]").forEach(function (image) {
      function swap() {
        var box = document.createElement("div");
        box.className = "missing";
        box.setAttribute("role", "img");
        box.setAttribute("aria-label", image.alt || "Screenshot to come");
        box.innerHTML = "<span>Add screenshot<br><code>" + esc(image.getAttribute("data-src-label")) + "</code></span>";
        image.replaceWith(box);
      }
      if (image.complete && image.naturalWidth === 0) swap();
      else image.addEventListener("error", swap, { once: true });
    });
  }

  /* ---------- Home: simple list ---------- */
  function renderIndex() {
    var list = document.getElementById("project-index");
    if (!list) return;
    list.innerHTML = projects.filter(function (p) { return p.featured; }).map(function (p) {
      return (
        '<li><a href="' + projectUrl(p) + '">' +
          "<span><span class=\"list-title\">" + esc(p.title) + "</span>" +
          '<span class="list-sub">' + esc(p.summary) + "</span></span>" +
          '<span class="list-meta">' + esc(p.kind) + ", " + esc(p.year) + "</span>" +
        "</a></li>"
      );
    }).join("");
  }

  /* ---------- Projects page: rows with a thumbnail ---------- */
  function renderGrid() {
    var grid = document.getElementById("project-grid");
    if (!grid) return;
    grid.innerHTML = projects.map(function (p) {
      return (
        '<li><a class="card" href="' + projectUrl(p) + '">' +
          '<div class="card-media card-media--' + esc(p.shotLayout) + '">' + img(p.cover, p.title + " preview", "card-img") + "</div>" +
          "<div>" +
            '<h2 class="card-title">' + esc(p.title) + "</h2>" +
            '<p class="card-sub">' + esc(p.summary) + "</p>" +
            chips(allTech(p)) +
          "</div>" +
        "</a></li>"
      );
    }).join("");
    watchImages(grid);
  }

  /* ---------- Single project page ---------- */
  function currentSlug() {
    var parts = window.location.pathname.split("/").filter(Boolean);
    var i = parts.indexOf("projects");
    return i > -1 ? parts[i + 1] : null;
  }

  function renderProject() {
    var root = document.getElementById("project");
    if (!root) return;

    var slug = currentSlug();
    var index = projects.findIndex(function (p) { return p.slug === slug; });
    var p = projects[index];

    if (!p) {
      root.innerHTML = '<section class="intro intro--page"><h1>Project not found</h1>' +
        '<p>There is no project at this address. <a href="/projects/">See all projects</a>.</p></section>';
      return;
    }

    document.title = p.title + " | Israel Asidere";
    var next = projects[(index + 1) % projects.length];

    var links = (p.links || []).map(function (l) {
      return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>";
    }).join("");

    root.innerHTML =
      '<a class="back" href="/projects/">All projects</a>' +
      '<header class="project-head">' +
        "<h1>" + esc(p.title) + "</h1>" +
        '<p class="summary">' + esc(p.summary) + "</p>" +
        '<p class="facts">' + esc(p.kind) + " / " + esc(p.year) + " / " + esc(p.role) + "</p>" +
        (links ? '<div class="project-links">' + links + "</div>" : "") +
      "</header>" +

      '<div class="cover cover--' + esc(p.shotLayout) + '">' + img(p.cover, p.title + " cover", "cover-img") + "</div>" +

      '<div class="prose project-body">' +
        "<h2>About</h2>" +
        p.overview.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") +

        "<h2>Features</h2>" +
        '<ul class="bullets">' + p.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +

        "<h2>Built with</h2>" +
        p.tech.map(function (g) {
          return '<div class="stack-group"><h3>' + esc(g.group) + "</h3>" + chips(g.items) + "</div>";
        }).join("") +

        (p.shots && p.shots.length
          ? "<h2>Screenshots</h2>" +
            '<ul class="shot-grid shot-grid--' + esc(p.shotLayout) + '">' +
              p.shots.map(function (s, i) {
                return '<li><button class="shot" type="button" data-shot="' + i + '" aria-label="Open screenshot: ' + esc(s.caption) + '">' +
                  img(s.src, s.caption, "shot-img") + "</button>" +
                  '<p class="shot-caption">' + esc(s.caption) + "</p></li>";
              }).join("") +
            "</ul>"
          : "") +
      "</div>" +

      (next && next !== p
        ? '<nav class="next" aria-label="Next project"><a href="' + projectUrl(next) + '">' +
            '<span class="muted">Next project</span><span>' + esc(next.title) + "</span></a></nav>"
        : "");

    watchImages(root);
    setupLightbox(root, p);
  }

  /* Click a screenshot to view it larger. Arrow keys move between shots, Esc closes. */
  function setupLightbox(root, p) {
    var dialog = document.getElementById("lightbox");
    if (!dialog || typeof dialog.showModal !== "function") return;
    var imgEl = dialog.querySelector("img");
    var cap = dialog.querySelector("figcaption");
    var pos = 0;

    function show(i) {
      pos = (i + p.shots.length) % p.shots.length;
      imgEl.src = p.shots[pos].src;
      imgEl.alt = p.shots[pos].caption;
      cap.textContent = p.shots[pos].caption + " (" + (pos + 1) + " of " + p.shots.length + ")";
    }

    root.querySelectorAll("[data-shot]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.querySelector(".missing")) return;
        show(Number(btn.getAttribute("data-shot")));
        dialog.showModal();
      });
    });

    dialog.querySelector("[data-close]").addEventListener("click", function () { dialog.close(); });
    dialog.querySelector("[data-prev]").addEventListener("click", function () { show(pos - 1); });
    dialog.querySelector("[data-next]").addEventListener("click", function () { show(pos + 1); });
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(pos - 1);
      if (e.key === "ArrowRight") show(pos + 1);
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  if (page === "home") renderIndex();
  if (page === "projects") renderGrid();
  if (page === "project") renderProject();
})();
