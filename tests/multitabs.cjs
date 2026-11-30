/* Régression de l’interface et du transport : trois pages avec sessionStorage
   initialement copié, comme peut le faire une duplication d’onglet.
   Transport PeerJS simulé, sans dépendance et sans connexion externe. */
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const {EventEmitter}=require('node:events');
const {randomUUID}=require('node:crypto');
const source=fs.readFileSync(require.resolve('../script.js'),'utf8');
const jobs=[];const peers=new Map();const traffic=[];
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
function page(initial={}){
  const app=new Element('main'),status=new Element('p');
  const document={activeElement:null,visibilityState:'visible',createElement:t=>new Element(t),addEventListener(){},getElementById(id){if(id==='app')return app;if(id==='status')return status;return nodes(app).find(n=>n.id===id);}};
  const storage=new Map(Object.entries(initial)),intervals=[];
  const context={document,Peer,crypto:{randomUUID},URLSearchParams,URL,location:{search:'',href:'https://example.test/'},navigator:{},window:{addEventListener(){}},sessionStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},setInterval:fn=>intervals.push(fn),setTimeout:(fn,ms)=>{if(ms<=300)defer(fn);return 1;},clearTimeout(){}};
  vm.runInNewContext(source,context);
  return {app,status,storage,intervals,field(id,value){document.getElementById(id).value=value;},click(text){const b=nodes(app).find(n=>n.tagName==='button'&&n.textContent===text);assert(b,`Bouton absent : ${text}`);assert(!b.disabled,`Bouton désactivé : ${text}`);b.onclick();flush();},create(name){this.field('name',name);nodes(app).find(n=>n.tagName==='form').onsubmit({preventDefault(){}});flush();},join(name,room){this.field('name',name);this.field('code',room);this.click('Rejoindre');},vote(index){const b=nodes(app).filter(n=>n.className==='choice')[index];assert(b&&!b.disabled,'Choix indisponible');b.onclick();this.click('Valider mon vote');},text(){return nodes(app).map(n=>n.textContent).join(' ');}};
}
const copied={'dlh-identity':JSON.stringify({id:randomUUID(),token:randomUUID()})};
const host=page();host.create('Hôte');const room=nodes(host.app).find(n=>n.className==='code').textContent;
const a=page(copied),b=page(copied);a.join('Alice',room);b.join('Bob',room);
assert(host.text().includes('3/8 joueurs connectés'),'Les trois onglets doivent être trois joueurs distincts');
assert.notEqual(a.storage.get('dlh-identity'),b.storage.get('dlh-identity'),'Les identités copiées doivent être renouvelées lors d’une nouvelle jointure');
const duplicate=page(Object.fromEntries(a.storage));duplicate.click('Retrouver la partie '+room);assert(duplicate.status.textContent.includes('déjà actif'));assert(host.text().includes('3/8 joueurs connectés'));assert(a.text().includes('Le salon'));

host.click('Lancer la partie');host.vote(0);a.vote(1);
assert(b.text().includes('2/3 ont voté'));
assert(!b.text().includes('Les votes sont révélés'),'Deux votes ne doivent pas révéler une manche de trois joueurs');
assert(nodes(b.app).some(n=>n.className==='choice'&&!n.disabled),'Le troisième onglet doit encore pouvoir choisir');
for(const m of traffic.filter(m=>m.type==='state'&&m.state.phase==='vote')){assert.equal(m.state.votes,undefined);assert.equal(m.state.result,undefined);}
b.vote(2);assert(b.text().includes('Les votes sont révélés'));assert(host.text().includes('Égalité ou aucun vote'));
host.click('Manche suivante');host.vote(0);a.vote(0);
// Une disparition réseau du troisième joueur ne compte pas comme son vote.
// Les deux clients actifs sont créés dans l’ordre Alice puis Bob.
const activeGuests=[...peers.values()].filter(p=>p.channels.some(c=>c.peer.startsWith('novyland-dlh-')&&c.open));
assert.equal(activeGuests.length,2);activeGuests[1].destroy();flush();
assert(!host.text().includes('Les votes sont révélés'));
assert(host.text().includes('2/3 ont voté'));
host.click('Terminer le vote et révéler');assert(a.text().includes('Les votes sont révélés'));
host.click('Quitter et terminer la partie');assert(a.status.textContent.includes('partie est terminée'));
console.log('OK : trois onglets avec stockage copié, 2/3 sans révélation, troisième choix actif, révélation au troisième vote, confidentialité, déconnexion sans révélation, action hôte et fermeture.');
