(function () {
  var el = function (tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };

  var skillRoot = document.getElementById("skill-list");
  Object.keys(SKILLS).forEach(function (group) {
    var box = el("div", "skill-group");
    box.appendChild(el("h3", "", group));
    var ul = el("ul", "tags");
    SKILLS[group].forEach(function (s) { ul.appendChild(el("li", "", s)); });
    box.appendChild(ul);
    skillRoot.appendChild(box);
  });

  var projRoot = document.getElementById("project-list");
  PROJECTS.forEach(function (p) {
    var d = el("details", "project");
    var s = el("summary");
    var title = el("span", "p-title");
    title.appendChild(el("strong", "", p.name));
    title.appendChild(el("span", "p-sub", p.subtitle));
    s.appendChild(title);
    s.appendChild(el("span", "status " + p.status.toLowerCase().replace(/\s+/g, "-"), p.status));
    d.appendChild(s);

    var body = el("div", "p-body");
    body.appendChild(el("p", "p-overview", p.overview));
    body.appendChild(el("p", "p-type", p.type));
    var ul = el("ul");
    p.features.forEach(function (f) { ul.appendChild(el("li", "", f)); });
    body.appendChild(ul);
    var tags = el("ul", "tags");
    p.stack.forEach(function (t) { tags.appendChild(el("li", "", t)); });
    body.appendChild(tags);
    if (p.links && p.links.length) {
      var links = el("p", "p-links");
      p.links.forEach(function (l) {
        var a = el("a", "", l.label);
        a.href = l.url; a.rel = "noopener";
        links.appendChild(a);
      });
      body.appendChild(links);
    }
    d.appendChild(body);
    projRoot.appendChild(d);
  });

  var btn = document.getElementById("theme");
  var root = document.documentElement;
  function sync() {
    var dark = root.dataset.theme === "dark";
    btn.textContent = dark ? "Light" : "Dark";
    btn.setAttribute("aria-label", "Switch to " + (dark ? "light" : "dark") + " theme");
  }
  btn.addEventListener("click", function () {
    var next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
    sync();
  });
  sync();
  document.getElementById("year").textContent = new Date().getFullYear();
})();
