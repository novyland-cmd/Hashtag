/* Régression de l’interface et du transport : trois pages avec sessionStorage
   initialement copié, comme peut le faire une duplication d’onglet.
   Transport PeerJS simulé, sans dépendance et sans connexion externe. */
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const {EventEmitter}=require('node:events');
const {randomUUID}=require('node:crypto');
const source=fs.readFileSync(require.resolve('../script.js'),'utf8');
const qrcode=require('../assets/vendor/qrcode.js');
const jobs=[];const peers=new Map();const traffic=[];
let clock=Date.now();
class TestDate extends Date { static now(){return clock;} }
const defer=fn=>jobs.push(fn);
function flush(){let count=0;while(jobs.length){assert(++count<10000,'Boucle réseau');jobs.shift()();}}
class Element {
  constructor(tag){this.tagName=tag;this.children=[];this.dataset={};this.attributes={};this.style={};this.value='';this.textContent='';}
  append(...children){this.children.push(...children);}
  replaceChildren(...children){this.children=[...children];}
  setAttribute(k,v){this.attributes[k]=v;}
  focus(){} reportValidity(){return true;} setCustomValidity(){}
  querySelector(){return null;}
}
function nodes(root){return [root,...root.children.flatMap(nodes)];}
class Channel extends EventEmitter {
  constructor(peer){super();this.peer=peer;this.open=false;}
  send(data){if(!this.open)throw new Error('canal fermé');const copy=structuredClone(data);traffic.push(copy);defer(()=>{if(this.other.open)this.other.emit('data',copy);});}
  close(){if(!this.open)return;this.open=false;const other=this.other;other.open=false;defer(()=>{this.emit('close');other.emit('close');});}
}
class Peer extends EventEmitter {
  constructor(id=randomUUID()){super();this.id=id;this.open=false;this.destroyed=false;this.channels=[];peers.set(id,this);defer(()=>{this.open=true;this.emit('open',id);});}
  connect(id){const dest=peers.get(id),a=new Channel(id);this.channels.push(a);if(!dest){defer(()=>this.emit('error',{type:'peer-unavailable'}));return a;}const b=new Channel(this.id);a.other=b;b.other=a;dest.channels.push(b);defer(()=>{dest.emit('connection',b);a.open=b.open=true;a.emit('open');b.emit('open');});return a;}
  destroy(){this.destroyed=true;this.open=false;peers.delete(this.id);this.channels.forEach(c=>c.close());}
  reconnect(){this.open=true;defer(()=>this.emit('open',this.id));}
}
function page(initial={},search='',qrGenerator=qrcode){
  const app=new Element('main'),status=new Element('p');
  const document={activeElement:null,visibilityState:'visible',createElement:t=>new Element(t),addEventListener(){},getElementById(id){if(id==='app')return app;if(id==='status')return status;return nodes(app).find(n=>n.id===id);}};
  const storage=new Map(Object.entries(initial)),intervals=[];
  const shared=[];
  const context={document,Peer,Date:TestDate,crypto:{randomUUID},URLSearchParams,URL,qrcode:qrGenerator,location:{search,href:'https://example.test/Hashtag/'+search+'#accueil'},navigator:{share:data=>shared.push(data.url)},window:{addEventListener(){}},sessionStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},setInterval:fn=>intervals.push(fn),setTimeout:(fn,ms)=>{if(ms<=300)defer(fn);return 1;},clearTimeout(){}};
  vm.runInNewContext(source,context);
  return {app,status,storage,intervals,shared,field(id,value){const input=document.getElementById(id);input.value=value;input.oninput?.();},click(text){const b=nodes(app).find(n=>n.tagName==='button'&&n.textContent===text);assert(b,`Bouton absent : ${text}`);assert(!b.disabled,`Bouton désactivé : ${text}`);b.onclick();flush();},create(name){this.field('name',name);this.click('Créer une partie');},join(name,room){this.field('name',name);this.field('code',room);const form=nodes(app).find(n=>n.tagName==='form');assert(!nodes(app).find(n=>n.id==='join-submit').disabled);form.onsubmit({preventDefault(){}});flush();},choose(index){const b=nodes(app).filter(n=>n.className==='choice')[index];assert(b&&!b.disabled,'Choix indisponible');b.onclick();flush();},vote(index){this.choose(index);this.click('Valider mon vote');},text(){return nodes(app).map(n=>n.textContent).join(' ');}};
}
// Accueil : entrée dans une partie au premier plan, création séparée.
const home=page();
const homeNode=(p,id)=>nodes(p.app).find(n=>n.id===id);
assert(homeNode(home,'join-submit').disabled);
assert.equal(homeNode(home,'join-submit').type,'submit');
assert.equal(homeNode(home,'create-room').type,'button');
home.field('name','   ');home.field('code','1234');assert(homeNode(home,'join-submit').disabled);
home.field('name','Invité');home.field('code','12');assert(homeNode(home,'join-submit').disabled);
home.field('code','ab12 34');assert.equal(homeNode(home,'code').value,'1234');assert(!homeNode(home,'join-submit').disabled);
home.field('code','');nodes(home.app).find(n=>n.tagName==='form').onsubmit({preventDefault(){}});
assert.equal(peers.size,0,'Entrée sans numéro ne doit pas créer de partie');
const invite=page({},'?p=4821');assert.equal(homeNode(invite,'code').value,'4821');
assert(homeNode(invite,'join-submit').disabled);invite.field('name','Invité');assert(!homeNode(invite,'join-submit').disabled);
console.log('OK : accueil orienté jointure, validation des champs, clavier numérique, lien prérempli et Entrée sans création accidentelle.');
const copied={'dlh-identity':JSON.stringify({id:randomUUID(),token:randomUUID()})};
const host=page({},'?p=4821&ancien=1');host.create('Hôte');const room=nodes(host.app).find(n=>n.className==='code').textContent;
host.click('Partager le lien');
const [sharedUrl]=host.shared;
assert.equal(sharedUrl,`https://example.test/Hashtag/?p=${room}`);
const qrImage=nodes(host.app).find(n=>n.className==='invitation-qr').children[0];
const expectedQr=qrcode(0,'M');expectedQr.addData(sharedUrl);expectedQr.make();
assert.equal(qrImage.src,expectedQr.createDataURL(6,24));
const fromQr=page({},new URL(sharedUrl).search,null);
assert.equal(homeNode(fromQr,'code').value,room);
fromQr.join('Invité QR',room);
assert(fromQr.text().includes('Le salon'));
assert(!nodes(fromQr.app).some(n=>n.className==='invitation-qr'));
fromQr.click('Quitter la partie');
console.log('OK : code QR et partage pointent vers le même salon, et le salon reste accessible si le générateur manque.');
const a=page(copied),b=page(copied);a.join('Alice',room);b.join('Bob',room);
assert(host.text().includes('3/8 joueurs connectés'),'Les trois onglets doivent être trois joueurs distincts');
assert.notEqual(a.storage.get('dlh-identity'),b.storage.get('dlh-identity'),'Les identités copiées doivent être renouvelées lors d’une nouvelle jointure');
const duplicate=page(Object.fromEntries(a.storage));duplicate.click('Retrouver ma partie '+room);assert(duplicate.status.textContent.includes('déjà actif'));assert(host.text().includes('3/8 joueurs connectés'));assert(a.text().includes('Le salon'));

