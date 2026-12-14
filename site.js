'use strict';
for(const button of document.querySelectorAll('[data-expand]')) button.addEventListener('click',()=>{for(const section of document.querySelectorAll('.publication-year')) section.open=button.dataset.expand==='true';});
for(const gallery of document.querySelectorAll('.gallery')){
 const images=Array.from(gallery.querySelectorAll('img')); if(images.length<2)continue;
 let index=0,timer=null; const controls=document.createElement('div');controls.className='gallery-controls';
 const prev=document.createElement('button'),next=document.createElement('button'),play=document.createElement('button'),counter=document.createElement('output');
 prev.textContent='Previous';next.textContent='Next';play.textContent='Play slideshow';
 for(const b of [prev,next,play])b.type='button';
 function show(i){index=(i+images.length)%images.length;images.forEach((img,j)=>img.hidden=j!==index);counter.textContent=`${index+1} / ${images.length}`;}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='Play slideshow';}
 prev.addEventListener('click',()=>{stop();show(index-1)});next.addEventListener('click',()=>{stop();show(index+1)});play.addEventListener('click',()=>{if(timer!==null){stop();return;}timer=setInterval(()=>show(index+1),5000);play.textContent='Pause slideshow';});
 controls.append(prev,counter,next,play);gallery.append(controls);show(0);
}
