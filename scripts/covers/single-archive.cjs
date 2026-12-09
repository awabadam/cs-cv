// node scripts/covers/single-archive.cjs [ids...]
// The archive card covers: one strong element each. Per archive id in single-archive-specs.json, writes
// src/assets/work/ar-<id>-0.webp (M-07 → ar-m07-0) at 1600×1200. The modes of single.cjs, and:
//  bleed: crop is checked to fill the card (throws otherwise).
//  piece/phone: crop [x,y,w,h] (fractions) cuts the image before it is placed; radius sets the corners.
//  mark: flood: true keys only the white connected to the edges (pale fills inside the logo stay opaque);
//        recolor: [[fromHex,toHex,tol],...] recolours keyed pixels near a colour (e.g. navy type -> white).
//  Every render prints the upscale (rendered px / source px); over 1.6 is flagged.
const path=require('path');const R=path.resolve(__dirname,'../..')+'/';const sharp=require('sharp');const fs=require('fs');const crypto=require('crypto');
const {shoot,OUT,url}=require('./lib.cjs');
const only=process.argv.slice(2);const specs=JSON.parse(fs.readFileSync(path.join(__dirname,'single-archive-specs.json')));const outDir=path.join(R,'src/assets/work');
const W=1616,H=1212;
const hex=h=>h.match(/\w\w/g).map(x=>parseInt(x,16));
async function cut(img,crop){const m=await sharp(img).metadata();const b=await sharp(img).extract({left:Math.round(crop[0]*m.width),top:Math.round(crop[1]*m.height),width:Math.round(crop[2]*m.width),height:Math.round(crop[3]*m.height)}).toBuffer();return b;}
async function key(img,s){
  const tag=crypto.createHash('md5').update(JSON.stringify([img,s.tint,s.crop,s.flood,s.recolor])).digest('hex').slice(0,10);
  const f=path.join(OUT,'arch-key-'+tag+'.png');
  let im=s.crop?sharp(await cut(img,s.crop)):sharp(img);
  const {data,info}=await im.removeAlpha().raw().toBuffer({resolveWithObject:true});const N=info.width*info.height,Wd=info.width,Hd=info.height;
  const o=Buffer.alloc(N*4);const t=s.tint&&hex(s.tint);
  let bg=null;if(s.flood){bg=new Uint8Array(N);const st=[];const light=p=>Math.min(data[p*3],data[p*3+1],data[p*3+2])>=(s.floodMin??200);
    for(let x=0;x<Wd;x++){st.push(x,(Hd-1)*Wd+x)}for(let y=0;y<Hd;y++){st.push(y*Wd,y*Wd+Wd-1)}
    while(st.length){const p=st.pop();if(bg[p]||!light(p))continue;bg[p]=1;const x=p%Wd,y=(p/Wd)|0;if(x>0)st.push(p-1);if(x<Wd-1)st.push(p+1);if(y>0)st.push(p-Wd);if(y<Hd-1)st.push(p+Wd);}}
  const rc=(s.recolor||[]).map(([a,b,tol])=>[hex(a),hex(b),tol??90]);
  for(let i=0,j=0,p=0;p<N;i+=3,j+=4,p++){let r=data[i],g=data[i+1],b=data[i+2];let a;
    if(bg){if(!bg[p]){a=255}else{const m=Math.min(r,g,b);const fm=s.floodMin??200;a=Math.round((255-m)*255/(255-fm));if(m>=250)a=0;a=Math.min(a,255);}}
    else a=255-Math.min(r,g,b);
    if(a<6){o[j+3]=0;continue}
    let c=[r,g,b];if(a<255){const k=a/255;const un=v=>Math.max(0,Math.min(255,Math.round(255-(255-v)/Math.max(k,0.01))));c=[un(r),un(g),un(b)];}
    for(const [fr,to,tol] of rc){const d=Math.hypot(c[0]-fr[0],c[1]-fr[1],c[2]-fr[2]);if(d<tol){c=to.slice();break}}
    if(t)c=t;o[j]=c[0];o[j+1]=c[1];o[j+2]=c[2];o[j+3]=a;}
  await sharp(o,{raw:{width:Wd,height:Hd,channels:4}}).trim().png().toFile(f);return f;}
async function html(id,s){
  const src=s.img.startsWith('/')?s.img:R+'src/assets/'+(s.img.includes('/')?s.img:'work/'+s.img+'.webp');
  const m=await sharp(src).metadata();let body='',scale;
  if(s.mode==='bleed'){const [cx,cy,cw]=s.crop??[0,0,1];const ar=m.height/m.width;
    if(cw>(4/3)*ar+1e-3||cy>1-0.75*cw/ar+1e-3||cx>1-cw+1e-3||cx<0||cy<0)throw new Error(`${id}: bleed crop ${s.crop} does not fill the card (cw<=${((4/3)*ar).toFixed(3)}, cy<=${(1-0.75*cw/ar).toFixed(3)})`);
    const iw=W/cw,ih=iw*ar;scale=iw/m.width;
    body=`<img src="${url(src)}" style="position:absolute;width:${iw}px;height:${ih}px;left:${-cx*iw}px;top:${-cy*ih}px">`;}
  else{let f=src;let r=m.width/m.height,sw=m.width;
    if(s.mode==='mark'){f=await key(src,s);const k=await sharp(f).metadata();r=k.width/k.height;sw=k.width;}
    else if(s.crop){f=path.join(OUT,'arch-cut-'+id+'.png');await sharp(await cut(src,s.crop)).png().toFile(f);const k=await sharp(f).metadata();r=k.width/k.height;sw=k.width;}
    const bw=W*(s.size??0.7),bh=H*(s.sizeH??s.size??0.7);let w=bw,h=w/r;if(h>bh){h=bh;w=h*r}scale=w/sw;
    const x=(W-w)/2+(s.dx??0)*W,y=(H-h)/2+(s.dy??0)*H;
    const deco=s.mode==='mark'?'':`border-radius:${s.mode==='phone'?Math.round(w*0.1):(s.radius??14)}px;box-shadow:0 40px 90px -20px rgba(0,0,0,${s.shadow??0.45}),0 10px 24px rgba(0,0,0,${(s.shadow??0.45)*0.5});${s.mode==='phone'?'outline:14px solid #111;':''}`;
    body=`<img src="${url(f)}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${deco}">`;}
  console.log(id,s.mode,s.img,'upscale',scale.toFixed(2),scale>1.6?'  <-- OVER 1.6':'');
  return `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0}body{width:${W}px;height:${H}px;overflow:hidden;position:relative;background:${s.bg??'#fff'}}img{display:block}</style></head><body>${body}</body></html>`;}
(async()=>{for(const [id,s] of Object.entries(specs)){if(only.length&&!only.includes(id))continue;
  const png=shoot('arch-'+id,await html(id,s),W,H);await sharp(png).resize(1600,1200).webp({quality:86,effort:6}).toFile(path.join(outDir,'ar-'+id.toLowerCase().replace('-','')+'-0'+'.webp'));}})().catch(e=>{console.error(e.message);process.exit(1)});
