const HASHTAGS=[
 "#EpicFail",
 "#Oops",
 "#MauvaiseIdée",
 "#JourSans",
 "#OnAvaitDitNon",
 "#TropTard",
 "#MissionRatée",
 "#ÇaDevaitArriver",
 "#Erreur404",
 "#ToutAllaitBien",
 "#FailDuJour",
 "#PasMonMeilleurMoment",
 "#Malaise",
 "#embarras",
 "#Gênant",
 "#PourquoiJaiFaitÇa",
 "#SilenceGênant",
 "#RegardFuyant",
 "#OnOublieÇa",
 "#MomentGênant",
 "#TropVrai",
 "#ÇaPiqueLesYeux",
 "#TropMignon",
 "#CoupDeCœur",
 "#Bonheur",
 "#InstantMagique",
 "#Love",
 "#SourireGaranti",
 "#PetitBonheur",
 "#TropChou",
 "#FeelGood",
 "#ÇaFaitDuBien",
 "#Catastrophe",
 "#Drame",
 "#CestLaFin",
 "#PlusJamais",
 "#ThisEscalatedQuickly",
 "#Panique",
 "#Tragédie",
 "#ChaosTotal",
 "#RienNeVaPlus",
 "#IlEstTropTard",
 "#CommeUnBoss",
 "#Legend",
 "#Respect",
 "#Mood",
 "#Vibe",
 "#StyleDeVie",
 "#ConfianceMax",
 "#Masterclass",
 "#RegardeMoiÇa",
 "#JeGère",
 "#WTF",
 "#MaisPourquoi",
 "#Inexplicable",
 "#OnEnParleraPlusTard",
 "#JeComprendsRien",
 "#QuiAFaitÇa",
 "#CestLouche",
 "#UniversParallèle",
 "#TropArrosé",
 "#RegretsDuMatin",
 "#MauvaiseDécision",
 "#SexyFail",
 "#PireSouvenir",
 "#AfterParty",
 "#Culpabilité",
 "#UnPeuDeTrop",
 "#JusteUnVerreDeTrop",
 "#NuitBlanche",
 "#CrashMatinal",
 "#QuoiDeMieux",
 "#MomentTabou",
 "#SansFiltre",
 "#MauvaisPlan"
];
const IMAGES=["images/image-01.jpg", "images/image-02.jpg", "images/image-03.jpg", "images/image-04.jpg", "images/image-05.jpg", "images/image-06.jpg", "images/image-07.jpg", "images/image-08.jpg", "images/image-09.jpg", "images/image-10.jpg", "images/image-11.jpg", "images/image-12.jpg", "images/image-13.jpg", "images/image-14.jpg", "images/image-15.jpg", "images/image-16.jpg", "images/image-17.jpg", "images/image-18.jpg", "images/image-19.jpg", "images/image-20.jpg", "images/image-21.jpg", "images/image-22.jpg", "images/image-23.jpg", "images/image-24.jpg", "images/image-25.jpg", "images/image-26.jpg", "images/image-27.jpg", "images/image-28.jpg", "images/image-29.jpg", "images/image-30.jpg", "images/image-31.jpg"];
const WIN=5,MAXP=8,MINP=3,PFX='novyland-dlh-';
const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const draw=(deck,all,n)=>{if(deck.length<n)deck.push(...shuffle(all.filter(x=>!deck.includes(x))));return deck.splice(0,n)};
const store={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}}};
const me={pid:store.get('dlh-pid')||'p'+Math.random().toString(36).slice(2,10),name:store.get('dlh-name')||''};
store.set('dlh-pid',me.pid);
let lastKey='',peer=null,conn=null,host=false,H=null,S=null,mine=null,sel=null,lastN=-1,status='',code='',typed={name:me.name,code:new URLSearchParams(location.search).get('p')||''};

