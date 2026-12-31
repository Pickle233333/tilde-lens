'use strict';
function indexText(input) {
  const source=input.normalize('NFC'), words=new Map();
  let size=0;
  for(const match of source.matchAll(/\p{L}[\p{L}\p{M}]*/gu)){
    const key=match[0].toLocaleLowerCase('es');
    if(!words.has(key)) words.set(key,[]);
    words.get(key).push([match.index,match.index+match[0].length]);
    size++;
  }
  const collator=new Intl.Collator('es');
  return {source,size,entries:Array.from(words).sort(([a,x],[b,y])=>y.length-x.length||collator.compare(a,b))};
}
// Search ignores written accents but keeps ñ distinct.
function searchKey(s) {
  return s.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0301\u0308]/g,'').normalize('NFC');
}
function concordance({source},[start,end],radius=42) {
  return [source.slice(Math.max(0,start-radius),start),source.slice(start,end),source.slice(end,end+radius)];
}
if(typeof module!=='undefined') module.exports={indexText,searchKey,concordance};
