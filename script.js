/* LISTE PROVISOIRE — les 75 hashtags originaux n’ont pas été fournis.
   Remplacer ce tableau par la liste autorisée avant publication commerciale. */
const HASHTAGS = [
  '#MêmePasPeur','#LaBelleVie','#Oups','#OnEstBien','#SansFiltre',
  '#MomentMagique','#ÇaPromet','#QuelTalent','#PasDePanique','#EnModeVacances',
  '#LaClasse','#CoupDeChance','#DéfiAccepté','#ToutVaBien','#ÀFond',
  '#PetitePause','#LeGrandSaut','#EspritDéquipe','#MissionImpossible','#TropMignon',
  '#ÇaDéménage','#BonneAmbiance','#UnPeuPerdu','#IncroyableMaisVrai','#JourDeFête',
  '#OnImprovisera','#PasVuPasPris','#GrandNimporteQuoi','#CestLaVie','#ObjectifLune',
  '#DrôleDeJournée','#BesoinDeCafé','#QuelSpectacle','#ViveLeVent','#EnRoute',
  '#MystèreTotal','#RetourAuxSources','#SilenceÇaTourne','#ÇaVaPiquer','#LeBonMoment',
  '#ToujoursPlusHaut','#FousRires','#LArtDeRienFaire','#BelleSurprise','#RienÀSignaler',
  '#ChampionDuMonde','#PresqueParfait','#VivementDemain','#EnPleineNature','#LaBonneÉquipe',
  '#DrôleDIdée','#ToutEnÉquilibre','#ChacunSonStyle','#QuelleAventure','#OnSeDétend',
  '#UnAirDeFamille','#DansLesNuages','#ÇaSentLÉté','#MonPetitBonheur','#ÇaPartBien',
  '#LeSensDuDétail','#SansLimites','#TropFacile','#MinutePapillon','#AuBoutDuMonde',
  '#PlanB','#AttentionDevant','#JoieDeVivre','#ToutUnProgramme','#QuelCourage',
  '#CommeUnLundi','#BelleÉnergie','#PasToutCompris','#ÀLaFolie','#FinDuSuspense'
];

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
      votes:{}, images:new Deck(Array.from({length:31},(_,i)=>i+1)), tags:new Deck(HASHTAGS), winner:null };
  }
  function join(g,id,name,token) {
    const existing = g.players.find(p=>p.id===id);
    if (existing) {
      if (existing.token!==token) return 'Identité de joueur invalide.';
      existing.connected=true; return null;
    }
    if(g.phase!=='lobby') return 'Partie déjà commencée.';
    if(g.players.length>=8) return 'Partie complète (8 joueurs).';
    g.players.push({id,name,token,score:0,connected:true}); return null;
  }
  function next(g) {
    if(g.phase==='lobby' && g.players.filter(p=>p.connected).length<3) return false;
    if(!['lobby','reveal'].includes(g.phase) || g.winner) return false;
    g.round++; g.image=g.images.draw(1)[0]; g.options=g.tags.draw(6);
    g.votes={}; g.result=null; g.phase='vote'; return true;
  }
  function vote(g,id,round,choice) {
    if(g.phase!=='vote'||round!==g.round||!Number.isInteger(choice)||choice<0||choice>5) return false;
    if(!g.players.some(p=>p.id===id&&p.connected)) return false;
    g.votes[id]=choice; return true;
  }
  function ready(g) {
    const active=g.players.filter(p=>p.connected);
    return g.phase==='vote' && active.length>0 && active.every(p=>Number.isInteger(g.votes[p.id]));
  }
  function reveal(g) {
    if(g.phase!=='vote') return false;
    const counts=Array(6).fill(0);
    Object.values(g.votes).forEach(v=>counts[v]++);
    const max=Math.max(...counts), leaders=counts.flatMap((v,i)=>v===max?[i]:[]);
    const winning=max>0&&leaders.length===1?leaders[0]:null;
    if(winning!==null) g.players.forEach(p=>{if(g.votes[p.id]===winning) p.score++;});
    const best=Math.max(...g.players.map(p=>p.score));
    const top=g.players.filter(p=>p.score===best);
    g.winner=best>=5&&top.length===1?top[0].id:null;
    g.result={counts,winning}; g.phase='reveal'; return true;
  }
  function view(g,id) {
    // Liste blanche : aucun jeton ni paquet ni vote d’autrui pendant le vote.
    const v={phase:g.phase,round:g.round,image:g.image,options:g.options,
      players:g.players.map(p=>({id:p.id,name:p.name,score:p.score,connected:p.connected,voted:Number.isInteger(g.votes[p.id])})),
      ownVote:g.votes[id]??null,winner:g.winner};
    if(['reveal','end'].includes(g.phase)) {v.votes={...g.votes};v.result=g.result;}
    return v;
  }
  return {Deck,create,join,next,vote,ready,reveal,view};
})();
if(typeof module!=='undefined') module.exports={Game,HASHTAGS};

