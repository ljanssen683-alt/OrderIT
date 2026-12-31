const PRODUCTS = [
  { name: "Bremsenreiniger (500 ml, 12er-Karton)", category: "Werkstattbedarf", offers: [
    { dealer: "Muster-Händler Nord (Platzhalter)", priceRange: "24–32 €", delivery: "1–2 Werktage", warranty: "Standard-Industriequalität, acetonfrei", scoreValue: 9, scoreRobust: 7, email: "bestellung@beispiel-haendler.de" },
    { dealer: "Fachhandel Küste (Platzhalter)", priceRange: "30–39 €", delivery: "1 Werktag", warranty: "360°-Ventil, Nachfüllgebinde", scoreValue: 7, scoreRobust: 10, email: "anfrage@beispiel-fachhandel.de" }
  ]},
  { name: "Nitrilhandschuhe puderfrei (100er-Box)", category: "Arbeitsschutz", offers: [
    { dealer: "Muster-Händler Nord (Platzhalter)", priceRange: "6–10 €", delivery: "1–2 Werktage", warranty: "Normale Wandstärke", scoreValue: 9, scoreRobust: 6, email: "bestellung@beispiel-haendler.de" },
    { dealer: "Fachhandel Küste (Platzhalter)", priceRange: "10–15 €", delivery: "1–2 Werktage", warranty: "Extra reißfest, texturiert", scoreValue: 7, scoreRobust: 10, email: "anfrage@beispiel-fachhandel.de" }
  ]},
  { name: "18V Akku-Bohrschrauber (Solo-Gerät)", category: "Werkzeug", offers: [
    { dealer: "Muster-Händler Nord (Platzhalter)", priceRange: "95–135 €", delivery: "2–3 Werktage", warranty: "2 Jahre Garantie, Allround-Getriebe", scoreValue: 9, scoreRobust: 7, email: "bestellung@beispiel-haendler.de" },
    { dealer: "Fachhandel Küste (Platzhalter)", priceRange: "155–210 €", delivery: "1–2 Werktage", warranty: "Vollmetall-Futter, 3 Jahre Service, Ersatzteile", scoreValue: 7, scoreRobust: 10, email: "anfrage@beispiel-fachhandel.de" }
  ]},
  { name: "LED-Werkstatt-Handleuchte (Akku)", category: "Werkstattbedarf", offers: [
    { dealer: "Muster-Händler Nord (Platzhalter)", priceRange: "22–34 €", delivery: "1–2 Werktage", warranty: "USB-C, Magnetfuß", scoreValue: 9, scoreRobust: 6, email: "bestellung@beispiel-haendler.de" },
    { dealer: "Fachhandel Küste (Platzhalter)", priceRange: "42–60 €", delivery: "1–2 Werktage", warranty: "Stoßfest, Akku & Glas wechselbar", scoreValue: 7, scoreRobust: 10, email: "anfrage@beispiel-fachhandel.de" }
  ]}
];

let mode = "value";
let activeCat = "Alle";
let companyVal = "";
let addressVal = "";
const basket = new Map();
const $ = (id) => document.getElementById(id);

const makeRef = () => "ORDERIT-" + new Date().toISOString().slice(2, 10).replaceAll("-", "") + "-" + Math.floor(100 + Math.random() * 900);

function buildText(dealer, items, ref) {
  const prio = mode === "value" ? "Preis-Leistung" : "Robustheit & Langlebigkeit";
  const rows = items.map((i) => "- " + i.qty + "x " + i.name + " (Richtpreis: " + i.priceRange + ")");
  return [
    "Moin Team von " + dealer + ",",
    "",
    "Bestellung/Anfrage über orderit (Kennung: " + ref + ", Priorität: " + prio + "):",
    ...rows,
    "",
    "Firma / Name: " + (companyVal.trim() || "[bitte eintragen]"),
    "Lieferadresse: " + (addressVal.trim() || "[bitte eintragen]"),
    "Bitte um kurze Bestätigung mit Tagespreis und Lieferzeit."
  ].join("\n");
}

function updateCount() {
  let n = 0;
  basket.forEach((i) => { n += i.qty; });
  if ($("cartCount")) $("cartCount").textContent = String(n);
}

function addItem(name, offer, btn) {
  const key = offer.dealer + "|||" + name;
  const cur = basket.get(key);
  if (cur) cur.qty += 1;
  else basket.set(key, { key, name, dealer: offer.dealer, email: offer.email, priceRange: offer.priceRange, qty: 1 });
  if (btn) {
    btn.textContent = "✓ Hinzugefügt";
    setTimeout(() => { btn.textContent = "+ Liste"; }, 900);
  }
  if (navigator.vibrate) navigator.vibrate(15);
  const side = $("bestellliste");
  if (side) { side.classList.remove("flash"); void side.offsetWidth; side.classList.add("flash"); }
  renderBasket();
}

