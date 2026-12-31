// Vérifie la matière Développement web (R1.02) : contenu des 4 chapitres,
// exercices et vérifications d'ateliers, QCM de 40 questions, moteur
// d'aperçu et d'évaluation, branchement hub/cours/sauvegarde. Sans navigateur :
// les solutions d'ateliers sont validées structurellement (motifs html/css)
// et le rendu réel est exercé par la CI navigateur quand elle tourne.
'use strict';
const fs = require('fs');
const path = require('path');
const racine = path.join(__dirname, '..');
let echecs = 0;
function ok(cond, msg) { if (!cond) { echecs++; console.error('ÉCHEC : ' + msg); } }

global.window = {};
for (const f of ['fondations', 'mise-en-page', 'formulaires', 'entrainement']) {
  require(path.join(racine, 'web', 'contenu-' + f + '.js'));
}
const C = global.window.WEB_CONTENUS;
const moteur = require(path.join(racine, 'assets', 'web-moteur.js'));

let totalExos = 0, totalAteliers = 0, totalDefauts = 0, totalQcm = 0;
for (const id of ['fondations', 'mise-en-page', 'formulaires', 'entrainement']) {
  const ch = C[id];
  ok(ch && ch.id === id, id + ' : chapitre présent');
  if (!ch) continue;
  ok(ch.lecons.length >= 2, id + ' : au moins 2 leçons (' + ch.lecons.length + ')');
  const idsLecons = new Set();
  for (const l of ch.lecons) {
    ok(!idsLecons.has(l.id), id + ' : leçon en double ' + l.id); idsLecons.add(l.id);
    ok(l.titre && l.skill && l.corps && l.corps.length > 800, id + '/' + l.id + ' : cours substantiel');
    ok(!/\b20(2[5-9]|3\d)\b/.test(l.corps), id + '/' + l.id + ' : aucune date personnelle dans le cours');
    ok(Array.isArray(l.exos) && l.exos.length >= 1, id + '/' + l.id + ' : exercices rattachés');
    for (const e of l.exos) ok(ch.exercices[e], id + '/' + l.id + ' : exercice ' + e + ' défini');
  }
  for (const [eid, ex] of Object.entries(ch.exercices)) {
    totalExos++;
    if (ex.type === 'qcm') {
      totalQcm++;
      ok(ex.q && ex.choix.length === 4 && ex.bonne >= 0 && ex.bonne < 4, id + '/' + eid + ' : QCM valide');
      ok(new Set(ex.choix).size === 4, id + '/' + eid + ' : choix distincts');
      ok(!!ex.expl, id + '/' + eid + ' : explication');
    } else {
      ok(ex.type === 'atelier' || ex.type === 'defaut', id + '/' + eid + ' : type connu');
      if (ex.type === 'defaut') totalDefauts++; else totalAteliers++;
      ok(ex.titre && ex.consigne && ex.indice && ex.expl, id + '/' + eid + ' : titre, consigne, indice, explication');
      ok(Array.isArray(ex.verifs) && ex.verifs.length >= 3, id + '/' + eid + ' : au moins 3 vérifications');
      ok(ex.solution && (ex.solution.html != null) && (ex.solution.css != null), id + '/' + eid + ' : solution présente');
      for (const v of ex.verifs || []) {
        ok(!!v.msg, id + '/' + eid + ' : message de vérification');
        if (v.css) {
          let re; try { re = new RegExp(v.css, 'i'); } catch (e) { ok(false, id + '/' + eid + ' : regex css invalide'); continue; }
          ok(re.test(ex.solution.css || ''), id + '/' + eid + ' : la solution passe le motif css « ' + v.msg + ' »');
        }
        if (v.html) {
          let re; try { re = new RegExp(v.html, 'i'); } catch (e) { ok(false, id + '/' + eid + ' : regex html invalide'); continue; }
          ok(re.test(ex.solution.html || ''), id + '/' + eid + ' : la solution passe le motif html « ' + v.msg + ' »');
        }
        if (v.sel) { try { new RegExp('^' + v.sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$'); } catch (e) {} ok(v.sel.length > 0, id + '/' + eid + ' : sélecteur non vide'); }
      }
      // Le code de départ ne doit pas déjà tout réussir (motifs textuels).
      const motifs = (ex.verifs || []).filter(v => v.css || v.html);
      if (motifs.length) {
        const depart = moteur.evaluerVerifs(null, ex.html, ex.css, motifs);
        ok(depart.some(r => !r.ok), id + '/' + eid + ' : le départ ne passe pas déjà tout');
      }
    }
  }
  const page = fs.readFileSync(path.join(racine, 'web', id + '.html'), 'utf8');
  ok(page.includes('data-web-chapitre="' + id + '"'), id + ' : coquille branchée');
  ok(page.includes('contenu-' + id + '.js') && page.includes('web-moteur.js') && page.includes('web.css'), id + ' : contenu, moteur et style chargés');
  console.log(id + ' : ' + ch.lecons.length + ' leçons, ' + Object.keys(ch.exercices).length + ' exercices');
}

// QCM chronométré : 40 questions, bonnes réponses réparties.
const q40 = C.entrainement.qcm40 || [];
ok(q40.length === 40, 'qcm40 : 40 questions (' + q40.length + ')');
const repartition = [0, 0, 0, 0], questions = new Set();
for (const q of q40) {
  ok(q.q && q.choix.length === 4 && q.bonne >= 0 && q.bonne < 4 && q.expl, 'qcm40 : question valide « ' + String(q.q).slice(0, 40) + ' »');
  ok(!questions.has(q.q), 'qcm40 : doublon « ' + String(q.q).slice(0, 40) + ' »'); questions.add(q.q);
  repartition[q.bonne]++;
}
ok(repartition.every(n => n >= 5), 'qcm40 : bonnes réponses réparties (' + repartition.join('/') + ')');
console.log('qcm40 : répartition des bonnes réponses ' + repartition.join('/'));

// Moteur : document d'aperçu et évaluation sans document.
const doc = moteur.documentApercu('<p>Bonjour</p>', 'p{color:red}');
ok(doc.includes('<p>Bonjour</p>') && doc.includes('p{color:red}') && doc.includes('lang="fr"'), 'moteur : document d’aperçu');
const res = moteur.evaluerVerifs(null, '<label for="e">', ':root{--c:red}', [
  { css: '--c\\s*:', msg: 'variable' }, { html: 'label[^>]*for=', msg: 'label' },
  { css: 'display\\s*:\\s*flex', msg: 'flex' }, { sel: 'main', msg: 'main' }
]);
ok(res.map(r => r.ok).join(',') === 'true,true,false,false', 'moteur : évaluation des motifs et absence de document');

// Branchements : hub, cours, accueil, sauvegarde, cartes.
const hub = fs.readFileSync(path.join(racine, 'web', 'index.html'), 'utf8');
for (const id of ['fondations', 'mise-en-page', 'formulaires', 'entrainement']) {
  ok(hub.includes('href="' + id + '.html"') && hub.includes('data-prog="web/' + id + '"'), 'hub web : carte ' + id);
}
ok(hub.includes('data-cartes="web"'), 'hub web : cartes mémoire');
const cours = fs.readFileSync(path.join(racine, 'cours.html'), 'utf8');
ok(cours.includes('web/index.html') && cours.includes('s-web') && cours.includes('value="web"'), 'cours.html : carte et réinitialisation web');
const index = fs.readFileSync(path.join(racine, 'index.html'), 'utf8');
ok(index.includes('6 matières') && index.includes('19 chapitres'), 'index : compteurs 6 matières, 19 chapitres');
const sauv = fs.readFileSync(path.join(racine, 'assets', 'sauvegarde.js'), 'utf8');
ok(sauv.includes("'web-r102-v1'") && sauv.includes("'cartes-web-v1'") && sauv.includes("hub:web/"), 'sauvegarde : clés web');
ok(sauv.includes("'cartes-algo-v1'") && sauv.includes("'cartes-management-v1'"), 'sauvegarde : cartes des autres matières aussi');
const donnees = require(path.join(racine, 'assets', 'cartes-donnees.js'));
ok((donnees.web || []).length >= 30, 'cartes web : au moins 30 (' + (donnees.web || []).length + ')');

console.log('web : ' + totalExos + ' exercices (' + totalQcm + ' QCM, ' + totalAteliers + ' ateliers, ' + totalDefauts + ' défauts) + QCM 40');
if (echecs) { console.error(echecs + ' échec(s) web'); process.exit(1); }
console.log('tester-web : OK');