/* ---------- Hôte : état de la partie ---------- */
function createGame(name,k=0){
  me.name=name;store.set('dlh-name',name);
  code=String(1000+Math.random()*9000|0);
  peer=new Peer(PFX+code);
  peer.on('open',()=>{
    host=true;me.pid='host';
    H={phase:'lobby',n:0,players:[{pid:'host',name,pts:0,on:true}],votes:{},tagDeck:[],imgDeck:[]};
    peer.on('connection',onConn);publish();
  });
  peer.on('error',e=>{
    if(e.type==='unavailable-id'&&k<5){peer.destroy();createGame(name,k+1)}
    else{status='Impossible de créer la partie ('+e.type+').';host=false;home()}
  });
}
function onConn(c){
  c.on('data',m=>onMsg(c,m));
  c.on('close',()=>drop(c));c.on('error',()=>drop(c));
}
function onMsg(c,m){
  if(!m||!H)return;
  if(m.t==='join'){
    const name=String(m.name||'').trim().slice(0,20),pid=String(m.pid||'');
    let p=H.players.find(x=>x.pid===pid);
    if(p){p.conn=c;p.on=true}
    else if(H.phase!=='lobby')return c.send({t:'err',m:'La partie a déjà commencé.'});
    else if(H.players.length>=MAXP)return c.send({t:'err',m:'La partie est complète (8 joueurs).'});
    else{p={pid,name:name||'Joueur '+(H.players.length+1),pts:0,on:true,conn:c};H.players.push(p)}
    c.pid=pid;publish();
  }else if(m.t==='vote'&&H.phase==='vote'&&c.pid&&Number.isInteger(m.i)&&m.i>=0&&m.i<6){
    H.votes[c.pid]=m.i;
    if(!maybeReveal())publish();
  }
}
function drop(c){
  if(!H)return;
  const p=H.players.find(x=>x.conn===c);if(!p)return;
  p.conn=null;p.on=false;
  if(H.phase==='lobby')H.players=H.players.filter(x=>x!==p);
  if(!maybeReveal())publish();
}
function view(pid){
  return{s:{code,phase:H.phase,n:H.n,img:H.img,tags:H.tags,res:H.res,
    players:H.players.map(p=>({pid:p.pid,name:p.name,pts:p.pts,on:p.on,voted:p.pid in H.votes}))},
    mine:H.votes[pid]??null};
}
function publish(){
  H.players.forEach(p=>{if(p.conn&&p.conn.open)p.conn.send({t:'s',...view(p.pid)})});
  const v=view('host');S=v.s;mine=v.mine;render();
}
function hostStart(){if(H.phase==='lobby'&&H.players.filter(p=>p.on).length>=MINP)newRound()}
function newRound(){
  H.n++;H.phase='vote';H.votes={};H.res=null;
  H.img=draw(H.imgDeck,IMAGES,1)[0];H.tags=draw(H.tagDeck,HASHTAGS,6);publish();
}
function maybeReveal(){
  if(H.phase!=='vote')return false;
  const on=H.players.filter(p=>p.on);
  if(on.length&&on.every(p=>p.pid in H.votes)){reveal();return true}
  return false;
}
function reveal(){
  if(H.phase!=='vote'||!Object.keys(H.votes).length)return;
  const counts=H.tags.map((_,i)=>Object.values(H.votes).filter(v=>v===i).length),max=Math.max(...counts);
  const top=counts.map((c,i)=>c===max?i:-1).filter(i=>i>=0),win=top.length===1?top[0]:null;
  const voters=H.tags.map((_,i)=>H.players.filter(p=>H.votes[p.pid]===i).map(p=>p.name));
  if(win!==null)H.players.forEach(p=>{if(H.votes[p.pid]===win)p.pts++});
  const best=Math.max(...H.players.map(p=>p.pts)),leaders=H.players.filter(p=>p.pts===best);
  H.res={counts,voters,win,max,over:best>=WIN&&leaders.length===1,tieAtTop:best>=WIN&&leaders.length>1};
  H.phase='reveal';publish();
}
function hostNext(){
  if(H.phase!=='reveal')return;
  if(H.res.over){H.phase='end';publish()}else newRound();
}
function hostAgain(){H.players.forEach(p=>p.pts=0);H.n=0;newRound()}

/* ---------- Joueur : connexion à l’hôte ---------- */
function joinGame(c,name){
  code=c;me.name=name;store.set('dlh-name',name);
  status='Connexion à la partie…';home();connect();
}
function connect(){
  if(!peer||peer.destroyed){
    peer=new Peer();peer.on('open',dial);
    peer.on('error',e=>{
      if(e.type==='peer-unavailable'){status='Aucune partie avec ce numéro.';S=null;home()}
      else if(!S){status='Connexion impossible ('+e.type+').';home()}
    });
  }else if(peer.open)dial();
}
function dial(){
  const c=peer.connect(PFX+code,{reliable:true});conn=c;
  const to=setTimeout(()=>{if(!c.open&&conn===c){status='La partie ne répond pas. Vérifie le numéro et ta connexion.';S?render():home()}},12000);
  c.on('open',()=>{clearTimeout(to);status='';c.send({t:'join',pid:me.pid,name:me.name})});
  c.on('data',m=>{
    if(m.t==='s'){S=m.s;mine=m.mine;status='';render()}
    else if(m.t==='err'){status=m.m;S=null;home()}
    else if(m.t==='bye')resetLocal('L’hôte a terminé la partie.');
  });
  c.on('close',()=>{if(conn===c){conn=null;if(S){status='Connexion perdue, reconnexion…';render();setTimeout(connect,2000)}}});
}
document.addEventListener('visibilitychange',()=>{
  if(!host&&S&&document.visibilityState==='visible'&&(!conn||!conn.open))connect();
});
function sendVote(i){
  if(host){if(H.phase==='vote'){H.votes.host=i;if(!maybeReveal())publish()}}
  else if(conn&&conn.open)conn.send({t:'vote',i});
}

