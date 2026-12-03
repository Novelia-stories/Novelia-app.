const $=id=>document.getElementById(id);
const screens=['home','discover','live','library','community','intro','reader','profile','end'];
function show(id){screens.forEach(s=>$(s).classList.toggle('hidden',s!==id));document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.screen===id || (id==='intro'&&b.dataset.screen==='discover') || (id==='reader'&&b.dataset.screen==='library')));window.scrollTo(0,0);updateLibraryStatus();}
const story=[
{loc:'BERLIN · 01:43 UHR',text:'Der Regen läuft in schmalen Bahnen über die Fensterscheibe. Seit deiner Rückkehr in die Wohnung deiner Mutter fühlt sich alles fremd an.\n\nDein Handy leuchtet auf. Eine Nachricht von einer unbekannten Nummer.',speaker:'UNBEKANNTE NUMMER',line:'Du solltest nicht in diese Wohnung zurückgekommen sein.',who:'message',choices:[['Wer schreibt mir?','question'],['Ich lösche die Nachricht.','cool'],['Wer auch immer du bist: Lass mich in Ruhe.','bold']]},
{loc:'EINE MINUTE SPÄTER',text:'Noch bevor du eine Antwort abschicken kannst, erscheint eine zweite Nachricht.\n\nDu starrst auf das Display. Den schwarzen Umschlag hast du tatsächlich gefunden – versteckt hinter dem losen Brett im Schlafzimmer. Schritte hallen im Treppenhaus.',speaker:'UNBEKANNTE NUMMER',line:'Und falls du den schwarzen Umschlag gefunden hast, verbrenn ihn.',who:'message',choices:[['Ich nehme den Umschlag an mich.','protect'],['Ich gehe zur Tür und sehe durch den Spion.','careful'],['Ich rufe: „Wer ist da?“','bold']]},
{loc:'VOR DEINER WOHNUNGSTÜR',text:'Drei langsame Schritte. Dann Stille. Du legst die Hand auf die Türklinke und öffnest die Tür nur einen Spalt.\n\nEin Mann steht im schwachen Licht des Treppenhauses. Dunkle, leicht zerzauste Haare. Graue Augen. Schwarzes Hemd. Sein Blick findet deinen – und für einen Moment scheint er zu vergessen, was er sagen wollte.',speaker:'ADRIAN VALE · 23',line:'„Du bist also wirklich zurückgekommen.“',who:'adrian',choices:[['„Wer bist du und was willst du von mir?“','direct'],['„Was weißt du über meine Mutter?“','mother'],['„Du solltest nicht so in meiner Tür stehen.“','defiant']]},
{loc:'EIN GESICHT AUS DER VERGANGENHEIT',text:'Adrian hebt langsam beide Hände, als wolle er dir zeigen, dass er nicht näherkommen wird. Sein Blick wandert kurz zu dem Umschlag.\n\n„Adrian Vale“, sagt er. „Deine Mutter kannte mich. Sehr gut sogar.“ Der Regen tropft von seinem Mantel auf die Stufen.',speaker:'ADRIAN VALE · 23',line:'„Ich weiß, dass du mir nicht vertrauen willst. Aber bitte – hör mir zwei Minuten zu.“',who:'adrian',choices:[['„Du hast genau eine Minute.“','sharp'],['„Warum hat meine Mutter nie von dir erzählt?“','mother2'],['„Komm rein. Aber fass nichts an.“','invite']]},
{loc:'DIE WAHRHEIT HAT EINEN PREIS',text:'Adrian tritt nicht sofort ein. Er sieht dich an, als würde er abwägen, wie viel Wahrheit du heute Nacht ertragen kannst.\n\n„Vor drei Wochen hat deine Mutter mich angerufen“, beginnt er. „Sie hatte Angst. Nicht vor dem, was passiert war – sondern vor dem, was noch kommen sollte.“',speaker:'ADRIAN VALE · 23',line:'„Sie hat mir etwas anvertraut. Und ich habe ihr versprochen, es dir zu geben.“',who:'adrian',choices:[['„Dann gib es mir jetzt.“','truth'],['„Was ist mit meiner Mutter passiert?“','fate'],['„Ich glaube dir kein Wort.“','doubt']]},
{loc:'01:57 UHR · EINE NEUE NACHRICHT',text:'Adrian greift in seine Manteltasche. Doch bevor er etwas hervorholen kann, vibriert dein Handy erneut. Diesmal steht ein Name auf dem Display, den du kennst. Noah.\n\nEine Nachricht: „Bitte sag mir, dass Adrian nicht bei dir ist.“',speaker:'NOAH BENNETT',line:'„Vivi, geh nicht mit ihm mit. Du weißt nicht, was er getan hat.“',who:'noah',choices:[['Noah sofort anrufen.','noahcall'],['Adrian das Handy zeigen.','show'],['Die Nachricht ignorieren und Adrian ausreden lassen.','listen']]}
];
let chapter=1;
let index=0,trust=0,adrian=0,adrianBond=35,noahBond=35,transitionText='',profile={name:'Vivi',hair:'Dunkelbraun',eyes:'Blau',style:'Elegant'};

