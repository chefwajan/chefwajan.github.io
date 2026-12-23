import{pikir}from'./catur-mesin.js';
onmessage=e=>{const{id,fen,o}=e.data;let r=null;try{r=pikir(fen,o);}catch(x){}postMessage({id,r});};
