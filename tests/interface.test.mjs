import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,readdirSync} from "node:fs";
import ui from "../lib/interface.json" with {type:"json"};
import learning from "../lib/learning.json" with {type:"json"};
import {roles} from "../lib/career.ts";
import {stages,styles} from "../lib/tools.ts";
const entries=new Map(Object.entries(learning));
for(const line of readFileSync("components/language.tsx","utf8").split("\n")){
 const [key,si,ta]=line.split("|");
 if(si&&ta)entries.set(key,[si,ta])
}
for(const [key,pair] of Object.entries(ui))entries.set(key,pair);
test("UI translations contain both Sinhala and Tamil",()=>{
 for(const [key,[si,ta]] of Object.entries(ui)){
 assert.match(si,/\p{Script=Sinhala}/u,key)
 assert.match(ta,/\p{Script=Tamil}/u,key)
 }
})
test("role, stage and template display names have translations",()=>{
 for(const key of [...roles,...stages,...styles])assert.ok(entries.has(key),key)
})
test("literal interface translation keys have a bundled translation",()=>{
 for(const dir of ["app","components"])for(const file of readdirSync(dir,{recursive:true}).filter(name=>name.endsWith(".tsx"))){
 const src=readFileSync(dir+"/"+file,"utf8")
 for(const [,key] of src.matchAll(/(?:\bt\(\s*|<T v=\{?)"([^"]+)"/g)){
 assert.ok(entries.has(key.trim().replaceAll("\\n","\n")),file+" "+key)
 }
 }
})
