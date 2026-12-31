/* Recherche dans tous les cours (page d'accueil générale).
   L'index (assets/recherche-index.js, généré par outils/construire.js) n'est chargé qu'au premier usage. */
(function(){
var champ=document.getElementById('q'),zone=document.getElementById('q-res');
if(!champ||!zone)return;
var INDEX=null,chargement=false,minuterie=null,PAGE=10;
var resultats=[],motsCherches=[],affiches=PAGE;

// Minuscules sans accents, en gardant la même longueur que le texte d'origine (pour surligner au bon endroit)
function norm(s){return s.toLowerCase().replace(/[^\x00-\x7f]/g,function(c){var n=c.normalize('NFD').replace(/[̀-ͯ]/g,'');return n.length===1?n:c})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

function charger(){
  if(INDEX||chargement)return;chargement=true;
  var s=document.createElement('script');s.src='assets/recherche-index.js';
  s.onload=function(){INDEX=(window.RECHERCHE_INDEX||[]).map(function(e){return{e:e,s:norm(e.s),c:norm(e.m+' '+e.c),t:norm(e.t)}});chercher()};
  s.onerror=function(){chargement=false;zone.hidden=false;zone.innerHTML='<p class="q-vide">La recherche n\'a pas pu se charger. Réessaie avec une connexion.</p>'};
  document.head.appendChild(s);
}

/* Correspondance par mot : le mot cherché doit commencer un mot du texte
   (« or » ne trouve plus « ordre »), un préfixe d'au moins 3 lettres suffit
   pendant la frappe (« chm » trouve « chmod »). Renvoie 2 = mot exact,
   1 = préfixe, 0 = rien, et compte les occurrences dans le texte. */
function estLettre(c){return c>='a'&&c<='z'||c>='0'&&c<='9'}
function occurrences(h,m){
  var exact=0,prefixe=0,i=h.indexOf(m);
  while(i>=0){
    if(i===0||!estLettre(h[i-1])){
      var apres=h[i+m.length];
      if(apres===undefined||!estLettre(apres))exact++;
      else if(m.length>=3)prefixe++;
    }
    i=h.indexOf(m,i+1);
  }
  return{exact:exact,prefixe:prefixe};
}
function niveau(h,m){var o=occurrences(h,m);return o.exact?2:o.prefixe?1:0}

function extrait(e,mots,nt){
  var p=-1;mots.forEach(function(m){var i=0;while((i=nt.indexOf(m,i))>=0){if(i===0||!estLettre(nt[i-1])){if(p<0||i<p)p=i;break}i++}});
  if(p<0)p=0;
  var debut=Math.max(0,p-60),fin=Math.min(e.t.length,debut+200);
  if(debut>0){var sp=e.t.indexOf(' ',debut);if(sp>0&&sp<debut+20)debut=sp+1}
  var brut=e.t.slice(debut,fin),nb=nt.slice(debut,fin),marques=[];
  mots.forEach(function(m){var i=nb.indexOf(m);while(i>=0){if(i===0||!estLettre(nb[i-1]))marques.push([i,i+m.length]);i=nb.indexOf(m,i+1)}});
  marques.sort(function(a,b){return a[0]-b[0]});
  var html='',pos=0;marques.forEach(function(r){if(r[0]<pos)return;html+=esc(brut.slice(pos,r[0]))+'<mark>'+esc(brut.slice(r[0],r[1]))+'</mark>';pos=r[1]});
  html+=esc(brut.slice(pos));
  return (debut>0?'… ':'')+html+(fin<e.t.length?' …':'');
}

function afficher(){
  var total=resultats.length,restants=total-affiches;
  zone.hidden=false;
  zone.innerHTML='<p class="q-nb">'+total+' résultat'+(total>1?'s':'')+(restants>0?' · les '+affiches+' plus pertinents':'')+'</p>'+
    resultats.slice(0,affiches).map(function(r){var e=r.x.e;return '<a class="hit" href="'+esc(e.u)+'"><span class="hit-where">'+esc(e.m)+' · '+esc(e.c)+'</span><b>'+esc(e.s)+'</b><span class="hit-snip">'+extrait(e,motsCherches,r.x.t)+'</span></a>'}).join('')+
    (restants>0?'<button type="button" class="q-plus" id="q-plus">Voir plus de résultats ('+restants+' restant'+(restants>1?'s':'')+')</button>':'');
}

function chercher(){
  var q=norm(champ.value.trim());
  if(!q){zone.hidden=true;zone.innerHTML='';resultats=[];return}
  if(!INDEX){charger();zone.hidden=false;zone.innerHTML='<p class="q-vide">Chargement…</p>';return}
  var mots=q.split(/\s+/).filter(Boolean),res=[];
  INDEX.forEach(function(x){
    var score=0;
    for(var i=0;i<mots.length;i++){
      var m=mots[i],a=niveau(x.s,m),b=niveau(x.c,m),o=occurrences(x.t,m);
      if(!a&&!b&&!o.exact&&!o.prefixe)return;
      score+=(a===2?30:a===1?18:0)+(b===2?12:b===1?7:0)+Math.min(o.exact,5)*3+Math.min(o.prefixe,5);
    }
    if(mots.length>1){ // bonus d'expression exacte, titre d'abord
      if(x.s.indexOf(q)>=0)score+=50;
      else if(x.t.indexOf(q)>=0)score+=20;
    }
    res.push({x:x,score:score});
  });
  res.sort(function(a,b){return b.score-a.score});
  if(!res.length){zone.hidden=false;zone.innerHTML='<p class="q-vide">Aucun résultat pour « '+esc(champ.value.trim())+' ».</p>';resultats=[];return}
  resultats=res;motsCherches=mots;affiches=PAGE;
  afficher();
}

zone.addEventListener('click',function(e){
  if(e.target&&e.target.id==='q-plus'){affiches+=PAGE;afficher()}
});
champ.addEventListener('focus',charger);
champ.addEventListener('input',function(){clearTimeout(minuterie);minuterie=setTimeout(chercher,120)});
champ.addEventListener('keydown',function(e){
  if(e.key==='Enter'){var a=zone.querySelector('a.hit');if(a){e.preventDefault();location.href=a.getAttribute('href')}}
  else if(e.key==='Escape'){champ.value='';chercher()}
});
if(champ.value)chercher();
})();
