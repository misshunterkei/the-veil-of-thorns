const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#navigation');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));}

const creator=document.querySelector('.creator-controls');
if(creator){
 const palettes={
  skin:[
   ['Porcelaine','#f4dfd4'],['Ivoire','#efd3b9'],['Pêche','#e8bd9f'],
   ['Beige rosé','#d9aa91'],['Beige doré','#d6ad7b'],['Hâlé','#bd8d62'],
   ['Miel','#c58a50'],['Caramel','#a96d43'],['Cannelle','#965b3e'],
   ['Acajou','#713e32'],['Ébène chaud','#4e3028'],['Ébène','#2b211f']
  ],
  hair:[
   ['Platine','#e8dfd1'],['Cendré','#b9ad9b'],['Doré','#c99b45'],
   ['Auburn','#8a3e2c'],['Cuivré','#b65c32'],['Roux profond','#713522'],
   ['Châtain clair','#9a6947'],['Châtain','#70452f'],['Châtain doré','#8b6038'],
   ['Brun chaud','#4d3025'],['Brun chocolat','#38231e'],['Brun profond','#241916'],
   ['Noir naturel','#171514'],['Noir bleuté','#171c28'],['Gris argenté','#a8a6a2'],['Blanc argenté','#dedbd3']
  ]
 };
 const eyes=[
  ['Noisette clair','#b99a62'],['Noisette','#8b6840'],['Châtain','#76513b'],['Brun profond','#39271f'],
  ['Vert amande','#9cae79'],['Vert olive','#737c42'],['Vert forêt','#31553c'],['Vert émeraude','#14704d'],
  ['Bleu glacier','#b7d8e4'],['Bleu ciel','#79b9dc'],['Bleu ardoise','#647f9c'],['Bleu nuit','#172e50'],
  ['Gris perle','#b9bdc3'],['Hétérochromie bleu / vert','linear-gradient(90deg,#647f9c 0 50%,#31553c 50%)'],
  ['Hétérochromie vert / marron','linear-gradient(90deg,#31553c 0 50%,#76513b 50%)']
 ];
 const styles={
  lisses:['Détachés','Demi-attachés','Queue-de-cheval','Raie sur le côté'],
  ondulés:['Détachés','Chignon bas','Queue-de-cheval','Tresse latérale'],
  bouclés:['Détachés','Chignon haut flou','Queue-de-cheval haute']
 };
 const state={skin:'Porcelaine',eye:'Noisette clair',hair:'Platine',texture:'lisses',length:'longs',style:'Détachés'};
 const avatar=document.getElementById('avatar');
 // Load the illustrated base when its asset is present; keep the vector fallback until then.
 const preview=avatar.closest('.hero-preview');
 const illustrated=document.createElement('img');
 illustrated.className='avatar avatar-illustrated';
 illustrated.alt='Modèle illustré de l’héroïne';
 illustrated.decoding='async';
 illustrated.hidden=true;
 illustrated.addEventListener('load',()=>{illustrated.hidden=false;avatar.hidden=true;});
 illustrated.addEventListener('error',()=>{illustrated.hidden=true;avatar.hidden=false;});
 illustrated.src='assets/images/heroine-base.webp';
 preview.insertBefore(illustrated,avatar);

 const status=document.getElementById('save-status');
 // Paper-doll rig: every visual part shares the same SVG coordinate system.
 const layerNames=['hair-back','body','clothing','neck','ears','face','features','irises','hair-front'];
 const layers=Object.fromEntries(layerNames.map(name=>[name,avatar.querySelector('[data-layer="'+name+'"]')]));
 const missingLayers=layerNames.filter(name=>!layers[name]);
 if(missingLayers.length) console.warn('Paper-doll layers missing:',missingLayers.join(', '));
 avatar.dataset.rigReady=String(missingLayers.length===0);
 const getColor=(list,name)=>list.find(x=>x[0]===name)?.[1]||'';
 function selectIn(root,button){root.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'));button.setAttribute('aria-pressed','true');}
 function addSwatches(id,list,key){
  const root=document.getElementById(id);
  list.forEach(([name,color])=>{
   const b=document.createElement('button');b.type='button';b.className='swatch-option';b.setAttribute('aria-pressed','false');
   b.innerHTML='<span class="swatch-dot"></span><span></span>';
   b.querySelector('.swatch-dot').style.background=color;b.querySelector('span:last-child').textContent=name;
   b.setAttribute('aria-label',name);b.addEventListener('click',()=>{selectIn(root,b);state[key]=name;refresh();});
   root.appendChild(b);
  });
 }
 function addEyes(){
  const root=document.getElementById('eye-options');
  eyes.forEach(([name,color])=>{
   const b=document.createElement('button');b.type='button';b.className='eye-option';b.setAttribute('aria-pressed','false');
   const sample=document.createElement('span');sample.className='eye-sample';sample.style.background=color;
   const label=document.createElement('span');label.textContent=name;b.append(sample,label);b.setAttribute('aria-label',name);
   b.addEventListener('click',()=>{selectIn(root,b);state.eye=name;refresh();});root.appendChild(b);
  });
 }
 function addPills(id,values,key){
  const root=document.getElementById(id);
  values.forEach(value=>{const b=document.createElement('button');b.type='button';b.className='pill-option';b.textContent=value;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>{selectIn(root,b);state[key]=value; if(key==='texture'){state.style=styles[value][0];renderStyles();}refresh();});root.appendChild(b);});
 }
 function renderStyles(){
  const root=document.getElementById('style-options');root.innerHTML='';
  styles[state.texture].forEach(value=>{const b=document.createElement('button');b.type='button';b.className='style-option';b.textContent=value;b.setAttribute('aria-pressed',String(state.style===value));b.addEventListener('click',()=>{selectIn(root,b);state.style=value;refresh();});root.appendChild(b);});
 }
 function mark(root,key,value){const b=[...root.querySelectorAll('button')].find(x=>(x.getAttribute('aria-label')||x.textContent.trim())===value);if(b)selectIn(root,b);}
 function refresh(){
  avatar.style.setProperty('--skin',getColor(palettes.skin,state.skin));
  avatar.style.setProperty('--hair',getColor(palettes.hair,state.hair));
  const eye=eyes.find(x=>x[0]===state.eye);
  let eyeLeft=eye?eye[1]:'#b99a62',eyeRight=eyeLeft;
  if(state.eye==='Hétérochromie bleu / vert'){eyeLeft='#647f9c';eyeRight='#31553c';}
  if(state.eye==='Hétérochromie vert / marron'){eyeLeft='#31553c';eyeRight='#76513b';}
  avatar.style.setProperty('--eye',eyeLeft);avatar.style.setProperty('--eye-left',eyeLeft);avatar.style.setProperty('--eye-right',eyeRight);
  avatar.dataset.texture=state.texture;avatar.dataset.length=state.length;avatar.dataset.style=state.style;
  // Keep each customization channel attached to its own independent layer.
  avatar.dataset.skinTone=state.skin;avatar.dataset.eyeColor=state.eye;avatar.dataset.hairColor=state.hair;
  document.getElementById('preview-summary').textContent='Teint '+state.skin.toLowerCase()+' · Yeux '+state.eye.toLowerCase()+' · Cheveux '+state.hair.toLowerCase();
  renderReview();
  status.textContent='Modifications non enregistrées';
 }
 function renderReview(){
  const rows=[['Teint',state.skin],['Yeux',state.eye],['Couleur des cheveux',state.hair],['Texture',state.texture],['Longueur',state.length],['Coiffure',state.style]];
  document.getElementById('review-list').innerHTML=rows.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('');
 }
 addSwatches('skin-options',palettes.skin,'skin');addEyes();addSwatches('hair-options',palettes.hair,'hair');
 addPills('texture-options',['lisses','ondulés','bouclés'],'texture');
 addPills('length-options',['courts','mi-longs','longs'],'length');
 renderStyles();
 document.querySelectorAll('.creator-tab').forEach(tab=>tab.addEventListener('click',()=>{
  document.querySelectorAll('.creator-tab').forEach(t=>{t.classList.remove('active');t.setAttribute('aria-selected','false');});
  document.querySelectorAll('.creator-step').forEach(s=>{s.classList.remove('active');s.hidden=true;});
  tab.classList.add('active');tab.setAttribute('aria-selected','true');
  const step=document.getElementById('step-'+tab.dataset.tab);step.hidden=false;step.classList.add('active');
  if(tab.dataset.tab==='review')renderReview();
 }));
 function applyState(){
  mark(document.getElementById('skin-options'),'skin',state.skin);
  mark(document.getElementById('eye-options'),'eye',state.eye);
  mark(document.getElementById('hair-options'),'hair',state.hair);
  mark(document.getElementById('texture-options'),'texture',state.texture);
  mark(document.getElementById('length-options'),'length',state.length);
  renderStyles();refresh();
 }
 document.getElementById('save-appearance').addEventListener('click',()=>{
  try{localStorage.setItem('veilOfThornsAppearance',JSON.stringify(state));status.textContent='Apparence enregistrée sur cet appareil.';}
  catch(e){status.textContent='La sauvegarde locale est indisponible sur cet appareil.';}
 });
 const randomButton=document.createElement('button');
 randomButton.type='button';randomButton.className='button';randomButton.id='random-appearance';randomButton.textContent='Générer une apparence';
 document.querySelector('.creator-footer').insertBefore(randomButton,document.querySelector('.creator-footer-right'));
 randomButton.addEventListener('click',()=>{
  const pick=list=>list[Math.floor(Math.random()*list.length)];
  state.skin=pick(palettes.skin)[0];
  state.eye=pick(eyes)[0];
  state.hair=pick(palettes.hair)[0];
  state.texture=pick(Object.keys(styles));
  state.length=pick(['courts','mi-longs','longs']);
  state.style=pick(styles[state.texture]);
  applyState();
  status.textContent='Nouvelle combinaison générée — pensez à enregistrer.';
 });
 document.getElementById('reset-appearance').addEventListener('click',()=>{
  Object.assign(state,{skin:'Porcelaine',eye:'Noisette clair',hair:'Platine',texture:'lisses',length:'longs',style:'Détachés'});
  try{localStorage.removeItem('veilOfThornsAppearance');}catch(e){}
  applyState();status.textContent='Apparence réinitialisée.';
 });
 try{const saved=JSON.parse(localStorage.getItem('veilOfThornsAppearance')||'null');if(saved){Object.assign(state,saved);if(!styles[state.texture])state.texture='lisses';if(!styles[state.texture].includes(state.style))state.style=styles[state.texture][0];applyState();status.textContent='Dernière apparence chargée depuis cet appareil.';}}
 catch(e){status.textContent='Sauvegarde locale indisponible.';}
 applyState();
}
