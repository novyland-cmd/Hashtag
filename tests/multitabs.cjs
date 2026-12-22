/* Régression de l’interface et du transport : trois pages avec sessionStorage
   initialement copié, comme peut le faire une duplication d’onglet.
   WebSocket simulé avec le serveur de jeu réel, sans dépendance et sans connexion externe. */
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const {Room}=require('../server/room.cjs');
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
const rooms=new Map();
class WebSocket {
  constructor(url){
    if(!rooms.has(url))rooms.set(url,new Room(null,()=>{},()=>clock));
    this.room=rooms.get(url);
    this.readyState=1;
    this.server={
      readyState:1,
      send:data=>{traffic.push(JSON.parse(data));defer(()=>this.onmessage({data}));},
      close:()=>this.close()
    };
    peers.set(this,this);
    defer(()=>this.onopen());
  }
  send(data){
    const m=JSON.parse(data);
    traffic.push(m);
    defer(()=>this.room.receive(this.server,m));
  }
  close(){
    if(this.readyState!==1)return;
    this.server.readyState=this.readyState=3;
    peers.delete(this);
    defer(()=>{this.room.disconnect(this.server);this.onclose();});
  }
}
function page(initial={},search='',qrGenerator=qrcode,Socket=WebSocket,localStorage,delays){
  const app=new Element('main'),status=new Element('p');
  const document={activeElement:null,visibilityState:'visible',createElement:t=>new Element(t),addEventListener(){},getElementById(id){if(id==='app')return app;if(id==='status')return status;return nodes(app).find(n=>n.id===id);}};
  const storage=new Map(Object.entries(initial)),intervals=[];
  const shared=[];
  const context={document,localStorage,WebSocket:Socket,Date:TestDate,crypto:{randomUUID},URLSearchParams,URL,qrcode:qrGenerator,location:{search,href:'https://example.test/Hashtag/'+search+'#accueil'},navigator:{share:data=>shared.push(data.url)},window:{addEventListener(){}},sessionStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},setInterval:fn=>intervals.push(fn),setTimeout:(fn,ms)=>{if(delays){delays.set(fn,ms);return fn;}if(ms<=300||Socket!==WebSocket)defer(fn);return 1;},clearTimeout(fn){delays?.delete(fn);}};
  vm.runInNewContext(source,context);
  return {app,status,storage,intervals,shared,field(id,value){const input=document.getElementById(id);input.value=value;input.oninput?.();},click(text){const b=nodes(app).find(n=>n.tagName==='button'&&n.textContent===text);assert(b,`Bouton absent : ${text}`);assert(!b.disabled,`Bouton désactivé : ${text}`);b.onclick();flush();},create(name){
    if(document.getElementById('back-home'))this.click('Retour');
    this.click('Créer une partie');this.field('name',name);
    nodes(app).find(n=>n.tagName==='form').onsubmit({preventDefault(){}});flush();
  },join(name,room){
    if(!document.getElementById('code'))this.click('Rejoindre une partie');
    this.field('name',name);this.field('code',room);const form=nodes(app).find(n=>n.tagName==='form');assert(!nodes(app).find(n=>n.id==='join-submit').disabled);form.onsubmit({preventDefault(){}});flush();},choose(index){const b=nodes(app).filter(n=>n.className==='choice')[index];assert(b&&!b.disabled,'Choix indisponible');b.onclick();flush();},vote(index){this.choose(index);this.click('Valider mon vote');},text(){return nodes(app).map(n=>n.textContent).join(' ');}};
}
// Deux parcours distincts et retour au menu.
const home=page();
const homeNode=(p,id)=>nodes(p.app).find(n=>n.id===id);
assert(!homeNode(home,'name'));
assert(!homeNode(home,'code'));
home.click('Créer une partie');
assert(!homeNode(home,'code'));
assert(homeNode(home,'create-room').disabled);
home.field('name','Yvon');
assert(!homeNode(home,'create-room').disabled);
home.click('Retour');
home.click('Rejoindre une partie');
assert.equal(homeNode(home,'name').value,'Yvon');
assert(homeNode(home,'join-submit').disabled);
assert.equal(homeNode(home,'join-submit').type,'submit');
assert(!homeNode(home,'create-room'));
home.field('name','   ');home.field('code','1234');assert(homeNode(home,'join-submit').disabled);
home.field('name','Invité');home.field('code','12');assert(homeNode(home,'join-submit').disabled);
home.field('code','ab12 34');assert.equal(homeNode(home,'code').value,'1234');assert(!homeNode(home,'join-submit').disabled);
home.field('code','');nodes(home.app).find(n=>n.tagName==='form').onsubmit({preventDefault(){}});
assert.equal(peers.size,0,'Entrée sans numéro ne doit pas créer de partie');
const invite=page({},'?p=4821');assert.equal(homeNode(invite,'code').value,'4821');
assert(homeNode(invite,'join-submit').disabled);invite.field('name','Invité');assert(!homeNode(invite,'join-submit').disabled);
console.log('OK : création, retour et jointure, validation des champs, clavier numérique, lien prérempli et Entrée sans création accidentelle.');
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
const activeGuests=[...peers.values()].filter(p=>p.room.game?.players[0].id!==p.room.clients.get(p.server)?.id);
assert.equal(activeGuests.length,2);activeGuests[1].close();flush();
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
mixedHost.vote(0);mixedA.vote(0);offlinePeer.close();flush();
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
awakePeer.send(JSON.stringify({type:'ping'}));flush();
const hostConnection=[...peers.values()].find(p=>p.room===awakePeer.room);
hostConnection.send(JSON.stringify({type:'ping'}));flush();
awakePeer.room.sweep();flush();
assert(!timeoutHost.text().includes('Les votes sont révélés'));
assert(!awake.text().includes('Les votes sont révélés'));
assert(timeoutHost.text().includes('2/3 ont validé leur vote'));
timeoutHost.click('Continuer sans les joueurs déconnectés');assert(awake.text().includes('Les votes sont révélés'));
timeoutHost.click('Quitter et terminer la partie');
console.log('OK : délai de présence sans révélation prématurée ; continuation décidée par l’hôte.');

