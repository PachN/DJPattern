// Realistischer Test-VirtualDJ-Ordner: ~800 Titel, 48 Gigs, DJ-typische Lieblingsübergänge
const fs=require('fs'),path=require('path');
const out=process.argv[2];
let seed=7;const rnd=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296;};
const pick=a=>a[Math.floor(rnd()*a.length)];
const A1=['DJ','MC','Lady','The','Club','Night','Neon','Deep','Electric','Golden','Silver','Midnight','Sunset','Urban','Cosmic'];
const A2=['Falke','Nova','Pulse','Riviera','Bassline','Sundowner','Echo','Avenue','Groove','Collective','Kollektiv','Orbit','Velvet','Atlas','Mirage','Komet','Hafen','Ufer','Vibes','Express'];
const T1=['Tanz','Feuer','Liebe','Nacht','Sommer','Himmel','Herz','Stadt','Sterne','Freiheit','Ozean','Morgen','Gold','Rhythm','Fire','Dream','Heat','Light','Motion','Dance','Paradise','Summer','Lost','Higher','Forever','Wild','Running','Deeper','Bounce','Shine'];
const T2=['ohne Ende','im Kopf','der Stadt','bis zum Morgen','in Blau','for You','Tonight','Again','Machine','Together','Away','Anthem','Story','Party','Remix','Edit','Club Mix','Extended Mix'];
const genres=[['Deep House',118,124],['House',122,126],['Tech House',124,128],['Techno',128,134],['Pop',100,124],['Schlager',110,130],['Hip-Hop',85,100],['Disco',112,120],['Drum & Bass',170,176]];
const artists=Array.from({length:180},()=>pick(A1)+' '+pick(A2)).filter((v,i,a)=>a.indexOf(v)===i);
const songs=[];const seen=new Set();
while(songs.length<800){const g=pick(genres),a=pick(artists),t=pick(T1)+' '+pick(T2);if(seen.has(a+t))continue;seen.add(a+t);
 const bpm=g[1]+rnd()*(g[2]-g[1]);songs.push({a,t,g:g[0],bpm,len:180+rnd()*240,yr:1995+Math.floor(rnd()*31),pop:Math.pow(rnd(),2.5),p:`D:\\Musik\\${g[0]}\\${a} - ${t}.mp3`});}
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
// DJ-Gewohnheiten: Lieblingsnachfolger je Titel (gleiches Genre, ähnliches Tempo)
const byG={};songs.forEach((s,i)=>(byG[s.g]=byG[s.g]||[]).push(i));
const fav=songs.map((s,i)=>{const c=byG[s.g].filter(j=>j!==i&&Math.abs(songs[j].bpm-s.bpm)<5);c.sort(()=>rnd()-.5);return c.slice(0,2+Math.floor(rnd()*3));});
const playCount=new Array(songs.length).fill(0),lastPlay=new Array(songs.length).fill(0);
fs.mkdirSync(path.join(out,'History'),{recursive:true});
const gigTypes=[['Club',['Deep House','House','Tech House','Techno']],['Hochzeit',['Pop','Schlager','Disco','House']],['Geburtstag',['Pop','Hip-Hop','Disco','Schlager']],['Rave',['Techno','Tech House','Drum & Bass']]];
let t0=Date.UTC(2025,0,10,20);
for(let gi=0;gi<48;gi++){
 const ts=t0+gi*14*86400000+Math.floor(rnd()*3)*86400000;const d=new Date(ts);
 const y=d.getUTCFullYear(),m=String(d.getUTCMonth()+1).padStart(2,'0'),dd=String(d.getUTCDate()).padStart(2,'0');
 const [gname,gg]=pick(gigTypes);const pool=songs.map((s,i)=>i).filter(i=>gg.includes(songs[i].g));
 const L=45+Math.floor(rnd()*30);const used=new Set();let cur=pool.filter(i=>songs[i].bpm<122)[0]??pick(pool);
 let txt='',t=ts/1000;
 for(let j=0;j<L;j++){
  const s=songs[cur];used.add(cur);playCount[cur]++;lastPlay[cur]=t;
  const hh=new Date(t*1000);txt+=`#EXTVDJ:<time>${String(hh.getUTCHours()).padStart(2,'0')}:${String(hh.getUTCMinutes()).padStart(2,'0')}</time><lastplaytime>${Math.floor(t)}</lastplaytime><filesize>${8000000+cur}</filesize><artist>${esc(s.a)}</artist><title>${esc(s.t)}</title><songlength>${s.len.toFixed(1)}</songlength>\r\n${s.p}\r\n`;
  t+=s.len*0.75;
  const f=fav[cur].filter(i=>!used.has(i));
  if(f.length&&rnd()<0.7)cur=f[Math.floor(Math.pow(rnd(),1.7)*f.length)];
  else{const target=j/L<.3?118:j/L<.8?128:120;const c=pool.filter(i=>!used.has(i));c.sort((a,b)=>(Math.abs(songs[a].bpm-target)-songs[a].pop*15)-(Math.abs(songs[b].bpm-target)-songs[b].pop*15));cur=c[Math.floor(Math.pow(rnd(),2)*Math.min(25,c.length))];}
 }
 fs.writeFileSync(path.join(out,'History',`${y}-${m}-${dd} (${gname}).m3u`),'\ufeff'+txt);
}
let xml='<?xml version="1.0" encoding="UTF-8"?>\n<VirtualDJ_Database Version="2026">\n';
const keys=['Am','Em','Bm','F#m','C#m','G#m','D#m','Bbm','Fm','Cm','Gm','Dm','C','G','D','A','E','B','F#','Db','Ab','Eb','Bb','F'];
const albums=['Nachtschicht','Summer Sessions','Deep Cuts Vol. 3','Hafenlichter','Club Essentials 2024','Golden Hour','Ravecore','Herzschlag'];
const labels=['Neon Records','Hafen Music','Deep Society','Kosmos Tonträger','Midnight Label'];
const moods=['euphorisch','melancholisch','treibend','chillig','dunkel'];
songs.forEach((s,i)=>{const k=keys[Math.floor(rnd()*keys.length)];const remix=rnd()<.3?pick(['Extended Mix','Radio Edit','Club Mix','VIP Mix']):'';
 const tg=[`Author="${esc(s.a)}"`,`Title="${esc(s.t)}"`,remix&&`Remix="${remix}"`,`Genre="${esc(s.g)}"`,`Album="${esc(pick(albums))}"`,`Year="${s.yr}"`,`TrackNumber="${1+Math.floor(rnd()*14)}"`,
  rnd()<.4&&`Composer="${esc(pick(artists))}"`,rnd()<.6&&`Label="${esc(pick(labels))}"`,rnd()<.5&&`Stars="${1+Math.floor(rnd()*5)}"`,rnd()<.3&&`Grouping="${pick(['Warm-up','Peak','Closing'])}"`,
  rnd()<.2&&`Mood="${pick(moods)}"`,rnd()<.5&&`Key="${k}"`,`Bpm="${s.bpm.toFixed(1)}"`,rnd()<.15&&`User1="Hochzeit-tauglich"`,'Flag="1"'].filter(Boolean).join(' ');
 let x=` <Song FilePath="${esc(s.p)}" FileSize="${8000000+i}">\n  <Tags ${tg} />\n  <Infos SongLength="${s.len.toFixed(6)}"${playCount[i]?` PlayCount="${playCount[i]}" LastPlay="${Math.floor(lastPlay[i])}"`:''} LastModified="1736400000" FirstSeen="${1736500000+i*3600}" Bitrate="320" Cover="1" Gain="${(rnd()*4-2).toFixed(1)}" />\n  <Scan Version="801" Bpm="${(60/s.bpm).toFixed(6)}" AltBpm="${(30/s.bpm).toFixed(6)}" Volume="${(0.8+rnd()*.4).toFixed(6)}" Key="${k}" Flag="32768" />\n`;
 if(rnd()<.25)x+=`  <Comment>${esc(pick(['Gute Stimmung zum Aufwärmen','Publikumsliebling!','Achtung: langes Intro','Perfekt nach 23 Uhr']))}</Comment>\n`;
 const nc=Math.floor(rnd()*4);for(let c=1;c<=nc;c++)x+=`  <Poi Name="${pick(['Drop','Break','Vocal','Outro','Intro'])}" Pos="${(c*s.len/(nc+1)).toFixed(6)}" Num="${c}" Type="cue" />\n`;
 x+=`  <Poi Pos="${(0.3).toFixed(6)}" Type="automix" Point="realStart" />\n  <Poi Pos="${(s.len-2).toFixed(6)}" Type="automix" Point="realEnd" />\n </Song>\n`;xml+=x;});
xml+='</VirtualDJ_Database>\n';fs.writeFileSync(path.join(out,'database.xml'),xml);
console.log('songs',songs.length,'plays',playCount.reduce((a,b)=>a+b),'gigs',48);