const chapter2=[
{loc:'KAPITEL 2 · 02:06 UHR',text:'Der Regen hat nachgelassen, doch die Stille in der Wohnung fühlt sich schwerer an als zuvor. Noahs Nachricht leuchtet noch immer auf deinem Display. Adrian wartet auf deine Entscheidung.\n\n'+(trust>2?'Du erinnerst dich an seine vorsichtige Art, über deine Mutter zu sprechen. Vielleicht weiß er tatsächlich etwas.':'Adrians Worte klingen in deinem Kopf nach. Du bist dir noch nicht sicher, ob du ihm auch nur einen Schritt entgegenkommen solltest.'),speaker:'ADRIAN VALE · 23',line:'„Bevor du entscheidest, wem du glaubst: Sieh dir an, was im Umschlag liegt.“',who:'adrian',choices:[['„Dann zeig mir, was meine Mutter versteckt hat.“','envelope'],['„Zuerst erklärst du mir, was Noah meint.“','noah'],['„Ich will, dass ihr beide geht.“','alone']]},
{loc:'DER SCHWARZE UMSCHLAG',text:'Du legst den Umschlag auf den Tisch. Das Papier ist an den Kanten weich geworden. Auf der Vorderseite steht nur ein einziges Wort: „Morgen“. Darunter hat deine Mutter ein Datum notiert – drei Tage nach ihrem Tod.\n\nAdrian zieht scharf die Luft ein, als er es sieht.',speaker:'ADRIAN VALE · 23',line:'„Das Datum kann nicht stimmen. Sie muss gewusst haben, dass jemand danach suchen würde.“',who:'adrian',choices:[['„Was ist an diesem Datum so besonders?“','date'],['„Du erkennst die Handschrift. Warum?“','handwriting'],['„Ich öffne den Umschlag allein.“','openalone']]},
{loc:'EIN FOTO, DAS NICHT EXISTIEREN SOLLTE',text:'Im Umschlag liegt ein altes Foto. Deine Mutter steht darauf vor einem Backsteingebäude in Berlin. Neben ihr: Adrian – deutlich jünger. Auf der Rückseite steht: „Wenn einer von uns lügt, ist alles vorbei.“\n\nDu drehst das Foto um und wartest auf eine Erklärung.',speaker:'ADRIAN VALE · 23',line:'„Ich war damals nicht allein dort. Noah war auch dabei.“',who:'adrian',choices:[['„Warum hast du Noah verschwiegen?“','hide'],['„Was ist in diesem Gebäude passiert?“','building'],['„Ich glaube, ihr habt mich beide belogen.“','lie']]},
{loc:'NOAH RUFT AN',text:'Dein Handy klingelt. Noahs Name erscheint erneut. Diesmal nimmst du ab. Für einen Moment hörst du nur seinen Atem und das Rauschen einer Straße.\n\nDann sagt er deinen Namen – ungewöhnlich ernst.',speaker:'NOAH BENNETT',line:'„Vivi, hör mir zu. Adrian erzählt dir nur die Hälfte. Das Foto ist nicht der Beweis, den du glaubst.“',who:'noah',choices:[['„Dann sag mir endlich die ganze Wahrheit.“','wholetruth'],['„Warum warst du mit meiner Mutter dort?“','withmother'],['„Ich entscheide selbst, wem ich glaube.“','decide']]},
{loc:'EIN NAME AUF DER RÜCKSEITE',text:'Als du das Foto noch einmal betrachtest, bemerkst du etwas, das dir vorher entgangen ist: Im unteren Rand steht ein Name, fast vollständig vom Knick verdeckt. Du streichst das Papier glatt.\n\n„V. Vale.“ Adrian wird blass. Noah sagt am Telefon kein Wort mehr.',speaker:'ADRIAN VALE · 23',line:'„Bitte… frag meine Mutter nicht danach. Noch nicht.“',who:'adrian',choices:[['„Wer ist V. Vale?“','vale'],['„Ich werde sie direkt anrufen.“','callmother'],['„Ihr habt bis morgen Zeit, mir alles zu erzählen.“','tomorrow']]}
];

