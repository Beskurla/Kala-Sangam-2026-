/* competitions.js — React page listing every competition.
   All data comes from config.js > competitions. */
(function () {
  "use strict";

  var React = window.React;
  var ReactDOM = window.ReactDOM;
  var h = React.createElement;
  var useState = React.useState;
  var useEffect = React.useEffect;
  var useRef = React.useRef;

  var C = window.SITE_CONFIG || {};
  var X = C.competitions || {};
  var P = X.page || {};
  var cats = X.categories || [];
  var days = X.days || [];

  document.title = (P.title || "Competitions") + " – " + (C.venue && C.venue.name ? C.venue.name : "Talent Show 2026");

  function catById(id) {
    for (var i = 0; i < cats.length; i++) if (cats[i].id === id) return cats[i];
    return { id: id, label: "", icon: "★" };
  }

  // Logo: renders nothing if missing
  function Logo(props) {
    var L = C.logo || {};
    var failed = useState(false);
    if (!L.image || failed[0] || L[props.flag] === false) return null;
    return h("img", {
      src: L.image,
      alt: L.alt || "School logo",
      className: "site-logo " + (props.className || ""),
      draggable: false,
      onError: function () { failed[1](true); },
    });
  }

  function Reveal(props) {
    var ref = useRef(null);
    var st = useState(false);
    useEffect(function () {
      var el = ref.current;
      if (!el) return;
      if (!("IntersectionObserver" in window)) { st[1](true); return; }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { st[1](true); io.disconnect(); } });
      }, { threshold: 0.08 });
      io.observe(el);
      return function () { io.disconnect(); };
    }, []);
    return h("div", { ref: ref, className: "reveal" + (st[0] ? " in" : "") + (props.className ? " " + props.className : "") }, props.children);
  }

  function EventCard(props) {
    var e = props.event;
    var c = catById(e.category);
    return h(
      "article",
      { className: "ev-card cat-" + e.category },
      h("span", { className: "ev-num" }, props.index < 10 ? "0" + props.index : String(props.index)),
      h("span", { className: "ev-icon", "aria-hidden": "true" }, c.icon),
      h(
        "div",
        { className: "ev-body" },
        h("h3", { className: "ev-name" }, e.name),
        e.note ? h("p", { className: "ev-note" }, e.note) : null,
        h(
          "div",
          { className: "ev-tags" },
          h("span", { className: "tag tag-cat" }, c.label),
          e.std ? h("span", { className: "tag tag-std" }, e.std) : null
        )
      )
    );
  }

  function Competitions() {
    var d = useState(0);
    var dayIdx = d[0];
    var setDay = d[1];
    var f = useState("all");
    var filter = f[0];
    var setFilter = f[1];

    var day = days[dayIdx] || { events: [] };

    // Categories actually present on the selected day
    var present = {};
    day.events.forEach(function (e) { present[e.category] = true; });
    var visibleCats = cats.filter(function (c) { return present[c.id]; });

    // If the chosen filter isn't on this day, behave like "All"
    var activeFilter = filter !== "all" && !present[filter] ? "all" : filter;

    // Keep original numbering (1..n) even when filtering
    var shown = day.events
      .map(function (e, i) { return { e: e, n: i + 1 }; })
      .filter(function (x) { return activeFilter === "all" || x.e.category === activeFilter; });

    return h(
      React.Fragment,
      null,
      h(
        "header",
        { className: "comp-top" },
        h("a", { className: "comp-back", href: "index.html" }, P.backText || "← Back")
      ),

      h(
        "section",
        { className: "comp-hero" },
        h(
          "div",
          { className: "container center" },
          h(Logo, { flag: "showOnCompetitionsPage", className: "logo-comp" }),
          h("p", { className: "eyebrow light" }, P.eyebrow),
          h("h1", { className: "hero-title comp-title" }, P.title),
          h("div", { className: "ornament light" }, h("span", null, "✦")),
          P.intro ? h("p", { className: "comp-intro" }, P.intro) : null
        )
      ),

      h(
        "section",
        { className: "section cream comp-main" },
        h(
          "div",
          { className: "container" },

          /* Day selector */
          h(
            "div",
            { className: "day-tabs", role: "tablist" },
            days.map(function (dy, i) {
              return h(
                "button",
                {
                  key: dy.id || i,
                  type: "button",
                  role: "tab",
                  "aria-selected": i === dayIdx,
                  className: "day-tab" + (i === dayIdx ? " on" : ""),
                  onClick: function () { setDay(i); setFilter("all"); },
                },
                h("span", { className: "day-date" }, dy.date),
                dy.standards ? h("span", { className: "day-std" }, dy.standards) : null,
                h("span", { className: "day-count" }, dy.events.length + " " + (P.eventsWord || "events"))
              );
            })
          ),

          /* Category filter */
          h(
            "div",
            { className: "chips", role: "group", "aria-label": "Filter by type" },
            h("button", { type: "button", className: "chip" + (activeFilter === "all" ? " on" : ""), onClick: function () { setFilter("all"); } }, P.allLabel || "All"),
            visibleCats.map(function (c) {
              return h(
                "button",
                { key: c.id, type: "button", className: "chip" + (activeFilter === c.id ? " on" : ""), onClick: function () { setFilter(c.id); } },
                c.icon + " " + c.label
              );
            })
          ),

          /* Day heading */
          h(
            "div",
            { className: "day-head center" },
            h("h2", { className: "headline" }, day.date),
            day.standards ? h("p", { className: "eyebrow" }, day.standards) : null
          ),

          /* Cards (re-keyed so the list re-animates when day/filter changes) */
          h(
            "div",
            { className: "ev-grid", key: dayIdx + "-" + activeFilter },
            shown.map(function (x) {
              return h(EventCard, { key: x.n, event: x.e, index: x.n });
            })
          )
        )
      ),

      h(
        "footer",
        { className: "footer" },
        h(Logo, { flag: "showInFooter", className: "logo-footer" }),
        h("div", null, P.footerNote || C.footer),
        h("a", { className: "footer-link", href: "index.html" }, P.backText || "← Back")
      )
    );
  }

  ReactDOM.createRoot(document.getElementById("root")).render(h(Competitions));
})();
