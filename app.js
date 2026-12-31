'use strict';
const el=id=>document.getElementById(id);
function save(name,type,data){
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([data],{type}));
  link.download=name;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),3000);
}

let data,selected,limit;
function contexts(){
  const list=el('list');
  list.replaceChildren();
  const hits=selected?.[1]??[];
  el('term').textContent=selected?.[0]??'没有匹配的词';
  el('count').textContent=hits.length+' 处';
  for(const hit of hits.slice(0,limit)){
    const [a,b,c]=concordance(data,hit);
    const row=document.createElement('article'),mark=document.createElement('mark');
    mark.textContent=b;
    row.append(a,mark,c);
    list.append(row);
  }
  el('more').hidden=hits.length<=limit;
}
function render(){
  const q=searchKey(el('search').value.trim());
  const words=el('words');
  words.replaceChildren();
  const matches=data.entries.filter(([k])=>!q||searchKey(k).includes(q));
  el('stats').textContent=data.size+' 词 · '+matches.length+' 个匹配词形';
  selected=matches[0];
  limit=30;
  for(const entry of matches.slice(0,160)){
    const button=document.createElement('button');
    button.textContent=entry[0]+'  '+entry[1].length;
    button.classList.toggle('active',entry===selected);
    button.onclick=()=>{
      words.querySelector('.active')?.classList.remove('active');
      button.classList.add('active');
      selected=entry;limit=30;contexts();el('list').scrollTop=0;
    };
    words.append(button);
  }
  contexts();
}
function read(){
  data=indexText(el('input').value);
  el('csv').disabled=!data.size;
  render();
}
el('more').onclick=()=>{limit+=30;contexts()};
el('search').oninput=render;
el('input').oninput=read;
el('clear').onclick=()=>{el('search').value=el('input').value='';read();el('input').focus()};
el('csv').onclick=()=>save('tilde.csv','text/csv;charset=utf-8','\ufeffword,count\r\n'+data.entries.map(([k,v])=>k+','+v.length).join('\r\n'));
read();