function stepQty(key, d) {
  const cur = basket.get(key);
  if (!cur) return;
  cur.qty += d;
  if (cur.qty <= 0) basket.delete(key);
  if (navigator.vibrate) navigator.vibrate(10);
  renderBasket();
}

function renderBasket() {
  updateCount();
  const box = $("basket");
  box.innerHTML = "";
  if (!basket.size) {
    box.innerHTML = '<p class="note">Noch nichts ausgewählt. Klicke links auf „+ Liste“.</p>';
    return;
  }
  const fields = document.createElement("div");
  fields.style.cssText = "display:grid;gap:7px;margin-top:8px;";
  const cIn = document.createElement("input");
  cIn.className = "search";
  cIn.placeholder = "Firma / Name";
  cIn.value = companyVal;
  cIn.oninput = () => { companyVal = cIn.value; };
  const aIn = document.createElement("input");
  aIn.className = "search";
  aIn.placeholder = "Lieferadresse / Ort";
  aIn.value = addressVal;
  aIn.oninput = () => { addressVal = aIn.value; };
  fields.append(cIn, aIn);
  box.appendChild(fields);

  const grouped = new Map();
  basket.forEach((i) => {
    if (!grouped.has(i.dealer)) grouped.set(i.dealer, []);
    grouped.get(i.dealer).push(i);
  });
  grouped.forEach((items, dealer) => {
    const g = document.createElement("div");
    g.className = "group";
    const h = document.createElement("h3");
    h.textContent = dealer;
    g.appendChild(h);
    items.forEach((i) => {
      const r = document.createElement("div");
      r.className = "item";
      const t = document.createElement("span");
      t.textContent = i.name;
      const q = document.createElement("span");
      q.className = "qty";
      const m = document.createElement("button");
      m.type = "button";
      m.textContent = "−";
      m.onclick = () => stepQty(i.key, -1);
      const c = document.createElement("strong");
      c.textContent = String(i.qty);
      const p = document.createElement("button");
      p.type = "button";
      p.textContent = "+";
      p.onclick = () => stepQty(i.key, 1);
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
    mail.onclick = () => {
      const ref = makeRef();
      const subj = "[" + ref + "] Sammel-Anfrage (" + items.length + " Positionen)";
      location.href = "mailto:" + items[0].email + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(buildText(dealer, items, ref));
    };
    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "btn";
    copy.textContent = "Kopieren";
    copy.onclick = () => navigator.clipboard && navigator.clipboard.writeText(buildText(dealer, items, makeRef())).then(() => {
      copy.textContent = "Kopiert";
      setTimeout(() => { copy.textContent = "Kopieren"; }, 1400);
    });
    act.append(mail, copy);
    g.appendChild(act);
    box.appendChild(g);
  });
}

function renderCats() {
  const cats = $("cats");
  cats.innerHTML = "";
  ["Alle", ...new Set(PRODUCTS.map((p) => p.category))].forEach((cat) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = cat === activeCat ? "cat-btn active" : "cat-btn";
    b.textContent = cat;
    b.onclick = () => { activeCat = cat; renderCats(); renderProducts(); };
    cats.appendChild(b);
  });
}

function renderProducts() {
  const q = $("search").value.trim().toLowerCase();
  const list = $("list");
  list.innerHTML = "";
  const hits = PRODUCTS.filter((p) => (activeCat === "Alle" || p.category === activeCat) && (p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)));
  if (!hits.length) {
    list.innerHTML = '<p class="note">Kein Treffer – such z. B. nach Bremsenreiniger oder Akkuschrauber.</p>';
    return;
  }
  hits.forEach((p) => {
    const card = document.createElement("article");
    card.className = "product";
    card.innerHTML = '<div class="head"><h2>' + p.name + '</h2><span class="tag">' + p.category + "</span></div>";
    [...p.offers].sort((a, b) => (mode === "value" ? b.scoreValue - a.scoreValue : b.scoreRobust - a.scoreRobust)).forEach((o, i) => {
      const row = document.createElement("div");
      row.className = i === 0 ? "offer top" : "offer";
      const left = document.createElement("div");
      left.innerHTML = "<div>" + (i === 0 ? '<span class="badge">Top-Empfehlung</span>' : "") + "<strong>" + o.dealer + '</strong></div><div class="meta">Richtpreis: ' + o.priceRange + " · Lieferzeit: " + o.delivery + " · " + o.warranty + "</div>";
      const add = document.createElement("button");
      add.type = "button";
      add.className = i === 0 ? "btn primary" : "btn";
      add.textContent = "+ Liste";
      add.onclick = () => addItem(p.name, o, add);
      row.append(left, add);
      card.appendChild(row);
    });
    list.appendChild(card);
  });
}

document.querySelectorAll(".mode-btn").forEach((b) => {
  b.onclick = () => {
    document.querySelectorAll(".mode-btn").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    mode = b.dataset.mode;
    if (navigator.vibrate) navigator.vibrate(10);
    renderProducts();
    renderBasket();
  };
});
$("search").addEventListener("input", renderProducts);
renderCats();
renderProducts();
renderBasket();
