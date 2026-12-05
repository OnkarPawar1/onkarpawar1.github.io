import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {Script} from 'node:vm';
const root=new URL('../',import.meta.url);
for(const name of ['skills.js','app.js','tables.js']){new Script(readFileSync(new URL(name,root),'utf8'),{filename:name});console.log('Syntax OK:',name)}
const h=readFileSync(new URL('index.html',root),'utf8');
for(const name of ['style.css','skills.js','app.js','tables.js','icon.svg']){assert(existsSync(new URL(name,root)),name+' missing');assert(h.includes(name),name+' not referenced')}
for(const id of ['dashboard','workspace','section-tables','section-settings'])assert(h.includes('id="'+id+'"'),id+' missing');
for(const name of ['docs/banner.svg','docs/dashboard.svg','docs/multiplication.svg','FEATURE-AUDIT.md','README.md'])assert(existsSync(new URL(name,root)),name+' missing');
console.log('Static release checks passed. Browser tests are separate.');
