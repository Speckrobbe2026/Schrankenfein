/* Vorratsfrank 0.6: local-only prototype */
const VKEY='schrankenfein-pantry-v06';let pantry=[];try{let a=JSON.parse(localStorage.getItem(VKEY)||'[]');if(Array.isArray(a))pantry=a.filter(x=>x&&typeof x.id==='string'&&typeof x.name==='string')}catch(e){}
// A single fixed Food entry, not an additional category.
if(!pantry.some(x=>x.category==='Food'&&x.name.toLocaleLowerCase('de-DE')==='proteinpulver')){pantry.push({id:'fixed-protein',name:'Proteinpulver',category:'Food',qty:1,min:0,auto:false,needed:false,fixed:true});try{localStorage.setItem(VKEY,JSON.stringify(pantry))}catch(e){}}
let vTab='Food',healthTab='Alle Artikel',vSearch='';
function healthKind(x){return x.healthType||'Unzugeordnet'}
function healthPeople(x){return Array.isArray(x.persons)&&x.persons.length?x.persons.join(' & '):'Person nicht zugeordnet'}
function healthDue(x){return x.category==='Gesundheit'&&['Medikamente','Supplemente'].includes(healthKind(x))&&x.next&&daysUntil(x.next)<=14}
function healthOrders(kind){return pantry.filter(x=>healthDue(x)&&(!kind||healthKind(x)===kind)).sort((a,b)=>daysUntil(a.next)-daysUntil(b.next))}
function healthOrdered(x){x.lastOrdered=today();x.next=nextDate(x.lastOrdered,x.months||1);return vSave()}
const vQuips={
open:[
'Ich bin kein Besserwisser. Ich bin die unangenehme Wahrheit mit Schranktüren.',
'Du hast Vorräte. Ich habe Beweise.',
'Willkommen zurück. Ich habe die Tomatendosen verhört. Alle schweigen.',
'Ich habe die Nudeln gezählt. Jemand hier hat ein Kohlenhydratproblem. Ich nenne keine Namen.',
'Inventur? Ich nenne das einen kontrollierten Blick in den Abgrund.',
'Ich habe nichts gegen Spontankäufe. Nur gegen die Menschen, die sie tätigen.',
'Ich weiß, was du letzten Sommer eingekauft hast.',
'Wir sollten über deinen Vorrat reden. Oder direkt eine Lagerhalle mieten.',
'Ich urteile nicht. Ich archiviere deine Fehlentscheidungen.',
'Bei mir gibt es keine Geheimnisse. Nur fragwürdige Vorratshaltung.',
'Der Schrank ist voll. Die Ausreden vermutlich auch.',
'Wenn Wissen Macht ist, bin ich der gefährlichste Schrank im Haus.' ,"Pip hat Inventur gemacht. Die Kekse fehlen immer noch.","Pip wollte einen Mindestbestand fuer Glitzer festlegen. Ich habe abgelehnt.","Ein Drache mit goldener Brille ersetzt keine ordentliche Lagerliste.","Pip hat meine Kategorien alphabetisch sortiert. Nach Lieblingsfarbe.","Ich bin ein Schrank, keine Wohngemeinschaft fuer Drachen.","Pip nennt mich pedantisch. Ich nenne ihn schlecht organisiert.","Meine Bestaende sind korrekt. Pips Kekszaehlung nicht.","Pip hat eine Tabelle angelegt. Darin steht nur RUEBENMUS.","Bitte Pip nicht als halbes Stueck erfassen.","Die Vorratslage ist stabil. Die Drachenlage unklar.","Pip fragt nach Notfallkeksen. Ich frage nach Belegen.","Ich habe Pip eine Einweisung gegeben. Er hat dabei geschlafen."],
add:[
'Noch eins? Ich informiere vorsorglich die Statik.',
'Erfasst. Ich hoffe, du hast einen Plan. Ich habe jedenfalls eine Liste.',
'Ich sehe, die Vorratsapokalypse wird weiterhin sorgfältig vorbereitet.',
'Ein neuer Artikel! Mein innerer Buchhalter hat kurz gekichert.',
'Ich nehme das auf. Nicht, dass du es wieder leugnest.',
'Das steht jetzt schwarz auf weiß. Ausreden zwecklos.',
'Großartig. Noch etwas, das ich besser im Blick habe als du.',
'Der Schrank wächst nicht mit, nur damit das klar ist.',
'Ich hätte es nicht gekauft. Aber mich fragt ja niemand.',
'Dokumentiert. Meine Datenbank kennt keine Gnade.' ],
minus:[
'Oh, etwas verbraucht! Eine seltene und erfreuliche Entwicklung.',
'Weniger Bestand. Ich notiere diesen historischen Moment.',
'Ich hoffe, du hast es wenigstens genossen.',
'Das war vorhersehbar. Ich bin trotzdem enttäuscht.',
'Entnommen. Die Vorräte halten eine Schweigeminute.',
'Du verbrauchst tatsächlich etwas? Ich bin beeindruckt.',
'Ich ziehe es ab. Rechnen ist offenbar meine Kernkompetenz.',
'Ein halbes Stück weniger. Das ist mathematisch sehr erwachsen.',
'Bestand reduziert. Ich bleibe skeptisch.',
'Und weg ist es. Der Schrank vergisst nicht.' ],
plus:[
'Nachschub. Endlich wird hier wieder seriös gehortet.',
'Das Regal dankt. Die Statik weniger.',
'Ein Plus. Meine Zahlen lieben dich.',
'Bestand erhöht. Ich fühle mich bestätigt.',
'Gut. Jetzt können wir wieder so tun, als hätten wir alles im Griff.',
'Nachgefüllt. Ich hätte es ohnehin empfohlen.',
'Mehr Vorrat! Meine Lieblingsform von Übertreibung.',
'Ich habe es eingetragen, bevor du es wieder vergisst.',
'Das ist nicht Horten. Das ist strategische Überversorgung.',
'Ich gebe zu: Das war vernünftig. Schreib dir das Datum auf.' ],
order:[
'BESTELLT! Ich nehme den Alarm vom Netz. Vorläufig.',
'Na endlich. Ich war kurz davor, eine Sirene einzubauen.',
'Erledigt! Ich werde meine Mahnrede für später aufheben.',
'Ich habe es gewusst: Beharrliches Erinnern funktioniert.',
'Bestellung registriert. Die Bürokratie triumphiert.',
'Die Alarmglocke darf zurück in den Keller. Bis zum nächsten Mal.' ],
reminder:[
'Ich möchte nicht drängeln. Aber mein Kalender tut es.',
'Der Termin nähert sich. Ich sage das völlig unaufgeregt. NOCH.',
'Wenn du mich ignorierst, werde ich nicht leiser.',
'Ich erinnere nur. Panik ist eine optionale Zusatzleistung.',
'Der Countdown läuft. Und ich habe sehr gute Augen.',
'Ich habe es dir gesagt. Und werde es wieder tun.' ]};
let vUsed={};function vSay(kind='open'){let all=vQuips[kind]||vQuips.open,used=vUsed[kind]||[];let available=all.filter(x=>!used.includes(x));if(!available.length){used=[];available=all}let line=available[Math.floor(Math.random()*available.length)];vUsed[kind]=[...used,line];return line}
function vSave(){return cloudSave("pantry", pantry);}function half(n){return Number.isFinite(n)&&n>=0&&n<=99999&&Number.isInteger(n*2)}function fmt(n){return n.toLocaleString('de-DE',{maximumFractionDigits:1})}function nextDate(date,months){let d=new Date(date+'T12:00:00');let day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+months);let last=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();d.setDate(Math.min(day,last));return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}function today(){let d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}function daysUntil(date){let a=new Date(today()+'T12:00:00'),b=new Date(date+'T12:00:00');return Math.round((b-a)/86400000)}function status(x){if(!x.next)return ['neutral','Termin fehlt'];let d=daysUntil(x.next);return d<=3?['red',d<0?`${-d} Tage überfällig`:`${d} Tage: ALARM!`]:d<=7?['yellow',`${d} Tage: bald bestellen`]:d<=14?['blue',`${d} Tage: erste Erinnerung`]:['green',`${d} Tage: alles gut`]}
function pantryScreen(tab=vTab,msg){if(tab!==vTab)vSearch='';vTab=tab;view.innerHTML=`<section class="panel"><button class="back" id="v-back">← Zurück zu den Franks</button><div class="frank-head"><img src="images/vorratsfrank.png" alt=""><div><h1>🥫 Vorratsfrank</h1><p class="bubble">${esc(msg||vSay())}</p></div></div><nav class="f-tabs">${['Food','Nonfood','Gesundheit'].map(t=>`<button data-vtab="${t}" class="${t===tab?'selected':''}">${t==='Food'?'🍎':t==='Nonfood'?'🧴':'💊'} ${t}</button>`).join('')}</nav>${tab==='Gesundheit'?`<nav class="f-tabs health-tabs" aria-label="Gesundheitsbereiche">${[['Alle Artikel','📋'],['Medis bestellen','💊']].map(([t,icon])=>`<button data-htab="${t}" class="${healthTab===t?'selected':''}">${icon} ${t}</button>`).join('')}</nav>`:''}<div id="v-content"></div></section>`;document.getElementById('v-back').onclick=home;document.querySelectorAll('[data-vtab]').forEach(b=>b.onclick=()=>pantryScreen(b.dataset.vtab));document.querySelectorAll('[data-htab]').forEach(b=>b.onclick=()=>{healthTab=b.dataset.htab;pantryScreen('Gesundheit')});renderPantry()}
function renderPantry(){let root=document.getElementById('v-content');if(vTab==='Gesundheit'&&healthTab==='Medis bestellen')return renderMedicineOrders();let items=pantry.filter(x=>x.category===vTab&&searchMatches(vSearch,x.name,x.healthType,x.category)).sort((a,b)=>a.name.localeCompare(b.name,'de'));root.innerHTML=`<div class="v-toolbar"><h2>${vTab==='Gesundheit'?'Gesundheit & Bestelltermine':vTab+'-Bestand'}</h2><button id="v-add" class="back">+ Hinzufügen</button></div>${searchBox('v-search','Vorratsartikel suchen')}<div id="v-rows">${items.length?items.map(x=>{let st=x.category==='Gesundheit'?status(x):null;return `<article class="f-row v-row"><div><strong>${esc(x.name)}</strong>${st?` <span class="v-status ${st[0]}">${esc(st[1])}</span>`:''}<small>${x.category==='Gesundheit'?` ${healthKind(x)==='Supplemente'?'🌿 Supplement':'💊 Medikament'} · ${healthPeople(x)} · Intervall: ${x.months||1} Monat(e) · Nächster Termin: ${x.next||'fehlt'}`:`${x.auto?'Automatisch nachkaufen':'Manuell nachkaufen'} · Mindestbestand ${fmt(x.min??1)}`}</small>${x.category!=='Gesundheit'&&x.needed?'<small class="v-alert">🛒 Zum Einkauf vorgemerkt</small>':''}</div><div class="f-actions">${x.category==='Gesundheit'?'':`<button data-vact="minus" data-id="${x.id}" ${x.qty===0?'disabled':''}>−</button><b>${fmt(x.qty)}</b><button data-vact="plus" data-id="${x.id}">+</button>`}<button data-vact="edit" data-id="${x.id}" title="Bearbeiten">✎</button>${x.category==='Gesundheit'?'':`<button class="v-order" data-vact="toggle" data-id="${x.id}">${x.fixed?(x.needed?'✓ Vorgemerkt':'Muss gekauft werden'):(x.needed?'Abwählen':'🛒 Merken')}</button>`}</div></article>`}).join(''):'<p class="note">Noch keine Artikel. Vorratsfrank wartet auf Arbeit und Gelegenheit zum Klugscheißen.</p>'}</div>`;let si=document.getElementById('v-search');if(si){si.value=vSearch;si.oninput=e=>{vSearch=e.target.value;renderPantry();let input=document.getElementById('v-search');input.focus();input.setSelectionRange(input.value.length,input.value.length)}}document.getElementById('v-add').onclick=()=>vForm();document.querySelectorAll('[data-vact]').forEach(b=>b.onclick=()=>vAction(b.dataset.vact,b.dataset.id))}
function vAction(act,id){let x=pantry.find(x=>x.id===id);if(!x)return;if(act==='edit')return vForm(x);if(act==='order'){if(!confirm(`„${x.name}“ als bestellt markieren? Der nächste Termin wird ab heute berechnet.`))return;healthOrdered(x);pantryScreen('Gesundheit',vSay('order'));return}if(act==='toggle'){x.needed=!x.needed;if(x.needed)x.shopSuppressed=false;vSave();if(typeof eAutoSync==='function')eAutoSync();return pantryScreen(vTab)}if(act==='minus')x.qty=Math.max(0,x.qty-0.5);if(act==='plus')x.qty=Math.min(99999,x.qty+0.5);if(x.category!=='Gesundheit'&&x.auto)x.needed=x.qty<=(x.min??1);vSave();if(typeof eAutoSync==='function')eAutoSync();pantryScreen(vTab,vSay(act))}
function vForm(existing){let x=existing||{name:'',qty:1,category:vTab,min:1,auto:false,needed:false,months:null,next:'',healthType:'Medikamente',persons:[]};let health=vTab==='Gesundheit';document.getElementById('v-content').innerHTML=`<h2>${existing?'Artikel bearbeiten':'Artikel hinzufügen'}</h2><form id="v-form" class="f-form"><label>Artikelname<input name="name" required maxlength="80" value="${esc(x.name)}" placeholder="${health?'z. B. Vitamin D':'z. B. Mehl'}"></label>${health?'':`<label>Bestand (Stück, Schritte 0,5)<input name="qty" type="number" min="0" max="99999" step="0.5" required value="${x.qty}"></label>`}${health?`<label>Unterbereich<select name="healthType"><option value="Medikamente" ${healthKind(x)==='Medikamente'?'selected':''}>💊 Medikamente</option><option value="Supplemente" ${healthKind(x)==='Supplemente'?'selected':''}>🌿 Supplemente</option></select></label><fieldset class="health-persons"><legend>Für wen?</legend><label><input type="checkbox" name="personTanja" ${x.persons?.includes('Tanja')?'checked':''}> Tanja</label><label><input type="checkbox" name="personRene" ${x.persons?.includes('René')?'checked':''}> René</label></fieldset><label>Bestellintervall in Monaten<input name="months" type="number" min="1" max="60" step="1" required value="${x.months??''}"></label><label>Nächster Bestelltermin<input name="next" type="date" required value="${x.next||''}"></label><p class="note">🔵 14 Tage vorher · 🟡 7 Tage vorher · 🔴 3 Tage vorher bis „Bestellt“</p>`:`<label>Mindestbestand<input name="min" type="number" min="0" max="99999" step="0.5" required value="${x.min??1}"></label><label class="v-check"><input type="checkbox" name="auto" ${x.auto?'checked':''}> Automatisch zum Einkauf vormerken</label>`}<div class="g-buttons"><button class="save">Speichern</button><button type="button" id="v-cancel">Abbrechen</button>${existing&&!x.fixed?'<button type="button" id="v-delete">Artikel löschen</button>':''}</div></form>`;let f=document.getElementById('v-form');document.getElementById('v-cancel').onclick=renderPantry;document.getElementById('v-delete')?.addEventListener('click',()=>{if(!confirm(`„${x.name}“ wirklich löschen?`))return;pantry=pantry.filter(y=>y.id!==x.id);vSave();pantryScreen(vTab)});f.onsubmit=e=>{e.preventDefault();let n={...x,id:existing?.id||'v'+Date.now().toString(36)+Math.random().toString(36).slice(2),name:f.elements.name.value.trim(),category:vTab,qty:health?(existing?.qty??0):Number(f.elements.qty.value)};if(health){n.healthType=f.elements.healthType.value;n.persons=[...(f.elements.personTanja.checked?['Tanja']:[]),...(f.elements.personRene.checked?['René']:[])];if(!n.persons.length){alert('Bitte Tanja oder René auswählen.');return}n.months=Number(f.elements.months.value);n.next=f.elements.next.value;if(!Number.isInteger(n.months)||n.months<1||n.months>60||!/^\d{4}-\d\d-\d\d$/.test(n.next)){alert('Bitte Intervall und Termin prüfen.');return}}else{n.min=Number(f.elements.min.value);n.auto=f.elements.auto.checked;if(!half(n.min)){alert('Bitte Mindestbestand in 0,5er-Schritten eingeben.');return}if(n.auto)n.needed=n.qty<=n.min; if(n.fixed)n.auto=false}if(!n.name||(!health&&!half(n.qty))){alert('Bitte Namen und gegebenenfalls Bestand in 0,5er-Schritten prüfen.');return}if(existing)Object.assign(existing,n);else pantry.push(n);if(vSave()){if(typeof eAutoSync==='function')eAutoSync();pantryScreen(vTab,!health&&n.qty>=10?`${n.qty} Stück ${n.name}? Ist das ein Vorrat oder eine Unternehmensgründung?`:vSay('add'))}}}
const previousArea=area;area=function(i){if(i===1)pantryScreen('Food');else previousArea(i)};

function renderMedicineOrders(){const root=document.getElementById('v-content'),items=healthOrders('Medikamente');root.innerHTML=`<h2>📋 Anstehende Medikamentenbestellungen</h2>${items.length?items.map(x=>`<article class="f-row v-row"><div><strong>${esc(x.name)}</strong> <small>${esc(healthPeople(x))}</small> <span class="v-status ${status(x)[0]}">${esc(status(x)[1])}</span><small>Nächster Termin: ${esc(x.next)} · Intervall: ${x.months||1} Monat(e)</small></div><button class="back" data-medorder="${esc(x.id)}">Bestellt ✓</button></article>`).join(''):'<p class="note">Keine Medikamentenbestellung fällig.</p>'}`;root.querySelectorAll('[data-medorder]').forEach(b=>b.onclick=()=>vAction('order',b.dataset.medorder));}
