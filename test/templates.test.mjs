import {test} from "node:test";
import assert from "node:assert/strict";
import {readFile,stat} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import path from "node:path";
import vm from "node:vm";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
for(const starter of ["static-starter","portfolio-starter"]){
 const folder=path.join(root,"templates",starter);
 test(starter+" has standalone entry point, accessible navigation and existing assets",async()=>{
  const html=await readFile(path.join(folder,"index.html"),"utf8");
  assert.match(html,/<!doctype html>/i);assert.match(html,/lang="en"/);assert.match(html,/name="viewport"/);assert.match(html,/aria-label="Main navigation"/);assert.match(html,/data-theme-toggle/);assert.match(html,/id="main"/);
  for(const m of html.matchAll(/(?:src|href)="([^"]+)"/g)){
   const ref=m[1];if(/^https:|^mailto:/.test(ref))continue;
   if(ref.startsWith("#")){if(ref.length>1)assert.ok(html.includes('id="'+ref.slice(1)+'"'),ref);continue;}
   const target=path.resolve(folder,ref);assert.ok(target.startsWith(folder+path.sep));assert.ok((await stat(target)).isFile());
  }
  const css=await readFile(path.join(folder,"styles.css"),"utf8");assert.match(css,/@media\(max-width/);assert.match(css,/data-theme=dark/);
 });
 test(starter+" theme toggles and persists, year updated",async()=>{
  const listeners={},button={textContent:"",setAttribute:(n,v)=>button[n]=v,addEventListener:(name,fn)=>listeners[name]=fn},year={};
  const saved={};const html={dataset:{themeKey:starter}};
  const context={document:{documentElement:html,querySelector:sel=>sel==="[data-theme-toggle]"?button:year},localStorage:{getItem:k=>saved[k],setItem:(k,v)=>saved[k]=v},window:{matchMedia:()=>({matches:false})},Date};
  vm.runInNewContext(await readFile(path.join(folder,"script.js"),"utf8"),context);
  assert.equal(html.dataset.theme,"light");assert.equal(button["aria-pressed"],"false");listeners.click();assert.equal(html.dataset.theme,"dark");assert.equal(button["aria-pressed"],"true");assert.equal(saved[starter],"dark");assert.equal(year.textContent,String(new Date().getFullYear()));listeners.click();assert.equal(saved[starter],"light");
 });
}
test("React/Vite source and public lockfile are reproducible",async()=>{
 const folder=path.join(root,"templates","react-vite-starter");
 const pkg=JSON.parse(await readFile(path.join(folder,"package.json"),"utf8"));
 const lock=JSON.parse(await readFile(path.join(folder,"package-lock.json"),"utf8"));
 assert.deepEqual(lock.packages[""].dependencies,pkg.dependencies);
 assert.deepEqual(lock.packages[""].devDependencies,pkg.devDependencies);
 for(const [key,entry] of Object.entries(lock.packages))if(key){assert.ok(!entry.link,key);if(entry.resolved)assert.match(entry.resolved,/^https:\/\/registry\.npmjs\.org\//);}
 const src=await readFile(path.join(folder,"src/main.jsx"),"utf8");
 assert.match(src,/function addTask/);assert.match(src,/function toggle/);assert.match(src,/function remove/);assert.match(src,/aria-live="polite"/);assert.match(src,/aria-valuenow=\{percent\}/);assert.match(src,/localStorage/);
});
