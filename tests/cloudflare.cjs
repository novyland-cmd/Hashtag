const assert = require('node:assert/strict');
const {randomUUID} = require('node:crypto');
const {Room} = require('../server/room.cjs');
const {PROTOCOL} = require('../script.js');

let saved, room;
function reload(){
  room = new Room(structuredClone(saved),game=>{saved=structuredClone(game);});
}
function player(name){
  return {name,id:randomUUID(),token:randomUUID(),pageId:randomUUID(),protocol:PROTOCOL};
}
function connect(identity,type='join'){
  const s = {
    readyState:1,
    send(raw){this.last=JSON.parse(raw);},
    close(){this.readyState=3;},
    act(type,choice){room.receive(this,{type,phase:saved.phase,round:saved.round,choice});}
  };
  room.receive(s,{...identity,type});
  return s;
}
reload();
const host=player('Yvon'), a=player('Alice'), b=player('Bob');
assert.equal(connect(a).last.type,'reject');
const h=connect(host,'create');
assert.equal(connect(b,'create').last.collision,true);
const alice=connect(a), bob=connect(b);
assert.equal(connect({...host,token:randomUUID()},'resume').last.type,'reject');
alice.act('next');
assert.equal(saved.phase,'lobby');
h.act('next');
h.act('vote',1);
alice.act('vote',1);
bob.act('reveal');
assert.equal(saved.phase,'vote');
assert.equal(bob.last.state.votes,undefined);
assert(!JSON.stringify(bob.last).includes(host.token));
const image=saved.image;
reload();
assert.equal(connect(player('Inconnu'),'resume').last.type,'reject');
const recovered=connect({...host,pageId:randomUUID()},'resume');
assert.equal(recovered.last.host,true);
assert.equal(recovered.last.state.ownVote,1);
assert.equal(recovered.last.state.image,image);
assert.equal(recovered.last.state.players.filter(p=>p.connected).length,1);
connect(a,'resume');
const guest=connect(b,'resume');
guest.act('vote',2);
assert.equal(saved.phase,'reveal');
assert.equal(saved.players[0].score,1);
recovered.act('next');
assert.equal(saved.round,2);
assert.notEqual(saved.image,image);
assert.equal(saved.options.length,6);
recovered.act('leave');
assert.equal(saved,null);
assert.equal(guest.last.type,'closed');
assert.equal(connect(host,'resume').last.type,'reject');
console.log('OK : collision, permissions, confidentialité, persistance, reprise, paquets et fermeture.');