if(typeof document!=='undefined') (()=>{
  'use strict';
  const $=id=>document.getElementById(id), app=$('app');
  // L’identité et le secret restent dans CET onglet, jamais dans les vues publiques.
  const read=key=>{try{return sessionStorage.getItem(key);}catch{return null;}};
  const save=(key,value)=>{try{sessionStorage.setItem(key,value);}catch{/* Session volatile si stockage bloqué. */}};
  const uuid=()=>crypto.randomUUID();
  const identity=(()=>{try {return JSON.parse(read('dlh-identity'))||null;}catch{return null;}})()||{id:uuid(),token:uuid()};
  save('dlh-identity',JSON.stringify(identity));
  let peer=null, conn=null, game=null, state=null, host=false, code='', name=read('dlh-name')||'';
  let selected=null, roundKey='', retryTimer=null, connecting=false, lastHost=0, online=false, fatal=false;
  const links=new Map(), pending=new Set();
  function status(s){if($('status').textContent!==s)$('status').textContent=s;}
  function el(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
  function button(text,fn,cls,disabled=false){const b=el('button',text,cls);b.type='button';b.disabled=disabled;b.onclick=fn;return b;}
  function send(c,data){if(c?.open){try{c.send(data);}catch{status('Connexion perdue. Reconnexion en cours…');}}}
  function getName(){const n=$('name').value.trim().slice(0,24);if(!n){$('name').reportValidity();return null;} name=n;save('dlh-name',name);return name;}
  function home(){
    app.replaceChildren();const section=el('section',undefined,'panel hero');
    section.append(el('div','LE JEU DE LA MAJORITÉ','eyebrow'),el('h1','À quoi vous fait penser cette image ?'),el('p','Choisissez votre hashtag en secret. Pensez comme les autres pour marquer 1 point. Le premier seul en tête à 5 points gagne.','intro'));
    const form=el('form');const label=el('label','Votre nom');label.htmlFor='name';const input=el('input');input.id='name';input.required=true;input.maxLength=24;input.autocomplete='nickname';input.value=name;
    form.append(label,input);const create=el('button','Créer une partie');create.type='submit';form.append(create);
    form.onsubmit=e=>{e.preventDefault();if(getName())createRoom();};
    const join=el('div',undefined,'join'), cl=el('label','Numéro de partie');cl.htmlFor='code';const ci=el('input');ci.id='code';ci.inputMode='numeric';ci.pattern='[0-9]{4}';ci.maxLength=4;ci.placeholder='1234';ci.value=new URLSearchParams(location.search).get('p')?.match(/^\d{4}$/)?.[0]||'';
    join.append(cl,ci,button('Rejoindre',()=>{if(!getName())return;if(!/^\d{4}$/.test(ci.value)){ci.setCustomValidity('Entrez un numéro à 4 chiffres.');ci.reportValidity();return;}joinRoom(ci.value);},'secondary'));
    ci.oninput=()=>ci.setCustomValidity('');form.append(join);section.append(form);app.append(section);
    const session=(()=>{try{return JSON.parse(read('dlh-room'));}catch{return null;}})();
    if(session&&!session.host&&session.code&&name){join.append(button(`Retrouver la partie ${session.code}`,()=>joinRoom(session.code),'secondary'));}
  }
  function peerAvailable(){if(typeof Peer==='undefined'){status('PeerJS indisponible. Vérifiez Internet puis rechargez la page.');return false;}return true;}
  function createRoom(attempt=0){
    if(!peerAvailable())return;if((connecting||game)&&attempt===0)return;
    clearTimeout(retryTimer);if(attempt===0&&peer)peer.destroy();
    host=true;connecting=true;status('Création de la partie…');code=String(1000+Math.floor(Math.random()*9000));
    const current=new Peer('novyland-dlh-'+code);peer=current;
    const timeout=setTimeout(()=>{if(connecting&&peer===current){current.destroy();connecting=false;status('Service de connexion injoignable. Réessayez.');}},15000);
    current.on('open',()=>{clearTimeout(timeout);connecting=false;online=true;if(game){status('Connexion rétablie.');publish();return;}game=Game.create(identity.id,name,identity.token);save('dlh-room',JSON.stringify({code,host:true}));status('Partagez le numéro avec vos amis.');publish();});
    current.on('connection',accept);
    current.on('error',e=>{clearTimeout(timeout);if(peer!==current)return;if(e.type==='unavailable-id'&&!game&&attempt<20){current.destroy();createRoom(attempt+1);return;}connecting=false;status('Création ou connexion impossible. Vérifiez Internet et réessayez.');});
    current.on('disconnected',()=>{online=false;status('Signalisation perdue. Reconnexion en cours…');setTimeout(()=>{if(peer===current&&!current.destroyed)current.reconnect();},2000);});
  }
  function accept(c){
    // Connexion non authentifiée : ne jamais envoyer l’état avant join.
    if(pending.size>=16){c.close();return;}pending.add(c);
    let pid=null,last=Date.now();
    const timeout=setTimeout(()=>{if(!pid)c.close();pending.delete(c);},10000);
    c.on('data',m=>{
      if(!m||typeof m!=='object')return;
      if(!pid){
        if(m.type!=='join'||typeof m.id!=='string'||m.id.length>80||typeof m.token!=='string'||m.token.length<30||m.token.length>80||typeof m.name!=='string'||!m.name.trim()||m.id===identity.id){send(c,{type:'reject',message:'Identité de joueur invalide.'});return;}
        const error=Game.join(game,m.id,m.name.trim().slice(0,24),m.token);
        if(error){send(c,{type:'reject',message:error});setTimeout(()=>c.close(),300);return;}
        pid=m.id;clearTimeout(timeout);pending.delete(c);
        const old=links.get(pid);links.set(pid,{c,last:Date.now()});if(old&&old.c!==c)old.c.close();
        publish();return;
      }
      if(links.get(pid)?.c!==c)return;
      last=Date.now();links.get(pid).last=last;
      if(m.type==='ping'){send(c,{type:'pong'});return;}
      if(m.type==='vote'&&Game.vote(game,pid,m.round,m.choice)){if(Game.ready(game))Game.reveal(game);publish();}
    });
    const lost=()=>{clearTimeout(timeout);pending.delete(c);if(pid&&links.get(pid)?.c===c){links.delete(pid);const p=game.players.find(x=>x.id===pid);p.connected=false;if(Game.ready(game))Game.reveal(game);publish();}};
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
    c.on('open',()=>{if(conn!==c)return;send(c,{type:'join',...identity,name});});
    c.on('data',m=>{
      if(conn!==c||!m||typeof m!=='object')return;lastHost=Date.now();
      if(m.type==='reject'){clearTimeout(handshake);fatal=true;connecting=false;online=false;clearTimeout(retryTimer);status(m.message);c.close();return;}
      if(m.type==='state'){
        clearTimeout(handshake);connecting=false;online=true;clearTimeout(retryTimer);save('dlh-room',JSON.stringify({code,host:false}));
        state=m.state;status('Connecté à la partie '+code);render();
      }
    });
    const lost=()=>{clearTimeout(handshake);if(conn!==c||fatal)return;online=false;connecting=false;status('Connexion perdue. Reconnexion en cours…');render();scheduleRetry();};
    c.on('close',lost);c.on('error',lost);
  }
  function scheduleRetry(){clearTimeout(retryTimer);if(fatal||host)return;retryTimer=setTimeout(()=>{if(peer?.open)connectHost();else joinRoom(code);},2500);}
  function publish(){if(!game)return;state=Game.view(game,identity.id);render();links.forEach(({c},id)=>send(c,{type:'state',state:Game.view(game,id)}));}
  function action(fn){if(host&&game){fn();publish();}}
  function submitVote(){if(selected===null)return;if(host)action(()=>{Game.vote(game,identity.id,game.round,selected);if(Game.ready(game))Game.reveal(game);});else send(conn,{type:'vote',round:state.round,choice:selected});}
  function scores(){const list=el('ul',undefined,'scores');state.players.forEach(p=>{const li=el('li',undefined,'player');li.append(el('strong',p.name+(p.id===identity.id?' · vous':'')),el('small',`${p.score} point${p.score>1?'s':''} · ${p.connected?(p.voted?'✓ A voté':'En ligne'):'Déconnecté'}`));const dots=el('span',undefined,'dots');dots.setAttribute('aria-hidden','true');for(let i=0;i<5;i++)dots.append(el('span',undefined,'dot'+(i<p.score?' on':'')));li.append(dots);list.append(li);});return list;}
  async function share(){const url=new URL(location.href);url.search='';url.searchParams.set('p',code);try{if(navigator.share)await navigator.share({title:'#DisLeEnHashtag',text:'Rejoins ma partie '+code,url:url.href});else{await navigator.clipboard.writeText(url.href);status('Lien copié !');}}catch(e){if(e.name!=='AbortError')status('Copiez ce lien : '+url.href);}}
  function render(){
    if(!state)return;
    const focusKey=document.activeElement?.dataset?.focus;
    app.replaceChildren();
    if(state.phase==='lobby'){
      const panel=el('section',undefined,'panel hero');panel.append(el('div','TOUT LE MONDE EST LÀ ?','eyebrow'),el('h1','Le salon'),el('p','Numéro de partie'),el('div',code,'code'),button('Partager le lien',share,'secondary'),scores());
      panel.append(el('p',`${state.players.filter(p=>p.connected).length}/8 joueurs connectés · minimum 3`));
      if(host)panel.append(button('Lancer la partie',()=>action(()=>Game.next(game)),undefined,state.players.filter(p=>p.connected).length<3));else panel.append(el('p','L’hôte lancera la partie.','muted'));
      app.append(panel);return;
    }
    if(state.phase==='end'){
      const panel=el('section',undefined,'panel champion');const winner=state.players.find(p=>p.id===state.winner);
      panel.append(el('div','LA MAJORITÉ A PARLÉ','eyebrow'),el('h1',`${winner?.name||''} remporte la partie !`));
      const ranking=el('ol');[...state.players].sort((a,b)=>b.score-a.score).forEach(p=>ranking.append(el('li',`${p.name} — ${p.score} points`)));panel.append(ranking);
      if(host)panel.append(button('Rejouer avec les mêmes joueurs',()=>action(()=>{game.players.forEach(p=>p.score=0);game.winner=null;game.phase='lobby';game.round=0;game.votes={};game.images=new Game.Deck(Array.from({length:31},(_,i)=>i+1));game.tags=new Game.Deck(HASHTAGS);})));app.append(panel);return;
    }
    const key=code+':'+state.round;if(roundKey!==key){selected=state.ownVote;roundKey=key;}
    const header=el('div',undefined,'gamehead');header.append(el('h1',`Manche ${state.round}`),el('span','Partie '+code,'pill'));app.append(header,scores());
    const grid=el('div',undefined,'playgrid'), figure=el('figure',undefined,'picture');const img=el('img');img.src=`images/image-${String(state.image).padStart(2,'0')}.jpg`;img.alt=`Image ${state.image}`;
    figure.append(el('figcaption','Image '+state.image),img);grid.append(figure);const right=el('section',undefined,'choices');
    if(state.phase==='vote'){
      const active=state.players.filter(p=>p.connected);right.append(el('h2','Lequel fait tilt ?'),el('p',`${active.filter(p=>p.voted).length}/${active.length} ont voté`));
      state.options.forEach((tag,i)=>{const b=button('',()=>{selected=i;render();},'choice',!online&&!host);b.dataset.focus='choice-'+i;b.setAttribute('aria-pressed',String(selected===i));b.append(el('span',String(i+1),'badge'),el('span',tag));right.append(b);});
      const b=button(state.ownVote===null?'Valider mon vote':'Changer mon vote',submitVote,'pink',selected===null||selected===state.ownVote||(!host&&!online));b.dataset.focus='submit';right.append(b);
      if(state.ownVote!==null)right.append(el('p',`Vote enregistré : ${state.ownVote+1}. Modifiable jusqu’à la révélation.`,'muted'));
      if(host)right.append(button('Révéler maintenant',()=>action(()=>Game.reveal(game)),'secondary'));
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
    if(host&&game){let changed=false;links.forEach((link,id)=>{if(now-link.last>20000){links.delete(id);link.c.close();game.players.find(p=>p.id===id).connected=false;changed=true;}});if(Game.ready(game)){Game.reveal(game);changed=true;}if(changed)publish();}
    else if(conn?.open&&!fatal){send(conn,{type:'ping'});if(now-lastHost>14000){online=false;connecting=false;status('Connexion perdue. Reconnexion en cours…');render();connectHost();}}
  },4000);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&!host&&code&&!fatal){connecting=false;if(peer?.open)connectHost();else joinRoom(code);}});
  window.addEventListener('online',()=>{if(!host&&code&&!fatal){connecting=false;scheduleRetry();}});
  home();
})();
