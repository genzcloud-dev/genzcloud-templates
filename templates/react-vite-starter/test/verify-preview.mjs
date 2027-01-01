import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {readFile} from "node:fs/promises";
import path from "node:path";
import net from "node:net";
import {fileURLToPath} from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const temp=net.createServer();await new Promise(resolve=>temp.listen(0,"127.0.0.1",resolve));const port=temp.address().port;await new Promise(resolve=>temp.close(resolve));
const child=spawn(process.execPath,[path.join(root,"node_modules/vite/bin/vite.js"),"preview","--host","127.0.0.1","--port",String(port),"--strictPort"],{cwd:root,stdio:["ignore","pipe","pipe"]});
try{
 await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error("Preview startup timeout")),15000);child.stdout.on("data",d=>{if(String(d).includes("http://127.0.0.1:")){clearTimeout(timer);resolve();}});child.on("error",reject);child.on("exit",code=>{clearTimeout(timer);reject(Error("Vite exited "+code));});});
 const r=await fetch("http://127.0.0.1:"+port);assert.equal(r.status,200);const html=await r.text();assert.match(html,/Launchpad/);assert.match(html,/id="root"/);
 let assets=0;for(const match of html.matchAll(/(?:src|href)="(\.\/assets\/[^"]+)"/g)){const response=await fetch("http://127.0.0.1:"+port+"/"+match[1].slice(2));assert.equal(response.status,200);assert.ok((await response.text()).length>100);assets++;}
 assert.ok(assets>=2,"Expected JS and CSS");
 console.log("Verified Vite preview entry point, bundled JS and CSS over HTTP.");
}finally{child.kill();}
