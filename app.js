const ACCESS_KEY = "2ca2874f-2c13-48d4-852a-64fe55a6a801";
const PRODUCTS = [
  { name: "Mantelleitung NYM-J 3x1,5 mm² (100 m Ring)", category: "Elektro", offers: [
    { dealer: "Elektro-Großhandel Nord (Muster)", priceRange: "65–85 €", delivery: "1–2 Werktage", warranty: "VDE-geprüft, PVC-Mantel", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Kabel-Fachhandel Küste (Muster)", priceRange: "82–105 €", delivery: "1 Werktag", warranty: "Marken-Isolierung, leicht abmantelbar", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Mantelleitung NYM-J 5x1,5 mm² (100 m Ring)", category: "Elektro", offers: [
    { dealer: "Elektro-Großhandel Nord (Muster)", priceRange: "105–135 €", delivery: "1–2 Werktage", warranty: "VDE-geprüft, trockene & feuchte Räume", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Kabel-Fachhandel Küste (Muster)", priceRange: "128–160 €", delivery: "1 Werktag", warranty: "Formstabiler Mantel, Profi-Ring", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Mantelleitung NYM-J 3x2,5 mm² (100 m Ring)", category: "Elektro", offers: [
    { dealer: "Elektro-Großhandel Nord (Muster)", priceRange: "105–138 €", delivery: "1–2 Werktage", warranty: "VDE-geprüft, Standard-Mantel", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Kabel-Fachhandel Küste (Muster)", priceRange: "130–165 €", delivery: "1 Werktag", warranty: "Abriebfeste Marken-Aderisolierung", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Erdkabel NYY-J 5x6 mm² (50 m Ring)", category: "Elektro", offers: [
    { dealer: "Elektro-Großhandel Nord (Muster)", priceRange: "290–360 €", delivery: "2–3 Werktage", warranty: "Erdverlegung, UV-beständig", scoreValue: 9, scoreRobust: 8 },
    { dealer: "Kabel-Fachhandel Küste (Muster)", priceRange: "345–420 €", delivery: "1–2 Werktage", warranty: "Verstärkter Außenmantel, Schnittlänge", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Verbindungsklemmen 2-fach 0,14–4 mm² (100er-Box)", category: "Elektro", offers: [
    { dealer: "Elektro-Großhandel Nord (Muster)", priceRange: "24–33 €", delivery: "1–2 Werktage", warranty: "Hebelklemme für starr & flexibel", scoreValue: 9, scoreRobust: 8 },
    { dealer: "Industrie-Elektrik Weser-Ems (Muster)", priceRange: "31–42 €", delivery: "1 Werktag", warranty: "Marken-Gehäuse mit Prüföffnung", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Verbindungsklemmen 3-fach 0,14–4 mm² (50er-Box)", category: "Elektro", offers: [
    { dealer: "Elektro-Großhandel Nord (Muster)", priceRange: "16–22 €", delivery: "1–2 Werktage", warranty: "Kompakte Hebelklemme", scoreValue: 9, scoreRobust: 8 },
    { dealer: "Industrie-Elektrik Weser-Ems (Muster)", priceRange: "21–28 €", delivery: "1 Werktag", warranty: "Dauerhaft wiederlösbar, Prüfpunkt", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Verbindungsklemmen 5-fach 0,14–4 mm² (25er-Box)", category: "Elektro", offers: [
    { dealer: "Elektro-Großhandel Nord (Muster)", priceRange: "15–21 €", delivery: "1–2 Werktage", warranty: "Hebelklemme bis 32 A", scoreValue: 9, scoreRobust: 8 },
    { dealer: "Industrie-Elektrik Weser-Ems (Muster)", priceRange: "20–27 €", delivery: "1 Werktag", warranty: "Temperaturfestes Marken-Gehäuse", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Leerrohr M20 flexibel (50 m Ring)", category: "Elektro", offers: [
    { dealer: "Elektro-Großhandel Nord (Muster)", priceRange: "18–26 €", delivery: "1–2 Werktage", warranty: "320 N für Hohlwand & Unterputz", scoreValue: 9, scoreRobust: 6 },
    { dealer: "Kabel-Fachhandel Küste (Muster)", priceRange: "28–38 €", delivery: "1–2 Werktage", warranty: "750 N für Estrich & Beton, UV-stabil", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Leerrohr M25 flexibel (50 m Ring)", category: "Elektro", offers: [
    { dealer: "Elektro-Großhandel Nord (Muster)", priceRange: "24–34 €", delivery: "1–2 Werktage", warranty: "320 N Standard-Wellrohr", scoreValue: 9, scoreRobust: 6 },
    { dealer: "Kabel-Fachhandel Küste (Muster)", priceRange: "36–49 €", delivery: "1–2 Werktage", warranty: "750 N trittfest, Einziehhilfe", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Hohlwanddose Ø 68 mm tief (25er-Pack)", category: "Elektro", offers: [
    { dealer: "Elektro-Großhandel Nord (Muster)", priceRange: "14–20 €", delivery: "1–2 Werktage", warranty: "61 mm Tiefe, Metalllaschen", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Industrie-Elektrik Weser-Ems (Muster)", priceRange: "24–34 €", delivery: "1 Werktag", warranty: "Luftdichte Membran, flammwidrig", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Unterputz-Schalterdose tief (25er-Pack)", category: "Elektro", offers: [
    { dealer: "Elektro-Großhandel Nord (Muster)", priceRange: "9–14 €", delivery: "1–2 Werktage", warranty: "66 mm Tiefe, kombinierbar", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Industrie-Elektrik Weser-Ems (Muster)", priceRange: "16–23 €", delivery: "1 Werktag", warranty: "Winddichte Einführung, stabile Stutzen", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Abzweigdose Aufputz IP65 85x85 mm (10er-Pack)", category: "Elektro", offers: [
    { dealer: "Elektro-Großhandel Nord (Muster)", priceRange: "16–24 €", delivery: "1–2 Werktage", warranty: "Spritzwassergeschützt, Steckstutzen", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Industrie-Elektrik Weser-Ems (Muster)", priceRange: "29–42 €", delivery: "1 Werktag", warranty: "UV- & schlagfest (IK07), unverlierbare Deckelschrauben", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Leitungsschutzschalter B16A 1-polig (12er-Pack)", category: "Elektro", offers: [
    { dealer: "Elektro-Großhandel Nord (Muster)", priceRange: "34–48 €", delivery: "1–2 Werktage", warranty: "6 kA Schaltvermögen, Hutschiene", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Industrie-Elektrik Weser-Ems (Muster)", priceRange: "52–72 €", delivery: "1 Werktag", warranty: "10 kA, Doppel-Klemme, Berührungsschutz", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "FI-Schutzschalter Typ A 40A 30 mA 4-polig", category: "Elektro", offers: [
    { dealer: "Elektro-Großhandel Nord (Muster)", priceRange: "28–42 €", delivery: "1–2 Werktage", warranty: "VDE-geprüft, Standard-Ausführung", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Industrie-Elektrik Weser-Ems (Muster)", priceRange: "48–68 €", delivery: "1 Werktag", warranty: "Kurzzeitverzögert, hohe Störfestigkeit", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Aderendhülsen isoliert 0,5–2,5 mm² (Sortiment 500 Stk.)", category: "Elektro", offers: [
    { dealer: "Elektro-Großhandel Nord (Muster)", priceRange: "9–14 €", delivery: "1–2 Werktage", warranty: "DIN-Farbcode in Runddose", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Industrie-Elektrik Weser-Ems (Muster)", priceRange: "16–24 €", delivery: "1 Werktag", warranty: "Verzinntes Elektrolytkupfer, nachfüllbar", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Isolierband PVC 19 mm x 20 m (10er-Rolle)", category: "Elektro", offers: [
    { dealer: "Elektro-Großhandel Nord (Muster)", priceRange: "9–14 €", delivery: "1–2 Werktage", warranty: "VDE-geprüft, schwarz", scoreValue: 9, scoreRobust: 6 },
    { dealer: "Industrie-Elektrik Weser-Ems (Muster)", priceRange: "18–26 €", delivery: "1 Werktag", warranty: "Kälteflexibel bis -18 °C, rückstandsfrei", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Kabelbinder schwarz 200x4,8 mm (100er-Beutel)", category: "Elektro", offers: [
    { dealer: "Elektro-Großhandel Nord (Muster)", priceRange: "4–7 €", delivery: "1–2 Werktage", warranty: "Polyamid 6.6 für Innenbereich", scoreValue: 9, scoreRobust: 6 },
    { dealer: "Industrie-Elektrik Weser-Ems (Muster)", priceRange: "8–13 €", delivery: "1 Werktag", warranty: "UV-stabilisiert für Außen- & Küstenmontage", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Kabelverschraubung M20 IP68 mit Gegenmutter (20er-Pack)", category: "Elektro", offers: [
    { dealer: "Elektro-Großhandel Nord (Muster)", priceRange: "11–16 €", delivery: "1–2 Werktage", warranty: "Polyamid lichtgrau, Klemmbereich 6–12 mm", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Industrie-Elektrik Weser-Ems (Muster)", priceRange: "28–42 €", delivery: "1 Werktag", warranty: "Messing vernickelt, Zugentlastung Typ A", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "LED-Feuchtraumleuchte 120 cm IP65 (4000 K)", category: "Elektro", offers: [
    { dealer: "Elektro-Großhandel Nord (Muster)", priceRange: "18–27 €", delivery: "1–2 Werktage", warranty: "36 W, Durchgangsverdrahtung", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Industrie-Elektrik Weser-Ems (Muster)", priceRange: "38–56 €", delivery: "1 Werktag", warranty: "IK08 Polycarbonat, 5 Jahre Garantie, wechselbarer Treiber", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Schuko-Vollgummikupplung IP44 (5er-Pack)", category: "Elektro", offers: [
    { dealer: "Elektro-Großhandel Nord (Muster)", priceRange: "15–22 €", delivery: "1–2 Werktage", warranty: "Baustellentauglich bis 3x2,5 mm²", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Industrie-Elektrik Weser-Ems (Muster)", priceRange: "29–42 €", delivery: "1 Werktag", warranty: "IP54 mit Klappdeckel, öl- & schlagfest", scoreValue: 7, scoreRobust: 10 }
  ]},
    { name: "Trennscheiben Inox 125 x 1,0 mm (25er-Dose)", category: "Metallbau", offers: [
    { dealer: "Werkzeug-Depot Nord (Muster)", priceRange: "18–26 €", delivery: "1–2 Werktage", warranty: "Eisen- & schwefelfrei für Edelstahl und Baustahl", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Schweiß- & Metallfachhandel (Muster)", priceRange: "28–39 €", delivery: "1 Werktag", warranty: "Industrie-Standzeit, Blechdose gegen Feuchtigkeit", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Trennscheiben Stahl 125 x 1,6 mm (25er-Pack)", category: "Metallbau", offers: [
    { dealer: "Werkzeug-Depot Nord (Muster)", priceRange: "16–23 €", delivery: "1–2 Werktage", warranty: "Saubere Schnitte in Profil- & Flachstahl", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Schweiß- & Metallfachhandel (Muster)", priceRange: "25–35 €", delivery: "1 Werktag", warranty: "Verstärktes Glasgewebe, ruhiger Lauf", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Schruppscheiben 125 x 6,0 mm (10er-Pack)", category: "Metallbau", offers: [
    { dealer: "Werkzeug-Depot Nord (Muster)", priceRange: "15–22 €", delivery: "1–2 Werktage", warranty: "Für Schweißnähte und Kantenentgratung", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Schweiß- & Metallfachhandel (Muster)", priceRange: "24–34 €", delivery: "1 Werktag", warranty: "Hoher Abtrag bei geringem Anpressdruck", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Fächerschleifscheiben 125 mm Korn 60 (10er-Pack)", category: "Metallbau", offers: [
    { dealer: "Werkzeug-Depot Nord (Muster)", priceRange: "14–21 €", delivery: "1–2 Werktage", warranty: "Zirkonkorund auf Glasgewebeteller", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Schweiß- & Metallfachhandel (Muster)", priceRange: "24–34 €", delivery: "1 Werktag", warranty: "Keramikkorn, kühler Schliff auf Edelstahl", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Fächerschleifscheiben 125 mm Korn 80 (10er-Pack)", category: "Metallbau", offers: [
    { dealer: "Werkzeug-Depot Nord (Muster)", priceRange: "14–21 €", delivery: "1–2 Werktage", warranty: "Zirkonkorund für Feinschliff & Übergänge", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Schweiß- & Metallfachhandel (Muster)", priceRange: "24–34 €", delivery: "1 Werktag", warranty: "Keramikkorn mit langer Kantenstandzeit", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "HSS-Metallbohrer-Kassette 1–10 mm (19-teilig)", category: "Metallbau", offers: [
    { dealer: "Werkzeug-Depot Nord (Muster)", priceRange: "22–34 €", delivery: "1–2 Werktage", warranty: "HSS-G geschliffen, 0,5-mm-Abstufung", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Schweiß- & Metallfachhandel (Muster)", priceRange: "44–62 €", delivery: "1–2 Werktage", warranty: "HSS-Co5 (5 % Kobalt), einzeln nachkaufbar", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Stufenbohrer HSS 4–20 mm (2-mm-Stufen)", category: "Metallbau", offers: [
    { dealer: "Werkzeug-Depot Nord (Muster)", priceRange: "16–25 €", delivery: "1–2 Werktage", warranty: "Spiralgenutet für Bleche bis 4 mm", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Schweiß- & Metallfachhandel (Muster)", priceRange: "34–48 €", delivery: "1 Werktag", warranty: "TiAlN-Beschichtung für Edelstahlblech", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Kegelsenker-Set HSS 90° 6,3–20,5 mm (6-teilig)", category: "Metallbau", offers: [
    { dealer: "Werkzeug-Depot Nord (Muster)", priceRange: "24–36 €", delivery: "1–2 Werktage", warranty: "3 Schneiden, Zylinderschaft in Kassette", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Schweiß- & Metallfachhandel (Muster)", priceRange: "49–69 €", delivery: "1–2 Werktage", warranty: "HSS-Co5 ratterfrei, nachschleifbar", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Maschinengewindebohrer-Set M3–M12 (7-teilig)", category: "Metallbau", offers: [
    { dealer: "Werkzeug-Depot Nord (Muster)", priceRange: "28–42 €", delivery: "1–2 Werktage", warranty: "HSS-G für Durchgangslöcher in Stahl", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Schweiß- & Metallfachhandel (Muster)", priceRange: "58–84 €", delivery: "1–2 Werktage", warranty: "HSS-E Kobalt mit Dampfanlassung für V2A", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Schweißdraht SG2 0,8 mm (5 kg Spule D200)", category: "Metallbau", offers: [
    { dealer: "Werkzeug-Depot Nord (Muster)", priceRange: "19–28 €", delivery: "1–2 Werktage", warranty: "Verkupfert für Baustahl (MAG)", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Schweiß- & Metallfachhandel (Muster)", priceRange: "29–40 €", delivery: "1 Werktag", warranty: "Lagengewickelt, spritzerarmer Lichtbogen", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "WIG-Schweißstäbe Edelstahl 1.4316 2,0 mm (1 kg)", category: "Metallbau", offers: [
    { dealer: "Werkzeug-Depot Nord (Muster)", priceRange: "18–26 €", delivery: "1–2 Werktage", warranty: "1000 mm Stablänge für V2A", scoreValue: 9, scoreRobust: 8 },
    { dealer: "Schweiß- & Metallfachhandel (Muster)", priceRange: "26–36 €", delivery: "1 Werktag", warranty: "Mit Werksprüfzeugnis 3.1 und Prägung", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Stromdüsen M6 0,8 mm Kupfer (10er-Pack)", category: "Metallbau", offers: [
    { dealer: "Werkzeug-Depot Nord (Muster)", priceRange: "8–13 €", delivery: "1–2 Werktage", warranty: "E-Cu Standard für MB 15/25 Brenner", scoreValue: 9, scoreRobust: 6 },
    { dealer: "Schweiß- & Metallfachhandel (Muster)", priceRange: "15–22 €", delivery: "1 Werktag", warranty: "CuCrZr-Legierung für deutlich längere Standzeit", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Zopfbürste Inox 115 mm M14 Gewinde", category: "Metallbau", offers: [
    { dealer: "Werkzeug-Depot Nord (Muster)", priceRange: "9–15 €", delivery: "1–2 Werktage", warranty: "Edelstahldraht 0,5 mm für Anlauffarben", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Schweiß- & Metallfachhandel (Muster)", priceRange: "16–24 €", delivery: "1 Werktag", warranty: "Fest gezopft, vibrationsarm gewuchtet", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Schneid- & Bohröl Spray (400 ml, 6er-Pack)", category: "Metallbau", offers: [
    { dealer: "Werkzeug-Depot Nord (Muster)", priceRange: "24–34 €", delivery: "1–2 Werktage", warranty: "Chlorfrei für Bohren, Sägen & Gewinde", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Schweiß- & Metallfachhandel (Muster)", priceRange: "36–49 €", delivery: "1 Werktag", warranty: "Hochdruck-Haftfilm speziell für Edelstahl", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Zink-Alu-Spray hell 98 % (400 ml, 6er-Pack)", category: "Metallbau", offers: [
    { dealer: "Werkzeug-Depot Nord (Muster)", priceRange: "26–38 €", delivery: "1–2 Werktage", warranty: "Korrosionsschutz für Schnittkanten & Nähte", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Schweiß- & Metallfachhandel (Muster)", priceRange: "42–58 €", delivery: "1 Werktag", warranty: "Salzsprühnebel-beständig für Küstenklima", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Bimetall-Sägeblätter Säbelsäge 150 mm (10er-Pack)", category: "Metallbau", offers: [
    { dealer: "Werkzeug-Depot Nord (Muster)", priceRange: "16–24 €", delivery: "1–2 Werktage", warranty: "14/18 TPI für Rohre & Blechprofile", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Schweiß- & Metallfachhandel (Muster)", priceRange: "32–46 €", delivery: "1 Werktag", warranty: "Hartmetall-Bestückung für dickwandigen Stahl", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Schlosserhammer 500 g DIN 1041", category: "Metallbau", offers: [
    { dealer: "Werkzeug-Depot Nord (Muster)", priceRange: "10–16 €", delivery: "1–2 Werktage", warranty: "Eschenstiel, induktiv gehärtete Bahn", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Schweiß- & Metallfachhandel (Muster)", priceRange: "22–32 €", delivery: "1 Werktag", warranty: "Hickorystiel mit Stielschutzhülse, Ersatzstiel", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Gripzange gebogen 250 mm", category: "Metallbau", offers: [
    { dealer: "Werkzeug-Depot Nord (Muster)", priceRange: "12–19 €", delivery: "1–2 Werktage", warranty: "Chrom-Vanadium, Einhand-Entriegelung", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Schweiß- & Metallfachhandel (Muster)", priceRange: "26–38 €", delivery: "1 Werktag", warranty: "Gesenkgeschmiedete Backen, spielfreie Spindel", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Magnet-Schweißwinkel 90°/45° (22 kg Haltekraft)", category: "Metallbau", offers: [
    { dealer: "Werkzeug-Depot Nord (Muster)", priceRange: "11–17 €", delivery: "1–2 Werktage", warranty: "Doppelblech-Gehäuse für Heftmontage", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Schweiß- & Metallfachhandel (Muster)", priceRange: "24–35 €", delivery: "1 Werktag", warranty: "Abschaltbarer Magnet, spänefrei abwischbar", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Digitaler Messschieber 150 mm Edelstahl", category: "Metallbau", offers: [
    { dealer: "Werkzeug-Depot Nord (Muster)", priceRange: "18–28 €", delivery: "1–2 Werktage", warranty: "0,01 mm Auflösung, Kunststoff-Etui", scoreValue: 9, scoreRobust: 6 },
    { dealer: "Schweiß- & Metallfachhandel (Muster)", priceRange: "59–85 €", delivery: "1–2 Werktage", warranty: "IP67 kühlmittel- & staubdicht, Werkskalibrierung", scoreValue: 7, scoreRobust: 10 }
  ]},
    { name: "Senkkopfschrauben Edelstahl A2 4,0x40 mm (200 Stk.)", category: "Befestigung", offers: [
    { dealer: "Befestigungs-Profi Nord (Muster)", priceRange: "9–14 €", delivery: "1–2 Werktage", warranty: "Rostfrei A2, TX20-Antrieb", scoreValue: 9, scoreRobust: 8 },
    { dealer: "Küsten-Eisenwaren Fachhandel (Muster)", priceRange: "15–22 €", delivery: "1 Werktag", warranty: "Edelstahl A4 für Küsten- & Außenklima", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Senkkopfschrauben Edelstahl A2 5,0x60 mm (200 Stk.)", category: "Befestigung", offers: [
    { dealer: "Befestigungs-Profi Nord (Muster)", priceRange: "16–24 €", delivery: "1–2 Werktage", warranty: "Teilgewinde, TX25-Antrieb", scoreValue: 9, scoreRobust: 8 },
    { dealer: "Küsten-Eisenwaren Fachhandel (Muster)", priceRange: "26–38 €", delivery: "1 Werktag", warranty: "Edelstahl A4, Bohrspitze gegen Spleißen", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Tellerkopfschrauben 8,0x120 mm (50 Stk.)", category: "Befestigung", offers: [
    { dealer: "Befestigungs-Profi Nord (Muster)", priceRange: "24–36 €", delivery: "1–2 Werktage", warranty: "Stahl verzinkt, TX40, ETA-Zulassung", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Küsten-Eisenwaren Fachhandel (Muster)", priceRange: "46–66 €", delivery: "1 Werktag", warranty: "Edelstahl A2 für Carport & Außenholz", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Sechskantschrauben DIN 933 M8x30 (100 Stk.)", category: "Befestigung", offers: [
    { dealer: "Befestigungs-Profi Nord (Muster)", priceRange: "10–15 €", delivery: "1–2 Werktage", warranty: "Stahl verzinkt Festigkeit 8.8", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Küsten-Eisenwaren Fachhandel (Muster)", priceRange: "19–28 €", delivery: "1 Werktag", warranty: "Edelstahl A4-70, salzwasserbeständig", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Sechskantschrauben DIN 933 M10x40 (50 Stk.)", category: "Befestigung", offers: [
    { dealer: "Befestigungs-Profi Nord (Muster)", priceRange: "12–18 €", delivery: "1–2 Werktage", warranty: "Stahl verzinkt Festigkeit 8.8", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Küsten-Eisenwaren Fachhandel (Muster)", priceRange: "22–32 €", delivery: "1 Werktag", warranty: "Edelstahl A4-70 für Außenstahlbau", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Zylinderschrauben DIN 912 M6x25 (100 Stk.)", category: "Befestigung", offers: [
    { dealer: "Befestigungs-Profi Nord (Muster)", priceRange: "8–13 €", delivery: "1–2 Werktage", warranty: "Innensechskant 8.8 verzinkt", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Küsten-Eisenwaren Fachhandel (Muster)", priceRange: "14–21 €", delivery: "1 Werktag", warranty: "Edelstahl A4 für Maschinen & Anlagen", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Sicherungsmuttern DIN 985 M8 (100 Stk.)", category: "Befestigung", offers: [
    { dealer: "Befestigungs-Profi Nord (Muster)", priceRange: "5–9 €", delivery: "1–2 Werktage", warranty: "Polyamid-Klemmteil, verzinkt", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Küsten-Eisenwaren Fachhandel (Muster)", priceRange: "11–17 €", delivery: "1 Werktag", warranty: "Edelstahl A4, rüttelfest im Außenbereich", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Karosseriescheiben DIN 9021 M8 (100 Stk.)", category: "Befestigung", offers: [
    { dealer: "Befestigungs-Profi Nord (Muster)", priceRange: "7–11 €", delivery: "1–2 Werktage", warranty: "Großer Außendurchmesser, verzinkt", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Küsten-Eisenwaren Fachhandel (Muster)", priceRange: "14–21 €", delivery: "1 Werktag", warranty: "Edelstahl A4, gratfrei gestanzt", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Gewindestangen DIN 975 M10x1000 mm (10er-Bund)", category: "Befestigung", offers: [
    { dealer: "Befestigungs-Profi Nord (Muster)", priceRange: "18–26 €", delivery: "2–3 Werktage", warranty: "Stahl verzinkt 4.8 für Innenmontage", scoreValue: 9, scoreRobust: 6 },
    { dealer: "Küsten-Eisenwaren Fachhandel (Muster)", priceRange: "38–54 €", delivery: "1–2 Werktage", warranty: "Edelstahl A4 für Außen- & Küstenmontage", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Allzweckdübel 8x40 mm (100er-Pack)", category: "Befestigung", offers: [
    { dealer: "Befestigungs-Profi Nord (Muster)", priceRange: "7–11 €", delivery: "1–2 Werktage", warranty: "Nylon für Voll- & Lochbaustoffe", scoreValue: 9, scoreRobust: 8 },
    { dealer: "Küsten-Eisenwaren Fachhandel (Muster)", priceRange: "13–19 €", delivery: "1 Werktag", warranty: "2-Komponenten-Markendübel mit Verdrehsicherung", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Rahmendübel 10x100 mm mit Schraube (50 Stk.)", category: "Befestigung", offers: [
    { dealer: "Befestigungs-Profi Nord (Muster)", priceRange: "24–35 €", delivery: "1–2 Werktage", warranty: "Senkkopfschraube verzinkt, ETA-Zulassung", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Küsten-Eisenwaren Fachhandel (Muster)", priceRange: "44–64 €", delivery: "1 Werktag", warranty: "Mit Edelstahl-A4-Schraube für Fassaden", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Bolzenanker M10x95 mm (25 Stk.)", category: "Befestigung", offers: [
    { dealer: "Befestigungs-Profi Nord (Muster)", priceRange: "19–29 €", delivery: "1–2 Werktage", warranty: "Galvanisch verzinkt für Beton", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Küsten-Eisenwaren Fachhandel (Muster)", priceRange: "42–62 €", delivery: "1 Werktag", warranty: "Edelstahl A4, Zulassung für gerissenen Beton", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Injektionsmörtel Vinylester 300 ml (Kartusche)", category: "Befestigung", offers: [
    { dealer: "Befestigungs-Profi Nord (Muster)", priceRange: "13–19 €", delivery: "1–2 Werktage", warranty: "Styrolfrei inkl. 2 Statikmischern", scoreValue: 9, scoreRobust: 8 },
    { dealer: "Küsten-Eisenwaren Fachhandel (Muster)", priceRange: "21–29 €", delivery: "1 Werktag", warranty: "ETA-Option 1, auch für feuchte Bohrlöcher", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Blindnieten Alu/Stahl 4,0x10 mm (500 Stk.)", category: "Befestigung", offers: [
    { dealer: "Befestigungs-Profi Nord (Muster)", priceRange: "12–18 €", delivery: "1–2 Werktage", warranty: "Flachrundkopf für Blechverbindungen", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Küsten-Eisenwaren Fachhandel (Muster)", priceRange: "28–42 €", delivery: "1 Werktag", warranty: "Komplett Edelstahl A2, wasserdichter Becher", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Bohrschrauben Linsenkopf 4,2x19 mm (500 Stk.)", category: "Befestigung", offers: [
    { dealer: "Befestigungs-Profi Nord (Muster)", priceRange: "14–21 €", delivery: "1–2 Werktage", warranty: "Verzinkt für Stahlblech bis 2,2 mm", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Küsten-Eisenwaren Fachhandel (Muster)", priceRange: "29–42 €", delivery: "1 Werktag", warranty: "Bimetall Edelstahl A2 mit gehärteter Spitze", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Rohrschellen schallgedämmt M8/M10 1 Zoll (25 Stk.)", category: "Befestigung", offers: [
    { dealer: "Befestigungs-Profi Nord (Muster)", priceRange: "19–28 €", delivery: "1–2 Werktage", warranty: "EPDM-Einlage, Stahl verzinkt", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Küsten-Eisenwaren Fachhandel (Muster)", priceRange: "39–56 €", delivery: "1 Werktag", warranty: "Edelstahl A4 mit unverlierbaren Schrauben", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Schwerlast-Winkelverbinder 90x90x65 mm (25 Stk.)", category: "Befestigung", offers: [
    { dealer: "Befestigungs-Profi Nord (Muster)", priceRange: "22–32 €", delivery: "1–2 Werktage", warranty: "Sendzimirverzinkt mit Sicke, 2,5 mm", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Küsten-Eisenwaren Fachhandel (Muster)", priceRange: "46–66 €", delivery: "1 Werktag", warranty: "Edelstahl A4 für Außen-Holzbau", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Montageband gelocht 17x0,8 mm (10 m Rolle)", category: "Befestigung", offers: [
    { dealer: "Befestigungs-Profi Nord (Muster)", priceRange: "8–13 €", delivery: "1–2 Werktage", warranty: "Stahl verzinkt in Abrollkassette", scoreValue: 9, scoreRobust: 6 },
    { dealer: "Küsten-Eisenwaren Fachhandel (Muster)", priceRange: "18–27 €", delivery: "1 Werktag", warranty: "Edelstahl A2 kunststoffummantelt", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Schlauchschellen W2 25–40 mm (25 Stk.)", category: "Befestigung", offers: [
    { dealer: "Befestigungs-Profi Nord (Muster)", priceRange: "14–21 €", delivery: "1–2 Werktage", warranty: "Band aus Edelstahl 1.4016, 9 mm Breite", scoreValue: 9, scoreRobust: 7 },
    { dealer: "Küsten-Eisenwaren Fachhandel (Muster)", priceRange: "26–38 €", delivery: "1 Werktag", warranty: "Komplett W5 (Edelstahl A4), geprägte Bandkante", scoreValue: 7, scoreRobust: 10 }
  ]},
  { name: "Hohlraumdübel Metall M5x52 mm (50 Stk.)", category: "Befestigung", offers: [
    { dealer: "Befestigungs-Profi Nord (Muster)", priceRange: "13–20 €", delivery: "1–2 Werktage", warranty: "Spreizschenkel für Gipskarton 10–16 mm", scoreValue: 9, scoreRobust: 8 },
    { dealer: "Küsten-Eisenwaren Fachhandel (Muster)", priceRange: "22–32 €", delivery: "1 Werktag", warranty: "Für Doppelbeplankung inkl. metrischer Marken-Schraube", scoreValue: 7, scoreRobust: 10 }
  ]}
];

let mode = "value", activeCat = "Alle", companyVal = "", addressVal = "";
const HISTORY_KEY = "orderit_history_v1";
const PROFILE_KEY = "orderit_profile_v1";
try {
  const saved = JSON.parse(localStorage.getItem(PROFILE_KEY) || "null");
  if (saved) { companyVal = saved.company || ""; addressVal = saved.address || ""; }
} catch (e) {}

const loadHistory = () => { try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]"); } catch (e) { return []; } };
const saveHistory = (entry) => {
  const list = [entry, ...loadHistory()].slice(0, 20);
  try { localStorage.setItem(HISTORY_KEY, JSON.stringify(list)); } catch (e) {}
};

const basket = new Map();
const $ = (id) => document.getElementById(id);
const makeRef = () => "ORDERIT-" + new Date().toISOString().slice(2, 10).replaceAll("-", "") + "-" + Math.floor(100 + Math.random() * 900);

function updateCount() {
  let n = 0;
  basket.forEach((i) => { n += i.qty; });
  if ($("cartCount")) $("cartCount").textContent = String(n);
}

function addItem(name, offer, btn) {
  const key = offer.dealer + "|||" + name;
  const cur = basket.get(key);
  if (cur) cur.qty += 1;
  else basket.set(key, { key, name, dealer: offer.dealer, priceRange: offer.priceRange, qty: 1 });
  if (btn) { btn.textContent = "✓ Hinzugefügt"; setTimeout(() => { btn.textContent = "+ Liste"; }, 900); }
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
  renderBasket();
}

async function sendDirect(dealer, items, btn, msgEl) {
  if (!companyVal.trim() || !addressVal.trim()) {
    msgEl.textContent = "Bitte Firma und Lieferadresse eintragen.";
    return;
  }
  const ref = makeRef();
  const prio = mode === "value" ? "Preis-Leistung" : "Robustheit & Langlebigkeit";
  const text = items.map((i) => "- " + i.qty + "x " + i.name + " (" + i.priceRange + ")").join("\n");
  btn.disabled = true;
  btn.textContent = "Sendet …";
  try {
       const res = await fetch(["https:/", "", ["api", "web3forms", "com"].join("."), "submit"].join("/"), {

      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        subject: "[" + ref + "] Anfrage für " + dealer,
        from_name: "orderit",
        message: "Kennung: " + ref + "\nHändler: " + dealer + "\nPriorität: " + prio + "\nFirma: " + companyVal.trim() + "\nLieferadresse: " + addressVal.trim() + "\n\nArtikel:\n" + text
      })
    });
    const data = await res.json();
    if (data.success) {
            saveHistory({
        ref,
        date: new Date().toLocaleDateString("de-DE"),
        dealer,
        prio,
        items: items.map((i) => ({ name: i.name, dealer: i.dealer, priceRange: i.priceRange, qty: i.qty }))
      });

      msgEl.textContent = "✓ Gesendet (" + ref + ")";
      items.forEach((i) => basket.delete(i.key));
      setTimeout(renderBasket, 1200);
    } else {
      msgEl.textContent = "Senden fehlgeschlagen – Key prüfen.";
      btn.disabled = false;
      btn.textContent = "Direkt senden";
    }
  } catch (e) {
    msgEl.textContent = "Verbindungsfehler – bitte nochmal versuchen.";
    btn.disabled = false;
    btn.textContent = "Direkt senden";
  }
}

function renderBasket() {
  updateCount();
  const box = $("basket");
  box.innerHTML = "";
  if (!basket.size) {
    box.innerHTML = '<p class="note">Noch nichts ausgewählt. Klicke links auf „+ Liste“.</p>';
    
  }else {
     const fields = document.createElement("div");
    fields.style.cssText = "display:grid;gap:7px;margin-top:8px;";
    const cIn = document.createElement("input");
    cIn.className = "search"; cIn.placeholder = "Firma / Name"; cIn.value = companyVal;
    const aIn = document.createElement("input");
    aIn.className = "search"; aIn.placeholder = "Lieferadresse & Rückruf/Mail"; aIn.value = addressVal;
    const keepLabel = document.createElement("label");
    keepLabel.className = "note";
    keepLabel.style.cssText = "display:flex;align-items:center;gap:6px;margin:2px 0 0;cursor:pointer;";
    const keepBox = document.createElement("input");
    keepBox.type = "checkbox";
    keepBox.checked = Boolean(localStorage.getItem(PROFILE_KEY));
    const syncProfile = () => {
      try {
        if (keepBox.checked) localStorage.setItem(PROFILE_KEY, JSON.stringify({ company: companyVal, address: addressVal }));
        else localStorage.removeItem(PROFILE_KEY);
      } catch (e) {}
    };
    keepBox.onchange = syncProfile;
    cIn.oninput = () => { companyVal = cIn.value; if (keepBox.checked) syncProfile(); };
    aIn.oninput = () => { addressVal = aIn.value; if (keepBox.checked) syncProfile(); };
    keepLabel.append(keepBox, document.createTextNode("Auf diesem Gerät merken"));
    fields.append(cIn, aIn, keepLabel);
    box.appendChild(fields);

    const grouped = new Map();
    basket.forEach((i) => {
      if (!grouped.has(i.dealer)) grouped.set(i.dealer, []);
      grouped.get(i.dealer).push(i);
    });
    grouped.forEach((items, dealer) => {
      const g = document.createElement("div"); g.className = "group";
      const h = document.createElement("h3"); h.textContent = dealer; g.appendChild(h);
      items.forEach((i) => {
        const r = document.createElement("div"); r.className = "item";
        const t = document.createElement("span"); t.textContent = i.name;
        const q = document.createElement("span"); q.className = "qty";
        const m = document.createElement("button"); m.type = "button"; m.textContent = "−"; m.onclick = () => stepQty(i.key, -1);
        const c = document.createElement("strong"); c.textContent = String(i.qty);
        const p = document.createElement("button"); p.type = "button"; p.textContent = "+"; p.onclick = () => stepQty(i.key, 1);
        const x = document.createElement("button"); x.type = "button"; x.title = "Artikel entfernen"; x.textContent = "×";
        x.onclick = () => { basket.delete(i.key); if (navigator.vibrate) navigator.vibrate(10); renderBasket(); };
        q.append(m, c, p, x); r.append(t, q); g.appendChild(r);
      });
      const send = document.createElement("button");
      send.type = "button"; send.className = "btn primary"; send.style.marginTop = "8px"; send.textContent = "Direkt senden";
      const msg = document.createElement("p"); msg.className = "note";
      send.onclick = () => sendDirect(dealer, items, send, msg);
      g.append(send, msg);
      box.appendChild(g);
    });

    }
    const hist = loadHistory();
    if (hist.length) {
    const wrap = document.createElement("div");
    wrap.className = "group";
    wrap.innerHTML = "<h3>Letzte Anfragen (dieses Gerät)</h3>";
    hist.slice(0, 5).forEach((h, idx) => {
      const row = document.createElement("div");
      row.className = "item";
      const info = document.createElement("span");
      info.textContent = h.date + " · " + h.ref + " (" + h.items.length + " Pos.)";
      const btns = document.createElement("span");
      btns.style.cssText = "display:inline-flex;gap:5px;flex-shrink:0;";
      const again = document.createElement("button");
      again.type = "button";
      again.className = "btn";
      again.textContent = "Nochmal";
      again.onclick = () => {
        h.items.forEach((it) => {
          const key = it.dealer + "|||" + it.name;
          const cur = basket.get(key);
          if (cur) cur.qty += it.qty;
          else basket.set(key, { key, name: it.name, dealer: it.dealer, priceRange: it.priceRange, qty: it.qty });
        });
        renderBasket();
      };
      const del = document.createElement("button");
      del.type = "button";
      del.className = "btn";
      del.title = "Eintrag löschen";
      del.textContent = "×";
      del.onclick = () => {
        const next = loadHistory().filter((_, i) => i !== idx);
        try { localStorage.setItem(HISTORY_KEY, JSON.stringify(next)); } catch (e) {}
        renderBasket();
      };
      btns.append(again, del);
      row.append(info, btns);
      wrap.appendChild(row);
    });
    box.appendChild(wrap);
  }

}

function renderCats() {
  const cats = $("cats"); cats.innerHTML = "";
  ["Alle", ...new Set(PRODUCTS.map((p) => p.category))].forEach((cat) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = cat === activeCat ? "cat-btn active" : "cat-btn"; b.textContent = cat;
    b.onclick = () => { activeCat = cat; renderCats(); renderProducts(); };
    cats.appendChild(b);
  });
}

function renderProducts() {
  const q = $("search").value.trim().toLowerCase();
  const list = $("list"); list.innerHTML = "";
  const hits = PRODUCTS.filter((p) => (activeCat === "Alle" || p.category === activeCat) && (p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)));
  if (!hits.length) { list.innerHTML = '<p class="note">Kein Treffer.</p>'; return; }
  hits.forEach((p) => {
    const card = document.createElement("article"); card.className = "product";
    card.innerHTML = '<div class="head"><h2>' + p.name + '</h2><span class="tag">' + p.category + "</span></div>";
    [...p.offers].sort((a, b) => (mode === "value" ? b.scoreValue - a.scoreValue : b.scoreRobust - a.scoreRobust)).forEach((o, i) => {
      const row = document.createElement("div"); row.className = i === 0 ? "offer top" : "offer";
      const left = document.createElement("div");
      left.innerHTML = "<div>" + (i === 0 ? '<span class="badge">Top-Empfehlung</span>' : "") + "<strong>" + o.dealer + '</strong></div><div class="meta">Richtpreis: ' + o.priceRange + " · Lieferzeit: " + o.delivery + " · " + o.warranty + "</div>";
      const add = document.createElement("button");
      add.type = "button"; add.className = i === 0 ? "btn primary" : "btn"; add.textContent = "+ Liste";
      add.onclick = () => addItem(p.name, o, add);
      row.append(left, add); card.appendChild(row);
    });
    list.appendChild(card);
  });
}

document.querySelectorAll(".mode-btn").forEach((b) => {
  b.onclick = () => {
    document.querySelectorAll(".mode-btn").forEach((x) => x.classList.remove("active"));
    b.classList.add("active"); mode = b.dataset.mode;
    renderProducts(); renderBasket();
  };
});
$("search").addEventListener("input", renderProducts);
renderCats(); renderProducts(); renderBasket();
