// Erzeugt einen großen synthetischen VirtualDJ-Ordner
const fs=require('fs'),path=require('path');
const out=process.argv[2], N=+process.argv[3]||60000, S=+process.argv[4]||3000;
let seed=42; const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;};
fs.mkdirSync(path.join(out,'History'),{recursive:true});
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
let xml='<?xml version="1.0" encoding="UTF-8"?>\n<VirtualDJ_Database Version="2026">\n';
const songs=[];
for(let i=0;i<N;i++){const a='Artist '+(i%5000)+(i%7===0?' & Ünïcödé':''),t='Track '+i;const p=`D:\\Music\\${a}\\${t}.mp3`;songs.push({a,t,p});
xml+=` <Song FilePath="${esc(p)}" FileSize="${5e6+i}">\n  <Tags Author="${esc(a)}" Title="${esc(t)}" Flag="1" />\n  <Infos SongLength="200.0" PlayCount="${i%13}" />\n </Song>\n`;}
xml+='</VirtualDJ_Database>\n';fs.writeFileSync(path.join(out,'database.xml'),xml);
const zipf=()=>Math.floor(Math.pow(rnd(),3)*N);
const succ=[];for(let i=0;i<N;i++){const k=3+Math.floor(rnd()*6);succ.push(Array.from({length:k},zipf));}
let plays=0;const d0=Date.UTC(2015,0,1);
for(let s=0;s<S;s++){const d=new Date(d0+s*86400000*1.2);const y=d.getUTCFullYear(),m=String(d.getUTCMonth()+1).padStart(2,'0'),dd=String(d.getUTCDate()).padStart(2,'0');
 const dir=s<S-10?path.join(out,'History',String(y),m):path.join(out,'History');fs.mkdirSync(dir,{recursive:true});
 let cur=zipf(),txt='';const L=30+Math.floor(rnd()*40);
 for(let j=0;j<L;j++){const so=songs[cur];txt+=`#EXTVDJ:<time>${20+(j>>4)}:${String(j*3%60).padStart(2,'0')}</time><lastplaytime>${(d/1000|0)+j*200}</lastplaytime><filesize>123</filesize><artist>${esc(so.a)}</artist><title>${esc(so.t)}</title><songlength>200</songlength>\r\n${so.p}\r\n`;plays++;
  cur=rnd()<0.75?succ[cur][Math.floor(rnd()*succ[cur].length)]:zipf();}
 fs.writeFileSync(path.join(dir,`${y}-${m}-${dd}.m3u`),txt);}
console.log('songs',N,'sessions',S,'plays',plays);
