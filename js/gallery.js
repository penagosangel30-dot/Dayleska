/* === EDITA AQUÍ tus fotos, descripciones y fechas. No se inventó ningún recuerdo. === */
const MEMORIES=[
 {src:'assets/fotos/recuerdo-1.jpg',title:'Recuerdo 1',desc:'Esta foto me gusta mucho porque fue una de las primeras que nos tomamos y la recuerdo demasiado.'},
 {src:'assets/fotos/recuerdo-2.jpg',title:'Recuerdo 2',desc:'En esta foto para mi es como tan bonita porque es una de las partes donde los dos estamos disfrutando de salir y estar compartiendo los dos.'},
 {src:'assets/fotos/recuerdo-3.jpg',title:'Recuerdo 3',desc:'En esta foto me encanta porque fue nuestro primer torneo juntos y es donde me encanta ya que estamos compartiendo el mismo deporte y mismo gusto.'},
 {src:'assets/fotos/recuerdo-4.jpg',title:'Recuerdo 4',desc:'En esta foto estabamos todos mojados porque salimos a bailar y llovio y nos nos importo y bailamos todos mojados y esa foto me encanta.'},
 {src:'assets/fotos/recuerdo-5.jpg',title:'Recuerdo 5',desc:'En esta foto recien me habia tatuado y obviamente tenia que tener tu ojito hermoso en mi brazo y salimo a comer porque habias bailado increible.'},
 {src:'assets/fotos/recuerdo-6.jpg',title:'Recuerdo 6',desc:'Esta foto no se tiene que explicar, ya que estamos compartiendo unos de los dias más importantes de la vida de GABY.'},
 {src:'assets/fotos/recuerdo-7.jpg',title:'Recuerdo 7',desc:'Este recuerdo me gusta porque fue un partido de Colombia en tu casa y eran de las pocas veces que nos reuniamos y veiamos.'},
 {src:'assets/fotos/recuerdo-8.jpg',title:'Recuerdo 8',desc:'Un dia de rabietas, este recuerdo es como uno de los dias de caes de nuestra relación.'},
 {src:'assets/fotos/recuerdo-9.jpg',title:'Recuerdo 9',desc:'Este dia fue piscina con los del Club y me encanta porque fueron muchas risas y momentos divertidos.'},
 {src:'assets/fotos/recuerdo-10.jpg',title:'Recuerdo 10',desc:'Esta foto fue de el concierto que se hizo aca y estabamos divinos, hermosos y felices por estar juntos en esas fechas.'}
];
const TIMELINE=[
 {date:'1 de mayo de 2026',text:'Comenzó nuestra historia.'},
 {date:'Mayo de 2026',text:'La primera vez que sentimos que entre nosotros había algo distinto.'},
 {date:'Dia de Piscina en tu casa',text:'Esta foto me encanta porque ese dia tu tia nos hizo tomar la foto y quedo hermosa.',foto:'assets/fotos/linea-1.jpg'},
 {date:'Foto en la Negrita',text:'Esta foto me da como risa porque me dijiste que te la tomara porque estabas en la negrita y yo me puse a enfocar otra cosa.', foto:'assets/fotos/linea-2.jpg'},
 {date:'Dia de las Fiestas',text:"Este dia fue uno de los dias que me encantan porque siempre me gustan las fiestas y estando contigo fue mucho mejor.",foto:'assets/fotos/linea-3.jpg'},
 {date:'Arepita para la Casa',text:"Esta foto es tan simple pero hermosa porque era evidencia de que si estabamos comprando las arepas para comer en mi casa con mi mami.",foto:'assets/fotos/linea-4.jpg'},
 {date:'Piscina donde Barbas',text:"Este dia tambien me gusta porque compartimos con todos los del equipo y las amistades de nosotros, tomamos, cantamos, reimos y pisciniamos.",foto:'assets/fotos/linea-5.jpg'},
 {date:'Los cumpleaños de Girardot',text:"Unos de los primeros dias donde compartimos todos juntos y festejamos otro dia divertido de mi vida.",foto:'assets/fotos/linea-6.jpg'},   
 {date:'Hoy',text:'Con los pies en la tierra, aprendiendo y queriendo hacer las cosas mejor.'}
];
(()=>{
 const $=s=>document.querySelector(s),g=$('#gallery'),lb=$('#lb'),img=$('#lbi'),lm=$('#lbm');let idx=0;
 MEMORIES.forEach((m,k)=>{const f=document.createElement('figure');f.className='ph rv';f.style.transitionDelay=(k%3)*.12+'s';
  f.innerHTML='<div class="fr"><img loading="lazy" alt="'+m.title+'" src="'+m.src+'"><div class="mi">Agrega<br>'+m.src+'</div></div><figcaption><b>'+m.title+'</b><small>'+m.desc+'</small></figcaption>';
  f.querySelector('img').onerror=()=>f.classList.add('missing');f.onclick=()=>{idx=k;render(true);lb.hidden=false};g.append(f)});
 TIMELINE.forEach(t=>{const d=document.createElement('div');d.className='tl rv';d.innerHTML='<b>'+t.date+'</b><p>'+t.text+'</p>'+(t.foto?'<img alt="" src="'+t.foto+'">':'');
  const im=d.querySelector('img');if(im)im.onerror=()=>im.remove();$('#timeline').append(d)});
 function render(first){const m=MEMORIES[idx];lb.classList.add('sw');setTimeout(()=>{img.hidden=false;lm.hidden=true;img.src=m.src;$('#lbc').innerHTML='<b>'+m.title+'</b><br>'+m.desc;lb.classList.remove('sw')},first?0:200)}
 img.onerror=()=>{img.hidden=true;lm.hidden=false;lm.textContent='Agrega '+MEMORIES[idx].src};
 const step=d=>{idx=(idx+d+MEMORIES.length)%MEMORIES.length;render()};
 $('#lbn').onclick=()=>step(1);$('#lbp').onclick=()=>step(-1);$('#lbx').onclick=()=>lb.hidden=true;
 lb.onclick=e=>{if(e.target===lb)lb.hidden=true};
 document.addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')lb.hidden=true;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
 let x0;lb.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
 lb.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)step(dx<0?1:-1)});
})();
