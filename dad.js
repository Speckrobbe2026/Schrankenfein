/* Schrankenfein 0.9: Familienvater, Flachwitze und liebevolles Chaos. */
const dadJokes=[
'Was ist grün und klopft an? Ein Klopfsalat!',
'Was ist orange und wandert? Eine Wanderine!',
'Wie nennt man einen Bumerang, der nicht zurückkommt? Stock!',
'Warum können Geister schlecht lügen? Man sieht durch sie hindurch!',
'Was macht ein Mathematiker im Garten? Wurzeln ziehen!',
'Was macht ein Keks unter einem Baum? Krümel!',
'Was macht ein Pirat am Computer? Er drückt Enter!',
'Was macht ein Clown im Büro? Faxen!',
'Wie nennt man einen traurigen Kaffee? Depresso!',
'Warum gehen Ameisen nicht in die Kirche? Weil sie Insekten sind!',
'Was sagt der große Stift zum kleinen? Wachs mal!',
'Was macht ein Schaf auf dem Trampolin? Mähga-Sprünge!',
'Warum sind Fische so schlechte Tennisspieler? Sie gehen nicht ans Netz!',
'Was ist gelb und kann nicht schwimmen? Ein Bagger!',
'Was ist rot und schlecht für die Zähne? Ein Backstein!',
'Was sagt der Hammer zum Daumen? Schön, dich zu treffen!',
'Was macht ein Schneemann im Sommer? Eine Pfütze!',
'Was macht eine Wolke mit Juckreiz? Sie kratzt am Himmel!',
'Was macht ein Elektriker am Meer? Er sucht Anschluss!',
'Wie heißt ein Hund ohne Beine? Egal, er kommt sowieso nicht!',
'Was macht ein Cowboy ohne Pferd? Sattellos sein!',
'Warum war der Besen zu spät? Er hatte sich verkehrt!',
'Was macht ein Vogel beim Friseur? Sich die Federn schneiden lassen!',
'Was ist braun und schwimmt unter Wasser? Ein U-Brot!',
'Was ist ein Keks unter einem Sonnenschirm? Ein schattiges Plätzchen!',
'Was ist weiß und stört beim Essen? Eine Lawine!',
'Warum nimmt der Computer eine Jacke mit? Weil Windows offen ist!',
'Was sagt die Null zur Acht? Schicker Gürtel!',
'Wie heißt der Bruder von Elvis? Zwölvis!',
'Warum können Skelette so schlecht streiten? Sie haben kein Rückgrat!',
'Was macht eine Zitrone beim Arzt? Sie lässt sich auspressen!',
'Was ist grün und schaut durchs Schlüsselloch? Ein Spionat!',
'Was macht ein Bäcker ohne Arme? Rumkugeln!',
'Warum steht ein Pilz auf der Party? Weil er ein Champignon ist!',
'Wie heißt ein sehr schneller Tee? Express-Tee!',
'Warum ist der Kalender traurig? Seine Tage sind gezählt!'];
const dadFamily=[
'Vier Franks und keiner räumt auf. Ich hätte Bücherregal werden sollen.',
'Gefrierfrank hat einen T-Rex adoptiert. Ich stelle keine Fragen mehr.',
'Vorratsfrank hat drei Stunden über Mindestbestände referiert. Ich habe mich tot gestellt.',
'Gewürzfrank hat mir fünf Punkte abgezogen. Ich bin sein Vater!',
'Einkaufsfrank wollte Milch holen. Wir besitzen jetzt eine Zimmerpflanze.',
'Ich bin nicht überfordert. Ich bin nur sehr gut beschäftigt mit Überfordertsein.',
'Gefrierfrank sagt, meine Witze seien zu kalt. Das sagt ausgerechnet ER!',
'Gewürzfrank nennt meine Witze geschmacklos. Dabei hat er ein ganzes Gewürzregal!',
'Vorratsfrank hat meine Scherze inventarisiert. Zustand: fragwürdig.',
'Einkaufsfrank hat meinen Geburtstag vergessen. Ich übrigens auch.',
'Ein Vater, vier Franks und null Ruhe. Das nennt man wohl Schrankgemeinschaft.',
'Ich wollte eine Familienkonferenz. Einkaufsfrank hat einen Einkaufswagen bestellt.',
'Heute habe ich einen Witz erzählt. Vier Türen wurden gleichzeitig zugeschlagen.',
'Ich habe einen Familienrat gegründet. Die Kinder haben mich abgewählt.',
'Alle meine Kinder haben Persönlichkeit. Ich hätte gern eine Pause.'];
const dadPip=[
'Pip wohnt wieder in meiner Schublade. Wenigstens zahlt er in Keksen.',
'Pip hat über meinen Witz gelacht! Ach nein, er hatte Schluckauf.',
'Pip behauptet, seine goldene Brille sei eine Sicherheitsausrüstung. Für Dad Jokes.',
'Pip hat meine Schranktür als Bühne für seine Drachenvorträge entdeckt.',
'Pip wollte einen Witz über Holz. Ich sagte: Der ist mir zu hölzern!',
'Wenn Pip die Augen verdreht, weiß ich: Der Witz war hervorragend.',
'Pip hat mich gebeten, die Flachwitze zu lassen. Ich habe flach abgelehnt.',
'Pip hat sich versteckt. Ich glaube, meine Pointe war zu gut.',
'Pip nennt mich Papa Schrank. Ich nenne ihn meinen Lieblingsuntermieter.',
'Pip hat gefragt, ob ich einen Knopf locker habe. Ich habe sogar zwei Türknöpfe!'];
const dadHello=[
'Willkommen zurück! Ich habe einen neuen Witz. Die Kinder sind schon geflüchtet.',
'Schön, dass du da bist! Jetzt lacht wenigstens jemand über mich.',
'Alles unter Kontrolle! Außer vier Franks und einem Drachen.',
'Tanja, René, schön euch zu sehen! Wer möchte zuerst einen Flachwitz?',
'Nicht ganz dicht, aber bestens sortiert! Und heute besonders witzig. Finde ich.'];
const dadAll=[...dadJokes,...dadFamily,...dadPip,...dadHello];
let dadSeen=[];let dadLast=-1;
function dadSay(from){let pool=dadAll;if(from===0)pool=[...dadFamily.slice(0,2),...dadJokes,...dadPip];if(from===1)pool=[...dadFamily.slice(2,4),...dadJokes,...dadPip];if(from===2)pool=[...dadFamily.slice(3,9),...dadJokes,...dadPip];if(from===3)pool=[...dadFamily.slice(4,11),...dadJokes,...dadPip];let available=pool.filter(x=>!dadSeen.includes(x));if(!available.length){dadSeen=[];available=pool}let text=available[Math.floor(Math.random()*available.length)];dadSeen.push(text);return text}

