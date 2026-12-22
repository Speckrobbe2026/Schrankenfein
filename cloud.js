const firebaseConfig = {apiKey:"AIzaSyC5WlVtYtgi4mMNbM72k2ZXJ4pRf6nESoY",authDomain:"schrankenfein.firebaseapp.com",projectId:"schrankenfein",storageBucket:"schrankenfein.firebasestorage.app",messagingSenderId:"604822518115",appId:"1:604822518115:web:ca8d1d56f18e31bce5fb56"};
const auth=firebase.initializeApp(firebaseConfig).auth();
const db=firebase.firestore();
let cloudReady=false, cloudUser=null, unsubs=[], remoteCache={};
const domains=['freezer','pantry','spices','shopping'];
function cloudSave(domain,value){
 if(!cloudReady||!cloudUser)return false;
 const payload=JSON.parse(JSON.stringify(value));
 const serial=JSON.stringify(payload);
 if(remoteCache[domain]===serial)return true;
 remoteCache[domain]=serial;
 db.collection('households').doc(cloudUser.uid).collection('data').doc(domain).set({value:payload,updatedAt:firebase.firestore.FieldValue.serverTimestamp()}).catch(err=>{console.error(err);alert('Cloud-Speicherung fehlgeschlagen: '+err.message);remoteCache[domain]=null;});
 return true;
}
function renderCurrent(){
 const v=document.getElementById('view');if(!v)return;
 if(v.querySelector('#f-form,#v-form,#s-form,#e-form,#nameform'))return;
 if(v.querySelector('.g-answer')||v.querySelector('#g-roll'))return; // no changes during selection
 if(v.querySelector('.frost-panel')){let active=v.querySelector('[data-tab].selected');freezerScreen(active?.dataset.tab||'active');}
 else if(v.querySelector('.e-panel'))eScreen(eTab);
 else if(v.querySelector('.spice-panel'))spiceScreen(sTab);
 else if(v.querySelector('#v-content'))pantryScreen(vTab);
}
function applyRemote(domain,data){
 if(domain==='freezer')freezer=Array.isArray(data)?data:[];
 if(domain==='pantry'){pantry=Array.isArray(data)?data:[];if(!pantry.some(x=>x.id==='fixed-protein'||(x.category==='Food'&&x.name.toLowerCase()==='proteinpulver')))pantry.push({id:'fixed-protein',name:'Proteinpulver',category:'Food',qty:1,min:0,auto:false,needed:false,fixed:true});}
 if(domain==='spices')spices=Array.isArray(data)?data:[];
 if(domain==='shopping'){shopping=Array.isArray(data?.shopping)?data.shopping:[];routes=data?.routes||{};}
 renderCurrent();
}
function loginScreen(message=''){document.getElementById('view').innerHTML=`<section class="panel login-panel"><img class="area-img" src="images/schrankenfein.png" alt=""><h1>Willkommen bei den Frankensteins!</h1><p>Ein gemeinsamer Haushalt für Tanja und René.</p><form id="cloud-login" class="f-form"><label>E-Mail-Adresse<input id="cloud-email" type="email" autocomplete="username" required></label><label>Passwort<input id="cloud-password" type="password" autocomplete="current-password" required></label><button class="save">Anmelden</button></form><p id="cloud-error" role="alert">${message}</p></section>`;
 document.getElementById('cloud-login').onsubmit=async e=>{e.preventDefault();let b=e.target.querySelector('button');b.disabled=true;try{await auth.signInWithEmailAndPassword(document.getElementById('cloud-email').value.trim(),document.getElementById('cloud-password').value)}catch(err){document.getElementById('cloud-error').textContent='Anmeldung fehlgeschlagen. Bitte Zugangsdaten prüfen.';b.disabled=false;}};
}
function startCloud(user){cloudUser=user;cloudReady=false;remoteCache={};unsubs.forEach(f=>f());unsubs=[];
 document.getElementById('view').innerHTML='<section class="panel"><h1>Die Franks verbinden sich ...</h1></section>';
 let loaded=new Set();
 domains.forEach(domain=>{
 const unsub=db.collection('households').doc(user.uid).collection('data').doc(domain).onSnapshot(snap=>{
  const data=snap.exists?snap.data().value:(domain==='shopping'?{shopping:[],routes:{}}:[]);
  const serial=JSON.stringify(data);
  if(remoteCache[domain]!==serial){remoteCache[domain]=serial;applyRemote(domain,data);}
  loaded.add(domain);
  if(!cloudReady&&loaded.size===domains.length){cloudReady=true;home();}
 },err=>{console.error(err);document.getElementById('view').innerHTML='<section class="panel"><h2>Verbindung fehlgeschlagen</h2><p>Bitte Firestore-Regeln und Internetverbindung prüfen.</p></section>';});
 unsubs.push(unsub);
 });
}
auth.onAuthStateChanged(user=>{if(user)startCloud(user);else{cloudReady=false;cloudUser=null;unsubs.forEach(f=>f());unsubs=[];loginScreen();}});
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(console.warn));
