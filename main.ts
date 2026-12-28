import{readdirSync as ls,readFileSync as rd,writeFileSync as wr}from'node:fs';
const name=ls('/input')[0];
const raw=rd('/input/'+name);
const buf=Buffer.allocUnsafe(raw.length);
let n=0,atLineStart=true,blankRun=false;
for(const byte of raw){
  if(byte===10){blankRun=false;buf[n++]=10;atLineStart=true;}
  else if(byte===32||byte===9){if(!atLineStart)blankRun=true;}
  else{if(blankRun){buf[n++]=32;blankRun=false;}buf[n++]=byte;atLineStart=false;}
}
wr('/output/'+name.replace(/\.in$/,'.out'),buf.subarray(0,n));