const dadEscalation={
1:['Ich habe {items} auf dem Zettel. Der Witz über Lieferzeiten kommt später.','{items} bald bestellen. Ich bin noch ganz entspannt. Mein Scharnier auch.','Kleine Erinnerung: {items}. Ich wollte einen Kalenderwitz machen, aber die Tage sind gezählt.','{items} rückt näher. Keine Panik, ich bin schließlich ein Schrank mit Überblick.','Für {items} ist bald Bestellzeit. Das ist kein Drama. Noch nicht.','{items} auf dem Radar! Ich habe extra meine Schranktür auf Empfang gestellt.','Denk gelegentlich an {items}. Ich denke dafür an schlechte Witze.','{items} bald fällig. Mein Terminplan ist besser sortiert als meine Socken.','Ich erinnere freundlich an {items}. Freundlich ist heute mein Lieblingsfach.','{items} braucht bald eine Bestellung. Ich halte die Tür auf. Für gute Entscheidungen.','Pip hat {items} auf meinen Kalender gemalt. Mit Glitzer.','{items} steht an. Warum hat der Kalender Beine? Damit er mit der Zeit geht!','Noch ist Zeit für {items}. Sogar für einen Flachwitz dazwischen.','{items} nicht vergessen. Ich bin ein Schrank, kein Wecker. Trotzdem: Dingdong!','{items} bald bestellen. Ich bewahre Ruhe. Und schlechte Pointen.'],
2:['{days} TAGE! {items}! Ich erwähne das nur zum zweiten dritten vierten Mal!','{items} wartet. Meine Geduld ist gerade im Sonderangebot.','Noch {days} Tage für {items}. Mein Türscharnier quietscht vor Erwartung.','Pip! Schreib {items} an die Tür. In GROẞ!','{items} muss bestellt werden. Soll ich einen Bestellknopf schnitzen?','{days} Tage! Ich habe es mir auf die Stirn geschrieben. Ich habe keine Stirn!','{items}. Ich bin nicht nervös. DAS IST MEINE NORMALE SCHRANKSTIMME!','Noch {days} Tage für {items}. Meine Dad-Jokes werden bald zu Mahn-Jokes.','Ich zähle die Tage bis {items}. Leider kann ich bis sieben zählen.','{items}! Das ist eine Erinnerung, kein Möbelstück zum Ignorieren!','Pip hat für {items} einen Countdown gebaut. Er piept mich wahnsinnig.','{days} Tage! Ich klopfe an. Als Schrank. Von innen.','{items} bestellen! Ich habe die Liste schon dreimal poliert.','Die Uhr tickt für {items}. Mein Holz arbeitet auch schon.','{items}. Bald werde ich laut. Nur damit das klar ist.'],
3:['{days} TAGE! {items}! Ich habe vier Kinder und einen Drachen, aber KEINEN BESTELLKNOPF!','{items}! WIR SIND IM ENDSPURT! Ich bin ein Schrank, kein Geduldsregal!','NOCH {days} TAGE für {items}! Ich habe meine Tür vor Schreck zugeschlagen!','{items}! Pip, hol meinen Blutdruckmesser. Ach, ich bin aus Holz!','{days} TAGE! {items}! SOLL ICH DIE BESTELLUNG SELBST AUFGEBEN?!','{items}! ICH ZÄHLE RÜCKWÄRTS! UND ICH MAG KEINE MATHE!','ALARM! {items}! Meine Scharniere haben schon gekündigt!','{items} bestellen! Ich habe es in die Maserung geritzt!','{days} TAGE! Der Kalender für {items} brennt! Bildlich, hoffentlich!','{items}! HÖRT MICH JEMAND? Pip, hör auf zu kichern!','ICH HABE {items} GESAGT! Nicht Gurken! NICHT GURKEN!','{items}! Noch {days} Tage. MEIN HOLZ BEBT!','PIP! Hol den großen roten Stift! {items} ist dringend!','{items}! Meine Geduld liegt zerlegt im Möbelhaus!','{days} TAGE! {items}! ICH BIN NICHT LAUT, ICH BIN DEUTLICH!'],
4:['ÜBERFÄLLIG! {items}! SOLL ICH ZUM HÄNDLER LAUFEN? ICH HABE KEINE BEINE!','{items} IST ÜBERFÄLLIG! Ich kündige als Kalender!','ICH FASSE ES NICHT! {items}! MEINE SCHARNIERE STREIKEN!','{items} ÜBERFÄLLIG! PIP, HOL DEN NOTFALLKEKS!','ALARM! {items}! DAS IST KEIN PROBELAUF!','{items}! ÜBERFÄLLIG! Ich habe mich vor Schreck selbst abgeschlossen!','ICH BIN EIN SCHRANK! KEIN ERSATZ FÜR EINEN BESTELLKNOPF! {items}!','{items}! DIE FRIST IST VORBEI! MEIN HOLZ HAT FALTEN!','PIP! DIE BESTELLUNG FÜR {items} IST ÜBERFÄLLIG!','{items} ÜBERFÄLLIG! Ich ziehe in ein ruhigeres Möbelhaus!','ICH HABE VIER FRANKS GROSSGEZOGEN! {items} IST TROTZDEM ÜBERFÄLLIG!','{items}! ZU SPÄT! Mein innerer Kalender hat gekündigt!','ÜBERFÄLLIG: {items}! Ich werde zur Kommode, wenn das so weitergeht!','{items}! DAS IST EIN BESTELLTERMIN, KEIN UNVERBINDLICHER DEKOVORSCHLAG!','ICH SCHREIE NICHT! {items} IST ÜBERFÄLLIG! ICH PROJIZIERE NUR SEHR LAUT!']};
let dadHealthSeen={};function dadHealthSay(){if(typeof healthOrders!=='function')return null;let orders=healthOrders();if(!orders.length)return null;let days=daysUntil(orders[0].next),level=days<0?4:days<=3?3:days<=7?2:1;let pool=dadEscalation[level],used=dadHealthSeen[level]||[],available=pool.map((_,i)=>i).filter(i=>!used.includes(i));if(!available.length){used=[];available=pool.map((_,i)=>i)}let i=available[Math.floor(Math.random()*available.length)];dadHealthSeen[level]=[...used,i];return pool[i].replaceAll('{items}',orders.map(x=>x.name).join(', ')).replaceAll('{days}',String(days));}