// La reprise de l’hôte conserve la salle et ses droits.
const original=page();
original.create('Hôte');
const recoveryCode=nodes(original.app).find(n=>n.className==='code').textContent;
[...peers.values()].at(-1).close();flush();
const restored=page(Object.fromEntries(original.storage));
restored.click('Retrouver ma partie '+recoveryCode);
assert(restored.text().includes('Lancer la partie'));
restored.click('Quitter et terminer la partie');
console.log('OK : reprise de la place de l’hôte après rechargement.');

// Simuler quatre connexions sans réponse, puis vérifier le retour à l’accueil.
let attempts=0;
class SilentSocket {
  constructor(){attempts++;}
  close(){}
}
const failed=page({},'',qrcode,SilentSocket);
failed.join('Test','5432');
assert.equal(attempts,4);
assert(failed.status.textContent.includes('4 essais'));
assert.equal(homeNode(failed,'code').value,'5432');
assert(!homeNode(failed,'join-submit').disabled);
console.log('OK : arrêt après quatre essais et numéro conservé.');

// Une partie commencée refuse les nouveaux joueurs. Rejoindre avec le même
// nom et le même code doit donc réutiliser la place déjà confirmée.
const trio=page(),second=page(),third=page();
trio.create('Yvon');
const trioCode=nodes(trio.app).find(n=>n.className==='code').textContent;
second.join('Julie',trioCode);third.join('Marc',trioCode);
trio.click('Lancer la partie');third.vote(0);trio.vote(0);
const oldGuest=[...peers.values()].at(-1);
oldGuest.close();flush();
const again=page(Object.fromEntries(third.storage));
again.join('Marc',trioCode);
assert(again.text().includes('Changer mon vote'),'Le joueur doit retrouver son vote');
assert.equal(again.storage.get('dlh-identity'),third.storage.get('dlh-identity'));
assert.equal(oldGuest.room.game.players.length,3);
second.vote(1);
assert(again.text().includes('Les votes sont révélés'));
console.log('OK : reprise par nom et numéro à trois joueurs, sans perte du vote.');

const data=new Map(), delays=new Map();
const browser={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
let outage=false;
class MobileSocket {
  constructor(url){return outage?new SilentSocket():new WebSocket(url);}
}
const mobile=page({},'',qrcode,MobileSocket,browser,delays);
const organizer=page(),friend=page();
organizer.create('Hôte');
const mobileCode=nodes(organizer.app).find(n=>n.className==='code').textContent;
friend.join('Alice',mobileCode);mobile.join('Bob',mobileCode);
organizer.click('Lancer la partie');
organizer.vote(1);friend.vote(1);
outage=true;
const mobileLink=[...peers.values()].at(-1);
mobileLink.close();flush();
for(let i=0;i<6;i++){
  const [fn]=delays.keys();
  delays.delete(fn);fn();flush();
}
assert(mobile.text().includes('Reprendre la partie'));
assert(organizer.text().includes('2/3 ont validé'));
outage=false;
mobile.click('Reprendre la partie');
assert(mobile.text().includes('2/3 ont validé'));
[...peers.values()].at(-1).close();flush();
const reopened=page({},'?p='+mobileCode,qrcode,WebSocket,browser);
reopened.join('Bob',mobileCode);
reopened.vote(2);
assert(reopened.text().includes('Les votes sont révélés'));
assert.equal(mobileLink.room.game.players.length,3);
reopened.click('Quitter la partie');
assert.equal(data.size,0);
console.log('OK : longue coupure, reprise manuelle, nouvel onglet QR et validation du troisième vote.');
