/* Manipulateurs Architecture (R1.03) : conversion de bases, addition en
   complément à deux, décomposition IEEE 754, plage d'adresses d'un boîtier,
   exécution pas à pas d'un CPU à accumulateur.
   Chaque manipulateur est un élément [data-archi="..."] dans la page ;
   les étapes se révèlent une à une (bouton « Étape suivante »).
   Aucune donnée ne part sur un serveur : tout est calculé dans le navigateur. */
(function () {
  'use strict';

  var style = document.createElement('style');
  style.textContent =
    '.archi{margin:1.4em 0;padding:16px 18px;background:var(--paper);border:2px solid var(--ink);border-radius:var(--r);box-shadow:5px 5px 0 var(--ink)}' +
    '.archi-h{display:flex;justify-content:space-between;gap:10px;margin-bottom:6px}' +
    '.archi-kind{font:700 .74rem var(--f-body);text-transform:uppercase;letter-spacing:.1em;color:var(--accent)}' +
    '.archi-form{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:end;margin:.8em 0}' +
    '.archi-form label{display:flex;flex-direction:column;gap:4px;font-weight:700;font-size:.9rem}' +
    '.archi-form input,.archi-form select{font:1rem var(--f-mono);padding:.45em .6em;border:2px solid var(--ink);border-radius:8px;background:var(--paper);color:var(--ink);max-width:12em}' +
    '.archi-steps{margin:.8em 0;padding-left:1.6em}' +
    '.archi-steps li{margin:.45em 0}' +
    '.archi-steps code{overflow-wrap:anywhere}' +
    '.archi-out{font:1rem/1.6 var(--f-mono);background:var(--slate);color:var(--slate-ink);border-radius:8px;padding:12px 14px;overflow-x:auto;white-space:pre-wrap;word-break:break-word}' +
    '.archi-out .hl{color:var(--s);font-weight:700}' +
    '.archi-msg{font-weight:700;min-height:1.2em}' +
    '.archi-msg.ko{color:var(--ko)}' +
    '.archi table{border-collapse:collapse;background:var(--paper)}' +
    '.archi th,.archi td{border:1.5px solid var(--ink);padding:.3em .7em;text-align:left;font-family:var(--f-mono);font-size:.9rem}' +
    '.archi th{background:var(--accent-soft);font-family:var(--f-body)}' +
    '.archi tr.cur td{background:var(--warn-soft);font-weight:700}' +
    '.archi-regs{display:flex;flex-wrap:wrap;gap:8px;margin:.8em 0}' +
    '.archi-reg{border:2px solid var(--ink);border-radius:8px;padding:.4em .8em;background:var(--paper2);font-family:var(--f-mono)}' +
    '.archi-reg b{color:var(--accent)}';
  document.head.appendChild(style);

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function groupes(bits, n) {
    n = n || 4;
    var out = [];
    for (var i = bits.length; i > 0; i -= n) out.unshift(bits.slice(Math.max(0, i - n), i));
    return out.join(' ');
  }
  function hex(v, largeur) {
    var s = v.toString(16).toUpperCase();
    while (s.length < (largeur || 4)) s = '0' + s;
    return '0x' + s;
  }

  /* Squelette commun « pas à pas » : prepare() renvoie {etapes:[html...]} ou {erreur} */
  function pasAPas(hote, titre, formHtml, prepare) {
    hote.innerHTML =
      '<div class="archi-h"><span class="archi-kind">Manipulateur</span></div>' +
      '<h3 style="margin-top:0">' + esc(titre) + '</h3>' +
      '<div class="archi-form">' + formHtml + '</div>' +
      '<div class="ex-actions">' +
      '<button type="button" class="btn" data-a="pas">Étape suivante</button>' +
      '<button type="button" class="btn ghost" data-a="tout">Tout afficher</button>' +
      '<button type="button" class="btn ghost" data-a="reset">Réinitialiser</button></div>' +
      '<p class="archi-msg" role="status"></p><ol class="archi-steps" aria-live="polite"></ol>';
    var etapes = null, curseur = 0;
    var msg = hote.querySelector('.archi-msg'), liste = hote.querySelector('.archi-steps');
    function demarrer() {
      var r = prepare(hote);
      if (r.erreur) { msg.textContent = r.erreur; msg.className = 'archi-msg ko'; etapes = null; liste.innerHTML = ''; return false; }
      msg.textContent = ''; msg.className = 'archi-msg';
      etapes = r.etapes; curseur = 0; liste.innerHTML = '';
      return true;
    }
    hote.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]'); if (!b) return;
      if (b.dataset.a === 'reset') { etapes = null; curseur = 0; liste.innerHTML = ''; msg.textContent = ''; return; }
      if (!etapes && !demarrer()) return;
      var n = b.dataset.a === 'tout' ? etapes.length : curseur + 1;
      while (curseur < Math.min(n, etapes.length)) {
        var li = document.createElement('li');
        li.innerHTML = etapes[curseur];
        liste.appendChild(li);
        curseur++;
      }
      if (curseur >= etapes.length) msg.textContent = 'Terminé : ' + etapes.length + ' étapes. Change les valeurs puis réinitialise pour recommencer.';
      else msg.textContent = 'Étape ' + curseur + ' / ' + etapes.length;
    });
    hote.addEventListener('change', function () { etapes = null; curseur = 0; liste.innerHTML = ''; msg.textContent = ''; });
  }
  function champ(hote, nom) { return hote.querySelector('[name="' + nom + '"]'); }

  /* ---------- 1. Conversion de bases ---------- */
  function conversion(hote) {
    var opts = function (sel) {
      return [2, 8, 10, 16].map(function (b) {
        return '<option value="' + b + '"' + (b === sel ? ' selected' : '') + '>base ' + b + '</option>';
      }).join('');
    };
    pasAPas(hote, 'Convertir d’une base à l’autre, pas à pas',
      '<label>Valeur (entier)<input name="v" value="2F" autocomplete="off" spellcheck="false"></label>' +
      '<label>De<select name="de">' + opts(16) + '</select></label>' +
      '<label>Vers<select name="vers">' + opts(2) + '</select></label>',
      function (h) {
        var brut = champ(h, 'v').value.trim().replace(/[\s_]/g, '').replace(/^0[xX]/, '');
        var de = +champ(h, 'de').value, vers = +champ(h, 'vers').value;
        if (!brut) return { erreur: 'Entre une valeur.' };
        var valides = '0123456789ABCDEF'.slice(0, de);
        for (var i = 0; i < brut.length; i++) {
          if (valides.indexOf(brut[i].toUpperCase()) < 0)
            return { erreur: '« ' + brut[i] + ' » n’est pas un chiffre en base ' + de + ' (chiffres autorisés : ' + valides + ').' };
        }
        var n = parseInt(brut, de);
        if (!isFinite(n) || n > 9007199254740991) return { erreur: 'Valeur trop grande pour ce manipulateur.' };
        var etapes = [], chiffres = brut.toUpperCase().split('');
        if (de === vers) return { etapes: ['Même base de départ et d’arrivée : <code>' + esc(brut.toUpperCase()) + '</code> ne change pas.'] };
        /* Étape A : passer par le décimal (sauf raccourci 2/8/16) */
        var raccourci = (de === 2 || de === 8 || de === 16) && (vers === 2 || vers === 8 || vers === 16);
        if (de !== 10) {
          var termes = chiffres.map(function (c, k) {
            var p = chiffres.length - 1 - k;
            return parseInt(c, 16) + '×' + de + '<sup>' + p + '</sup>';
          });
          etapes.push('Valeur de chaque chiffre selon sa position : <code>' + esc(brut.toUpperCase()) + '</code><sub>' + de + '</sub> = ' + termes.join(' + ') + ' = <strong>' + n + '</strong> en décimal.');
        } else {
          etapes.push('La valeur est déjà en décimal : <strong>' + n + '</strong>.');
        }
        if (raccourci) {
          var parChiffre = de === 16 ? 4 : de === 8 ? 3 : 1;
          if (de !== 2) {
            var bits = chiffres.map(function (c) {
              var b = parseInt(c, 16).toString(2);
              while (b.length < parChiffre) b = '0' + b;
              return c + ' → ' + b;
            });
            etapes.push('Raccourci : chaque chiffre en base ' + de + ' vaut exactement ' + parChiffre + ' bits. ' + bits.join(' ; ') + '.');
          }
          var res = n.toString(vers).toUpperCase();
          if (vers !== 2) {
            var taille = vers === 16 ? 4 : 3, binaire = n.toString(2);
            while (binaire.length % taille) binaire = '0' + binaire;
            etapes.push('On regroupe les bits par ' + taille + ' en partant de la droite : <code>' + groupes(binaire, taille) + '</code>, chaque groupe donne un chiffre en base ' + vers + '.');
          }
          etapes.push('Résultat : <code>' + esc(brut.toUpperCase()) + '</code><sub>' + de + '</sub> = <strong><code>' + res + '</code><sub>' + vers + '</sub></strong> (= ' + n + ' en décimal).');
          return { etapes: etapes };
        }
        if (vers === 10) {
          etapes.push('Résultat : <code>' + esc(brut.toUpperCase()) + '</code><sub>' + de + '</sub> = <strong>' + n + '</strong> en décimal.');
          return { etapes: etapes };
        }
        /* Étape B : divisions successives */
        var restes = [], q = n;
        if (q === 0) restes.push(0);
        while (q > 0) {
          var r = q % vers, q2 = Math.floor(q / vers);
          etapes.push('Division par ' + vers + ' : ' + q + ' = ' + q2 + '×' + vers + ' + <strong>' + r + '</strong> → reste ' + r.toString(vers).toUpperCase() + '.');
          restes.push(r); q = q2;
        }
        var res2 = restes.reverse().map(function (r) { return r.toString(vers).toUpperCase(); }).join('');
        etapes.push('On lit les restes de bas en haut : <strong><code>' + res2 + '</code><sub>' + vers + '</sub></strong>. Vérification : ' + res2 + ' en base ' + vers + ' vaut bien ' + n + ' en décimal.');
        return { etapes: etapes };
      });
  }

  /* ---------- 2. Addition en complément à deux ---------- */
  function complement(hote) {
    pasAPas(hote, 'Addition en complément à deux, avec débordement',
      '<label>Largeur<select name="bits"><option value="4">4 bits</option><option value="8" selected>8 bits</option><option value="16">16 bits</option></select></label>' +
      '<label>a (signé)<input name="a" value="100" inputmode="numeric"></label>' +
      '<label>b (signé)<input name="b" value="50" inputmode="numeric"></label>',
      function (h) {
        var bits = +champ(h, 'bits').value;
        var a = parseInt(champ(h, 'a').value, 10), b = parseInt(champ(h, 'b').value, 10);
        var min = -Math.pow(2, bits - 1), max = Math.pow(2, bits - 1) - 1, mod = Math.pow(2, bits);
        if (isNaN(a) || isNaN(b)) return { erreur: 'Entre deux entiers signés.' };
        if (a < min || a > max || b < min || b > max)
          return { erreur: 'Sur ' + bits + ' bits signés, les valeurs vont de ' + min + ' à ' + max + '.' };
        function code(v) {
          var u = ((v % mod) + mod) % mod, s = u.toString(2);
          while (s.length < bits) s = '0' + s;
          return s;
        }
        function explique(v) {
          if (v >= 0) return v + ' ≥ 0 : écriture binaire directe, complétée par des zéros à gauche → <code>' + groupes(code(v)) + '</code>.';
          var inv = code(-v).split('').map(function (c) { return c === '0' ? '1' : '0'; }).join('');
          return v + ' &lt; 0 : |' + v + '| = <code>' + groupes(code(-v)) + '</code>, on inverse les bits → <code>' + groupes(inv) + '</code>, on ajoute 1 → <code>' + groupes(code(v)) + '</code>.';
        }
        var ca = code(a), cb = code(b), somme = a + b;
        var brut = parseInt(ca, 2) + parseInt(cb, 2);
        var retenue = brut >= mod ? 1 : 0;
        var resCode = code(somme);
        var resSigne = parseInt(resCode, 2) >= mod / 2 ? parseInt(resCode, 2) - mod : parseInt(resCode, 2);
        var overflow = (a >= 0) === (b >= 0) && (resSigne >= 0) !== (a >= 0);
        var etapes = [
          'Intervalle sur ' + bits + ' bits signés : de <strong>' + min + '</strong> à <strong>' + max + '</strong>. Le bit de poids fort est le bit de signe.',
          'Coder a : ' + explique(a),
          'Coder b : ' + explique(b),
          'Additionner les codes comme des nombres non signés :<div class="archi-out">  ' + groupes(ca) + '\n+ ' + groupes(cb) + '\n= ' + (retenue ? '<span class="hl">1</span>' : ' ') + groupes(resCode) + '</div>',
          retenue
            ? 'Il y a une <strong>retenue sortante</strong> (le 1 en trop) : sur ' + bits + ' bits, on la <strong>jette</strong>. Attention, retenue sortante ≠ débordement signé.'
            : 'Pas de retenue sortante. Attention, cela ne dit rien, à soi seul, sur le débordement signé.',
          'Lire le résultat <code>' + groupes(resCode) + '</code> en complément à deux : bit de signe ' + resCode[0] + ', donc valeur <strong>' + resSigne + '</strong>.'
        ];
        if (overflow) {
          etapes.push('<strong>Débordement (overflow) !</strong> ' + a + ' + ' + b + ' = ' + somme + ' sort de l’intervalle [' + min + ' ; ' + max + '] : même signe pour les deux opérandes, signe opposé pour le résultat lu (' + resSigne + '). Le processeur le signale par le drapeau V (ou O).');
        } else {
          etapes.push('<strong>Pas de débordement</strong> : ' + a + ' + ' + b + ' = ' + somme + ' tient dans l’intervalle, et le résultat lu (' + resSigne + ') est correct.' + (a < 0 || b < 0 ? ' C’est la magie du complément à deux : soustraire, c’est additionner l’opposé.' : ''));
        }
        return { etapes: etapes };
      });
  }

  /* ---------- 3. IEEE 754 simple précision ---------- */
  function ieee(hote) {
    pasAPas(hote, 'Décomposer un flottant IEEE 754 simple précision (32 bits)',
      '<label>Nombre décimal<input name="x" value="-12,5" inputmode="decimal"></label>',
      function (h) {
        var brut = champ(h, 'x').value.trim().replace(',', '.');
        var x = parseFloat(brut);
        if (brut === '' || isNaN(x)) return { erreur: 'Entre un nombre décimal (ex. 12,5 ou -0,1).' };
        var buf = new DataView(new ArrayBuffer(4));
        buf.setFloat32(0, x);
        var bits32 = buf.getUint32(0);
        var s = bits32.toString(2);
        while (s.length < 32) s = '0' + s;
        var signe = s[0], expBits = s.slice(1, 9), mantBits = s.slice(9);
        var exp = parseInt(expBits, 2), mant = parseInt(mantBits, 2);
        var relu = buf.getFloat32(0);
        var etapes = [
          'Le nombre demandé : <strong>' + esc(brut.replace('.', ',')) + '</strong>. En simple précision, il tient sur 32 bits : 1 de signe, 8 d’exposant, 23 de mantisse.',
          'Signe : bit <code>' + signe + '</code> → nombre ' + (signe === '1' ? '<strong>négatif</strong>' : '<strong>positif</strong>') + '.'
        ];
        if (exp === 255) {
          etapes.push('Exposant <code>' + expBits + '</code> = 255 (tout à 1) : cas spécial → ' + (mant === 0 ? '<strong>infini</strong>.' : '<strong>NaN</strong> (not a number).'));
        } else if (exp === 0) {
          etapes.push('Exposant <code>' + expBits + '</code> = 0 (tout à 0) : ' + (mant === 0 ? '<strong>zéro</strong> (le signe distingue +0 et −0).' : 'nombre <strong>dénormalisé</strong>, très proche de zéro, sans le 1 implicite.'));
        } else {
          etapes.push('Exposant biaisé : <code>' + expBits + '</code> = ' + exp + ' ; on retire le biais 127 → exposant réel <strong>' + (exp - 127) + '</strong>.');
          etapes.push('Mantisse : <code>' + groupes(mantBits, 23) + '</code>. Le 1 de tête est implicite : significande = 1,' + mantBits + ' en binaire ≈ <strong>' + (1 + mant / Math.pow(2, 23)).toPrecision(8).replace('.', ',') + '</strong>.');
          etapes.push('Reconstruction : (−1)<sup>' + signe + '</sup> × ' + (1 + mant / Math.pow(2, 23)).toPrecision(8).replace('.', ',') + ' × 2<sup>' + (exp - 127) + '</sup>.');
        }
        etapes.push('Mot de 32 bits : <code>' + signe + ' ' + expBits + ' ' + mantBits + '</code>, soit <strong>' + hex(bits32, 8) + '</strong> en hexadécimal.');
        etapes.push('Valeur réellement stockée, relue en décimal : <strong>' + String(relu).replace('.', ',') + '</strong>' +
          (relu === x ? ' : exactement le nombre demandé.' : ' : ce n’est pas exactement ' + esc(brut.replace('.', ',')) + ', c’est l’approché le plus proche sur 32 bits (environ 7 chiffres décimaux significatifs).'));
        return { etapes: etapes };
      });
  }

  /* ---------- 4. Plage d'adresses d'un boîtier ---------- */
  function plage(hote) {
    pasAPas(hote, 'Plage d’adresses d’un boîtier sur un bus de 16 bits',
      '<label>Capacité du boîtier<select name="cap">' +
      '<option value="4">4 registres (PIO)</option><option value="256">256 octets</option>' +
      '<option value="1024">1 Kio</option><option value="2048">2 Kio</option><option value="4096">4 Kio</option>' +
      '<option value="8192" selected>8 Kio</option><option value="16384">16 Kio</option><option value="32768">32 Kio</option></select></label>' +
      '<label>Adresse de base (hexa)<input name="base" value="E000" autocomplete="off" spellcheck="false"></label>' +
      '<label>Bits de poids fort ignorés par le décodeur<select name="ignores">' +
      '<option value="0" selected>0 (décodage complet)</option><option value="1">1</option><option value="2">2</option><option value="3">3</option></select></label>',
      function (h) {
        var cap = +champ(h, 'cap').value;
        var brut = champ(h, 'base').value.trim().replace(/^0[xX]/, '');
        var base = parseInt(brut, 16);
        var ignores = +champ(h, 'ignores').value;
        if (!/^[0-9a-fA-F]{1,4}$/.test(brut) || isNaN(base)) return { erreur: 'Adresse de base en hexadécimal, entre 0000 et FFFF (ex. E000).' };
        var internes = Math.round(Math.log2(cap));
        var restants = 16 - internes;
        if (ignores > restants) return { erreur: 'Impossible : il ne reste que ' + restants + ' bit(s) de poids fort à décoder pour ce boîtier.' };
        var etapes = [
          'Capacité ' + (cap >= 1024 ? (cap / 1024) + ' Kio' : cap + (cap === 4 ? ' registres' : ' octets')) + ' = 2<sup>' + internes + '</sup> cases : le boîtier reçoit <strong>' + internes + ' lignes d’adresse</strong> (A' + (internes - 1) + '…A0) pour choisir la case interne.',
          'Bus de 16 bits : il reste <strong>' + restants + ' bit(s) de poids fort</strong> (A15…A' + internes + ') pour le décodeur, qui produit le Chip Select.',
          'Adresse de base demandée : <code>' + hex(base) + '</code> = <code>' + groupes(('0000000000000000' + base.toString(2)).slice(-16)) + '</code> en binaire.'
        ];
        var masqueInterne = cap - 1;
        if (base & masqueInterne) {
          etapes.push('<strong>Attention :</strong> les ' + internes + ' bits de poids faible de la base ne sont pas tous à 0 : un boîtier de cette taille ne peut commencer qu’à un multiple de ' + hex(cap) + '. La plage réelle commence à <code>' + hex(base & ~masqueInterne) + '</code>.');
          base = base & ~masqueInterne;
        } else {
          etapes.push('La base est bien alignée : ses ' + internes + ' bits de poids faible sont à 0, comme il faut pour un boîtier de cette capacité.');
        }
        var decodes = restants - ignores;
        etapes.push('Le décodeur compare ' + decodes + ' bit(s) de poids fort au motif de la base' +
          (ignores ? ' et <strong>ignore ' + ignores + ' bit(s)</strong> (décodage partiel)' : ' (décodage complet)') +
          ' : quand ils correspondent, il active le Chip Select du boîtier (et RD ou WR dit dans quel sens circule la donnée).');
        var miroirs = Math.pow(2, ignores), pas = Math.pow(2, 16 - ignores);
        var lignes = [];
        for (var k = 0; k < miroirs; k++) {
          var debut = (base & (pas - 1)) + k * pas;
          lignes.push('<code>' + hex(debut) + '</code> → <code>' + hex(debut + cap - 1) + '</code>');
        }
        if (ignores === 0) {
          etapes.push('Plage unique, sans recopie : <strong>' + lignes[0] + '</strong> (' + cap + ' adresses). En dehors, le boîtier ne répond pas : un autre boîtier (ou rien) occupe ces adresses.');
        } else {
          etapes.push('<strong>Mirroring :</strong> les ' + ignores + ' bit(s) ignoré(s) peuvent valoir 0 ou 1 sans changer le Chip Select : le boîtier répond à <strong>' + miroirs + ' plages</strong> qui contiennent toutes le même contenu : ' + lignes.join(' ; ') + '.');
          etapes.push('Conséquence : ces adresses « en trop » sont perdues pour d’autres boîtiers, et un programme qui lit à l’une ou l’autre adresse voit la même donnée. Économique en logique de décodage, mais à connaître pour lire un plan mémoire.');
        }
        return { etapes: etapes };
      });
  }

  /* ---------- 5. CPU à accumulateur, pas à pas ---------- */
  function cpu(hote) {
    hote.innerHTML =
      '<div class="archi-h"><span class="archi-kind">Manipulateur</span></div>' +
      '<h3 style="margin-top:0">Exécuter un programme sur un CPU à accumulateur</h3>' +
      '<p>Le programme calcule <code>A + B</code>, range le résultat, puis le décrémente jusqu’à zéro. ' +
      'Chaque clic exécute une phase : <strong>fetch</strong> (lire l’instruction pointée par le PC) puis <strong>execute</strong>.</p>' +
      '<div class="archi-form"><label>A (adresse 12)<input name="a" value="5" inputmode="numeric"></label>' +
      '<label>B (adresse 13)<input name="b" value="3" inputmode="numeric"></label></div>' +
      '<div class="ex-actions"><button type="button" class="btn" data-a="pas">Phase suivante</button>' +
      '<button type="button" class="btn ghost" data-a="tout">Tout exécuter</button>' +
      '<button type="button" class="btn ghost" data-a="reset">Réinitialiser</button></div>' +
      '<div class="archi-regs" aria-live="polite"></div><p class="archi-msg" role="status"></p>' +
      '<div class="tbl-wrap"><table><thead><tr><th scope="col">Adresse</th><th scope="col">Contenu</th><th scope="col">Lecture</th></tr></thead><tbody></tbody></table></div>';
    var prog = [
      ['LOAD', 12], ['ADD', 13], ['STORE', 14], ['LOAD', 14], ['SUB', 15],
      ['STORE', 14], ['JZ', 8], ['JMP', 3], ['HALT', null]
    ];
    var etat = null;
    function reset() {
      var a = parseInt(champ(hote, 'a').value, 10), b = parseInt(champ(hote, 'b').value, 10);
      if (isNaN(a) || isNaN(b) || a < 0 || b < 0 || a + b < 1 || a + b > 50) {
        hote.querySelector('.archi-msg').textContent = 'Choisis A et B positifs ou nuls, avec 1 ≤ A + B ≤ 50 pour garder la boucle courte et la voir terminer.';
        hote.querySelector('.archi-msg').className = 'archi-msg ko';
        return false;
      }
      var mem = [];
      for (var i = 0; i < 16; i++) mem.push(0);
      mem[12] = a; mem[13] = b; mem[14] = 0; mem[15] = 1;
      etat = { pc: 0, acc: 0, z: false, ir: null, phase: 'fetch', mem: mem, fini: false, cycles: 0 };
      rendre('Prêt : PC = 0, ACC = 0. Clique sur « Phase suivante » pour le premier fetch.');
      return true;
    }
    function lecture(i) {
      if (i < prog.length) return prog[i][0] + (prog[i][1] === null ? '' : ' ' + prog[i][1]);
      return { 12: 'A', 13: 'B', 14: 'résultat', 15: 'constante 1' }[i] || '—';
    }
    function rendre(msg) {
      hote.querySelector('.archi-regs').innerHTML =
        '<span class="archi-reg"><b>PC</b> = ' + etat.pc + '</span>' +
        '<span class="archi-reg"><b>IR</b> = ' + (etat.ir ? lecture(etat.irAdr) : '—') + '</span>' +
        '<span class="archi-reg"><b>ACC</b> = ' + etat.acc + '</span>' +
        '<span class="archi-reg"><b>Z</b> = ' + (etat.z ? '1' : '0') + '</span>' +
        '<span class="archi-reg">phase : <b>' + (etat.fini ? 'arrêté' : etat.phase) + '</b></span>' +
        '<span class="archi-reg">cycles : ' + etat.cycles + '</span>';
      var m = hote.querySelector('.archi-msg');
      m.textContent = msg; m.className = 'archi-msg';
      var tb = hote.querySelector('tbody'), html = '';
      for (var i = 0; i < 16; i++) {
        var contenu = i < prog.length ? lecture(i) : String(etat.mem[i]);
        html += '<tr' + (i === etat.pc && !etat.fini ? ' class="cur"' : '') + '><td>' + i + '</td><td>' + esc(contenu) + '</td><td>' +
          (i < prog.length ? 'instruction' : esc(lecture(i))) + '</td></tr>';
      }
      tb.innerHTML = html;
    }
    function phase() {
      if (!etat && !reset()) return;
      if (etat.fini) { rendre('Programme terminé (HALT). Réinitialise pour recommencer, éventuellement avec d’autres valeurs de A et B.'); return; }
      if (etat.phase === 'fetch') {
        etat.irAdr = etat.pc;
        etat.ir = prog[etat.pc];
        etat.pc++;
        etat.phase = 'execute';
        rendre('Fetch : l’instruction à l’adresse ' + etat.irAdr + ' (' + lecture(etat.irAdr) + ') est copiée dans le registre d’instruction (IR), et le PC avance à ' + etat.pc + '.');
        return;
      }
      var op = etat.ir[0], adr = etat.ir[1], msg = '';
      etat.cycles++;
      if (op === 'LOAD') { etat.acc = etat.mem[adr]; etat.z = etat.acc === 0; msg = 'Execute LOAD ' + adr + ' : ACC ← mémoire[' + adr + '] = ' + etat.acc + ' (bus d’adresses = ' + adr + ', RD actif).'; }
      else if (op === 'ADD') { etat.acc += etat.mem[adr]; etat.z = etat.acc === 0; msg = 'Execute ADD ' + adr + ' : l’UAL additionne ACC et mémoire[' + adr + '] → ACC = ' + etat.acc + '.'; }
      else if (op === 'SUB') { etat.acc -= etat.mem[adr]; etat.z = etat.acc === 0; msg = 'Execute SUB ' + adr + ' : ACC ← ACC − mémoire[' + adr + '] = ' + etat.acc + (etat.z ? ' → drapeau Z = 1 (résultat nul).' : ' → Z = 0.'); }
      else if (op === 'STORE') { etat.mem[adr] = etat.acc; msg = 'Execute STORE ' + adr + ' : mémoire[' + adr + '] ← ACC = ' + etat.acc + ' (bus d’adresses = ' + adr + ', WR actif). ACC ne change pas.'; }
      else if (op === 'JZ') {
        if (etat.z) { etat.pc = adr; msg = 'Execute JZ ' + adr + ' : Z = 1, le saut est pris → PC = ' + adr + ' (on sort de la boucle).'; }
        else msg = 'Execute JZ ' + adr + ' : Z = 0, saut non pris, le PC continue à ' + etat.pc + '.';
      }
      else if (op === 'JMP') { etat.pc = adr; msg = 'Execute JMP ' + adr + ' : PC ← ' + adr + ' (retour en haut de la boucle).'; }
      else if (op === 'HALT') { etat.fini = true; msg = 'Execute HALT : le processeur s’arrête. Résultat final en mémoire[14] = ' + etat.mem[14] + ', en ' + etat.cycles + ' instructions exécutées.'; }
      etat.ir = null; etat.phase = 'fetch';
      rendre(msg);
    }
    hote.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]'); if (!b) return;
      if (b.dataset.a === 'reset') { etat = null; reset(); }
      else if (b.dataset.a === 'pas') phase();
      else if (b.dataset.a === 'tout') {
        if (!etat && !reset()) return;
        var garde = 0;
        while (!etat.fini && garde++ < 500) phase();
      }
    });
    hote.addEventListener('change', function () { etat = null; reset(); });
    reset();
  }

  var MONTEURS = { conversion: conversion, complement: complement, ieee: ieee, plage: plage, cpu: cpu };
  document.querySelectorAll('[data-archi]').forEach(function (el) {
    var f = MONTEURS[el.getAttribute('data-archi')];
    if (f) { el.classList.add('archi'); f(el); }
  });
})();
