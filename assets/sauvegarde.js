/* Sauvegarde de la progression des cours (page d'accueil générale) : exporter uniquement les
   données de cours de ce navigateur (fichier ou code à copier), puis les importer sur un autre
   appareil. Les parties de jeux ne sont ni exportées, ni importées, ni effacées ici. */
(function(){
var $=function(id){return document.getElementById(id)};
if(!$('bk-dl'))return;
var FORMAT='mes-cours-iut',PREFIXE='MCIUT1.';

/* Liste blanche des clés de progression des cours. Toute autre clé du navigateur
   (jeux, autres sites du même domaine) reste hors sauvegarde. */
var CLES_COURS=['cours-theme','cours-reprendre','algo-lang','maths-manipulateurs-v1',
  'exalgo-cycle1-v1','exalgo-cycle2-v1','exalgo-cycle3-v1','exalgo-cycle4-v1','exalgo-ds-v1',
  'intro-systeme-v2','intro-systeme-fiche','sae-103-v1',
  'acsi-r105-v1','sql-1bis-v1','sql-r105-v1','sql-conversion-v1','sql-avance-v1',
  'mgmt-r108-intro-v1','mgmt-r108-ch1-v1',
  'mdb1-v2','outils-fond-v1','web-r102-v1',
  'apprentissage-v1','cartes-algo-v1','cartes-systeme-v1','cartes-sql-v1','cartes-management-v1','cartes-web-v1','cartes-archi-v1','cartes-anglais-v1','cartes-communication-v1'];
function estCleCours(k){return CLES_COURS.indexOf(k)>=0||k.indexOf('hub:')===0}
function clesPresentes(){var r=[];for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(estCleCours(k))r.push(k)}return r}

var MATIERES={
  algo:{nom:'Algorithmique',cles:['apprentissage-v1','cartes-algo-v1','algo-lang','exalgo-cycle1-v1','exalgo-cycle2-v1','exalgo-cycle3-v1','exalgo-cycle4-v1','exalgo-ds-v1'],prefixes:['hub:algo/']},
  systeme:{nom:'Système',cles:['cartes-systeme-v1','intro-systeme-v2','intro-systeme-fiche','sae-103-v1'],prefixes:['hub:systeme/']},
  sql:{nom:'Bases de données',cles:['cartes-sql-v1','acsi-r105-v1','sql-1bis-v1','sql-r105-v1','sql-conversion-v1','sql-avance-v1'],prefixes:['hub:sql/']},
  management:{nom:'Management',cles:['cartes-management-v1','mgmt-r108-intro-v1','mgmt-r108-ch1-v1'],prefixes:['hub:management/']},
  maths:{nom:'Mathématiques (chapitres 1 et 2)',cles:['mdb1-v2','outils-fond-v1','maths-manipulateurs-v1'],prefixes:['hub:maths/','hub:outils-fondamentaux/']},
  web:{nom:'Développement web',cles:['web-r102-v1','cartes-web-v1','cartes-archi-v1','cartes-anglais-v1','cartes-communication-v1'],prefixes:['hub:web/']}
};

function message(t,ok){var m=$('bk-msg');m.textContent=t;m.className='bk-msg '+(ok?'ok':'ko')}
function donnees(){var d={};clesPresentes().forEach(function(k){d[k]=localStorage.getItem(k)});return d}
function sauvegarde(){return JSON.stringify({format:FORMAT,version:2,date:new Date().toISOString(),donnees:donnees()})}
// base64 d'un texte UTF-8 (accents, symboles) et inverse
function enCode(s){return PREFIXE+btoa(unescape(encodeURIComponent(s)))}
function deCode(c){return decodeURIComponent(escape(atob(c.replace(/\s+/g,'').slice(PREFIXE.length))))}
function dateFr(iso){try{return new Date(iso).toLocaleString('fr-FR',{dateStyle:'long',timeStyle:'short'})}catch(e){return iso}}
function rafraichir(){try{if(window.appliquerTheme)appliquerTheme(etatTheme())}catch(e){}if(window.hubProgress)window.hubProgress()}

$('bk-dl').addEventListener('click',function(){
  try{
    var url=URL.createObjectURL(new Blob([sauvegarde()],{type:'application/json'})),a=document.createElement('a');
    a.href=url;a.download='progression-cours-iut-'+new Date().toISOString().slice(0,10)+'.json';
    document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url)},1000);
    message('Fichier de sauvegarde des cours téléchargé (les parties de jeux ne sont pas incluses). Ouvre-le depuis cette page sur ton autre appareil.',true);
  }catch(e){message('Impossible de créer la sauvegarde dans ce navigateur.',false)}
});

