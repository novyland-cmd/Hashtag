import {DurableObject} from 'cloudflare:workers';
import rooms from './room.cjs';

export default {
  fetch(request,env) {
    const url = new URL(request.url);
    if (url.pathname === '/health') return Response.json({ok:true,version:'1.13'});
    const match = /^\/rooms\/([1-9]\d{3})$/.exec(url.pathname);
    if (!match || request.headers.get('Upgrade')?.toLowerCase() !== 'websocket')
      return new Response('WebSocket requis',{status:400});
    const origin = request.headers.get('Origin');
    const local = ['localhost','127.0.0.1'].includes(url.hostname);
    if (!['https://novyland.ca','https://www.novyland.ca','https://novyland-cmd.github.io'].includes(origin)
        && !(local && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)))
      return new Response('Origine refusée',{status:403});
    return env.ROOMS.getByName(match[1]).fetch(request);
  }
};

const ttl = 2*60*60*1000;
export class HashtagRoom extends DurableObject {
  constructor(ctx,env) {
    super(ctx,env);
    ctx.blockConcurrencyWhile(async()=>{
      const game = await ctx.storage.get('game');
      this.room = new rooms.Room(game,g=>{
        if (g) {
          ctx.storage.put('game',structuredClone(g));
          ctx.storage.setAlarm(Date.now()+ttl);
        } else {
          ctx.storage.delete('game');
          ctx.storage.deleteAlarm();
        }
      });
    });
  }

  fetch() {
    const [client,socket] = Object.values(new WebSocketPair());
    socket.accept();
    const deadline = setTimeout(()=>socket.close(4001,'Identification'),10000);
    const cleanup = ()=>{
      clearTimeout(deadline);
      this.room.disconnect(socket);
      if (!this.room.clients.size) {
        clearInterval(this.timer);
        this.timer = null;
      }
    };
    socket.addEventListener('close',cleanup);
    socket.addEventListener('error',cleanup);
    socket.addEventListener('message',({data})=>{
      if (typeof data !== 'string' || data.length>1024) return socket.close(4009);
      let message;
      try { message=JSON.parse(data); } catch { return socket.close(4007); }
      this.room.receive(socket,message);
      if (this.room.clients.has(socket)) {
        clearTimeout(deadline);
        this.timer ??= setInterval(()=>this.room.sweep(),5000);
      }
    });
    return new Response(null,{status:101,webSocket:client});
  }

  alarm() {
    if (this.room.clients.size) return this.ctx.storage.setAlarm(Date.now()+ttl);
    this.room.end();
  }
}
