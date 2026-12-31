const PRODUCTS = [
  { name: "Bremsenreiniger (500 ml, 12er-Karton)", category: "Werkstattbedarf", offers: [
    { dealer: "Muster-Händler Nord (Platzhalter)", priceRange: "24–32 €", delivery: "1–2 Werktage", warranty: "Standard-Industriequalität, acetonfrei", scoreValue: 9, scoreRobust: 7, email: "bestellung@beispiel-haendler.de", url: "" },
    { dealer: "Fachhandel Küste (Platzhalter)", priceRange: "30–39 €", delivery: "1 Werktag", warranty: "360°-Ventil, Nachfüllgebinde verfügbar", scoreValue: 7, scoreRobust: 10, email: "anfrage@beispiel-fachhandel.de", url: "" }
  ]},
  { name: "Nitrilhandschuhe puderfrei (100er-Box)", category: "Arbeitsschutz", offers: [
    { dealer: "Muster-Händler Nord (Platzhalter)", priceRange: "6–10 €", delivery: "1–2 Werktage", warranty: "Normale Wandstärke für kurze Arbeiten", scoreValue: 9, scoreRobust: 6, email: "bestellung@beispiel-haendler.de", url: "" },
    { dealer: "Fachhandel Küste (Platzhalter)", priceRange: "10–15 €", delivery: "1–2 Werktage", warranty: "Extra reißfest, texturierte Finger", scoreValue: 7, scoreRobust: 10, email: "anfrage@beispiel-fachhandel.de", url: "" }
  ]},
  { name: "18V Akku-Bohrschrauber (Solo-Gerät)", category: "Werkzeug", offers: [
    { dealer: "Muster-Händler Nord (Platzhalter)", priceRange: "95–135 €", delivery: "2–3 Werktage", warranty: "2 Jahre Garantie, Allround-Getriebe", scoreValue: 9, scoreRobust: 7, email: "bestellung@beispiel-haendler.de", url: "" },
    { dealer: "Fachhandel Küste (Platzhalter)", priceRange: "155–210 €", delivery: "1–2 Werktage", warranty: "Vollmetall-Bohrfutter, 3 Jahre Service, Ersatzteile", scoreValue: 7, scoreRobust: 10, email: "anfrage@beispiel-fachhandel.de", url: "" }
  ]},
  { name: "LED-Werkstatt-Handleuchte (Akku)", category: "Werkstattbedarf", offers: [
    { dealer: "Muster-Händler Nord (Platzhalter)", priceRange: "22–34 €", delivery: "1–2 Werktage", warranty: "USB-C-Ladung, Magnetfuß", scoreValue: 9, scoreRobust: 6, email: "bestellung@beispiel-haendler.de", url: "" },
    { dealer: "Fachhandel Küste (Platzhalter)", priceRange: "42–60 €", delivery: "1–2 Werktage", warranty: "Stoßfest, wechselbarer Akku, Ersatzglas", scoreValue: 7, scoreRobust: 10, email: "anfrage@beispiel-fachhandel.de", url: "" }
  ]}
];

let mode = "value";
let activeCat = "Alle";
const basket = new Map();
const listEl = document.getElementById("list");
const catsEl = document.getElementById("cats");
const basketEl = document.getElementById("basket");
const searchEl = document.getElementById("search");

function makeRef() {
  const day = new Date().toISOString().slice(2, 10).replaceAll("-", "");
  return "ORDERIT-" + day + "-" + Math.floor(100 + Math.random() * 900);
}

function buildText(dealer, items, ref) {
  const prio = mode === "value" ? "Preis-Leistung" : "Robustheit & Langlebigkeit";
  const rows = items.map(function (i) {
    return "- " + i.qty + "x " + i.name + " (Richtpreis: " + i.priceRange + ")";
  });
  return [
    "Moin Team von " + dealer + ",",
    "",
    "wir fragen über orderit (Kennung: " + ref + ", Priorität: " + prio + ") an:",
    rows.join("\n"),
    "",
    "Lieferort: [bitte eintragen]",
    "Bitte um kurzes Angebot mit Tagespreis und Lieferzeit.",
    "Viele Grüße"
  ].join("\n");
}

function addItem(name, offer) {
  const key = offer.dealer + "|||" + name;
  const cur = basket.get(key);
  if (cur) cur.qty += 1;
  else basket.set(key, { key: key, name: name, dealer: offer.dealer, email: offer.email, priceRange: offer.priceRange, qty: 1 });
  renderBasket();
}

function stepQty(key, d) {
  const cur = basket.get(key);
  if (!cur) return;
  cur.qty += d;
  if (cur.qty <= 0) basket.delete(key);
  renderBasket();
}

