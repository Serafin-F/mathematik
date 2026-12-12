/* Baut Startseite und Klassenseiten aus inhalte.js */
(() => {
  const ART = { 'Lernspiel': 'spiel', 'Übung': 'uebung', 'Erklärung': 'erklaerung' }; /* Farbe des Schilds, siehe style.css */
  const ziel = document.querySelector('main'), k = document.body.dataset.klasse;
  if (!k) {
    ziel.innerHTML = '<header><h1>Mathematik</h1><p>Wähle deine Klasse.</p></header><nav class="klassen">' + [1, 2, 3, 4].map(n => {
      const t = INHALTE[n], text = t.length ? t.map(x => x.thema).join(', ') : 'Geo-Tafel, weitere Themen kommen bald';
      return `<a class="klasse k${n}" href="${n}-klasse/"><span class="nr">${n}.</span><span><b>Klasse</b><small>${text}</small></span></a>`;
    }).join('') + '</nav>';
    return;
  }
  document.body.classList.add('k' + k);
  const t = [...FUER_ALLE, ...INHALTE[k]];
  ziel.innerHTML = `<header class="farbe"><a class="back" href="../">← Alle Klassen</a><h1>${k}. Klasse</h1></header>` + t.map(x =>
    `<section><div class="zeichen" aria-hidden="true">${x.zeichen || ''}</div><div><h2>${x.thema}</h2><div class="liste">${x.eintraege.map(e =>
      `<a class="eintrag" href="${/^https:/.test(e.link) ? e.link : '../' + e.link}"><span><b>${e.name}</b><small>${e.text}</small></span><em class="${ART[e.art] || ''}">${e.art}</em></a>`).join('')}</div></div></section>`).join('')
    + (INHALTE[k].length ? '' : '<p class="spaeter">Weitere Themen kommen bald.</p>');
})();
