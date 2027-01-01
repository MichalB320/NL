import fs from 'node:fs/promises';
const root=new URL('./dist/',import.meta.url);
const data=JSON.parse(await fs.readFile(new URL('./src/publicSnapshot.json',import.meta.url),'utf8'));
const base='https://nebudlahostajny.sk';
const assets=await fs.readdir(new URL('assets/',root));
const heroPreloads=['nela3-brand-','nela3-hero-mariola-','nela3-hero-volunteers-'].map(prefix=>assets.find(f=>f.startsWith(prefix)&&f.endsWith('.webp'))).filter(Boolean).map(f=>'<link rel="preload" as="image" href="/assets/'+f+'">').join('');
const original=await fs.readFile(new URL('index.html',root),'utf8');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clean=s=>String(s??'').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'').replace(/<br\s*\/?\s*>|<\/(?:p|div|li)>/gi,'\n').replace(/<[^>]*>/g,'').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').trim();
const desc=s=>clean(s).replace(/\s+/g,' ').slice(0,160);
function image(v){try{let u=new URL(v);return u.protocol==='https:'?u.href:''}catch{return ''}}
const organization={'@context':'https://schema.org','@type':'Organization','name':'NELA – Nebuď ľahostajný','alternateName':'Nebuď ľahostajný','url':base+'/',description:'Občianske združenie poskytujúce pomoc rodinám, deťom, seniorom a jednotlivcom v náročných životných situáciách na Záhorí.',areaServed:[{'@type':'Place',name:'Skalica'},{'@type':'Place',name:'Záhorie'}],telephone:'+421902564645',email:'info@nebudlahostajny.sk',sameAs:['https://www.facebook.com/profile.php?id=61579157963686','https://www.instagram.com/nebud_lahostajny/']};
const json=x=>JSON.stringify(x).replace(/</g,'\\u003c');
const links='<nav aria-label="Hlavná navigácia"><a href="/">Domov</a> · <a href="/#ako-pomahame">Ako pomáhame</a> · <a href="/#pomohli-sme">Príbehy</a> · <a href="/#kontakt">Kontakt</a></nav>';
function html({title,description,path,body,structured,ogImage}) {
 let page=original.replace(/<title>[^<]*<\/title>/, '<title>'+esc(title)+'</title>')
 .replace(/<meta name="description" content="[^"]*"\s*\/?\s*>/,'<meta name="description" content="'+esc(description)+'">')
 .replace(/<link rel="canonical" href="[^"]*"\s*\/?\s*>/,'<link rel="canonical" href="'+base+path+'">')
 .replace(/<meta property="og:url" content="[^"]*"\s*\/?\s*>/,'<meta property="og:url" content="'+base+path+'">')
 .replace(/<meta property="og:title" content="[^"]*"\s*\/?\s*>/,'<meta property="og:title" content="'+esc(title)+'">')
 .replace(/<meta property="og:description" content="[^"]*"\s*\/?\s*>/,'<meta property="og:description" content="'+esc(description)+'">')
 .replace(/<div id="root"><\/div>/,'<div id="root">'+body+'</div>')
 .replace('</head>','<script type="application/ld+json">'+json(structured)+'</script><style>#root>.static-fallback{max-width:70rem;margin:auto;padding:2rem;font-family:Arial,sans-serif;line-height:1.55}#root>.static-fallback a{color:#8e0b83}#root>.static-fallback img{max-width:100%;height:auto}</style></head>');
 if(path==='/')page=page.replace('</head>',heroPreloads+'</head>');
 if(ogImage)page=page.replace(/<meta property="og:image" content="[^"]*"\s*\/?\s*>/,'<meta property="og:image" content="'+esc(ogImage)+'">');
 return page;
}
const home='<main class="static-fallback">'+links+'<h1>Spolu dokážeme pomáhať.</h1><p>NELA – Nebuď ľahostajný. Podpora rodín, detí a seniorov v Skalici a okolí.</p><h2>Čo robíme</h2><p>Materiálna pomoc, praktická pomoc v domácnosti, sprevádzanie, komunitná pomoc a dobrovoľníctvo.</p><h2 id="pomohli-sme">Príbehy skutočnej pomoci</h2><ul>'+data.Help.map(a=>'<li><a href="/pribeh-'+a.id+'.html">'+esc(a.title)+'</a> <time datetime="'+esc(a.date)+'">'+esc(a.date)+'</time></li>').join('')+'</ul><h2>Videli ste nás</h2><ul>'+data.Actions.map(a=>'<li>'+esc(a.description)+' – '+esc(a.city)+'</li>').join('')+'</ul><h2 id="kontakt">Kontakt a podpora</h2><p>Telefón: <a href="tel:+421902564645">+421 902 564 645</a>, <a href="mailto:info@nebudlahostajny.sk">info@nebudlahostajny.sk</a></p><p>IBAN: SK29 0200 0000 0050 5482 6759</p></main>';
await fs.writeFile(new URL('index.html',root),html({title:'Nebuď ľahostajný | Pomoc rodinám, deťom a seniorom na Záhorí',description:organization.description,path:'/',body:home,structured:organization}));
for(const a of data.Help){
 const path='/pribeh-'+a.id+'.html';const img=image(a.images?.[0]);const body='<main class="static-fallback">'+links+'<article><h1>'+esc(a.title)+'</h1><time datetime="'+esc(a.date)+'">'+esc(a.date)+'</time>'+ (img?'<img loading="lazy" src="'+esc(img)+'" alt="'+esc(a.title)+'">':'')+clean(a.description).split(/\n+/).filter(Boolean).map(p=>'<p>'+esc(p)+'</p>').join('')+'</article><p><a href="/#pomohli-sme">Všetky príbehy</a></p></main>';
 const article={'@context':'https://schema.org','@type':'Article',headline:a.title,datePublished:a.date,description:desc(a.description),author:{'@type':'Organization',name:organization.name,url:base+'/'},publisher:{'@type':'Organization',name:organization.name,url:base+'/'},mainEntityOfPage:base+path,...(img?{image:img}:{})};
 const file=new URL('pribeh-'+a.id+'.html',root);await fs.mkdir(new URL('./',file),{recursive:true});await fs.writeFile(file,html({title:a.title+' | Nebuď ľahostajný',description:desc(a.description),path,body,structured:article,ogImage:img}));
}
const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+base+'/</loc></url>'+data.Help.map(a=>'<url><loc>'+base+'/pribeh-'+a.id+'.html</loc></url>').join('')+'</urlset>';
await fs.writeFile(new URL('sitemap.xml',root),sitemap);
await fs.writeFile(new URL('robots.txt',root),'User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n');
console.log('Generated '+data.Help.length+' separate story pages and sitemap.');