function renderBasket() {
  basketEl.innerHTML = "";
  if (!basket.size) {
    basketEl.innerHTML = '<p class="note">Noch nichts ausgewählt. Klicke links auf „+ Liste“.</p>';
    return;
  }
  const grouped = new Map();
  basket.forEach(function (i) {
    if (!grouped.has(i.dealer)) grouped.set(i.dealer, []);
    grouped.get(i.dealer).push(i);
  });
  grouped.forEach(function (items, dealer) {
    const g = document.createElement("div");
    g.className = "group";
    const h = document.createElement("h3");
    h.textContent = dealer;
    g.appendChild(h);
    items.forEach(function (i) {
      const r = document.createElement("div");
      r.className = "item";
      const t = document.createElement("span");
      t.textContent = i.name;
      const q = document.createElement("span");
      q.className = "qty";
      const m = document.createElement("button");
      m.type = "button";
      m.textContent = "−";
      m.onclick = function () { stepQty(i.key, -1); };
      const c = document.createElement("strong");
      c.textContent = String(i.qty);
      const p = document.createElement("button");
      p.type = "button";
      p.textContent = "+";
      p.onclick = function () { stepQty(i.key, 1); };
      q.append(m, c, p);
      r.append(t, q);
      g.appendChild(r);
    });
    const act = document.createElement("div");
    act.className = "actions";
    act.style.marginTop = "8px";
    const mail = document.createElement("button");
    mail.type = "button";
    mail.className = "btn primary";
    mail.textContent = "Bestell-Mail";
    mail.onclick = function () {
      const ref = makeRef();
      const subject = "[" + ref + "] Sammel-Anfrage (" + items.length + " Positionen)";
      location.href = "mailto:" + items[0].email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(buildText(dealer, items, ref));
    };
    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "btn";
    copy.textContent = "Kopieren";
    copy.onclick = function () {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(buildText(dealer, items, makeRef())).then(function () {
          copy.textContent = "Kopiert";
          setTimeout(function () { copy.textContent = "Kopieren"; }, 1400);
        });
      }
    };
    act.append(mail, copy);
    g.appendChild(act);
    basketEl.appendChild(g);
  });
}

function renderCats() {
  catsEl.innerHTML = "";
  ["Alle"].concat(Array.from(new Set(PRODUCTS.map(function (p) { return p.category; })))).forEach(function (cat) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = cat === activeCat ? "cat-btn active" : "cat-btn";
    b.textContent = cat;
    b.onclick = function () { activeCat = cat; renderCats(); renderProducts(); };
    catsEl.appendChild(b);
  });
}

function renderProducts() {
  const q = searchEl.value.trim().toLowerCase();
  listEl.innerHTML = "";
  const hits = PRODUCTS.filter(function (p) {
    return (activeCat === "Alle" || p.category === activeCat) && (p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  });
  if (!hits.length) {
    listEl.innerHTML = '<p class="note">Kein Treffer – such z. B. nach Bremsenreiniger oder Akkuschrauber.</p>';
    return;
  }
  hits.forEach(function (p) {
    const card = document.createElement("article");
    card.className = "product";
    const head = document.createElement("div");
    head.className = "head";
    const h2 = document.createElement("h2");
    h2.textContent = p.name;
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = p.category;
    head.append(h2, tag);
    card.appendChild(head);
    p.offers.slice().sort(function (a, b) {
      return mode === "value" ? b.scoreValue - a.scoreValue : b.scoreRobust - a.scoreRobust;
    }).forEach(function (o, i) {
      const row = document.createElement("div");
      row.className = i === 0 ? "offer top" : "offer";
      const left = document.createElement("div");
      const top = document.createElement("div");
      if (i === 0) {
        const bg = document.createElement("span");
        bg.className = "badge";
        bg.textContent = "Top-Empfehlung";
        top.appendChild(bg);
      }
      const dn = document.createElement("strong");
      dn.textContent = o.dealer;
      top.appendChild(dn);
      const meta = document.createElement("div");
      meta.className = "meta";
      meta.textContent = "Richtpreis: " + o.priceRange + " · Lieferzeit: " + o.delivery + " · " + o.warranty;
      left.append(top, meta);
      const act = document.createElement("div");
      act.className = "actions";
      if (o.url) {
        const a = document.createElement("a");
        a.className = "btn";
        a.href = o.url;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = "Zum Händler";
        act.appendChild(a);
      }
      const add = document.createElement("button");
      add.type = "button";
      add.className = i === 0 ? "btn primary" : "btn";
      add.textContent = "+ Liste";
      add.onclick = function () { addItem(p.name, o); };
      act.appendChild(add);
      row.append(left, act);
      card.appendChild(row);
    });
    listEl.appendChild(card);
  });
}

document.querySelectorAll(".mode-btn").forEach(function (b) {
  b.onclick = function () {
    document.querySelectorAll(".mode-btn").forEach(function (x) { x.classList.remove("active"); });
    b.classList.add("active");
    mode = b.dataset.mode;
    renderProducts();
    renderBasket();
  };
});
searchEl.addEventListener("input", renderProducts);
renderCats();
renderProducts();
renderBasket();
