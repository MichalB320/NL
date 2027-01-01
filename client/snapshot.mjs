import fs from 'node:fs/promises';
const source=await fs.readFile(new URL('./src/supabaseClient.js',import.meta.url),'utf8');
const url=source.match(/const supabaseUrl = ["']([^"']+)/)?.[1];
const key=source.match(/const supabaseAnonKey = ["']([^"']+)/)?.[1];
if(!url||!key)throw new Error('Public API configuration missing');
const tables={Help:'id,title,date,description,images',Member:'id,name,rola,quote,popis,fotka',Actions:'id,city,description,coords,images,event'};
const entries=await Promise.all(Object.entries(tables).map(async([name,fields])=>{
 const response=await fetch(url+'/rest/v1/'+name+'?select='+encodeURIComponent(fields)+'&order='+({Help:'date.desc',Member:'id.asc',Actions:'id.desc'}[name]),{headers:{apikey:key,Authorization:'Bearer '+key},signal:AbortSignal.timeout(25000)});
 if(!response.ok)throw new Error(name+' returned '+response.status);
 const data=await response.json();if(!Array.isArray(data))throw new Error('Unexpected public table');return [name,data];
}));
const snapshot=Object.fromEntries(entries);
await fs.writeFile(new URL('./src/publicSnapshot.json',import.meta.url),JSON.stringify(snapshot,null,2));
console.log('Public data counts:',Object.fromEntries(entries.map(([n,d])=>[n,d.length])));