const chapter3=[
{loc:'KAPITEL 3 · 02:19 UHR · DIE STILLE DANACH',text:'Der Name hängt noch immer zwischen euch: „V. Vale.“ Adrian steht am Fenster, das Foto deiner Mutter in der Hand. Noah ist noch am Telefon. Keiner von beiden scheint bereit, als Erster zu sprechen.\n\nDu legst das Foto auf den Tisch. „Ich habe keine Lust mehr auf eure halben Wahrheiten.“ Adrian dreht sich langsam um.',speaker:'ADRIAN VALE · 23',line:'„Dann hör auf, Fragen zu stellen, deren Antworten dich verletzen könnten.“',who:'adrian',choices:[['„Ich will jetzt wissen, wer Vivienne Vale ist.“','c3_vivienne'],['„Noah, komm her. Ich möchte mit dir allein sprechen.“','c3_noah'],['„Ihr beide verschwindet. Ich brauche Abstand.“','c3_space']]},
{loc:'VIVIENNE VALE · EIN NAME, ZWEI GEHEIMNISSE',text:'Adrian legt das Foto auf den Tisch. „Vivienne ist meine Mutter.“ Für einen Moment sagst du nichts. „Warum steht ihr Name auf einem Foto mit meiner Mutter?“\n\nEr fährt sich durch die dunklen Haare. „Weil die beiden mehr miteinander verbunden waren, als du dir vorstellen kannst.“ Noah lacht leise. „Das ist eine ziemlich bequeme Version der Geschichte.“',speaker:'NOAH BENNETT · 25',line:'„Du kannst sie nicht ewig anlügen, Adrian.“',who:'noah',choices:[['„Was genau ist zwischen unseren Müttern passiert?“','c3_past'],['„Noah, du weißt offenbar mehr. Rede.“','c3_noahtruth'],['„Ich gehe morgen zu Vivienne. Allein.“','c3_mother']]},
{loc:'02:46 UHR · ZU NAH',text:'Noah verabschiedet sich schließlich. Bevor er geht, bleibt er vor dir stehen. „Wenn du irgendwann nicht mehr weißt, wem du glauben kannst, ruf mich an.“ Sein Blick wandert kurz zu Adrian. „Und lass dich nicht von seinem Charme täuschen.“\n\nDie Tür fällt ins Schloss. Du bist allein mit Adrian. Er steht nur wenige Schritte entfernt. An seinem Unterarm erkennst du eine schmale Narbe.',speaker:'ADRIAN VALE · 23',line:'„Du solltest wissen, dass ich nicht gut darin bin, Menschen in mein Leben zu lassen.“',who:'adrian',choices:[['„Dann hör auf auszuweichen und sag mir, was du willst.“','c3_want'],['„Du bist nicht der Einzige, der niemandem vertraut.“','c3_trust'],['„Geh, Adrian. Bevor ich etwas bereue.“','c3_leave']]},
{loc:'03:02 UHR · DIE GRENZE',text:'Adrian kommt einen Schritt näher, bleibt aber stehen. „Du machst es mir verdammt schwer, vernünftig zu bleiben.“ Du hebst das Kinn. „Vielleicht solltest du es versuchen.“\n\nSein Blick hält deinen fest. Seine Hand hebt sich, hält jedoch inne. „Darf ich?“ Die Frage überrascht dich. Zum ersten Mal wirkt seine Selbstsicherheit nicht unerschütterlich. Du entscheidest, wie viel Nähe du zulässt.',speaker:'ADRIAN VALE · 23',line:'„Sag mir, wenn ich aufhören soll.“',who:'adrian',choices:[['Ich gehe auf ihn zu und küsse ihn.','c3_kiss'],['Ich ziehe mich zurück und frage nach seiner Vergangenheit.','c3_boundary'],['„Zeig mir, wer du wirklich bist – ohne Spielchen.“','c3_challenge']]},
{loc:'03:18 UHR · EINE WARNUNG',text:'Adrians Handy vibriert. Auf dem Display erscheint ein Name: VIVIENNE. Er liest die Nachricht – und sein Gesicht verändert sich.\n\nDu erkennst nur einen Teil des Textes: „Bring sie nicht nach Kreuzberg. Sie darf das Gebäude nicht betreten. Nicht noch einmal.“ Du siehst ihn an. „Nicht noch einmal?“ Adrian sperrt das Display.',speaker:'ADRIAN VALE · 23',line:'„Meine Mutter weiß, dass du den Umschlag gefunden hast.“',who:'adrian',choices:[['„Ruf sie an. Ich will sie selbst sprechen.“','c3_call'],['„Was ist damals in diesem Gebäude passiert?“','c3_building'],['„Ich werde selbst herausfinden, was dort war.“','c3_alone']]},
{loc:'03:31 UHR · DIE LETZTE NACHRICHT',text:'Adrian ist gegangen. Du lehnst an der geschlossenen Tür, als dein Handy aufleuchtet. Unbekannte Nummer.\n\n„Du hast ihn geküsst. Oder wolltest es zumindest.“ Dein Herz schlägt schneller. Du tippst: „Wer bist du?“ Die Antwort kommt sofort: „Jemand, der weiß, was Adrian Vale wirklich getan hat.“ Dann wird ein Foto gesendet. Es zeigt Adrian und deine Mutter vor dem Backsteingebäude. Doch diesmal steht noch eine Frau mit dunklen Haaren neben ihnen.\n\nAuf der Rückseite steht: „Die erste Nacht war erst der Anfang.“ Eine letzte Nachricht erscheint: „Frag Adrian, warum er damals bei deiner Mutter war. Und frag ihn, warum er dich schon kannte, bevor du zurück nach Berlin gekommen bist.“',speaker:'UNBEKANNTE NUMMER',line:'„Deine Mutter hat denselben Fehler gemacht. Vertrau ihm nicht.“',who:'message',choices:[['Adrian sofort anrufen.','c3_adrian'],['Noah das Foto schicken.','c3_noahphoto'],['Das Foto sichern und der Nummer nicht antworten.','c3_save']]}
];