host.click('Lancer la partie');host.vote(0);a.vote(1);
assert(b.text().includes('2/3 ont validé leur vote'));
assert(!b.text().includes('Les votes sont révélés'),'Deux votes ne doivent pas révéler une manche de trois joueurs');
assert(nodes(b.app).some(n=>n.className==='choice'&&!n.disabled),'Le troisième onglet doit encore pouvoir choisir');
for(const m of traffic.filter(m=>m.type==='state'&&m.state.phase==='vote')){assert.equal(m.state.votes,undefined);assert.equal(m.state.result,undefined);}
const sentBeforeChoice=traffic.filter(m=>m.type==='vote').length;b.choose(2);assert.equal(traffic.filter(m=>m.type==='vote').length,sentBeforeChoice);assert(host.text().includes('2/3 ont validé leur vote'));assert(!host.text().includes('Les votes sont révélés'));b.click('Valider mon vote');assert(b.text().includes('Les votes sont révélés'));assert(host.text().includes('Égalité ou aucun vote'));
host.click('Manche suivante');host.vote(0);a.vote(0);
// La coupure du troisième joueur ne vaut pas validation de sa réponse.
// Les deux clients actifs sont créés dans l’ordre Alice puis Bob.
const activeGuests=[...peers.values()].filter(p=>p.channels.some(c=>c.peer.startsWith('novyland-dlh-')&&c.open));
assert.equal(activeGuests.length,2);activeGuests[1].destroy();flush();
assert(!host.text().includes('Les votes sont révélés'));
assert(host.text().includes('2/3 ont validé leur vote'));
host.click('Continuer sans les joueurs déconnectés');assert(a.text().includes('Les votes sont révélés'));
host.click('Manche suivante');host.click('Terminer le vote et révéler');assert(!a.text().includes('Les votes sont révélés'));host.click('Confirmer la révélation');assert(a.text().includes('Les votes sont révélés'));
host.click('Quitter et terminer la partie');assert(a.status.textContent.includes('partie est terminée'));
console.log('OK : trois onglets avec stockage copié, 2/3 sans révélation, troisième choix actif, révélation au troisième vote, confidentialité, coupure sans révélation, exclusion explicite, révélation forcée confirmée et fermeture.');