$('bk-copy').addEventListener('click',function(){
  var code;try{code=enCode(sauvegarde())}catch(e){message('Impossible de créer la sauvegarde dans ce navigateur.',false);return}
  var zone=$('bk-code'),ok=function(){message('Code copié (cours uniquement, sans les jeux). Colle-le dans cette même zone sur ton autre appareil.',true)};
  function secours(){zone.value=code;zone.select();var r=false;try{r=document.execCommand('copy')}catch(e){} 
    if(r)ok();else message('Copie automatique impossible : le code est dans la zone ci-dessous, copie-le à la main.',true)}
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(code).then(ok,secours);else secours();
});

/* Remplacement atomique : on photographie l'état actuel, on efface les clés de cours,
   on écrit celles de la sauvegarde ; au moindre échec, on restaure la photographie. */
function remplacer(nouvelles){
  var avant=donnees();
  try{
    clesPresentes().forEach(function(k){localStorage.removeItem(k)});
    Object.keys(nouvelles).forEach(function(k){localStorage.setItem(k,nouvelles[k])});
  }catch(e){
    try{clesPresentes().forEach(function(k){localStorage.removeItem(k)});
      Object.keys(avant).forEach(function(k){localStorage.setItem(k,avant[k])})}catch(e2){}
    throw e;
  }
}

function importer(texte){
  var s;
  try{
    texte=String(texte||'').trim();
    if(!texte)throw 0;
    s=JSON.parse(texte.charAt(0)==='{'?texte:deCode(texte));
    if(!s||s.format!==FORMAT||!s.donnees||typeof s.donnees!=='object'||Array.isArray(s.donnees))throw 0;
  }catch(e){message('Ce code ou ce fichier n\'est pas une sauvegarde de ce site.',false);return}
  var retenues={},ignorees=0;
  Object.keys(s.donnees).forEach(function(k){
    if(estCleCours(k)&&typeof s.donnees[k]==='string')retenues[k]=s.donnees[k];else ignorees++;
  });
  var n=Object.keys(retenues).length;
  if(!n){message('Cette sauvegarde ne contient aucune progression de cours.',false);return}
  var txt='Importer la sauvegarde du '+dateFr(s.date)+' ?\n'
    +'Elle contient '+n+' élément'+(n>1?'s':'')+' de progression de cours.\n'
    +'La progression de cours de cet appareil sera ENTIÈREMENT remplacée : ce qui n\'est pas dans la sauvegarde sera effacé.\n'
    +'Tes parties de jeux ne seront pas touchées.'
    +(ignorees?'\n('+ignorees+' élément'+(ignorees>1?'s':'')+' hors cours, par exemple des jeux d\'une ancienne sauvegarde, seront ignorés.)':'');
  if(!confirm(txt))return;
  try{remplacer(retenues)}
  catch(e){message('L\'import a échoué : le navigateur refuse d\'enregistrer les données. Ta progression actuelle a été conservée.',false);return}
  $('bk-code').value='';
  rafraichir();
  message('Progression des cours importée ('+n+' élément'+(n>1?'s':'')+'). Les jeux n\'ont pas été touchés.',true);
}

$('bk-import').addEventListener('click',function(){importer($('bk-code').value)});
$('bk-file-btn').addEventListener('click',function(){$('bk-file').click()});
$('bk-file').addEventListener('change',function(){
  var f=this.files&&this.files[0];if(!f)return;var r=new FileReader();
  r.onload=function(){importer(r.result)};r.onerror=function(){message('Lecture du fichier impossible.',false)};
  r.readAsText(f);this.value='';
});

/* Réinitialisation de la progression des cours, globale ou par matière (jeux et thème intacts) */
function clesMatiere(m){return clesPresentes().filter(function(k){
  return m.cles.indexOf(k)>=0||m.prefixes.some(function(p){return k.indexOf(p)===0})})}
function reinitialiser(cles,libelle){
  if(!cles.length){message('Rien à réinitialiser pour '+libelle+' : aucune progression enregistrée.',true);return}
  if(!confirm('Réinitialiser la progression de '+libelle+' ?\n'
    +cles.length+' élément'+(cles.length>1?'s':'')+' seront effacés de ce navigateur, sans retour possible.\n'
    +'Tes parties de jeux et ton thème ne seront pas touchés.'))return;
  try{cles.forEach(function(k){localStorage.removeItem(k)})}
  catch(e){message('La réinitialisation a échoué : le navigateur refuse de modifier les données.',false);return}
  rafraichir();
  message('Progression de '+libelle+' réinitialisée.',true);
}
var sel=$('bk-reset-matiere');
if(sel&&$('bk-reset-btn'))$('bk-reset-btn').addEventListener('click',function(){
  var m=MATIERES[sel.value];if(m){if(window.Apprentissage)Apprentissage.effacerMatiere(sel.value);reinitialiser(clesMatiere(m),m.nom)}});
if($('bk-reset-all'))$('bk-reset-all').addEventListener('click',function(){
  reinitialiser(clesPresentes().filter(function(k){return k!=='cours-theme'}),'tous les cours')});
})();
