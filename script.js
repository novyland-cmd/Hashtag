// Liste fournie par Yvon Landry, doublons retirés (casse ignorée).
const HASHTAGS = [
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
  "#Animaux",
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
  "#PartiEnVrille",
  "#Panique",
  "#Tragédie",
  "#ChaosTotal",
  "#RienNeVaPlus",
  "#CommeUnBoss",
  "#Legend",
  "#Respect",
  "#Ambiance",
  "#Nature",
  "#StyleDeVie",
  "#ConfianceMax",
  "#Masterclass",
  "#RegardeMoiÇa",
  "#JeGère",
  "#WTF",
  "#MaisPourquoi",
  "#Inexplicable",
  "#OnEnReparleraPlusTard",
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
  "#MauvaiseDate",
  "#MêmePasPeur",
  "#LaBelleVie",
  "#Oups",
  "#OnEstBien",
  "#MomentMagique",
  "#ÇaPromet",
  "#QuelTalent",
  "#PasDePanique",
  "#EnModeVacances",
  "#LaClasse",
  "#CoupDeChance",
  "#DéfiAccepté",
  "#ToutVaBien",
  "#ÀFond",
  "#PetitePause",
  "#LeGrandSaut",
  "#EspritDéquipe",
  "#MissionImpossible",
  "#ÇaDéménage",
  "#BonneAmbiance",
  "#UnPeuPerdu",
  "#IncroyableMaisVrai",
  "#JourDeFête",
  "#OnImprovisera",
  "#PasVuPasPris",
  "#GrandNimporteQuoi",
  "#CestLaVie",
  "#ObjectifLune",
  "#DrôleDeJournée",
  "#BesoinDeCafé",
  "#QuelSpectacle",
  "#ViveLeVent",
  "#EnRoute",
  "#MystèreTotal",
  "#RetourAuxSources",
  "#SilenceÇaTourne",
  "#ÇaVaPiquer",
  "#LeBonMoment",
  "#ToujoursPlusHaut",
  "#FousRires",
  "#LArtDeRienFaire",
  "#BelleSurprise",
  "#RienÀSignaler",
  "#ChampionDuMonde",
  "#PresqueParfait",
  "#VivementDemain",
  "#EnPleineNature",
  "#LaBonneÉquipe",
  "#DrôleDIdée",
  "#ToutEnÉquilibre",
  "#ChacunSonStyle",
  "#QuelleAventure",
  "#OnSeDétend",
  "#UnAirDeFamille",
  "#DansLesNuages",
  "#ÇaSentLÉté",
  "#MonPetitBonheur",
  "#ÇaPartBien",
  "#LeSensDuDétail",
  "#SansLimites",
  "#TropFacile",
  "#MinutePapillon",
  "#AuBoutDuMonde",
  "#PlanB",
  "#AttentionDevant",
  "#JoieDeVivre",
  "#ToutUnProgramme",
  "#QuelCourage",
  "#CommeUnLundi",
  "#BelleÉnergie",
  "#PasToutCompris",
  "#ÀLaFolie",
  "#FinDuSuspense"
];

// Noms exacts du dépôt Git : JPEG en minuscules, PNG avec leur casse d’origine.
const IMAGE_FILES = [
  "images/image-01.jpg",
  "images/image-02.jpg",
  "images/image-03.jpg",
  "images/image-04.jpg",
  "images/image-05.jpg",
  "images/image-06.jpg",
  "images/image-07.jpg",
  "images/image-08.jpg",
  "images/image-09.jpg",
  "images/image-10.jpg",
  "images/image-11.jpg",
  "images/image-12.jpg",
  "images/image-13.jpg",
  "images/image-14.jpg",
  "images/image-15.jpg",
  "images/image-16.jpg",
  "images/image-17.jpg",
  "images/image-18.jpg",
  "images/image-19.jpg",
  "images/image-20.jpg",
  "images/image-21.jpg",
  "images/image-22.jpg",
  "images/image-23.jpg",
  "images/image-24.jpg",
  "images/image-25.jpg",
  "images/image-26.jpg",
  "images/image-27.jpg",
  "images/image-28.jpg",
  "images/image-29.jpg",
  "images/image-30.jpg",
  "images/Image-31.PNG",
  "images/Image-32.PNG",
  "images/Image-33.PNG",
  "images/Image-34.PNG",
  "images/Image-35.PNG",
  "images/Image-36.PNG",
  "images/Image-37.PNG",
  "images/Image-38.PNG",
  "images/Image-39.PNG",
  "images/Image-40.PNG",
  "images/Image-41.PNG",
  "images/Image-42.PNG",
  "images/Image-43.PNG",
  "images/Image-44.PNG",
  "images/Image-45.PNG",
  "images/Image-46.PNG",
  "images/Image-47.PNG",
  "images/Image-48.PNG"
];