function readSavedProgress(){
 try{
  const saved=JSON.parse(localStorage.getItem('novelia-progress')||'null');
  if(!saved || typeof saved!=='object') return null;
  const savedChapter=Math.min(3,Math.max(1,Number(saved.chapter)||1));
  const starts={1:0,2:story.length,3:story.length+chapter2.length};
  const lists={1:story,2:chapter2,3:chapter3};
  const start=starts[savedChapter], end=start+lists[savedChapter].length-1;
  let savedIndex=Number.isFinite(Number(saved.index))?Math.trunc(Number(saved.index)):start;
  if(savedIndex>=0 && savedIndex<lists[savedChapter].length && savedChapter>1) savedIndex+=start;
  savedIndex=Math.min(end,Math.max(start,savedIndex));
  return {
   chapter:savedChapter,index:savedIndex,
   trust:Number(saved.trust)||0,adrian:Number(saved.adrian)||0,
   adrianBond:Number.isFinite(Number(saved.adrianBond))?Number(saved.adrianBond):35,
   noahBond:Number.isFinite(Number(saved.noahBond))?Number(saved.noahBond):35
  };
 }catch(e){return null;}
}
function restoreSavedProgress(){
 const saved=readSavedProgress();
 if(!saved) return false;
 chapter=saved.chapter;index=saved.index;trust=saved.trust;adrian=saved.adrian;
 adrianBond=saved.adrianBond;noahBond=saved.noahBond;transitionText='';
 return true;
}

