/* Tests du système pratiqué : machine distante simulée (ssh, scp, sftp, rsync),
   openssl, tmux, administration, apt, git complet. Sans navigateur :
   node outils/tester-systeme-pratique.js */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const RACINE = path.resolve(__dirname, '..');
const lire = f => fs.readFileSync(path.join(RACINE, 'systeme/intro', f), 'utf8');
let echecs = 0, n = 0;
const ko = msg => { echecs++; console.log('  ✗ ' + msg); };
const ctx = vm.createContext({ console });
vm.runInContext(lire('shell.js') + '\n' + lire('lecons.js') + '\n' + lire('exercices.js') + '\n;globalThis.R = { Sh, EX, LESSONS };', ctx);
const { Sh, EX, LESSONS } = ctx.R;
const T = (lignes, attendu, seed) => {
  n++;
  const s = new Sh.Shell(seed || 'standard');
  let out = '';
  lignes.forEach(l => { const r = s.run(l); out = Sh.strip(r.out + r.err); });
  const ok = typeof attendu === 'function' ? attendu(out, s) : out === attendu;
  if (!ok) ko(`« ${lignes.join(' ; ')} » a donné ${JSON.stringify(out)}`);
};
/* ssh : session, confiance, clés, alias, commande distante */
T(['ssh serveur', 'hostname', 'exit'], (o, s) => o.includes('Connection to serveur closed') && !s.session && s.exists('~/.ssh/known_hosts'));
T(['ssh serveur hostname'], o => o.includes('serveur'));
T(['ssh-keygen -t ed25519', 'ssh-copy-id serveur', 'ssh serveur hostname'], (o, s) => !o.includes('password') && (s.remoteText('/home/etudiant/.ssh/authorized_keys') || '').includes('ssh-ed25519'));
T(['mkdir -p ~/.ssh', 'echo "Host distant" >> ~/.ssh/config', 'echo "  HostName serveur" >> ~/.ssh/config', 'ssh distant hostname'], o => o.includes('serveur'));
T(['ssh machine-inconnue'], o => o.includes('Could not resolve hostname'));
/* scp, sftp, rsync */
T(['scp serveur:TP/tp3.java .', 'cat tp3.java'], o => o.includes('TP3 distant'));
T(['scp Documents/rapport.txt serveur:Documents/'], (o, s) => (s.remoteText('/home/etudiant/Documents/rapport.txt') || '').includes('Brouillon'));
T(['scp Documents serveur:ARCHIVES'], o => o.includes('not a regular file'));
T(['sftp serveur', 'get COURS/R1.04/notes.txt', 'exit', 'cat notes.txt'], o => o.includes('côté serveur'));
T(['rsync -av Documents/ serveur:ARCHIVES', 'rsync -av Documents/ serveur:ARCHIVES'], (o, s) => o.includes('Number of files transferred: 0') && s.remoteExists('/home/etudiant/ARCHIVES/notes.txt'));
T(['rsync -av Documents serveur:ARCHIVES'], (o, s) => s.remoteExists('/home/etudiant/ARCHIVES/Documents/notes.txt'));
/* openssl symétrique, RSA, ccrypt */
T(['echo clair > c.txt', 'openssl enc -aes-256-cbc -salt -in c.txt -out c.enc -pass pass:secret', 'openssl enc -aes-256-cbc -d -in c.enc -out c2.txt -pass pass:secret', 'diff c.txt c2.txt'], '');
T(['echo clair > c.txt', 'openssl enc -aes-256-cbc -salt -in c.txt -out c.enc -pass pass:secret', 'openssl enc -aes-256-cbc -d -in c.enc -out c2.txt -pass pass:faux'], o => o.includes('bad decrypt'));
T(['echo secret > s.txt', 'openssl genrsa -out privee.pem 2048', 'openssl rsa -in privee.pem -pubout -out publique.pem', 'openssl pkeyutl -encrypt -pubin -inkey publique.pem -in s.txt -out s.rsa', 'openssl pkeyutl -decrypt -inkey privee.pem -in s.rsa -out s2.txt', 'cat s2.txt'], o => o.includes('secret'));
T(['echo note > n.txt', 'ccrypt -K secret n.txt', 'ccrypt -d -K secret n.txt.cpt', 'cat n.txt'], o => o.includes('note'));
/* tmux, administration, apt */
T(['tmux new -d -s travail', 'tmux ls', 'tmux attach -t travail', 'tmux detach'], (o, s) => s.tmuxSessions.has('travail') && !s.tmuxAttached);
T(['sudo groupadd projet', 'sudo useradd -m -G projet,info lea', 'id lea'], (o, s) => o.includes('lea') && s.exists('/home/lea') && s.users.lea.groups.includes('projet'));
T(['useradd lea'], o => o.includes('Permission denied'));
T(['sudo apt update', 'sudo apt install htop', 'apt list --installed'], (o, s) => s.packages.has('htop') && o.includes('htop/'));
T(['apt install htop'], o => o.includes('Permission denied') || o.includes('are you root'));
/* git : init, clone, push, branche, conflit */
T(['mkdir p', 'cd p', 'git init', 'echo "# P" > README.md', 'git add README.md', 'git commit -m "Premier"', 'git log'], o => o.includes('Premier'));
T(['git clone projet.git', 'cd projet', 'echo ligne >> main.txt', 'git add main.txt', 'git commit -m "Ligne"', 'git push'], (o, s) => s.gitRemotes['projet.git'].commits.length >= 2);
T(['git clone projet.git', 'cd projet', 'git checkout -b essai', 'echo essai > main.txt', 'git commit -a -m Essai', 'git checkout main', 'echo main > main.txt', 'git commit -a -m Main', 'git merge essai', 'cat main.txt'], o => o.includes('<<<<<<<'));
/* leçons et exercices du nouvel atelier */
['l24', 'l25', 'l26', 'l27', 'l28', 'l29'].forEach(id => {
  n++;
  const l = LESSONS.find(x => x.id === id);
  if (!l) { ko(`leçon ${id} absente`); return; }
  if (l.ex.length < 5) ko(`${id} : trop peu d'exercices`);
  l.ex.forEach(eid => { if (!EX[eid]) ko(`${id} : exercice ${eid} introuvable`); });
});
console.log(`${n} vérifications système pratiqué, ${LESSONS.length} leçons, ${Object.keys(EX).length} exercices.`);
if (echecs) { console.log(`${echecs} problème(s).`); process.exit(1); }
console.log('Système pratiqué : tout est correct.');