function resetLocal(msg){
  try{if(conn)conn.close()}catch(e){}
  try{if(peer)peer.destroy()}catch(e){}
  peer=null;conn=null;host=false;H=null;S=null;mine=null;sel=null;lastN=-1;lastKey='';code='';
  me.pid=store.get('dlh-pid');status=msg||'';home();
}
function hostEnd(){
  if(!H)return;
  H.players.forEach(p=>{if(p.conn&&p.conn.open)p.conn.send({t:'bye'})});
  setTimeout(()=>resetLocal('Partie terminée.'),150);
}
function foot(){return host?'<button class="btn alt" id="end">Terminer la partie</button>':'<button class="btn alt" id="lv">Quitter la partie</button>'}
function bindFoot(){
  const e=$('#end'),l=$('#lv');
  if(e)e.onclick=()=>{if(confirm('Terminer la partie pour tous les joueurs et revenir à l’accueil ?'))hostEnd()};
  if(l)l.onclick=()=>{if(confirm('Quitter la partie ?'))resetLocal('Tu as quitté la partie.')};
}

/* ---------- Affichage ---------- */
function home(){
  app.innerHTML=`<h1><b>#</b>LeMeilleurHashTag</h1>
  <p class="sub">Le jeu qui transforme les images en hashtags. Chacun vote en secret depuis son téléphone pour le meilleur hashtag. Ceux qui ont voté pour le gagnant marquent 1 point. Premier à ${WIN} points gagne.</p>
  ${status?`<p class="status" role="status">${esc(status)}</p>`:''}
  <label class="lbl" for="nm">Ton nom</label><input id="nm" maxlength="20" placeholder="Ton nom" value="${esc(typed.name)}" autocomplete="nickname">
  <button class="btn" id="mk">Créer une partie</button>
  <p class="or">ou rejoindre une partie</p>
  <label class="lbl" for="cd">Numéro de la partie</label><input id="cd" inputmode="numeric" maxlength="4" placeholder="1234" value="${esc(typed.code)}">
  <button class="btn alt" id="jn">Rejoindre</button>`;
  const nm=$('#nm'),cd=$('#cd');
  nm.oninput=()=>typed.name=nm.value;cd.oninput=()=>{cd.value=cd.value.replace(/\D/g,'');typed.code=cd.value};
  $('#mk').onclick=()=>{typed.name=nm.value.trim()||'Hôte';status='Création de la partie…';home();createGame(typed.name)};
  $('#jn').onclick=()=>{
    if(!/^\d{4}$/.test(cd.value)){status='Entre le numéro à 4 chiffres de la partie.';return home()}
    typed.name=nm.value.trim()||'Joueur';joinGame(cd.value,typed.name);
  };
}
function board(){
  return `<div class="score">${S.players.map(p=>`<div class="${p.pid===me.pid?'me':''} ${p.on?'':'off'}"><strong>${esc(p.name)}</strong> ${p.pts}${S.phase==='vote'&&p.voted?' ✓':''}<span class="pips">${Array.from({length:WIN},(_,k)=>`<i class="${k<p.pts?'on':''}"></i>`).join('')}</span></div>`).join('')}</div>`;
}
function photo(){return `<section class="photo"><small>Manche ${S.n} · Image ${IMAGES.indexOf(S.img)+1}</small><img src="${esc(S.img)}" alt="Image à décrire en hashtag"></section>`}
const bar=()=>status?`<p class="status" role="status">${esc(status)}</p>`:'';
function render(){
  if(!S)return home();
  if(S.n!==lastN){lastN=S.n;sel=null}
  const k=S.phase+S.n;if(k!==lastKey){lastKey=k;window.scrollTo(0,0)}
  ({lobby:rLobby,vote:rVote,reveal:rReveal,end:rEnd})[S.phase]();
}
function rLobby(){
  const n=S.players.filter(p=>p.on).length,link=location.href.split('?')[0].split('#')[0]+'?p='+S.code;
  app.innerHTML=`<h1><b>#</b>LeMeilleurHashTag</h1>${bar()}
  <p class="sub">${host?'Les joueurs entrent ce numéro sur leur téléphone :':'Tu as rejoint la partie.'}</p>
  <div class="code" aria-label="Numéro de la partie ${S.code}">${S.code}</div>
  ${host?'<button class="btn alt" id="sh">Partager le lien</button>':''}
  <h2 style="margin:24px 0 10px">Joueurs (${n}/${MAXP})</h2>
  <ul class="plist">${S.players.map(p=>`<li class="${p.on?'':'off'}">${esc(p.name)}${p.pid===me.pid?' (toi)':''}${p.pid==='host'?' · hôte':''}</li>`).join('')}</ul>
  ${host?`<button class="btn" id="go" ${n<MINP?'disabled':''}>Lancer la partie</button>${n<MINP?`<p class="sub">Il faut au moins ${MINP} joueurs.</p>`:''}`:'<p class="sub">En attente du lancement par l’hôte…</p>'}${foot()}`;
  if(host){
    $('#go').onclick=hostStart;
    $('#sh').onclick=async()=>{
      try{if(navigator.share)await navigator.share({title:'#LeMeilleurHashTag',text:'Rejoins ma partie ! Numéro '+S.code,url:link});else{await navigator.clipboard.writeText(link);status='Lien copié.';render()}}catch(e){}
    };
  }
  bindFoot();
}
function rVote(){
  const on=S.players.filter(p=>p.on),done=on.filter(p=>p.voted).length;
  app.innerHTML=board()+photo()+bar()+`<h3 style="margin-bottom:12px">Choisis ton hashtag</h3>
  <div class="tags">${S.tags.map((t,i)=>`<button class="tag" aria-pressed="${(sel??mine)===i}" data-i="${i}"><span class="n">${i+1}</span><span class="t">${esc(t)}</span><span></span></button>`).join('')}</div>
  <button class="btn" id="ok" ${sel===null||sel===mine?'disabled':''}>${mine===null?'Valider mon vote':'Changer mon vote'}</button>
  <p class="sub" style="margin-top:12px">${mine!==null?'Vote enregistré. ':''}${done}/${on.length} ont voté.</p>
  ${host?`<button class="btn alt" id="rv" ${done?'':'disabled'}>Révéler maintenant</button>`:''}${foot()}`;
  app.querySelectorAll('button.tag').forEach(b=>b.onclick=()=>{sel=+b.dataset.i;rVote()});
  $('#ok').onclick=()=>{const i=sel;sendVote(i);sel=null;if(!host){mine=i;rVote()}};
  if(host)$('#rv').onclick=reveal;
  bindFoot();
}
function rReveal(){
  const r=S.res,tot=Math.max(1,r.counts.reduce((a,b)=>a+b,0));
  const msg=r.win!==null?`${esc(S.tags[r.win])} l’emporte avec ${r.max} vote${r.max>1?'s':''}.`:'Égalité parfaite : personne ne marque de point.';
  app.innerHTML=board()+photo()+`<div class="tags">${S.tags.map((t,i)=>`<div class="tag ${i===r.win?'win':''}"><span class="n">${i+1}</span><span class="t">${esc(t)}</span><span class="v">${r.voters[i].map(esc).join(', ')||'—'}</span><span class="bar" style="width:${r.counts[i]/tot*100}%"></span></div>`).join('')}</div>
  <p class="msg">${msg}${r.tieAtTop?' Égalité en tête : on rejoue une manche.':''}</p>
  ${host?`<button class="btn" id="nx">${r.over?'Voir le gagnant':'Manche suivante'}</button>`:'<p class="sub">En attente de l’hôte…</p>'}${foot()}`;
  if(host)$('#nx').onclick=hostNext;
  bindFoot();
}
function rEnd(){
  const s=[...S.players].sort((a,b)=>b.pts-a.pts);
  app.innerHTML=`<div class="cover" style="padding-bottom:20px"><h1><b>${esc(s[0].name)}</b></h1><p class="msg">remporte la partie en ${S.n} manches.</p></div>
  <ol class="rank">${s.map(p=>`<li>${esc(p.name)} : ${p.pts} point${p.pts>1?'s':''}</li>`).join('')}</ol>
  ${host?'<button class="btn" id="again">Rejouer avec les mêmes joueurs</button>':'<p class="sub">L’hôte peut relancer une partie.</p>'}${foot()}`;
  if(host)$('#again').onclick=hostAgain;
  bindFoot();
}
home();
