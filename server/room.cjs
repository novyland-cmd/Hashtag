const {Game, PROTOCOL} = require('../script.js');

// Les connexions restent en mémoire. Seule la partie est persistée.
class Room {
  constructor(game, persist, now = Date.now) {
    this.game = game;
    this.persist = persist;
    this.now = now;
    this.clients = new Map();
    if (game) {
      for (const deck of [game.images, game.tags]) Object.setPrototypeOf(deck, Game.Deck.prototype);
      for (const player of game.players) player.connected = false;
    }
  }

  join(socket, m) {
    const reject = (message, collision=false, active=false) => {
      socket.send(JSON.stringify({type:'reject',message,collision,active}));
      socket.close(1000);
    };
    if (m.protocol !== PROTOCOL) return reject('Version incompatible. Rechargez la page.');
    const valid = value => typeof value === 'string' && /^[a-f0-9-]{36}$/i.test(value);
    if (!valid(m.id) || !valid(m.token) || !valid(m.pageId) || typeof m.name !== 'string' || !m.name.trim())
      return reject('Identité invalide.');
    const name = m.name.trim().slice(0,24);
    const g = this.game;
    if (!g) {
      if (m.type !== 'create') return reject('Numéro inconnu ou partie expirée.');
      this.game = Game.create(m.id,name,m.token);
    } else {
      const player = g.players.find(p=>p.id===m.id);
      if (m.type === 'create' && (player !== g.players[0] || player.token !== m.token))
        return reject('Numéro déjà utilisé.',true);
      if (m.type === 'resume' && !player) return reject('Cette partie a expiré.');
      if (player && player.token !== m.token) return reject('Identité invalide.');
      const previous = [...this.clients].find(([,c])=>c.id===m.id);
      if (previous) {
        const [old,c] = previous;
        if (c.pageId !== m.pageId && this.now()-c.last < 20000)
          return reject('Ce joueur est déjà actif dans un autre onglet.',false,true);
        this.clients.delete(old);
        old.close(1000);
      }
      const error = Game.join(g,m.id,name,m.token);
      if (error) return reject(error);
    }
    this.clients.set(socket,{id:m.id,pageId:m.pageId,last:this.now()});
    this.publish();
  }

  receive(socket,m) {
    if (!m || typeof m !== 'object') return;
    const client = this.clients.get(socket);
    if (!client) {
      if (['join','create','resume'].includes(m.type)) this.join(socket,m);
      return;
    }
    client.last = this.now();
    const {id} = client;
    const g = this.game;
    if (m.type === 'ping') return socket.send('{"type":"pong"}');
    if (m.type === 'leave') {
      if (id === g.players[0].id) return this.end();
      Game.leave(g,id);
      this.clients.delete(socket);
      socket.send('{"type":"left"}');
      socket.close(1000);
    } else {
      if (m.round !== g.round || m.phase !== g.phase) return;
      if (m.type === 'vote') {
        if (!Game.vote(g,id,m.round,m.choice)) return;
      } else {
        if (id !== g.players[0].id) return;
        if (m.type === 'next' && g.phase === 'reveal' && g.winner) g.phase='end';
        else if (m.type === 'next') Game.next(g);
        else if (m.type === 'skip') Game.skipDisconnected(g);
        else if (m.type === 'reveal') Game.reveal(g,true);
        else if (m.type === 'restart' && g.phase === 'end') {
          const host = g.players[0];
          this.game = Game.create(host.id,host.name,host.token);
          this.game.players = g.players.filter(p=>!p.left).map(p=>({...p,score:0}));
        } else return;
      }
    }
    this.publish();
  }

  disconnect(socket) {
    const client = this.clients.get(socket);
    if (!client) return;
    this.clients.delete(socket);
    this.game.players.find(p=>p.id===client.id).connected=false;
    this.publish();
  }

  sweep() {
    for (const [socket,c] of this.clients) {
      if (this.now()-c.last > 20000) {
        this.disconnect(socket);
        socket.close(4000,'Timeout');
      }
    }
  }

  publish() {
    const g = this.game;
    if (g.phase === 'lobby') g.players = g.players.filter(p=>!p.left);
    if (Game.ready(g)) Game.reveal(g);
    this.persist(g);
    for (const [socket,{id}] of this.clients) {
      if (socket.readyState === 1)
        socket.send(JSON.stringify({type:'state',host:id===g.players[0].id,state:Game.view(g,id)}));
    }
  }

  end() {
    this.game = null;
    this.persist(null);
    for (const socket of this.clients.keys()) {
      socket.send('{"type":"closed"}');
      socket.close(1000);
    }
    this.clients.clear();
  }
}
module.exports = {Room};