try{profile={...profile,...JSON.parse(localStorage.getItem('novelia-profile')||'{}')}}catch(e){}
function updateProfile(){ $('playerName').value=profile.name;$('hair').value=profile.hair;$('eyes').value=profile.eyes;$('style').value=profile.style;$('previewName').textContent=profile.name||'Deine Hauptfigur';$('profileOpen').textContent=(profile.name||'V')[0].toUpperCase(); }
function updateBonds(){
 const a=Math.max(0,Math.min(100,adrianBond)),n=Math.max(0,Math.min(100,noahBond));
 $('adrianBondBar').style.width=a+'%';$('noahBondBar').style.width=n+'%';
 $('adrianBondText').textContent=a+'%';$('noahBondText').textContent=n+'%';
}
function render(){
 if('speechSynthesis' in window)window.speechSynthesis.cancel();
 updateBonds();
 const active=chapter===1?story:chapter===2?chapter2:chapter3;
 const offset=chapter===1?0:chapter===2?story.length:story.length+chapter2.length;
 let localIndex=index-offset;
 if(!Number.isInteger(localIndex)||localIndex<0||localIndex>=active.length){
  localIndex=0;index=offset;save();
 }
 const s=active[localIndex];$('chapterLabel').textContent=chapter===1?'Kapitel 1 · Der Fremde':chapter===2?'Kapitel 2 · Der schwarze Umschlag':'Kapitel 3 · Die Frau aus seiner Vergangenheit';$('progressText').textContent=`${localIndex+1}/${active.length}`;$('progressBar').style.width=((localIndex+1)/active.length*100)+'%';
 const safe=t=>String(t||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const normalizedText=String(s.text||'').replace(/\\n/g,'\n');
 const narration=(transitionText?`<p class="choiceReaction">${safe(transitionText)}</p>`:'')+safe(normalizedText).replace(/\n/g,'<br><br>');
 const portrait=s.who==='adrian'?'assets/adrian-reference.jpg':s.who==='noah'?'assets/noah-reference.jpg':null;
 let speaker=portrait?`<div class="talkingStage" id="talkingStage"><img class="talkingPortrait" src="${portrait}" alt="${safe(s.speaker)}"><div class="talkingIdentity"><b>${safe(s.speaker)}</b><small>${s.who==='adrian'?'sieht dich direkt an':'sieht dich direkt an'}</small></div></div>`:(s.speaker?`<div class="speaker"><div><b>${safe(s.speaker)}</b><small>Eingehende Nachricht</small></div></div>`:'');
 let dialogue=s.line?`<div class="speechBubble ${s.who==='message'?'incoming':''}"><span class="speechLabel">${s.who==='adrian'?'ADRIAN':s.who==='noah'?'NOAH':'NACHRICHT'}</span><p>${safe(s.line)}</p>${portrait?`<button class="speakButton" id="speakLine" type="button">▶ Anhören</button><small class="voiceNote">NOVELIA-Stimme · ElevenLabs</small>`:''}</div>`:'';
 $('scene').innerHTML=`<div class="location">${safe(s.loc)}</div><p class="narration">${narration}</p>${speaker}${dialogue}`;
 const speakButton=$('speakLine');
 if(speakButton){speakButton.onclick=()=>speakCharacterLine(s.line,s.who);}
 $('choices').innerHTML=s.choices.map((c,i)=>`<button class="choice" data-choice="${i}"><span class="num">${['01','02','03'][i]}</span><span>${safe(c[0])}</span></button>`).join('');
 $('choices').querySelectorAll('button').forEach(b=>b.onclick=()=>choose(Number(b.dataset.choice)));
 $('feedback').classList.add('hidden');$('choices').classList.remove('hidden');
 // After each scene change, position the first narration line just below the sticky header.
 requestAnimationFrame(()=>{const firstLine=$('scene').querySelector('.narration');if(firstLine)firstLine.scrollIntoView({behavior:'smooth',block:'start'});});
}
let elevenVoices=null;
let currentAudio=null;
async function speakCharacterLine(line,who){
 const stage=$('talkingStage'),button=$('speakLine');
 if(button){button.disabled=true;button.textContent=' Stimme wird vorbereitet …';}
 if(stage)stage.classList.remove('speaking');
 try{
  if(!elevenVoices){
   const list=await fetch('/.netlify/functions/eleven-voices',{cache:'no-store'});
   const data=await list.json();
   if(!list.ok)throw new Error(data.error||'Stimmen konnten nicht geladen werden.');
   elevenVoices=data.voices||[];
  }
  const wanted=who==='adrian'?'Adrian Vale - Novelia':'Noah Bennet - Novelia';
  let voice=elevenVoices.find(v=>v.name.toLowerCase()===wanted.toLowerCase());
  if(!voice) voice=elevenVoices.find(v=>v.name.toLowerCase().includes(who==='adrian'?'adrian vale':'noah bennet'));
  if(!voice)throw new Error(`Die gespeicherte Stimme „${wanted}“ wurde in deinem ElevenLabs-Konto nicht gefunden. Prüfe bitte, ob sie dort unter „Meine Stimmen“ gespeichert ist.`);
  const response=await fetch('/.netlify/functions/eleven-speech',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({text:String(line||''),voice_id:voice.id})});
  if(!response.ok){let err={};try{err=await response.json()}catch{}throw new Error(err.error||'Die Sprachausgabe ist fehlgeschlagen.');}
  const blob=await response.blob();
  if(currentAudio){currentAudio.pause();URL.revokeObjectURL(currentAudio.src);}
  currentAudio=new Audio(URL.createObjectURL(blob));
  currentAudio.onplay=()=>{if(stage)stage.classList.add('speaking');if(button){button.textContent='Ⅱ Wird gesprochen …';button.disabled=false;}};
  const done=()=>{if(stage)stage.classList.remove('speaking');if(button){button.textContent='↻ Noch einmal anhören';button.disabled=false;}};
  currentAudio.onended=done;currentAudio.onerror=()=>{done();alert('Die Audiodatei konnte auf diesem Gerät nicht abgespielt werden.');};
  await currentAudio.play();
 }catch(error){
  if(stage)stage.classList.remove('speaking');
  if(button){button.textContent='▶ Anhören';button.disabled=false;}
  alert(error.message||'Die Sprachausgabe konnte nicht gestartet werden.');
 }
}
function choose(n){
 const active=chapter===1?story:chapter===2?chapter2:chapter3;const offset=chapter===1?0:chapter===2?story.length:story.length+chapter2.length;const s=active[index-offset], choice=s.choices[n], key=choice[1];
 if(['question','bold','direct','defiant','truth','sharp'].includes(key))adrian++;
 if(['mother','careful','mother2','fate','listen'].includes(key))trust++;
 // Deine Antworten verändern die Nähe zu beiden Figuren – unabhängig vom allgemeinen Vertrauen.
 const bondChanges={question:[2,0],cool:[0,1],bold:[3,-1],protect:[1,0],careful:[0,2],direct:[2,-1],mother:[3,0],defiant:[1,-1],sharp:[1,0],mother2:[3,0],invite:[5,-1],truth:[3,0],fate:[3,0],doubt:[-3,1],noahcall:[-1,5],show:[-2,2],listen:[2,-1],envelope:[3,0],noah:[-2,3],alone:[-1,-1],date:[2,0],handwriting:[2,0],openalone:[0,1],hide:[-3,-1],building:[1,2],lie:[-2,-2],wholetruth:[-1,4],withmother:[0,5],decide:[0,3],vale:[1,0],callmother:[-1,-1],tomorrow:[1,0],c3_vivienne:[2,0],c3_noah:[-1,3],c3_space:[-1,-1],c3_past:[2,1],c3_noahtruth:[-1,4],c3_mother:[0,2],c3_want:[3,0],c3_trust:[1,1],c3_leave:[-2,1],c3_kiss:[6,-1],c3_boundary:[2,1],c3_challenge:[3,0],c3_call:[-1,1],c3_building:[2,1],c3_alone:[1,0],c3_adrian:[3,-1],c3_noahphoto:[-1,4],c3_save:[1,1]};
 const change=bondChanges[key]||[0,0];adrianBond=Math.max(0,Math.min(100,adrianBond+change[0]*3));noahBond=Math.max(0,Math.min(100,noahBond+change[1]*3));
 const reactions={
 question:'Du tippst eine Antwort. Die drei Punkte erscheinen – dann verschwinden sie wieder. Unbekannte Nummer: „Du wirst gleich verstehen.“',
 cool:'Du löschst die Nachricht nicht. Stattdessen machst du einen Screenshot. Irgendetwas sagt dir, dass du sie noch brauchen wirst.',
 bold:'Deine Antwort steht kaum eine Sekunde auf dem Display, da kommt zurück: „Du hast denselben Mut wie sie.“',
 protect:'Du ziehst den schwarzen Umschlag aus seinem Versteck und hältst ihn fest. Das Papier fühlt sich seltsam warm an.',
 careful:'Durch den Spion erkennst du einen Mann im dunklen Hemd. Er steht vollkommen still und wartet.',
 direct:'Adrian hält deinem Blick stand. „Jemand, der deiner Mutter ein Versprechen gegeben hat. Und jemand, der es nicht halten konnte.“',
 mother:'Bei dem Namen deiner Mutter wird sein Blick für einen Moment weicher. „Sie hat mir mehr bedeutet, als du ahnst.“',
 defiant:'Ein kaum sichtbares Lächeln zieht über sein Gesicht. „Das hat sie auch immer gesagt.“',
 sharp:'„Fair“, sagt Adrian leise. „Dann verschwende ich keine Sekunde.“',
 mother2:'Er schaut kurz zur Seite. „Weil sie dich aus all dem heraushalten wollte. Und ich habe ihr dabei geholfen.“',
 invite:'Adrian tritt erst ein, als du einen Schritt zurückgehst. Er bleibt nahe der Tür stehen und sieht sich nicht um.',
 truth:'Er nickt, doch seine Stimme wird ernster. „Deine Mutter hat Beweise gesammelt. Der Umschlag ist nur der Anfang.“',
 fate:'Adrian atmet langsam aus. „Ich weiß nicht alles. Aber ich weiß, dass ihr Tod nicht so zufällig war, wie man dir erzählt hat.“',
 doubt:'„Das ist dein gutes Recht“, sagt er. „Ich würde an deiner Stelle auch niemandem glauben.“',
 noahcall:'Du tippst auf Anrufen. Noah nimmt sofort ab – aber im Hintergrund hörst du ein Geräusch, das verdächtig nach einer zuschlagenden Autotür klingt.',
 show:'Du hältst Adrian das Display hin. Zum ersten Mal verändert sich sein Gesichtsausdruck deutlich. „Woher weiß Noah, dass ich hier bin?“',
 listen:'Du lässt das Handy sinken. Adrian sieht dich an. „Noah hat dir geschrieben? Dann ist er bereits einen Schritt weiter, als ich dachte.“', envelope:'Adrian nickt. „Dann lies es. Aber versprich mir, dass du nicht alles sofort für bare Münze nimmst.“', noah:'Sein Kiefer spannt sich an. „Noah hätte sich aus dieser Sache heraushalten sollen.“', alone:'Adrian tritt einen Schritt zurück. „Wenn ich gehe, verschwindet die Wahrheit nicht. Aber ich werde dich nicht zwingen.“', date:'„Morgen wäre der Tag gewesen, an dem sie etwas öffentlich machen wollte.“', handwriting:'„Weil ich sie oft genug gesehen habe. Ich hätte sie überall erkannt.“', openalone:'Adrian hebt die Hände und lässt dich den Umschlag allein öffnen.', hide:'„Weil ich nicht wusste, auf welcher Seite Noah inzwischen steht.“', building:'„Ein Lagerhaus am Osthafen. Dort hat deine Mutter etwas gefunden.“', lie:'Adrian sieht zu Boden. „Vielleicht haben wir das. Aber nicht aus denselben Gründen.“', wholetruth:'Am anderen Ende wird es still. „Dann musst du mich treffen. Nicht mit Adrian.“', withmother:'„Sie hat uns beide um Hilfe gebeten. Aber nur einer von uns ist gekommen.“', decide:'Noah atmet hörbar aus. „Das hoffe ich. Bitte sei vorsichtig.“', vale:'„Vivienne. Meine Mutter.“', callmother:'Adrian schüttelt den Kopf. „Sie wird dir nicht sagen, was du wissen musst.“', tomorrow:'„Morgen“, wiederholt Adrian. „Dann bekommst du Antworten. Das verspreche ich.“',
 c3_vivienne:'Adrians Kiefer spannt sich an. „Du hast ein Recht darauf, ihren Namen zu kennen. Aber nicht auf die Version, die sie dir erzählen wird.“',
 c3_noah:'Noah legt auf und sieht dich ernst an. „Wenn du mich fragst, antworte ich. Auch wenn es Adrian nicht gefällt.“',
 c3_space:'Adrian tritt zurück. Noah sagt nichts. Zum ersten Mal gehorchen beide deiner Bitte – aber ihre Blicke verraten, dass die Sache damit nicht vorbei ist.',
 c3_past:'Noah schaut zu Adrian. „Unsere Mütter haben gemeinsam etwas gefunden. Und danach ist alles auseinandergebrochen.“',
 c3_noahtruth:'Noah atmet tief durch. „Ich erzähle dir, was ich weiß. Aber nicht hier und nicht, solange er jedes Wort kontrolliert.“',
 c3_mother:'Adrian schüttelt den Kopf. „Sie wird dich erwarten. Das macht es nicht sicherer.“',
 c3_want:'Adrian hält deinem Blick stand. „Ich will, dass du mir eine Chance gibst. Und ich will, dass du die Wahrheit erfährst – auch wenn sie mich alles kostet.“',
 c3_trust:'Sein Ausdruck verändert sich. „Vielleicht ist genau das der Grund, warum ich dir mehr sagen möchte, als ich sollte.“',
 c3_leave:'Adrian nickt und geht. An der Tür hält er kurz inne, sagt aber nichts mehr.',
 c3_kiss:'Du überbrückst den letzten Abstand. Der Kuss ist zunächst vorsichtig, dann voller aufgestauter Spannung. Als ihr euch löst, bleibt Adrian mit geschlossenen Augen einen Moment stehen.',
 c3_boundary:'Du weichst zurück. Adrian lässt die Hand sinken. „Das ist fair“, sagt er. „Ich werde dir nichts nehmen, was du nicht geben willst.“',
 c3_challenge:'Ein Schatten huscht über sein Gesicht. „Dann stell die Fragen, vor denen ich mich am meisten fürchte.“',
 c3_call:'Adrian sieht dich lange an. Schließlich entsperrt er sein Handy. „Wenn du sie anrufst, wird sie wissen, dass ich dich nicht mehr aufhalten kann.“',
 c3_building:'„Dort hat deine Mutter etwas versteckt“, sagt er. „Etwas, das jemand unbedingt vor ihr finden wollte.“',
 c3_alone:'Adrian greift nach seinem Mantel. „Dann hoffe ich, dass du schneller bist als die Menschen, die ebenfalls danach suchen.“',
 c3_adrian:'Du wählst Adrians Nummer. Es klingelt nur einmal. Dann hörst du seine Stimme: „Vivi? Was ist passiert?“',
 c3_noahphoto:'Noah antwortet sofort: „Wo hast du das her? Vivi, hör mir zu – auf dem Foto fehlt noch jemand.“',
 c3_save:'Du machst einen Screenshot und sicherst das Original. Als du wieder aufblickst, ist eine neue Nachricht da: „Du hast bis morgen Mitternacht.“'
 };
 transitionText=reactions[key]||'Du entscheidest dich, erst einmal abzuwarten.';
 $('feedback').classList.add('hidden');
 $('choices').classList.add('hidden');
 // Innerhalb eines Kapitels weiterblättern; Kapitelwechsel erfolgen
 // ausschließlich über den Button auf der Kapitel-Endseite.
 const localIndex=index-offset;
 if(localIndex<active.length-1){
   index++;
   save();
   render();
 }else{
   save();
   finish();
 }
}
function save(){localStorage.setItem('novelia-progress',JSON.stringify({chapter,index,trust,adrian,adrianBond,noahBond}));}
function finish(){ $('endEyebrow').textContent=chapter===1?'KAPITEL 1 · ENDE':chapter===2?'KAPITEL 2 · ENDE':'KAPITEL 3 · ENDE';$('endTitle').innerHTML=chapter===1?'Eine Tür. <i>Zwei Geheimnisse.</i>':chapter===2?'Ein Foto. <i>Eine neue Lüge.</i>':'Eine Nacht. <i>Eine neue Wahrheit.</i>'; $('nextChapter').classList.toggle('hidden',chapter>=3);$('nextChapter').textContent=chapter===1?'Kapitel 2 beginnen':'Kapitel 3 beginnen'; $('endingText').textContent=noahBond>=50?'Noah merkt, dass du ihm zuhörst. Zwischen euch entsteht neues Vertrauen – doch Adrian beobachtet jede deiner Entscheidungen.':adrianBond>=50?'Adrian lässt dich näher an sich heran als geplant. Du spürst, dass er dir etwas sagen möchte – aber Noahs Warnung bleibt im Raum.':trust>2?'Du hast Adrian mehr über deine Mutter entlockt, als er erwartet hatte. Doch Noahs Nachricht wirft eine neue Frage auf: Wem kannst du trauen?':adrian>2?'Du hast Adrian deutlich gemacht, dass du dich nicht einschüchtern lässt. Zum ersten Mal wirkt er unsicher – und Noah scheint mehr zu wissen, als er zugibt.':'Du hast dir Zeit gelassen und beobachtest Adrian genau. Zwei Männer, zwei Warnungen. Und eine Wahrheit, die noch im Dunkeln liegt.';show('end');save();}
function start(){chapter=1;index=0;trust=0;adrian=0;adrianBond=35;noahBond=35;transitionText='';save();render();show('reader')}
function startChapter2(){chapter=2;index=story.length;transitionText='';save();render();show('reader')}
function startChapter3(){chapter=3;index=story.length+chapter2.length;transitionText='';save();render();show('reader')}
$('begin').onclick=start;$('nextChapter').onclick=()=>{if(chapter===1)startChapter2();else if(chapter===2)startChapter3();};$('continue').onclick=()=>{
 if(restoreSavedProgress()){render();show('reader');}
 else start();
};
$('backHome').onclick=()=>show('home');$('backHomeReader').onclick=()=>show('intro');$('restart').onclick=start;$('homeEnd').onclick=()=>show('home');
$('profileOpen').onclick=()=>{updateProfile();show('profile')};$('navProfile').onclick=()=>{updateProfile();show('profile')};
$('saveProfile').onclick=()=>{profile={name:$('playerName').value.trim()||'Alex',hair:$('hair').value,eyes:$('eyes').value,style:$('style').value};localStorage.setItem('novelia-profile',JSON.stringify(profile));updateProfile();alert('Deine Figur wurde auf diesem Gerät gespeichert.');};
$('profileDone').onclick=()=>show('home');
function updateLibraryStatus(){
 let p=null;try{p=JSON.parse(localStorage.getItem('novelia-progress')||'null')}catch(e){}
 const total=story.length+chapter2.length+chapter3.length;
 const hasProgress=!!p;
 const currentChapter=p?.chapter||1;
 const currentIndex=Number.isFinite(p?.index)?p.index:0;
 const percent=hasProgress?Math.max(0,Math.min(100,Math.round(((currentIndex+1)/total)*100))):0;
 const chapterName=currentChapter===3?'Kapitel 3 · Die Frau aus seiner Vergangenheit':currentChapter===2?'Kapitel 2 · Der schwarze Umschlag':'Kapitel 1 · Der Fremde';
 $('libraryStatus').textContent=hasProgress?chapterName:'Noch nicht begonnen';
 $('libraryProgressBar').style.width=percent+'%';
 $('libraryProgressText').textContent=hasProgress?`${percent}% deines bisherigen Lesewegs`:'Dein Fortschritt wartet auf dich.';
 $('libraryContinue').textContent=hasProgress?'Weiterlesen':'Geschichte beginnen';
 $('libraryNote').textContent=hasProgress?'Dein letzter Lesestand ist auf diesem Gerät gespeichert. Tippe auf „Weiterlesen“, um genau dort fortzufahren.':'Du hast noch keine Szene begonnen. Starte „Die letzte Nachricht“, dann erscheint dein Lesefortschritt hier.';
 $('libraryCount').textContent=hasProgress?'1 Geschichte':'Noch keine begonnen';
}
$('openStory').onclick=$('discoverOpen').onclick=()=>show('intro');
$('liveStoryOpen').onclick=()=>show('intro');$('homeDiscover').onclick=$('seeAll').onclick=()=>show('discover');
// Home quick links now lead to distinct areas: Live Stories and Bibliothek.
document.querySelectorAll('[data-go]').forEach(button=>button.addEventListener('click',()=>{const target=button.dataset.go;if(target==='library')updateLibraryStatus();show(target);}));
function resumeStory(){
 if(!restoreSavedProgress()){show('intro');return;}
 render();show('reader');
}
$('libraryContinue').onclick=()=>{if(readSavedProgress())resumeStory();else show('intro');};
$('libraryRestart').onclick=()=>{if(confirm('Möchtest du „Die letzte Nachricht“ wirklich von vorn beginnen? Dein bisheriger Lesefortschritt wird ersetzt.'))start();};
document.querySelectorAll('nav button[data-screen]').forEach(b=>b.addEventListener('click',()=>{const id=b.dataset.screen;if(id==='profile')updateProfile();show(id)}));
updateProfile();updateLibraryStatus();show('home');

