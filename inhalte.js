/* Alle Inhalte der Seite, nach Klasse und Thema. Die Reihenfolge hier ist die Reihenfolge auf der Seite.
   art: Lernspiel, Übung, Erklärung, Arbeitsblatt, Werkzeug
   zeichen: kurzes Symbol, das neben dem Thema steht */
const INHALTE = {
  1: [
    { thema: 'Längenmaße', zeichen: 'cm', eintraege: [
      { art: 'Lernspiel', name: 'Raumflug: Längen', text: 'Längenmaße umrechnen', link: 'spiele/raumflug-laengenmasse.html' },
      { art: 'Übung', name: 'Längen umrechnen', text: 'Erklärung und Aufgaben mit km, m, dm, cm und mm', link: 'uebungen/uebungen-1-schularbeit.html#t4' } ] },
    { thema: 'Flächenmaße', zeichen: 'm²', eintraege: [
      { art: 'Erklärung', name: 'Flächenmaße Einführung', text: 'Wie viele dm² passen in 1 m²?', link: 'erklaerungen/flaechenmasse-einfuehrung.html' },
      { art: 'Lernspiel', name: 'Raumflug: Flächen', text: 'Flächenmaße umrechnen', link: 'spiele/raumflug-flaechenmasse.html' } ] },
    { thema: 'Gleichungen', zeichen: 'x = 5', eintraege: [
      { art: 'Lernspiel', name: 'Gleichgewicht', text: 'Gleichungen mit der Waage lösen: Level 1 und 2', link: 'spiele/gleichgewicht.html' } ] }
  ],
  2: [
    { thema: 'Teilbarkeit', zeichen: '3 | 12', eintraege: [
      { art: 'Übung', name: 'Teiler, Vielfache & Teilbarkeitsregeln', text: 'Teilermenge, Vielfache, ∣ und ∤, Ziffernsumme', link: 'uebungen/uebungen-1-schularbeit.html#t1' },
      { art: 'Übung', name: 'Primzahlen', text: 'Primzahlen erkennen und begründen', link: 'uebungen/uebungen-1-schularbeit.html#t2' },
      { art: 'Erklärung', name: 'ggT mit zwei Seilen', text: 'Zwei Seile in gleich lange Stücke schneiden', link: 'erklaerungen/ggt-seile.html' },
      { art: 'Erklärung', name: 'kgV mit zwei Bussen', text: 'Wann treffen sich zwei Busse wieder an der Haltestelle?', link: 'erklaerungen/kgv-busse.html' },
      { art: 'Übung', name: 'Gemeinsame Vielfache', text: 'Textaufgaben: Wann treffen sich Busse, Lichter, Schwimmer?', link: 'uebungen/uebungen-1-schularbeit.html#t3' } ] },
    { thema: 'Ganze Zahlen', zeichen: '−5', eintraege: [
      { art: 'Übung', name: 'Ganze Zahlen', text: 'Zahlengerade, ordnen, Zahlenmengen, Rechnen mit Vorzeichen', link: 'uebungen/uebungen-1-schularbeit.html#t5' } ] },
    { thema: 'Koordinatensystem', zeichen: '(x|y)', eintraege: [
      { art: 'Übung', name: 'Koordinatensystem', text: 'Punkte ablesen, einzeichnen, Quadranten', link: 'uebungen/uebungen-1-schularbeit.html#t6' } ] },
    { thema: 'Brüche', zeichen: '¾', eintraege: [
      { art: 'Lernspiel', name: 'Balkensturz', text: 'Einstieg: darstellen, umwandeln, kürzen, erweitern, vergleichen und ordnen', link: 'spiele/brueche.html' },
      { art: 'Übung', name: 'HÜ: Brüche kürzen und erweitern', text: '15 leichte Aufgaben und 5 Zusatzaufgaben', link: 'uebungen/brueche-kuerzen-erweitern.html' },
      { art: 'Übung', name: 'Bruchrechnen-Trainer', text: 'Addieren, subtrahieren, dividieren, kürzen und Bruchteile berechnen', link: 'uebungen/bruchrechnen.html' } ] },
    { thema: 'Spiegeln', zeichen: 'A′', eintraege: [
      { art: 'Erklärung', name: 'Punkte spiegeln', text: 'Punkte an einer Achse spiegeln', link: 'erklaerungen/spiegeln.html' } ] },
    { thema: 'Gleichungen', zeichen: 'x = 5', eintraege: [
      { art: 'Lernspiel', name: 'Gleichgewicht', text: 'Gleichungen mit der Waage lösen: Level 3 und 4', link: 'spiele/gleichgewicht.html' } ] },
    { thema: 'Wiederholen für die Schularbeit', zeichen: '✓', eintraege: [
      { art: 'Übung', name: 'Übungen zur 1. Schularbeit', text: 'Teilbarkeit, Längen, ganze Zahlen und Koordinatensystem, mit Abschluss-Übersicht', link: 'uebungen/uebungen-1-schularbeit.html' } ] }
  ],
  3: [
    { thema: 'Gleichungen', zeichen: 'x = 5', eintraege: [
      { art: 'Lernspiel', name: 'Gleichgewicht', text: 'Gleichungen mit der Waage lösen: Level 5, 6 und Endlos', link: 'spiele/gleichgewicht.html' } ] }
  ],
  4: []
};

/* Steht bei jeder Klasse ganz oben. */
const FUER_ALLE = [
  { thema: 'Zeichnen und konstruieren', zeichen: '90°', eintraege: [
    { art: 'Werkzeug', name: 'Geo-Tafel', text: 'Digitale Tafel mit Stift, Geodreieck und Zirkel', link: 'https://serafin-f.github.io/konstruktionen/' } ] }
];
