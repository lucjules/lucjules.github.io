/* Réglages du chapitre 2 des maths, « Outils fondamentaux » (R1.07), lus par maths/app.js : le cours réutilise le moteur des maths
   (leçons, QCM, cartes, exercices corrigés, calculateurs, notes) avec ses propres pages, sa progression et son plan de révision.
   dir et key gardent leurs anciennes valeurs : ce sont les clés de progression déjà enregistrées dans les navigateurs. */
var MATIERE = {
  dir: 'outils-fondamentaux', accent: { clair: ['#0e7490', '#d9f1f7', '#ffffff'], sombre: ['#5fd0e8', '#10303a', '#06161b'] }, key: 'outils-fond-v1', mark: '∑', court: 'Maths · ch. 2', hubNom: 'Mathématiques', hub: '../index.html#chapitre-2', eyebrow: 'Mathématiques · Chapitre 2 · Outils fondamentaux · R1.07',
  parts: ['systemes', 'matrices', 'inversion', 'revision'],
  pages: [['systemes.html', 'Systèmes linéaires'], ['matrices.html', 'Calcul matriciel'], ['inversion.html', 'Inversion de matrices'], ['revision.html', 'Synthèse et DS']],
  pagesTitre: 'Chapitre 2 · Outils fondamentaux',
  plan: [
    ['Jour 1', 'Systèmes : droites, plans, substitution, combinaisons', 'Chapitres 1 et 2', 'QCM Systèmes'],
    ['Jour 2', 'Pivot de Gauss et cas singuliers', 'Chapitre 3', 'Exercices du TD 2'],
    ['Jour 3', 'Systèmes avec paramètres', 'Chapitre 4', 'Exercices du TD 3'],
    ['Jour 4', 'Matrices et produit', 'Chapitres 5 et 6', 'QCM Matrices'],
    ['Jour 5', 'Factorielles, binôme, puissances', 'Chapitres 7 et 8', 'Cartes Matrices'],
    ['Jour 6', 'Inversion, polynôme annulateur, Gauss-Jordan, AX = B', 'Chapitres 9 à 12', 'Exercices du TD 6 et 7'],
    ['Jour 7', 'Exercices de synthèse et interro blanche', 'Page « Synthèse et DS »', 'Refaire les QCM ratés']
  ]
};
