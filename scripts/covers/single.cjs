// node scripts/covers/single.cjs [ids...]
// The index-card covers of the projects: one strong element each, not a collage. Per project in single-specs.json,
// renders with headless Firefox (out/) and writes src/assets/work/card-<id>.webp at 1600×1200; work.ts (CARDS) shows it.
// Modes:
//  bleed: the image fills the card; crop [x,y,w] (fractions) picks the part, zoomed to cover.
//  piece: one image, level, on bg, fitted into a box of size (fraction of the card), shadow; dy shifts it.
//  phone: one phone screen, tall, on bg.
//  mark:  a logo on white keyed out (white -> transparent), tint: recolour it (alpha stretched so it is solid), size: its width as a fraction.
// Extras (all optional): dx/dy shift any non-bleed element (fractions of the card); mass: true centres a mark on its
//  ink's centre of mass instead of its box; flat: true drops a piece's shadow and corners (to extend an image's own ground);
//  swap: [from, to] recolours one ink of an untinted mark; solid: n makes every pixel at least n below white fully opaque;
//  extend: [top, bottom] source pixels added by repeating the edge rows; bgFrom: [x, y] samples the ground from the image.
const path=require('path');const R=path.resolve(__dirname,'../..')+'/';const sharp=require('sharp');const fs=require('fs');
const {shoot,OUT,url}=require('./lib.cjs');
const only=process.argv.slice(2);const specs=JSON.parse(fs.readFileSync(path.join(__dirname,'single-specs.json')));const outDir=path.join(R,'src/assets/work');
const W=1616,H=1212;
async function key(img,tint,crop,swap,solid){ // white -> alpha, colour un-premultiplied; tint fills it with one colour
  let im=sharp(img);if(crop){const m=await sharp(img).metadata();im=sharp(await im.extract({left:Math.round(crop[0]*m.width),top:Math.round(crop[1]*m.height),width:Math.round(crop[2]*m.width),height:Math.round(crop[3]*m.height)}).toBuffer())}
  const {data,info}=await im.removeAlpha().raw().toBuffer({resolveWithObject:true});
  const o=Buffer.alloc(info.width*info.height*4);
  const t=tint&&tint.match(/\w\w/g).map(h=>parseInt(h,16));
  const sw=swap&&swap.map(h=>h.match(/\w\w/g).map(x=>parseInt(x,16)));
  let amax=255;if(t){amax=0;for(let i=0;i<data.length;i+=3)amax=Math.max(amax,255-Math.min(data[i],data[i+1],data[i+2]))}
  for(let i=0,j=0;i<data.length;i+=3,j+=4){const r=data[i],g=data[i+1],b=data[i+2];const a=solid?Math.max(0,Math.min(255,Math.round((255-Math.min(r,g,b)-30)*255/(solid-30)))):255-Math.min(r,g,b);
    if(a<6){o[j+3]=0;continue}
    const un=c=>Math.max(0,Math.min(255,Math.round(255-(255-c)*255/a)));
    if(t){o[j]=t[0];o[j+1]=t[1];o[j+2]=t[2];o[j+3]=Math.min(255,Math.round(a*255/amax))}else{o[j]=un(r);o[j+1]=un(g);o[j+2]=un(b);o[j+3]=a;
      if(sw){const d=Math.hypot(o[j]-sw[0][0],o[j+1]-sw[0][1],o[j+2]-sw[0][2]);const k=Math.max(0,Math.min(1,(140-d)/80));if(k>0)for(let c=0;c<3;c++)o[j+c]=Math.round(o[j+c]*(1-k)+sw[1][c]*k)}}}
  const f=path.join(OUT,'key-'+path.basename(img)+(tint||'')+(crop||'')+(swap||'')+(solid||'')+'.png');
  await sharp(o,{raw:{width:info.width,height:info.height,channels:4}}).trim().png().toFile(f);return f;}
async function html(s){
  let src=s.img.startsWith('/')?s.img:R+'src/assets/'+(s.img.includes('/')?s.img:'work/'+s.img+'.webp');
  if(s.extend){const e=path.join(OUT,'ext-'+path.basename(src)+s.extend+'.png');const [t,b]=s.extend;
    const q=await sharp(src).metadata();const cut=await sharp(src).extract({left:0,top:16,width:q.width,height:q.height-32}).toBuffer();
    await sharp(cut).extend({top:t+16,bottom:b+16,left:0,right:0,extendWith:'copy'}).png().toFile(e);src=e;}
  const m=await sharp(src).metadata();let body='';
  if(s.mode==='bleed'){const [cx,cy,cw]=s.crop??[0,0,1];const iw=W/cw,ih=iw*m.height/m.width;
    body=`<img src="${url(src)}" style="position:absolute;width:${iw}px;height:${ih}px;left:${-cx*iw}px;top:${-cy*ih}px">`;}
  else{let f=src;let r=m.width/m.height;
    let mx=0.5,my=0.5;
    if(s.mode==='mark'){f=await key(src,s.tint,s.crop,s.swap,s.solid);const k=await sharp(f).metadata();r=k.width/k.height;
      if(s.mass){const {data:a,info:q}=await sharp(f).extractChannel(3).raw().toBuffer({resolveWithObject:true});let t=0,sx=0,sy=0;
        for(let yy=0;yy<q.height;yy++)for(let xx=0;xx<q.width;xx++){const v=a[yy*q.width+xx];t+=v;sx+=v*xx;sy+=v*yy}mx=sx/t/q.width;my=sy/t/q.height;}}
    const bw=W*(s.size??0.7),bh=H*(s.sizeH??s.size??0.7);let w=bw,h=w/r;if(h>bh){h=bh;w=h*r}
    const x=W/2-mx*w+(s.dx??0)*W,y=H/2-my*h+(s.dy??0)*H;
    const deco=s.mode==='mark'||s.flat?'':`border-radius:${s.mode==='phone'?Math.round(w*0.1):14}px;box-shadow:0 40px 90px -20px rgba(0,0,0,${s.shadow??0.45}),0 10px 24px rgba(0,0,0,${(s.shadow??0.45)*0.5});${s.mode==='phone'?'outline:14px solid #111;':''}`;
    body=`<img src="${url(f)}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${deco}">`;}
  let bg=s.bg??'#fff';if(s.bgFrom){const {data:p}=await sharp(src).removeAlpha().extract({left:Math.round(s.bgFrom[0]*(m.width-1)),top:Math.round(s.bgFrom[1]*(m.height-1)),width:1,height:1}).raw().toBuffer({resolveWithObject:true});bg=`rgb(${p[0]},${p[1]},${p[2]})`;}
  return `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0}body{width:${W}px;height:${H}px;overflow:hidden;position:relative;background:${bg}}img{display:block}</style></head><body>${body}</body></html>`;}
(async()=>{for(const [id,s] of Object.entries(specs)){if(only.length&&!only.includes(id))continue;
  const png=shoot('one-'+id,await html(s),W,H);await sharp(png).resize(1600,1200).webp({quality:86,effort:6}).toFile(path.join(outDir,'card-'+id+'.webp'));console.log(id);}})();