const PROTOCOL = 'dlh-20261130-4';

// Moteur indépendant du navigateur, également utilisé par les tests Node.
const Game = (() => {
  function shuffle(values) {
    const a = [...values];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  class Deck {
    constructor(values) { this.values = [...values]; this.remaining = []; }
    draw(count) {
      const result = [];
      while (result.length < count) {
        if (!this.remaining.length) this.remaining = shuffle(this.values);
        // À la frontière de deux paquets, différer les doublons de cette manche.
        const index = this.remaining.findIndex(x => !result.includes(x));
        if (index < 0) throw new Error('Paquet trop petit');
        result.push(this.remaining.splice(index, 1)[0]);
      }
      return result;
    }
  }
  function create(id, name, token) {
    return { phase:'lobby', round:0, players:[{id,name,token,score:0,connected:true}],
      votes:{}, participantIds:[], excludedIds:[], images:new Deck(IMAGE_FILES.map((_,i)=>i+1)), tags:new Deck(HASHTAGS), winner:null };
  }
  function join(g,id,name,token) {
    if(g.phase==='closed') return 'L’hôte a quitté : la partie est terminée.';
    const existing = g.players.find(p=>p.id===id);
    if (existing) {
      if (existing.token!==token) return 'Identité de joueur invalide.';
      if(existing.left&&g.phase!=='lobby') return 'Vous avez quitté cette partie.';
      existing.left=false; existing.connected=true;
      // Un inscrit qui revient peut participer, sauf si l’hôte a explicitement
      // décidé de continuer sans lui pour cette manche.
      if(g.phase==='vote'&&!g.participantIds.includes(id)&&!g.excludedIds.includes(id))g.participantIds.push(id);
      return null;
    }
    if(g.phase!=='lobby') return 'Partie déjà commencée.';
    if(g.players.filter(p=>!p.left).length>=8) return 'Partie complète (8 joueurs).';
    g.players.push({id,name,token,score:0,connected:true}); return null;
  }
  function next(g) {
    if(g.phase==='lobby' && activePlayers(g.players).length<3) return false;
    if(!['lobby','reveal'].includes(g.phase) || g.winner) return false;
    g.round++; g.image=g.images.draw(1)[0]; g.options=g.tags.draw(6);
    g.votes={}; g.participantIds=g.players.filter(p=>!p.left).map(p=>p.id); g.excludedIds=[]; g.result=null; g.phase='vote'; return true;
  }
  function vote(g,id,round,choice) {
    if(g.phase!=='vote'||round!==g.round||!Number.isInteger(choice)||choice<0||choice>5) return false;
    if(!g.participantIds.includes(id)||!g.players.some(p=>p.id===id&&p.connected&&!p.left)) return false;
    g.votes[id]=choice; return true;
  }
  // La présence réseau et les votes attendus sont deux informations distinctes.
  function activePlayers(players) { return players.filter(p=>p.connected&&!p.left); }
  function ready(g) {
    const expected=g.players.filter(p=>!p.left&&g.participantIds.includes(p.id));
    return g.phase==='vote' && expected.length>0 && expected.every(p=>Number.isInteger(g.votes[p.id]));
  }
  function skipDisconnected(g) {
    if(g.phase!=='vote')return 0;
    const skipped=g.players.filter(p=>!p.left&&!p.connected&&g.participantIds.includes(p.id)&&!Number.isInteger(g.votes[p.id]));
    skipped.forEach(p=>{g.participantIds=g.participantIds.filter(id=>id!==p.id);g.excludedIds.push(p.id);});
    return skipped.length;
  }
  function reveal(g,forced=false) {
    // Sécurité centrale : seul le bouton explicite de l’hôte peut forcer.
    if(g.phase!=='vote'||(!forced&&!ready(g))) return false;
    const counts=Array(6).fill(0);
    Object.values(g.votes).forEach(v=>counts[v]++);
    const max=Math.max(...counts), leaders=counts.flatMap((v,i)=>v===max?[i]:[]);
    const winning=max>0&&leaders.length===1?leaders[0]:null;
    if(winning!==null) g.players.forEach(p=>{if(g.votes[p.id]===winning) p.score++;});
    const best=Math.max(...g.players.filter(p=>!p.left).map(p=>p.score));
    const top=g.players.filter(p=>!p.left&&p.score===best);
    g.winner=best>=5&&top.length===1?top[0].id:null;
    g.result={counts,winning}; g.phase='reveal'; return true;
  }
  function leave(g,id) {
    const p=g.players.find(p=>p.id===id);
    if(!p||p.left||g.phase==='closed') return false;
    if(id===g.players[0].id) { close(g); return true; }
    p.left=true; p.connected=false;
    g.participantIds=g.participantIds.filter(pid=>pid!==id);
    // Un départ volontaire retire le vote encore secret. Les résultats déjà
    // révélés restent un historique cohérent, avec le nom du joueur parti.
    if(['lobby','vote'].includes(g.phase)) delete g.votes[id];
    return true;
  }
  function close(g) { g.phase='closed'; g.votes={}; g.result=null; g.winner=null; }
  // Tri de présentation : copie de la liste, ordre d’inscription en cas d’égalité.
  // Les rangs sont partagés pour des scores identiques (1, 2, 2, 4).
  function ranking(players) {
    const sorted=players.map((p,index)=>({...p,joinOrder:index})).sort((a,b)=>b.score-a.score||a.joinOrder-b.joinOrder);
    let rank=0;
    return sorted.map((p,index)=>{
      if(index===0||p.score!==sorted[index-1].score)rank=index+1;
      const {joinOrder,...player}=p;
      return {...player,rank};
    });
  }
  function view(g,id) {
    // Liste blanche : aucun jeton ni paquet ni vote d’autrui pendant le vote.
    const v={phase:g.phase,round:g.round,image:g.image,options:g.options,
      players:g.players.map(p=>({id:p.id,name:p.name,score:p.score,connected:p.connected,left:!!p.left,expected:g.participantIds.includes(p.id),voted:Number.isInteger(g.votes[p.id])})),
      ownVote:g.votes[id]??null,winner:g.winner};
    if(['reveal','end'].includes(g.phase)) {v.votes={...g.votes};v.result=g.result;}
    return v;
  }
  return {Deck,create,join,next,vote,ready,reveal,view,leave,close,ranking,activePlayers,skipDisconnected};
})();
if(typeof module!=='undefined') module.exports={Game,HASHTAGS,IMAGE_FILES,PROTOCOL};

if(typeof document!=='undefined') (()=>{
  'use strict';
  const $=id=>document.getElementById(id), app=$('app');
  // L’identité et le secret restent dans CET onglet, jamais dans les vues publiques.
  const read=key=>{try{return sessionStorage.getItem(key);}catch{return null;}};
  const save=(key,value)=>{try{sessionStorage.setItem(key,value);}catch{/* Session volatile si stockage bloqué. */}};
  const uuid=()=>crypto.randomUUID();
  let identity=(()=>{try {return JSON.parse(read('dlh-identity'))||null;}catch{return null;}})()||{id:uuid(),token:uuid()};
  save('dlh-identity',JSON.stringify(identity));
  const pageId=uuid(); // Stable pendant les reconnexions de cette page uniquement.
  function newIdentity(){
    identity={id:uuid(),token:uuid()};
    save('dlh-identity',JSON.stringify(identity));save('dlh-room','');
  }
  function startJoin(room){
    if(connecting||state)return;
    // Une nouvelle inscription ne réutilise JAMAIS une identité copiée d’un
    // autre onglet. « Retrouver la partie » conserve, lui, l’identité existante.
    newIdentity();joinRoom(room);
  }
  let peer=null, conn=null, game=null, state=null, host=false, code='', name=read('dlh-name')||'';
  let selected=null, roundKey='', retryTimer=null, connecting=false, lastHost=0, online=false, fatal=false;
  let hostSeenAt=0, exiting=false, hostRevealArmed=false;
  const links=new Map(), pending=new Set();
  function status(s){if($('status').textContent!==s)$('status').textContent=s;updateHomeControls();}
  function el(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
  function button(text,fn,cls,disabled=false){const b=el('button',text,cls);b.type='button';b.disabled=disabled;b.onclick=fn;return b;}
  function send(c,data){if(c?.open){try{c.send(data);}catch{status('Connexion perdue. Reconnexion en cours…');}}}
  function getName(){const n=$('name').value.trim().slice(0,24);if(!n){$('name').reportValidity();return null;} name=n;save('dlh-name',name);return name;}
  function finish(message) {
    // Invalider les callbacks avant de fermer les canaux pour éviter les retries.
    fatal=true; exiting=false; online=false; connecting=false;
    clearTimeout(retryTimer); const oldPeer=peer;peer=null;conn=null;
    links.clear();pending.clear();game=null;state=null;code='';host=false;
    selected=null;roundKey='';hostSeenAt=0;hostRevealArmed=false;save('dlh-room','');
    oldPeer?.destroy();home();status(message);
  }
  function quit() {
    if(exiting)return;const wasHost=host;exiting=true;fatal=true;clearTimeout(retryTimer);
    if(host&&game){Game.close(game);publish();}
    else send(conn,{type:'leave'});
    // Donner au canal fiable le temps de transmettre la notification.
    setTimeout(()=>{if(exiting)finish(wasHost?'Vous avez terminé la partie pour tous.':'Vous avez quitté la partie.');},300);
  }
  function updateHomeControls(){
    const join=$('join-submit'), create=$('create-room'), recover=$('recover-room');
    if(!join)return;
    const named=!!$('name').value.trim();
    join.disabled=connecting||!named||!/^\d{4}$/.test($('code').value);
    join.textContent=connecting&&!host?'Connexion…':'Rejoindre la partie';
    join.setAttribute('aria-busy',String(connecting&&!host));
    create.disabled=connecting;
    create.textContent=connecting&&host?'Création…':'Créer une partie';
    if(recover)recover.disabled=connecting;
  }
  function home(){
    document.body?.setAttribute('data-phase','home');
    $('leave-slot')?.replaceChildren(el('span','3–8 joueurs','pill'));
    app.replaceChildren();const section=el('section',undefined,'panel hero');
    section.append(el('div','LE JEU DE LA MAJORITÉ','eyebrow'),el('h1','Rejoins la partie !'),el('p','Choisissez votre hashtag en secret. Pensez comme les autres pour marquer 1 point. Le premier seul en tête à 5 points gagne.','intro'));
    const form=el('form');
    const label=el('label','Ton nom');label.htmlFor='name';
    const input=el('input');input.id='name';input.required=true;input.maxLength=24;input.autocomplete='nickname';input.placeholder='Ex. : Yvon';input.value=name;
    const cl=el('label','Numéro de partie');cl.htmlFor='code';
    const ci=el('input');ci.id='code';ci.type='text';ci.required=true;ci.inputMode='numeric';ci.pattern='[0-9]{4}';ci.maxLength=4;ci.placeholder='4 chiffres';ci.autocomplete='off';ci.enterKeyHint='go';
    ci.value=new URLSearchParams(location.search).get('p')?.match(/^\d{4}$/)?.[0]||'';
    const help=el('p','Demande le numéro à la personne qui organise la partie.','muted home-hint');help.id='code-help';ci.setAttribute('aria-describedby','code-help');
    const join=el('button','Rejoindre la partie');join.type='submit';join.id='join-submit';
    form.onsubmit=e=>{
      e.preventDefault();
      if(connecting||state||!getName())return;
      if(!/^\d{4}$/.test(ci.value)){ci.setCustomValidity('Entrez un numéro à 4 chiffres.');ci.reportValidity();return;}
      startJoin(ci.value);
    };
    input.oninput=updateHomeControls;
    ci.oninput=()=>{ci.value=ci.value.replace(/\D/g,'').slice(0,4);ci.setCustomValidity('');updateHomeControls();};
    form.append(label,input,cl,ci,help,join);
    const session=(()=>{try{return JSON.parse(read('dlh-room'));}catch{return null;}})();
    if(session&&!session.host&&session.code&&name){
      const recover=button(`Retrouver ma partie ${session.code}`,()=>{if(getName())joinRoom(session.code);},'secondary');recover.id='recover-room';form.append(recover);
    }
    const organizer=el('div',undefined,'home-organizer');
    organizer.append(el('p','Tu organises la partie ?','organizer-label'));
    const create=button('Créer une partie',()=>{if(!connecting&&getName())createRoom();},'secondary');create.id='create-room';organizer.append(create);
    form.append(organizer);section.append(form);app.append(section);updateHomeControls();
  }
  function peerAvailable(){if(typeof Peer==='undefined'){status('PeerJS indisponible. Vérifiez Internet puis rechargez la page.');return false;}return true;}
  function createRoom(attempt=0){
    if(!peerAvailable())return;if((connecting||game)&&attempt===0)return;
    clearTimeout(retryTimer);if(attempt===0){if(peer)peer.destroy();newIdentity();}
    host=true;fatal=false;exiting=false;connecting=true;status('Création de la partie…');code=String(1000+Math.floor(Math.random()*9000));
    const current=new Peer('novyland-dlh-'+code);peer=current;
    const timeout=setTimeout(()=>{if(connecting&&peer===current){current.destroy();connecting=false;status('Service de connexion injoignable. Réessayez.');}},15000);
    current.on('open',()=>{clearTimeout(timeout);if(peer!==current||fatal)return;connecting=false;online=true;if(game){status('Connexion rétablie.');publish();return;}game=Game.create(identity.id,name,identity.token);save('dlh-room',JSON.stringify({code,host:true}));status('Partagez le numéro avec vos amis.');publish();});
    current.on('connection',accept);
    current.on('error',e=>{clearTimeout(timeout);if(peer!==current)return;if(e.type==='unavailable-id'&&!game&&attempt<20){current.destroy();createRoom(attempt+1);return;}connecting=false;status('Création ou connexion impossible. Vérifiez Internet et réessayez.');});
    current.on('disconnected',()=>{online=false;status('Signalisation perdue. Reconnexion en cours…');setTimeout(()=>{if(peer===current&&!current.destroyed)current.reconnect();},2000);});
  }
  function accept(c){
    // Connexion non authentifiée : ne jamais envoyer l’état avant join.
    if(!game||game.phase==='closed'||exiting){c.close();return;}
    if(pending.size>=16){c.close();return;}pending.add(c);
    let pid=null,last=Date.now();
    const timeout=setTimeout(()=>{if(!pid)c.close();pending.delete(c);},10000);
    c.on('data',m=>{
      if(!game||exiting||!m||typeof m!=='object')return;
      if(!pid){
        if(m.type!=='join')return;
        if(m.protocol!==PROTOCOL){send(c,{type:'reject',message:'Version du jeu incompatible. Rechargez tous les onglets avec la dernière version.'});setTimeout(()=>c.close(),300);return;}
        if(typeof m.id!=='string'||m.id.length>80||typeof m.token!=='string'||m.token.length<30||m.token.length>80||typeof m.name!=='string'||!m.name.trim()||m.id===identity.id){send(c,{type:'reject',message:'Identité de joueur invalide.'});return;}
        const previous=links.get(m.id);
        if(previous?.c.open&&previous.pageId!==m.pageId&&Date.now()-previous.last<20000){
          send(c,{type:'reject',message:'Ce joueur est déjà actif dans un autre onglet. Au salon, utilisez Rejoindre pour créer un joueur distinct.'});setTimeout(()=>c.close(),300);return;
        }
        const error=Game.join(game,m.id,m.name.trim().slice(0,24),m.token);
        if(error){send(c,{type:'reject',message:error});setTimeout(()=>c.close(),300);return;}
        pid=m.id;clearTimeout(timeout);pending.delete(c);
        const old=links.get(pid);links.set(pid,{c,last:Date.now(),pageId:m.pageId});if(old&&old.c!==c)old.c.close();
        publish();return;
      }
      if(links.get(pid)?.c!==c)return;
      last=Date.now();links.get(pid).last=last;
      if(m.type==='leave'){
        Game.leave(game,pid);links.delete(pid);send(c,{type:'left'});
        if(Game.ready(game))Game.reveal(game);publish();
        setTimeout(()=>c.close(),300);return;
      }
      if(m.type==='ping'){send(c,{type:'pong'});return;}
      if(m.type==='vote'&&Game.vote(game,pid,m.round,m.choice)){if(Game.ready(game))Game.reveal(game);publish();}
    });
    const lost=()=>{clearTimeout(timeout);pending.delete(c);if(game&&pid&&links.get(pid)?.c===c){links.delete(pid);const p=game.players.find(x=>x.id===pid);p.connected=false;publish();}};
    c.on('close',lost);c.on('error',lost);
  }
  function joinRoom(room){
    if(!peerAvailable()||connecting)return;host=false;code=room;fatal=false;connecting=true;status('Connexion à la partie…');
    if(peer)peer.destroy();peer=new Peer();const current=peer;
    const timeout=setTimeout(()=>{if(peer===current&&connecting){connecting=false;status('Numéro inconnu ou hôte injoignable. Nouvelle tentative…');scheduleRetry();}},12000);
    current.on('open',()=>{clearTimeout(timeout);if(peer===current)connectHost();});
    current.on('error',e=>{clearTimeout(timeout);if(peer!==current)return;connecting=false;if(fatal)return;status(e.type==='peer-unavailable'?'Numéro inconnu ou hôte injoignable. Reconnexion en cours…':'Connexion perdue. Reconnexion en cours…');scheduleRetry();});
    current.on('disconnected',()=>{if(peer!==current)return;connecting=false;if(!current.destroyed)current.reconnect();scheduleRetry();});
  }
  function connectHost(){
    if(!peer?.open||fatal)return;
    if(conn){const old=conn;conn=null;old.close();}
    const c=peer.connect('novyland-dlh-'+code,{reliable:true});conn=c;lastHost=Date.now();
    const handshake=setTimeout(()=>{if(conn===c&&!online){connecting=false;status('Numéro inconnu ou hôte injoignable. Reconnexion en cours…');conn=null;c.close();scheduleRetry();}},12000);
    c.on('open',()=>{if(conn!==c)return;send(c,{type:'join',protocol:PROTOCOL,pageId,...identity,name});});
    c.on('data',m=>{
      if(conn!==c||!m||typeof m!=='object')return;lastHost=Date.now();hostSeenAt=lastHost;
      if(m.type==='left'){finish('Vous avez quitté la partie.');return;}
      if(m.type==='reject'){clearTimeout(handshake);fatal=true;connecting=false;online=false;clearTimeout(retryTimer);status(m.message);c.close();return;}
      if(m.type==='state'){
        if(m.protocol!==PROTOCOL){finish('Version du jeu incompatible. Rechargez tous les onglets avec la dernière version.');return;}
        clearTimeout(handshake);connecting=false;online=true;clearTimeout(retryTimer);save('dlh-room',JSON.stringify({code,host:false}));
        if(m.state.phase==='closed'){finish('L’hôte a quitté : la partie est terminée.');return;}
        state=m.state;status('Connecté à la partie '+code);render();
      }
    });
    const lost=()=>{clearTimeout(handshake);if(conn!==c||fatal)return;online=false;connecting=false;status('Connexion perdue. Reconnexion en cours…');render();scheduleRetry();};
    c.on('close',lost);c.on('error',lost);
  }
  function scheduleRetry(){clearTimeout(retryTimer);if(fatal||host)return;retryTimer=setTimeout(()=>{if(peer?.open)connectHost();else joinRoom(code);},2500);}
  function publish(){if(!game)return;
    // Une coupure ne modifie jamais la liste des votes attendus. Seules les
    // validations, les départs volontaires et les décisions de l’hôte la règlent.
    if(Game.ready(game))Game.reveal(game);
    state=Game.view(game,identity.id);render();links.forEach(({c},id)=>send(c,{type:'state',protocol:PROTOCOL,state:Game.view(game,id)}));}
  function action(fn){if(host&&game){fn();publish();}}
  function submitVote(){if(selected===null)return;if(host)action(()=>{Game.vote(game,identity.id,game.round,selected);if(Game.ready(game))Game.reveal(game);});else send(conn,{type:'vote',round:state.round,choice:selected});}
  function scores(){
    const list=el('ul',undefined,'scores');
    list.setAttribute('aria-label','Joueurs classés par nombre de points décroissant');
    Game.ranking(state.players).forEach(p=>{
      const li=el('li',undefined,'player');
      li.setAttribute('data-voted',String(p.voted&&!p.left));
      li.setAttribute('data-own',String(p.id===identity.id));
      // Une seule ligne de résumé : nom, points et statut ; jetons en dessous.
      const summary=el('div',undefined,'player-summary');
      const name=el('strong',p.name,'player-name');
      name.title=p.name+(p.id===identity.id?' (vous)':'');
      const points=el('small',`${p.score} point${p.score>1?'s':''}`,'player-points');
      const statusText=p.left?'A quitté':p.connected?(p.voted?'A voté':'En ligne'):'Déconnecté';
      const presence=el('small',statusText,'player-status');
      presence.title=!p.connected&&!p.left?(p.expected&&!p.voted?'Déconnecté · validation toujours attendue':'Déconnecté'):statusText;
      summary.append(name,points,presence);
      const dots=el('span',undefined,'dots');dots.setAttribute('aria-hidden','true');
      for(let i=0;i<5;i++)dots.append(el('span',undefined,'dot'+(i<p.score?' on':'')));
      li.append(summary,dots);
      if(p.voted&&!p.left){presence.setAttribute('data-voted','true');}
      list.append(li);
    });
    return list;
  }
  function victoryScreen(){
    const panel=el('section',undefined,'panel champion');
    const winner=state.players.find(p=>p.id===state.winner);
    const ranking=Game.ranking(state.players.filter(p=>!p.left||p.id===state.winner));
    const trophy=el('span','🏆','winner-emblem');trophy.setAttribute('aria-hidden','true');
    panel.append(el('div','LA MAJORITÉ A PARLÉ','eyebrow'),trophy,el('p','La victoire est à…','winner-kicker'),el('h1',winner?.name||'','winner-name'),el('p',`${winner?.score??0} points · remporte la partie !`,'winner-score'));
    const podium=el('ol',undefined,'podium');podium.setAttribute('aria-label','Podium des meilleurs scores');
    ranking.slice(0,3).forEach((p,index)=>{
      const place=el('li',undefined,'podium-place');
      place.setAttribute('data-step',['first','second','third'][index]);
      place.setAttribute('data-rank',String(p.rank));
      const tie=ranking.filter(other=>other.rank===p.rank).length>1;
      const label=`${p.rank===1?'1er':p.rank+'e'}${tie?' ex æquo':''}`;
      place.append(el('strong',p.name,'podium-name'),el('span',`${p.score} point${p.score>1?'s':''}`,'podium-score'),el('span',label,'podium-block'));
      podium.append(place);
    });
    panel.append(podium,el('h2','Classement final'));
    const list=el('ol',undefined,'final-ranking');
    ranking.forEach(p=>{
      const row=el('li');row.append(el('span',String(p.rank),'rank-number'),el('strong',p.name,'rank-name'),el('span',`${p.score} points`,'rank-score'));list.append(row);
    });
    panel.append(list);
    const departed=state.players.filter(p=>p.left&&p.id!==state.winner);
    if(departed.length){
      panel.append(el('h3','Joueurs ayant quitté'));
      const list=el('ul',undefined,'departed-ranking');
      Game.ranking(departed).forEach(p=>list.append(el('li',`${p.name} — ${p.score} points · A quitté`)));
      panel.append(list);
    }
    if(host)panel.append(button('Rejouer avec les mêmes joueurs',()=>action(()=>{
      game.players=game.players.filter(p=>!p.left);game.players.forEach(p=>p.score=0);
      game.winner=null;game.phase='lobby';game.round=0;game.votes={};
      game.images=new Game.Deck(IMAGE_FILES.map((_,i)=>i+1));game.tags=new Game.Deck(HASHTAGS);
    })));
    return panel;
  }
  function invitationUrl() {
    const url = new URL(location.href);
    url.search = '';
    url.hash = '';
    url.searchParams.set('p', code);
    return url.href;
  }
  async function share(url) {
    try {
      if (navigator.share) {
        await navigator.share({title:'#LeMeilleurHashtag', text:'Rejoins ma partie '+code, url});
      } else {
        await navigator.clipboard.writeText(url);
        status('Lien copié !');
      }
    } catch (error) {
      if (error.name !== 'AbortError') status('Copiez ce lien : '+url);
    }
  }
  function lobbyInvitation() {
    const url = invitationUrl();
    const invitation = el('div', undefined, 'lobby-invitation');
    const details = el('div');
    details.append(el('p','Numéro de partie'), el('div',code,'code'),
      button('Partager le lien', () => share(url), 'secondary'));
    invitation.append(details);
    if (typeof qrcode === 'function') {
      try {
        const qr = qrcode(0, 'M');
        qr.addData(url);
        qr.make();
        const figure = el('figure', undefined, 'invitation-qr');
        const image = el('img');
        image.src = qr.createDataURL(6, 24);
        image.alt = 'Code QR d’invitation à la partie '+code;
        figure.append(image, el('figcaption','Scannez pour rejoindre'));
        invitation.append(figure);
      } catch (error) {
        console.warn('Impossible de générer le code QR.', error);
      }
    }
    return invitation;
  }
  function render(){
    if(!state)return;
    const focusKey=document.activeElement?.dataset?.focus;
    app.replaceChildren();
    document.body?.setAttribute('data-phase',state.phase);
    const controls=el('div',undefined,'actions');
    const leaveButton=button(host?'Quitter et terminer la partie':'Quitter la partie',quit,'secondary');
    leaveButton.setAttribute('aria-label',host?'Quitter et terminer la partie pour tous':'Quitter la partie');
    leaveButton.title=host?'Quitter et terminer la partie pour tous':'Quitter la partie';
    controls.append(leaveButton);
    const leaveSlot=$('leave-slot');
    if(leaveSlot)leaveSlot.replaceChildren(controls);else app.append(controls);
    if(state.phase==='closed'){app.append(el('p','La partie est terminée.','message'));return;}
    if(state.phase==='lobby'){
      const panel=el('section',undefined,'panel hero');panel.append(el('div','TOUT LE MONDE EST LÀ ?','eyebrow'),el('h1','Le salon'),lobbyInvitation(),scores());
      panel.append(el('p',`${Game.activePlayers(state.players).length}/8 joueurs connectés · minimum 3`));
      if(host)panel.append(button('Lancer la partie',()=>action(()=>Game.next(game)),undefined,Game.activePlayers(state.players).length<3));else panel.append(el('p','L’hôte lancera la partie.','muted'));
      app.append(panel);return;
    }
    if(state.phase==='end'){app.append(victoryScreen());return;}
    const key=code+':'+state.round;if(roundKey!==key){selected=state.ownVote;roundKey=key;hostRevealArmed=false;}
    const header=el('div',undefined,'gamehead');header.append(el('h1',`Manche ${state.round}`),el('span','Partie '+code,'pill'));app.append(header,scores());
    if(state.phase==='vote'){
      const expected=state.players.filter(p=>p.expected&&!p.left);
      app.append(el('p',`${expected.filter(p=>p.voted).length}/${expected.length} ont validé leur vote`,'vote-count'));
    }
    const grid=el('div',undefined,'playgrid'), figure=el('figure',undefined,'picture');const img=el('img');img.src=IMAGE_FILES[state.image-1];img.alt=`Image ${state.image}`;
    figure.append(el('figcaption','Image '+state.image),img);grid.append(figure);const right=el('section',undefined,'choices');
    if(state.phase==='vote'){
      right.append(el('h2','Quel hashtag est le meilleur\u00a0?'));
      state.options.forEach((tag,i)=>{const b=button('',()=>{selected=i;render();},'choice',(!online&&!host)||!state.players.some(p=>p.id===identity.id&&p.expected));b.dataset.focus='choice-'+i;b.setAttribute('aria-pressed',String(selected===i));b.setAttribute('aria-label',`${i+1}. ${tag}`);b.append(el('span',String(i+1),'badge'),el('span',tag));right.append(b);});
      const b=button(state.ownVote===null?'Valider mon vote':'Changer mon vote',submitVote,'pink',selected===null||selected===state.ownVote||(!host&&!online)||!state.players.some(p=>p.id===identity.id&&p.expected));b.dataset.focus='submit';right.append(b);
      const me=state.players.find(p=>p.id===identity.id);
      if(me&&!me.expected)right.append(el('p','Cette manche continue sans vous. Vous pourrez participer à la prochaine.','message'));
      if(state.ownVote!==null)right.append(el('p',`Vote enregistré : ${state.ownVote+1}. Modifiable jusqu’à la révélation.`,'muted'));
      const waiting=state.players.filter(p=>p.expected&&!p.left&&!p.connected&&!p.voted);
      if(waiting.length){
        right.append(el('p',`Validation attendue : ${waiting.map(p=>p.name).join(', ')}. Une déconnexion ne valide pas un vote.`,'message'));
        if(host)right.append(button('Continuer sans les joueurs déconnectés',()=>action(()=>Game.skipDisconnected(game)),'secondary'));
      }
      if(host){
        if(hostRevealArmed){
          right.append(el('p','Des votes peuvent manquer. Confirmez-vous la révélation immédiate ?','message'),button('Confirmer la révélation',()=>action(()=>{hostRevealArmed=false;Game.reveal(game,true);}),'secondary'),button('Attendre les validations',()=>{hostRevealArmed=false;render();},'secondary'));
        }else right.append(button('Terminer le vote et révéler',()=>{hostRevealArmed=true;render();},'secondary'));
      }
    }else{
      const winning=state.result.winning;
      right.append(el('h2','Les votes sont révélés'),el('p',winning===null?'Égalité ou aucun vote : personne ne marque.':`${state.options[winning]} remporte la manche ! +1 pour ses votants.`,'message'));
      state.options.forEach((tag,i)=>{const row=el('div',undefined,'result'+(winning===i?' winner':''));row.append(el('strong',`${i+1}. ${tag} · ${state.result.counts[i]} vote(s)`));const bar=el('div',undefined,'bar');bar.setAttribute('aria-hidden','true');const fill=el('span');fill.style.width=(state.result.counts[i]/state.players.length*100)+'%';bar.append(fill);row.append(bar,el('p',state.players.filter(p=>state.votes[p.id]===i).map(p=>p.name).join(', ')||'Aucun vote'));right.append(row);});
      if(!state.winner&&Math.max(...state.players.map(p=>p.score))>=5)right.append(el('p','Égalité en tête à 5 points ou plus : on continue jusqu’à un seul meneur.','message'));
      if(host)right.append(button(state.winner?'Voir le gagnant':'Manche suivante',()=>action(()=>{if(game.winner)game.phase='end';else Game.next(game);})));else right.append(el('p','L’hôte poursuit la partie.','muted'));
    }
    grid.append(right);app.append(grid);if(focusKey)app.querySelector(`[data-focus="${focusKey}"]`)?.focus({preventScroll:true});
  }
  // Heartbeats : une connexion WebRTC peut sembler ouverte après une mise en veille.
  setInterval(()=>{
    const now=Date.now();
    if(!host&&state&&hostSeenAt&&now-hostSeenAt>30000&&!exiting){finish('L’hôte est parti ou reste injoignable : la partie est terminée.');return;}
    if(host&&game){let changed=false;links.forEach((link,id)=>{if(now-link.last>20000){links.delete(id);link.c.close();const player=game.players.find(p=>p.id===id);if(player)player.connected=false;changed=true;}});if(changed)publish();}
    else if(conn?.open&&!fatal){send(conn,{type:'ping'});if(now-lastHost>14000){online=false;connecting=false;status('Connexion perdue. Reconnexion en cours…');render();connectHost();}}
  },4000);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&!host&&code&&!fatal){connecting=false;if(peer?.open)connectHost();else joinRoom(code);}});
  window.addEventListener('online',()=>{if(!host&&code&&!fatal){connecting=false;scheduleRetry();}});
  // La fermeture/recharge de l’hôte termine la session. Cet envoi est best
  // effort : en cas de coupure brutale, les clients terminent après 30 secondes.
  window.addEventListener('pagehide',event=>{
    if(host&&game&&!event.persisted){Game.close(game);links.forEach(({c},id)=>send(c,{type:'state',protocol:PROTOCOL,state:Game.view(game,id)}));}
  });
  home();
})();