// Parcours complet jusqu’au podium avec le véritable rendu de l’interface.
const champion=page();champion.create('Yvon');
const finalRoom=nodes(champion.app).find(n=>n.className==='code').textContent;
const runner=page(),thirdPlayer=page();runner.join('Novyland',finalRoom);thirdPlayer.join('ÉléonoreLongNomDeJoueur',finalRoom);
function cards(p){return nodes(p.app).find(n=>n.className==='scores').children;}
for(const card of cards(champion)){
  assert.equal(card.children[0].className,'player-summary');
  assert.deepEqual(card.children[0].children.map(n=>n.className),['player-name','player-points','player-status']);
  assert.equal(card.children[1].className,'dots');assert.equal(card.children[1].children.length,5);
}
champion.click('Lancer la partie');
for(let round=1;round<=5;round++){
  if(round>1)champion.click('Manche suivante');
  champion.vote(0);runner.vote(round%2===1?0:1);thirdPlayer.vote(round%2===1?1:0);
  const scores=cards(champion).map(c=>Number(c.children[0].children[1].textContent.match(/(\d+) point/)[1]));
  assert.deepEqual(scores,[...scores].sort((a,b)=>b-a));
}
champion.click('Voir le gagnant');
assert.equal(nodes(champion.app).find(n=>n.className==='winner-name').textContent,'Yvon');
const podium=nodes(champion.app).find(n=>n.className==='podium');
assert.deepEqual(podium.children.map(p=>p.children[0].textContent),['Yvon','Novyland','ÉléonoreLongNomDeJoueur']);
assert.deepEqual(podium.children.map(p=>p.attributes['data-rank']),['1','2','3']);
assert.equal(nodes(champion.app).find(n=>n.className==='final-ranking').children.length,3);
if(process.argv.includes('--render-fixtures')){
  // Captures HTML temporaires du rendu réellement produit, pour le contrôle CSS.
  const path=require('node:path'),root=path.dirname(require.resolve('../script.js'));
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function html(n){const attrs={...n.attributes};if(n.className)attrs.class=n.className;return '<'+n.tagName+Object.entries(attrs).map(([k,v])=>' '+k+'="'+esc(v)+'"').join('')+'>'+esc(n.textContent)+n.children.map(html).join('')+'</'+n.tagName+'>';}
  const template=fs.readFileSync(path.join(root,'index.html'),'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'');
  const content=champion.app.children.map(html).join('');
  fs.writeFileSync(path.join(root,'_qa-victory.html'),template.replace('<main id="app"></main>','<main id="app">'+content+'</main>'));
}
champion.click('Rejouer avec les mêmes joueurs');
assert(champion.text().includes('Le salon'));assert(cards(champion).every(c=>c.children[0].children[1].textContent.includes('0 point')));
if(process.argv.includes('--render-fixtures')){
  const path=require('node:path'),root=path.dirname(require.resolve('../script.js'));
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function html(n){const attrs={...n.attributes};if(n.className)attrs.class=n.className;return '<'+n.tagName+Object.entries(attrs).map(([k,v])=>' '+k+'="'+esc(v)+'"').join('')+'>'+esc(n.textContent)+n.children.map(html).join('')+'</'+n.tagName+'>';}
  const template=fs.readFileSync(path.join(root,'index.html'),'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'');
  fs.writeFileSync(path.join(root,'_qa-rows.html'),template.replace('<main id="app"></main>','<main id="app">'+champion.app.children.map(html).join('')+'</main>'));
}
console.log('OK : nom, points et statut sur une ligne, jetons dessous, tri des scores après chaque manche, podium exact, classement final et revanche.');

// Régression exacte : un joueur parti, un déconnecté, trois toujours actifs.
const mixedHost=page();mixedHost.create('Hôte mixte');
const mixedRoom=nodes(mixedHost.app).find(n=>n.className==='code').textContent;
const mixedA=page(),mixedB=page(),departed=page(),offline=page();
mixedA.join('Alice',mixedRoom);mixedB.join('Bob',mixedRoom);departed.join('Parti',mixedRoom);offline.join('Hors ligne',mixedRoom);
const offlinePeer=[...peers.values()].at(-1);
mixedHost.click('Lancer la partie');departed.click('Quitter la partie');
mixedHost.vote(0);mixedA.vote(0);offlinePeer.destroy();flush();
assert(mixedHost.text().includes('2/4 ont validé leur vote'));
mixedHost.click('Continuer sans les joueurs déconnectés');assert(mixedHost.text().includes('2/3 ont validé leur vote'));
assert(!mixedHost.text().includes('Les votes sont révélés'));
mixedB.vote(1);assert(mixedHost.text().includes('Les votes sont révélés'));
assert(mixedB.text().includes('Les votes sont révélés'));
mixedHost.click('Quitter et terminer la partie');
console.log('OK : départ + coupure, décision explicite de continuer, attente de la dernière validation.');

// Une liaison silencieuse reste ouverte : le délai de présence doit aussi débloquer.
const timeoutHost=page();timeoutHost.create('Hôte délai');
const timeoutRoom=nodes(timeoutHost.app).find(n=>n.className==='code').textContent;
const awake=page(),silent=page();awake.join('Actif',timeoutRoom);
const awakePeer=[...peers.values()].at(-1);silent.join('Silencieux',timeoutRoom);
timeoutHost.click('Lancer la partie');timeoutHost.vote(0);awake.vote(0);
assert(!timeoutHost.text().includes('Les votes sont révélés'));
clock+=21000;
awakePeer.channels.find(c=>c.open).send({type:'ping'});flush();
timeoutHost.intervals.forEach(fn=>fn());flush();
assert(!timeoutHost.text().includes('Les votes sont révélés'));
assert(!awake.text().includes('Les votes sont révélés'));
assert(timeoutHost.text().includes('2/3 ont validé leur vote'));
timeoutHost.click('Continuer sans les joueurs déconnectés');assert(awake.text().includes('Les votes sont révélés'));
timeoutHost.click('Quitter et terminer la partie');
console.log('OK : délai de présence sans révélation prématurée ; continuation décidée par l’hôte.');
