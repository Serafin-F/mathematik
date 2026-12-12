/* Baut Startseite und Klassenseiten aus inhalte.js */
(() => {
  const ziel = document.querySelector('main'), k = document.body.dataset.klasse;
  if (!k) {
    ziel.innerHTML = '<h1>Mathematik</h1><p class="sub">Wähle deine Klasse.</p><nav class="klassen">' + [1, 2, 3, 4].map(n => {
      const t = INHALTE[n], innen = `<span class="nr">${n}.</span><span><b>Klasse</b><small>${t.length ? t.map(x => x.thema).join(', ') : 'kommt bald'}</small></span>`;
      return t.length ? `<a class="klasse" href="${n}-klasse/">${innen}</a>` : `<div class="klasse leer">${innen}</div>`;
    }).join('') + '</nav>';
    return;
  }
  const t = INHALTE[k];
  ziel.innerHTML = `<a class="back" href="../">← Alle Klassen</a><h1>${k}. Klasse</h1>` + (t.length ? t.map(x =>
    `<section style="--c:${x.farbe}"><h2>${x.thema}</h2><div class="liste">${x.eintraege.map(e =>
      `<a class="eintrag" href="../${e.link}"><span><b>${e.name}</b><small>${e.text}</small></span><em>${e.art}</em></a>`).join('')}</div></section>`).join('')
    : '<p class="sub">Hier kommt bald etwas.</p>');
})();
