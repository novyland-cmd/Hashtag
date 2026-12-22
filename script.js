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

const PROTOCOL = 'dlh-1.13';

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
  const uuid=()=>crypto.randomUUID?.() || 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{
    const n=crypto.getRandomValues(new Uint8Array(1))[0]&15;
    return (c==='x'?n:(n&3)|8).toString(16);
  });
  let identity=(()=>{try {return JSON.parse(read('dlh-identity'))||null;}catch{return null;}})()||{id:uuid(),token:uuid()};
  save('dlh-identity',JSON.stringify(identity));
  const pageId=uuid(); // Stable pendant les reconnexions de cette page uniquement.
  function newIdentity(){
    identity={id:uuid(),token:uuid()};
    save('dlh-identity',JSON.stringify(identity));save('dlh-room','');
  }
  function sessionRoom(){
    try{
      const seat=JSON.parse(read('dlh-room'));
      if(seat&&!seat.name)seat.name=read('dlh-name');
      return seat;
    }catch{return null;}
  }
  // Une invitation peut rouvrir le jeu dans un autre onglet du même navigateur.
  // Seule la dernière place confirmée y est proposée pendant deux heures.
  const backupKey='dlh-last-seat';
  function lastSeat(){
    try{
      const seat=JSON.parse(localStorage.getItem(backupKey));
      if(seat?.expires>Date.now())return seat;
      localStorage.removeItem(backupKey);
    }catch{/* Le stockage partagé est facultatif. */}
    return null;
  }
  function rememberSeat(){
    const seat={code,host,name,identity};
    save('dlh-name',name);
    save('dlh-room',JSON.stringify(seat));
    try{localStorage.setItem(backupKey,JSON.stringify({...seat,expires:Date.now()+7200000}));}catch{}
  }
  function resumeSeat(seat){
    identity=seat.identity||identity;
    name=seat.name||name;
    save('dlh-identity',JSON.stringify(identity));
    save('dlh-name',name);
    connect(seat.code,'resume');
  }
  function startJoin(room){
    if(connecting||state)return;
    const seat=[sessionRoom(),lastSeat()].find(s=>s?.code===room&&
      s.name?.toLowerCase()===name.toLowerCase());
    if(seat)return resumeSeat(seat);
    newIdentity();joinRoom(room);
  }
  let conn=null, state=null, host=false, code='', name=read('dlh-name')||'';
  let selected=null, roundKey='', retryTimer=null, connecting=false, lastServer=0, online=false;
  let exiting=false, hostRevealArmed=false;
  function status(s){if($('status').textContent!==s)$('status').textContent=s;updateHomeControls();}
  function el(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
  function button(text,fn,cls,disabled=false){const b=el('button',text,cls);b.type='button';b.disabled=disabled;b.onclick=fn;return b;}
  function send(data){
    if(conn?.readyState===1)conn.send(JSON.stringify(data));
  }
  function getName(){const n=$('name').value.trim().slice(0,24);if(!n){$('name').reportValidity();return null;} name=n;return name;}
  function finish(message) {
    clearTimeout(retryTimer);
    const old=conn;
    conn=null;
    old?.close();
    exiting=online=connecting=host=hostRevealArmed=false;
    state=selected=null;
    const backup=lastSeat();
    if(backup?.code===code&&backup.identity.id===identity.id){
      try{localStorage.removeItem(backupKey);}catch{}
    }
    code=roundKey='';
    save('dlh-room','');
    draftCode='';
    home();status(message);
  }
  function quit(){
    if(exiting)return;
    if(!online){status('Attendez la reconnexion pour quitter la partie.');return;}
    exiting=true;
    send({type:'leave'});
    setTimeout(()=>{
      if(exiting){exiting=false;connect(code,'resume');}
    },4000);
  }
  const invitationCode=new URLSearchParams(location.search).get('p')?.match(/^\d{4}$/)?.[0]||'';
  let draftName=name, draftCode=invitationCode;
  function updateHomeControls(){
    for(const id of ['open-create','open-join','recover-room','back-home']){
      const control=$(id);
      if(control)control.disabled=connecting;
    }
    const submit=$('join-submit')||$('create-room');
    if(!submit)return;
    const joining=submit.id==='join-submit';
    submit.disabled=connecting||!$('name').value.trim()||(joining&&!/^\d{4}$/.test($('code').value));
    submit.textContent=connecting?(joining?'Connexion…':'Création…'):(joining?'Rejoindre la partie':'Créer le salon');
    submit.setAttribute('aria-busy',String(connecting));
  }
  function home(mode='menu'){
    document.body?.setAttribute('data-phase','home');
    $('leave-slot')?.replaceChildren(el('span','3–8 joueurs','pill'));
    $('status').textContent='';
    const section=el('section',undefined,'panel hero home-panel');
    app.replaceChildren(section);
    const joining=mode==='join';
    const title=mode==='menu'?'Quel hashtag fera la majorité ?':joining?'Rejoindre une partie':'Créer une partie';
    section.append(el('div','LE JEU DE LA MAJORITÉ','eyebrow'),el('h1',title));
    const session=sessionRoom()||lastSeat();
    function addRecovery(){
      if(!session?.code||!(session.name||name))return;
      const recover=button('Retrouver ma partie '+session.code,()=>resumeSeat(session),'secondary');
      recover.id='recover-room';
      section.append(recover);
    }
    if(mode==='menu'){
      section.append(el('p','Une image, six hashtags. Votez en secret. Le premier à atteindre 5 points seul en tête gagne !','intro'));
      const actions=el('div',undefined,'home-actions');
      const create=button('Créer une partie',()=>home('create'));
      const join=button('Rejoindre une partie',()=>home('join'));
      create.id='open-create';join.id='open-join';
      actions.append(create,join);
      section.append(actions);
      addRecovery();
      return;
    }
    const form=el('form');
    const label=el('label','Ton nom');label.htmlFor='name';
    const input=el('input');input.id='name';input.required=true;input.maxLength=24;input.autocomplete='nickname';input.placeholder='Ex. : Yvon';input.value=draftName;
    input.oninput=()=>{draftName=input.value;updateHomeControls();};
    form.append(label,input);
    if(joining){
      const cl=el('label','Numéro de partie');cl.htmlFor='code';
      const ci=el('input');ci.id='code';ci.type='text';ci.required=true;ci.inputMode='numeric';ci.pattern='[0-9]{4}';ci.maxLength=4;ci.placeholder='4 chiffres';ci.autocomplete='off';ci.enterKeyHint='go';
      ci.value=draftCode;
      ci.oninput=()=>{draftCode=ci.value=ci.value.replace(/\D/g,'').slice(0,4);updateHomeControls();};
      form.append(cl,ci);
    }
    const submit=el('button');submit.type='submit';submit.id=joining?'join-submit':'create-room';
    form.append(submit);
    form.onsubmit=e=>{
      e.preventDefault();
      if(connecting||state||!getName())return;
      if(!joining)return createRoom();
      const room=$('code').value;
      if(/^\d{4}$/.test(room))startJoin(room);
    };
    const back=button('Retour',()=>home(),'secondary');back.id='back-home';
    section.append(form,back);
    if(session?.code===draftCode&&joining)addRecovery();
    updateHomeControls();
  }
  const server = ['localhost','127.0.0.1'].includes(location.hostname)
    ? 'ws://127.0.0.1:8787' : 'wss://hashtag-api.novyland.workers.dev';

  function createRoom(){
    newIdentity();
    connect(String(1000+Math.floor(Math.random()*9000)),'create');
  }
  function joinRoom(room){connect(room,'join');}

  function showRecovery(){
    const panel=el('section',undefined,'panel hero home-panel');
    panel.append(el('h1','Connexion interrompue'),el('p','Partie '+code+' · '+name));
    const retry=button('Reprendre la partie',()=>connect(code,'resume'));
    retry.id='recover-room';
    const back=button('Retour à l’accueil',()=>{
      state=selected=null;
      roundKey='';
      hostRevealArmed=false;
      home();
    },'secondary');
    back.id='back-home';
    panel.append(retry,back);
    $('leave-slot')?.replaceChildren();
    app.replaceChildren(panel);
    status('Vérifie ta connexion Internet, puis réessaie de reprendre ta place.');
  }

  function connect(room,type,attempt=0,collisions=0){
    clearTimeout(retryTimer);
    const old=conn;
    conn=null;
    old?.close();
    code=room;

    connecting=true;
    online=false;
    if(!state)host=type==='create';
    status(attempt ? 'Reconnexion… ('+attempt+'/3)' : 'Connexion à la partie…');
    let socket;
    try { socket=new WebSocket(server+'/rooms/'+code); }
    catch { connecting=false;if(state)showRecovery();status('Connexion bloquée. Essayez un autre navigateur.');return; }
    conn=socket;
    const timer=setTimeout(lost,12000);
    function lost(){
      clearTimeout(timer);
      if(conn!==socket)return;
      conn=null;
      socket.close();
      online=false;
      if(exiting)return;
      if(state)connecting=true;
      if(attempt>=3){
        connecting=false;
        if(state||type==='resume'){
          showRecovery();
          return;
        }
        state=null;
        selected=null;
        roundKey='';
        hostRevealArmed=false;
        draftCode=code;
        home(type==='join'?'join':'menu');
        status('Serveur injoignable après 4 essais. Vérifiez Internet puis réessayez.');
        return;
      }
      status('Connexion interrompue. Nouvelle tentative…');
      retryTimer=setTimeout(()=>connect(room,state?'resume':type,attempt+1,collisions),2000);
    }
    socket.onclose=lost;
    socket.onerror=lost;
    socket.onopen=()=>{
      if(conn===socket)send({type,protocol:PROTOCOL,pageId,...identity,name});
    };
    socket.onmessage=event=>{
      if(conn!==socket)return;
      const m=JSON.parse(event.data);
      clearTimeout(timer);
      lastServer=Date.now();
      if(m.type==='reject'){
        if(m.collision && type==='create' && collisions<12){
          connect(String(1000+Math.floor(Math.random()*9000)),type,0,collisions+1);
          return;
        }
        if(type==='resume' && m.active){
          conn=null;socket.close();connecting=false;
          if(state)showRecovery();
          status(m.message+' Si la connexion a été coupée, réessaie dans 20 secondes.');return;
        }
        finish(m.message);return;
      }
      if(m.type==='closed'||m.type==='left'){
        finish(m.type==='left'?'Vous avez quitté la partie.':'La partie est terminée.');return;
      }
      if(m.type!=='state')return;
      host=m.host;
      state=m.state;
      connecting=false;
      if(!online)rememberSeat();
      online=true;
      attempt=0;
      status('Connecté à la partie '+code);
      render();
    };
  }
  function action(type){
    if(online && state)send({type,phase:state.phase,round:state.round});
  }
  function submitVote(){
    if(online && selected!==null)send({type:'vote',phase:state.phase,round:state.round,choice:selected});
  }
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
    if(host)panel.append(button('Rejouer avec les mêmes joueurs',()=>action('restart')));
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
      if(host)panel.append(button('Lancer la partie',()=>action('next'),undefined,Game.activePlayers(state.players).length<3));else panel.append(el('p','L’hôte lancera la partie.','muted'));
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
      state.options.forEach((tag,i)=>{const b=button('',()=>{selected=i;render();},'choice',!online||!state.players.some(p=>p.id===identity.id&&p.expected));b.dataset.focus='choice-'+i;b.setAttribute('aria-pressed',String(selected===i));b.setAttribute('aria-label',`${i+1}. ${tag}`);b.append(el('span',String(i+1),'badge'),el('span',tag));right.append(b);});
      const b=button(state.ownVote===null?'Valider mon vote':'Changer mon vote',submitVote,'pink',selected===null||selected===state.ownVote||!online||!state.players.some(p=>p.id===identity.id&&p.expected));b.dataset.focus='submit';right.append(b);
      const me=state.players.find(p=>p.id===identity.id);
      if(me&&!me.expected)right.append(el('p','Cette manche continue sans vous. Vous pourrez participer à la prochaine.','message'));
      if(state.ownVote!==null)right.append(el('p',`Vote enregistré : ${state.ownVote+1}. Modifiable jusqu’à la révélation.`,'muted'));
      const waiting=state.players.filter(p=>p.expected&&!p.left&&!p.connected&&!p.voted);
      if(waiting.length){
        right.append(el('p',`Validation attendue : ${waiting.map(p=>p.name).join(', ')}. Une déconnexion ne valide pas un vote.`,'message'));
        if(host)right.append(button('Continuer sans les joueurs déconnectés',()=>action('skip'),'secondary'));
      }
      if(host){
        if(hostRevealArmed){
          right.append(el('p','Des votes peuvent manquer. Confirmez-vous la révélation immédiate ?','message'),button('Confirmer la révélation',()=>{hostRevealArmed=false;action('reveal');},'secondary'),button('Attendre les validations',()=>{hostRevealArmed=false;render();},'secondary'));
        }else right.append(button('Terminer le vote et révéler',()=>{hostRevealArmed=true;render();},'secondary'));
      }
    }else{
      const winning=state.result.winning;
      right.append(el('h2','Les votes sont révélés'),el('p',winning===null?'Égalité ou aucun vote : personne ne marque.':`${state.options[winning]} remporte la manche ! +1 pour ses votants.`,'message'));
      state.options.forEach((tag,i)=>{const row=el('div',undefined,'result'+(winning===i?' winner':''));row.append(el('strong',`${i+1}. ${tag} · ${state.result.counts[i]} vote(s)`));const bar=el('div',undefined,'bar');bar.setAttribute('aria-hidden','true');const fill=el('span');fill.style.width=(state.result.counts[i]/state.players.length*100)+'%';bar.append(fill);row.append(bar,el('p',state.players.filter(p=>state.votes[p.id]===i).map(p=>p.name).join(', ')||'Aucun vote'));right.append(row);});
      if(!state.winner&&Math.max(...state.players.map(p=>p.score))>=5)right.append(el('p','Égalité en tête à 5 points ou plus : on continue jusqu’à un seul meneur.','message'));
      if(host)right.append(button(state.winner?'Voir le gagnant':'Manche suivante',()=>action('next')));else right.append(el('p','L’hôte poursuit la partie.','muted'));
    }
    grid.append(right);app.append(grid);if(focusKey)app.querySelector(`[data-focus="${focusKey}"]`)?.focus({preventScroll:true});
  }
  function heartbeat(){
    if(!state||exiting||!online)return;
    if(Date.now()-lastServer>15000)connect(code,'resume');
    else send({type:'ping'});
  }
  setInterval(heartbeat,5000);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')heartbeat();});
  window.addEventListener('online',()=>{
    if(state&&!online&&!connecting&&!exiting)connect(code,'resume');
    else heartbeat();
  });
  window.addEventListener('pagehide',()=>{
    clearTimeout(retryTimer);connecting=false;
    if(conn){const old=conn;conn=null;old.close();online=false;}
  });
  window.addEventListener('pageshow',e=>{if(e.persisted){if(state)connect(code,'resume');else home();}});
  home(invitationCode?'join':'menu');
})();