// V14.1: robuste Suche (Titel, Genre, Beschreibung und Stichwörter)
let activeGenre='Alle';
function normalizeSearch(value){
 return String(value||'').toLocaleLowerCase('de-DE').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss').replace(/[^a-z0-9]+/g,' ').trim();
}
function filterDiscover(){
 const input=$('storySearch');
 const query=normalizeSearch(input ? input.value : '');
 const cards=[...document.querySelectorAll('#discoverList .storyTile')];
 let visible=0;
 cards.forEach(card=>{
  const genre=card.dataset.genre||'';
  const haystack=normalizeSearch([
   card.dataset.title, genre, card.dataset.search, card.querySelector('h2')?.textContent,
   card.querySelector('.tileBody p')?.textContent, card.querySelector('.tileMeta')?.textContent
  ].filter(Boolean).join(' '));
  const matchGenre=activeGenre==='Alle'||genre===activeGenre;
  const matchQuery=!query||query.split(' ').every(term=>haystack.includes(term));
  const match=matchGenre&&matchQuery;
  card.classList.toggle('filteredOut',!match);
  if(match)visible++;
 });
 const count=$('discoverCount');
 if(count)count.textContent=visible+' '+(visible===1?'Geschichte':'Geschichten');
 const empty=$('emptySearch');
 if(empty)empty.classList.toggle('hidden',visible!==0);
}
document.querySelectorAll('#genreFilters .chip').forEach(chip=>chip.addEventListener('click',()=>{
 activeGenre=chip.dataset.genre||'Alle';
 document.querySelectorAll('#genreFilters .chip').forEach(c=>c.classList.toggle('active',c===chip));
 filterDiscover();
}));
const searchInput=$('storySearch');
if(searchInput){
 searchInput.addEventListener('input',filterDiscover);
 searchInput.addEventListener('search',filterDiscover);
 searchInput.addEventListener('change',filterDiscover);
}
filterDiscover();
