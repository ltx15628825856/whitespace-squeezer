import{readdirSync,readFileSync,writeFileSync}from'node:fs';
const f=readdirSync('/input')[0];
const buf=readFileSync('/input/'+f);
const out=Buffer.allocUnsafe(buf.length);
let o=0,lineStart=true,pending=false;
for(let i=0;i<buf.length;i++){
  const c=buf[i];
  if(c===10){pending=false;out[o++]=10;lineStart=true;}
  else if(c===32||c===9){if(!lineStart)pending=true;}
  else{if(pending){out[o++]=32;pending=false;}out[o++]=c;lineStart=false;}
}
writeFileSync('/output/'+f.replace(/\.in$/,'.out'),out.subarray(0,o));
