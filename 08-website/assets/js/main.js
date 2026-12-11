
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#navigation');
if(toggle && nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));}

const creator=document.querySelector('.creator-panel');
if(creator){
 const palettes={
  skin:[['Porcelaine','#f5dfd2'],['Ivoire','#f0d5b8'],['Pêche','#e8bd9f'],['Beige rosé','#d9aa91'],['Beige doré','#d6ad7b'],['Hâlé','#bd8d62'],['Miel','#c58a50'],['Caramel','#a96d43'],['Cannelle','#965b3e'],['Acajou','#713e32'],['Ébène chaud','#4e3028'],['Ébène','#2b211f']],
  hair:[['Blond platine','#e8dfc8'],['Blond cendré','#b9ad91'],['Blond doré','#c99b45'],['Auburn','#8a3e2c'],['Cuivré','#b65c32'],['Roux profond','#713522'],['Châtain clair','#9a6947'],['Châtain','#70452f'],['Châtain doré','#8b6038'],['Brun chaud','#4d3025'],['Brun chocolat','#38231e'],['Brun profond','#241916'],['Noir naturel','#171514'],['Noir bleuté','#171c28'],['Gris argenté','#a8a6a2'],['Blanc argenté','#dedbd3']]
 };
 const eyes=['Noisette clair','Noisette','Châtain','Brun profond','Vert amande','Vert olive','Vert forêt','Vert émeraude','Bleu glacier','Bleu ciel','Bleu ardoise','Bleu nuit','Gris perle','Hétérochromie bleu / vert','Hétérochromie vert / marron'];
 const eyeColors=['#b99a62','#8b6840','#76513b','#39271f','#9cae79','#737c42','#31553c','#14704d','#b7d8e4','#79b9dc','#647f9c','#172e50','#b9bdc3'];
 const state={skin:null,eye:null,hair:null,texture:'lisses',length:'courts',style:null};
 const makeSwatches=(id,items,key)=>{const root=document.getElementById(id);items.forEach(([name,color])=>{const b=document.createElement('button');b.type='button';b.className='swatch-option';b.setAttribute('aria-pressed','false');b.innerHTML='<span class="swatch-dot" style="background:'+color+'"></span><span>'+name+'</span>';b.addEventListener('click',()=>choose(root,b,key,name));root.appendChild(b);});};
 const makeChoices=()=>{const root=document.getElementById('eye-options');eyes.forEach((name,i)=>{const b=document.createElement('button');b.type='button';b.className='choice-option';b.setAttribute('aria-pressed','false');b.innerHTML=i<13?'<span class="swatch-dot" style="background:'+eyeColors[i]+'"></span><span>'+name+'</span>':'<span>'+name+'</span>';b.addEventListener('click',()=>choose(root,b,'eye',name));root.appendChild(b);});};
 function choose(root,button,key,value){root.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'));button.setAttribute('aria-pressed','true');state[key]=value;}
 makeSwatches('skin-options',palettes.skin,'skin');makeSwatches('hair-options',palettes.hair,'hair');makeChoices();
 const texture=document.getElementById('hair-texture'),length=document.getElementById('hair-length'),style=document.getElementById('hair-style');
 const styles={lisses:['Détachés','Demi-attachés','Queue-de-cheval','Raie sur le côté'],ondulés:['Détachés','Chignon bas','Queue-de-cheval','Tresse latérale'],bouclés:['Détachés','Chignon haut flou','Queue-de-cheval haute']};
 function updateStyle(){style.innerHTML='';styles[texture.value].forEach(v=>{const o=document.createElement('option');o.value=v;o.textContent=v;style.appendChild(o);});state.texture=texture.value;state.style=style.value;}
 texture.addEventListener('change',updateStyle);length.addEventListener('change',()=>state.length=length.value);style.addEventListener('change',()=>state.style=style.value);updateStyle();
 const status=document.getElementById('save-status');
 document.getElementById('save-appearance').addEventListener('click',()=>{try{localStorage.setItem('veilOfThornsAppearance',JSON.stringify(state));status.textContent='Apparence enregistrée sur cet appareil.';}catch(e){status.textContent='La sauvegarde locale est indisponible sur cet appareil.';}});
 document.getElementById('reset-appearance').addEventListener('click',()=>{localStorage.removeItem('veilOfThornsAppearance');location.reload();});
 try{const saved=JSON.parse(localStorage.getItem('veilOfThornsAppearance')||'null');if(saved){Object.assign(state,saved);for(const key of ['skin','hair','eye']){if(state[key]){const root=document.getElementById(key==='skin'?'skin-options':key==='hair'?'hair-options':'eye-options');const b=[...root.querySelectorAll('button')].find(x=>x.textContent.trim()===state[key]);if(b)b.click();}}texture.value=state.texture;length.value=state.length;updateStyle();style.value=state.style||style.value;status.textContent='Dernière apparence chargée depuis cet appareil.';}}catch(e){}
}