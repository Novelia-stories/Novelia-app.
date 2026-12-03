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
let index=0,trust=0,adrian=0,adrianBond=35,noahBond=35,transitionText='',finalChoice='',profile={name:'Vivi',hair:'Dunkelbraun',eyes:'Blau',style:'Elegant'};

const chapter2=[
{loc:'KAPITEL 2 · 02:06 UHR',text:'Der Regen hat nachgelassen, doch die Stille in der Wohnung fühlt sich schwerer an als zuvor. Noahs Nachricht leuchtet noch immer auf deinem Display. Adrian wartet auf deine Entscheidung.',speaker:'ADRIAN VALE · 23',line:'„Bevor du entscheidest, wem du glaubst: Sieh dir an, was im Umschlag liegt.“',who:'adrian',choices:[['„Dann zeig mir, was meine Mutter versteckt hat.“','envelope'],['„Zuerst erklärst du mir, was Noah meint.“','noah'],['„Ich will, dass ihr beide geht.“','alone']]},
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

const chapter4=[
{loc:'KAPITEL 4 · 10:17 UHR · DAS HAUS AM OSTHAFEN',text:'Der Morgen ist grau, und Berlin wirkt, als hätte die Nacht ihre Spuren nicht abgewaschen. Das Foto liegt neben deinem Kaffee. Du hast kaum geschlafen. Auf der Rückseite steht noch immer: „Die erste Nacht war erst der Anfang.“\n\nDarunter entdeckst du eine winzige Prägung: O 17. Ein Lagerhaus am Osthafen. Genau der Ort, den Adrian erwähnt hat.',speaker:'VIVI · DEIN HANDY',line:'Eine neue Nachricht: „Wenn du Antworten willst, komm nicht allein.“',who:'message',choices:[['Noah bitten, mich zu begleiten.','c4_noah'],['Adrian schreiben und ihn zur Rede stellen.','c4_adrian'],['Allein hingehen. Ich will niemandem vertrauen.','c4_alone']]},
{loc:'10:54 UHR · LAGERHAUS 17',text:'Das Lagerhaus steht zwischen verlassenen Hallen und rostigen Zäunen. Über dem Seiteneingang ist die Nummer 17 kaum noch zu erkennen. Das Vorhängeschloss hängt offen.\n\nDrinnen riecht es nach Staub und kaltem Metall. Auf einem Tisch liegt eine alte Schlüsselkarte. Daneben ein Umschlag mit deiner Handschrift – obwohl du dich nicht erinnerst, ihn jemals geschrieben zu haben.',speaker:'NOAH BENNETT · 25',line:'„Vivi … sag mir bitte, dass du das nicht allein gefunden hast.“',who:'noah',choices:[['„Was weißt du über diesen Ort?“','c4_place'],['„Warum steht hier etwas in meiner Handschrift?“','c4_handwriting'],['„Du hast gesagt, du würdest mir alles erzählen. Jetzt.“','c4_truth']]},
{loc:'11:08 UHR · DIE AUFNAHME',text:'Noah dreht die Schlüsselkarte um. Auf der Rückseite steht ein Datum aus deiner Kindheit. Bevor er etwas sagen kann, springt ein kleines Diktiergerät auf dem Tisch an.\n\nDie Stimme deiner Mutter erfüllt die Halle: „Wenn Vivi das irgendwann hört, muss sie alt genug sein, um selbst zu entscheiden. Vivienne, du musst mir versprechen, dass du ihr die Wahrheit sagst.“ Dann eine zweite Stimme. Ruhig. Kalt. „Wenn sie sich erinnert, ist alles vorbei.“',speaker:'AUFNAHME · DEINE MUTTER',line:'„Vivi war damals nicht zufällig hier.“',who:'message',choices:[['Die Aufnahme zurückspulen.','c4_rewind'],['Noah ansehen: „Was bedeutet das?“','c4_noahtruth'],['Das Gerät ausschalten. Ich brauche einen Moment.','c4_pause']]},
{loc:'11:13 UHR · DIE UNBEKANNTE FRAU',text:'Hinter euch fällt eine Tür ins Schloss. Eine Frau mit dunklen Haaren tritt aus dem Schatten. Du erkennst sie sofort vom Foto – dieselbe Frau, die neben deiner Mutter und Adrian vor dem Gebäude stand.\n\n„Du bist ihr wie aus dem Gesicht geschnitten“, sagt sie. Noah stellt sich nicht vor dich, aber du bemerkst, wie angespannt er plötzlich ist. „Mara“, sagt er leise. „Du solltest nicht hier sein.“',speaker:'MARA SEIDEL',line:'„Deine Mutter hat mir etwas anvertraut. Und ich habe viel zu lange geschwiegen.“',who:'message',choices:[['„Wer sind Sie – und woher kennen Sie mich?“','c4_mara'],['„Was ist damals mit meiner Mutter passiert?“','c4_mother'],['„Noah, warum hast du mir nichts von ihr erzählt?“','c4_noahlie']]},
{loc:'11:21 UHR · WAS DU VERGESSEN SOLLTEST',text:'Mara legt einen kleinen silbernen Anhänger auf den Tisch. Du kennst ihn. Nicht aus einem Foto – sondern aus einem Traum, der dich seit deiner Kindheit immer wieder verfolgt: eine Tür, ein Licht, die Stimme deiner Mutter.\n\n„Du warst sechs“, sagt Mara. „Du hast an diesem Tag etwas gesehen. Deine Mutter wollte, dass du es vergisst. Nicht, weil sie dir nicht vertraut hat. Sondern weil jemand wusste, dass du dich erinnern könntest.“',speaker:'MARA SEIDEL',line:'„Adrian war damals derjenige, der dich nach Hause gebracht hat.“',who:'message',choices:[['„Warum hat Adrian mir das nie gesagt?“','c4_adrianpast'],['„Was genau habe ich gesehen?“','c4_memory'],['„Ich will den Anhänger behalten.“','c4_pendant']]},
{loc:'11:34 UHR · DIE DATEI MIT DEINEM NAMEN',text:'Mara schiebt dir eine dünne Mappe hin. Auf dem Deckblatt steht dein Name. Darin liegt ein einzelnes Blatt: „Projekt Morgen – Schutzperson: Vivi.“ Darunter drei Unterschriften. Die deiner Mutter. Die von Vivienne Vale. Und eine dritte, die du sofort erkennst: Adrian.\n\nDein Handy vibriert. Eine Nachricht von einer unbekannten Nummer: „Frag Mara, warum sie damals die Tür abgeschlossen hat.“ Als du aufsiehst, ist Mara kreidebleich.',speaker:'MARA SEIDEL',line:'„Bevor du mich verurteilst, musst du wissen, wen ich damit schützen wollte.“',who:'message',choices:[['„Sie erzählen mir jetzt alles. Ohne Ausnahmen.“','c4_demand'],['Noah bitten, die Mappe zu sichern.','c4_secure'],['Mara gehen lassen – vorerst.','c4_release']]}
];


const chapter5=[
{loc:'KAPITEL 5 · 11:58 UHR · GRUNEWALD',text:'Der Wagen hält vor einem Haus, das eher wie ein Museum wirkt als wie ein Zuhause. Hohe Fenster, dunkler Stein, eine Auffahrt unter alten Bäumen. Alles ist perfekt gepflegt. Fast unheimlich perfekt.\n\nNoah sitzt neben dir. Seit ihr das Lagerhaus verlassen habt, hat er kaum gesprochen. „Du musst da nicht reingehen“, sagt er schließlich. Du drehst den silbernen Anhänger zwischen deinen Fingern. „Doch. Ich glaube, ich bin schon viel zu lange draußen geblieben.“',speaker:'NOAH BENNETT · 25',line:'„Wenn Adrian hier ist, versprich mir, dass du nicht einfach alles glaubst, was er sagt.“',who:'noah',choices:[['„Und wenn du hier bist? Was soll ich dir glauben?“','c5_noah'],['„Ich bilde mir meine eigene Meinung.“','c5_independent'],['„Dann komm mit rein. Keine Geheimnisse mehr.“','c5_together']]},
{loc:'12:04 UHR · DAS HAUS DER VALES',text:'Die Tür öffnet sich, bevor ihr klingeln könnt. Eine Frau steht im Eingang. Eleganter schwarzer Hosenanzug, silbernes Haar, ein Gesicht, das du schon auf dem Foto gesehen hast.\n\nVivienne Vale. Sie betrachtet dich lange. „Du hast die Augen deiner Mutter.“ – „Und Sie haben offenbar lange darauf gewartet, mir das sagen zu können.“ Ein kaum sichtbares Lächeln. „Deine Mutter hatte dieselbe Art, Fragen zu stellen.“',speaker:'VIVIENNE VALE',line:'„Komm herein, Vivi. Es gibt Dinge, die ich dir hätte sagen müssen.“',who:'message',choices:[['„Dann fangen Sie mit der Wahrheit an.“','c5_truth'],['„Ich möchte zuerst wissen, was Adrian damit zu tun hat.“','c5_adrian'],['„Ich vertraue Ihnen nicht. Aber ich höre zu.“','c5_cautious']]},
{loc:'12:16 UHR · DAS FAMILIENARCHIV',text:'Das Arbeitszimmer riecht nach Leder, Holz und einem Hauch Parfum. Auf dem Schreibtisch liegt eine schwarze Mappe. Dein Name steht darauf. Nicht dein voller Name. Nur: VIVI – NICHT ÖFFNEN, BEVOR SIE SICH ERINNERT.\n\nDu öffnest sie. Darin liegen alte Briefe, Fotos und ein Dokument mit drei Unterschriften: die deiner Mutter, die von Vivienne Vale und die von Adrian. „Was ist Projekt Morgen?“, fragst du. Vivienne faltet die Hände. „Ein Schutzprogramm. Deine Mutter und ich haben es vor vielen Jahren entwickelt.“',speaker:'VIVIENNE VALE',line:'„Es sollte Menschen schützen, die zu viel wussten.“',who:'message',choices:[['„Wovor sollte es mich schützen?“','c5_protect'],['„Warum hat Adrian unterschrieben?“','c5_signature'],['„Wer sollte geschützt werden – und vor wem?“','c5_who']]},
{loc:'12:29 UHR · DIE DRITTE UNTERSCHRIFT',text:'Vivienne nimmt ein Blatt aus der Mappe. „Deine Mutter hat Beweise gesichert. Nicht nur Dokumente. Namen, Zahlungen und Aufzeichnungen.“ – „Welche Beweise?“ – „Dass jemand Menschen verschwinden ließ, um ein Geheimnis zu schützen.“\n\nNoah dreht sich abrupt um. „Vivienne. Nicht.“ Du siehst ihn an. „Warum nicht?“ Adrian erscheint im Türrahmen. „Weil Noah damals näher an der Sache war, als du glaubst.“',speaker:'ADRIAN VALE · 23',line:'„Sag ihr auch den Rest, Noah.“',who:'adrian',choices:[['Noah direkt fragen, was er verschweigt.','c5_noah_secret'],['Adrian fragen, warum er Noah bloßstellt.','c5_adrian_defend'],['Vivienne auffordern, weiterzusprechen.','c5_continue']]},
{loc:'12:37 UHR · EIN VERSPRECHEN',text:'Noah atmet langsam aus. „Ich war nicht zufällig in deinem Leben, Vivi.“ Du spürst, wie sich dein Magen zusammenzieht. „Seit wann?“ – „Schon bevor wir uns kennengelernt haben. Deine Mutter hat mich gebeten, auf dich aufzupassen.“\n\nAdrian lacht nicht. Er sieht Noah nur an, als hätte er auf diesen Satz gewartet. Vivienne schließt die Mappe. „Es gab einen Grund, warum deine Mutter ausgerechnet Noah ausgewählt hat.“',speaker:'NOAH BENNETT · 25',line:'„Ich wollte dich kennenlernen. Irgendwann warst du für mich nicht mehr nur ein Versprechen.“',who:'noah',choices:[['„War unsere Freundschaft von Anfang an eine Lüge?“','c5_friendship'],['„Was genau sollte ich nicht erfahren?“','c5_secret'],['„Ich brauche Abstand von euch beiden.“','c5_distance']]},
{loc:'12:45 UHR · DIE NACHRICHT UM 01:43',text:'Dein Handy vibriert. Eine Nachricht von einer unbekannten Nummer. „Frag Adrian, was in der Nacht um 01:43 wirklich passiert ist. Er war nicht derjenige, der dich nach Hause gebracht hat.“\n\nDu hebst langsam den Blick. Adrian hat die Nachricht ebenfalls gesehen. Zum ersten Mal wirkt er nicht wütend. Sondern verängstigt. „Vivi“, sagt er leise. „Du musst mir jetzt zuhören.“',speaker:'UNBEKANNTE NUMMER',line:'„Du erinnerst dich an mehr, als du glaubst.“',who:'message',choices:[['Adrian zur Rede stellen: Was geschah um 01:43?','c5_ask_adrian'],['Noah fragen, wer dich damals nach Hause brachte.','c5_ask_noah'],['Vivienne auffordern, die fehlende Seite zu zeigen.','c5_missing_page']]}
];


const chapter6=[
{loc:'KAPITEL 6 · 20:16 UHR · ADRIANS WOHNUNG',text:'Der Name, den Noah nicht aussprechen wollte, bleibt zwischen euch hängen. Du verlässt das Haus der Vales, bevor jemand dich aufhalten kann. Adrian folgt dir bis zum Wagen.\n\n„Wenn du jetzt gehst, wirst du Antworten bekommen. Aber nicht die, die du erwartest.“ – „Dann hör auf, sie mir vorzuenthalten.“ Er sieht dich lange an. „Komm mit. Ich zeige dir etwas, das ich meiner Mutter nie gezeigt habe.“',speaker:'ADRIAN VALE · 23',line:'„Du kannst mir misstrauen. Aber sieh es dir wenigstens an.“',who:'adrian',choices:[['Mit Adrian gehen. Ich will endlich wissen, was er verbirgt.','c6_adrian'],['Noah anrufen und ihn um die ganze Wahrheit bitten.','c6_noah'],['Allein weiterermitteln. Keine weiteren Versprechen.','c6_alone']]},
{loc:'20:48 UHR · DIE VERSCHLOSSENE WOHNUNG',text:'Adrians Wohnung liegt im obersten Stock eines alten Berliner Hauses. Keine Familienfotos, keine persönlichen Gegenstände. Nur Bücher, ein Klavier und eine Tür, die mit einem Zahlenschloss gesichert ist.\n\nEr gibt den Code ein: 0143. Dahinter liegt ein kleiner Raum voller Akten. An der Wand hängt ein Foto deiner Mutter. Daneben ein Bild von Adrian als Kind – und ein drittes, auf dem du selbst zu sehen bist.',speaker:'ADRIAN VALE',line:'„Das ist der Teil meiner Vergangenheit, den ich aus deinem Leben heraushalten wollte.“',who:'adrian',choices:[['„Warum hast du ein Foto von mir?“','c6_photo'],['„Was bedeutet der Code 0143?“','c6_code'],['„Du hast mich all die Jahre beobachtet?“','c6_observed']]},
{loc:'21:02 UHR · DIE AUFZEICHNUNG',text:'Adrian legt eine kleine Speicherkarte auf den Tisch. „Deine Mutter hat mir das gegeben. Ich habe es nie abgespielt.“ Du steckst sie in den alten Laptop.\n\nDas Bild flackert. Deine Mutter sitzt in einem Auto. Sie sieht direkt in die Kamera. „Wenn du das siehst, Vivi, dann ist etwas schiefgegangen. Adrian hat versprochen, dich zu schützen. Aber versprich mir eines: Verwechsle Schutz niemals mit Wahrheit.“\n\nDie Aufnahme endet mit einem Geräusch – drei kurze Schläge gegen die Scheibe.',speaker:'AUFNAHME · DEINE MUTTER',line:'„Und vertraue nicht demjenigen, der zuerst deinen Namen sagt.“',who:'message',choices:[['Adrian fragen, warum er die Aufnahme nie angesehen hat.','c6_recording'],['Die drei Schläge noch einmal anhören.','c6_knock'],['Die Speicherkarte einstecken und mitnehmen.','c6_card']]},
{loc:'21:19 UHR · NOAHS ANRUF',text:'Dein Handy klingelt. Noah. Du nimmst ab, ohne Adrian aus den Augen zu lassen.\n\n„Ich weiß, woher die Nachricht kam“, sagt Noah. „Die Nummer gehört zu einem alten Telefon, das deiner Mutter gehörte.“ – „Wo ist es?“ – „Bei mir. Und Vivi … ich habe dir nicht alles gesagt. Aber ich habe dich nie aus den Augen verloren, weil ich musste. Ich blieb, weil ich wollte.“',speaker:'NOAH BENNETT · TELEFON',line:'„Lass mich dir beweisen, dass wenigstens das echt war.“',who:'noah',choices:[['Noah treffen und das Telefon holen.','c6_meet_noah'],['Ihn bitten, das Telefon sofort zu bringen.','c6_bring'],['Auflegen. Ich brauche erst Klarheit von Adrian.','c6_hangup']]},
{loc:'21:34 UHR · ZWEI WAHRHEITEN',text:'Adrian steht am Fenster. „Noah wird dir sagen, dass er dich beschützen wollte. Vielleicht glaubt er das sogar.“ – „Und du? Was glaubst du?“\n\nEr dreht sich um. „Ich glaube, dass ich damals einen Fehler gemacht habe, den ich nicht rückgängig machen kann.“ Seine Stimme wird leiser. „Ich habe deiner Mutter versprochen, dich aus allem herauszuhalten. Als sie verschwand, habe ich dieses Versprechen gebrochen – indem ich dich gesucht habe.“',speaker:'ADRIAN VALE',line:'„Ich wollte dich finden, bevor sie es tun.“',who:'adrian',choices:[['„Wer sind sie?“','c6_who'],['„Was ist deiner Mutter passiert?“','c6_mother'],['„Und was willst du jetzt von mir?“','c6_want']]},
{loc:'21:51 UHR · DIE NEUE DATEI',text:'Auf dem Laptop erscheint eine neue Datei. Sie wurde gerade erst übertragen. Kein Absender, nur ein Name: MORGEN_0143.\n\nDu öffnest sie. Ein Dokument mit einer einzigen Zeile: „Subjekt V erinnert sich nicht an den Ausgang. Zeuge A wurde informiert. Zeuge N bleibt unter Beobachtung.“ Darunter steht ein Datum von vor drei Wochen.\n\nAdrian liest über deine Schulter. „Das ist unmöglich.“ Dein Handy leuchtet erneut auf. Eine Nachricht: „Jetzt weißt du, dass beide dich belogen haben.“',speaker:'UNBEKANNTE NUMMER',line:'„Morgen beginnt, wenn du dich erinnerst.“',who:'message',choices:[['Die Datei an Noah schicken.','c6_send_noah'],['Adrian zwingen, den Eintrag zu erklären.','c6_confront'],['Eine Kopie sichern und niemandem etwas sagen.','c6_copy']]}
];


const chapter7=[
{loc:'KAPITEL 7 · 08:12 UHR · DAS ALTE TONSTUDIO',text:'Die Datei MORGEN_0143 lässt dich nicht los. In den Metadaten steckt ein Hinweis: Studio 14, ein ehemaliges Tonstudio im alten Rundfunkgebäude. Noah schickt dir eine Adresse. Adrian schreibt fast gleichzeitig: „Geh nicht dorthin.“\n\nDu gehst trotzdem. Im Gebäude riecht es nach Staub und nassem Beton. Hinter einer unscheinbaren Tür findest du ein Tonbandgerät. Auf dem Etikett steht in der Handschrift deiner Mutter: VIVI – ERSTE ERINNERUNG.',speaker:'VIVI · DEIN HANDY',line:'Zwei Nachrichten. Zwei Warnungen. Und diesmal entscheidest du allein.',who:'message',choices:[['Adrian schreiben, dass ich dort bin.','c7_adrian'],['Noah die Adresse schicken.','c7_noah'],['Beide ignorieren und das Tonband starten.','c7_alone']]},
{loc:'08:26 UHR · DIE STIMME DEINER MUTTER',text:'Das Band knistert. Zuerst hörst du nur Atmen. Dann die Stimme deiner Mutter: „Vivi, falls du das hörst, hast du den Weg selbst gefunden. Das ist wichtig. Niemand darf dir sagen, was du erinnern sollst.“\n\n„Projekt Morgen war nie ein Programm, um dich zu verstecken. Es war ein Plan, damit du dich eines Tages selbst erinnern kannst. Der Schlüssel ist nicht aus Metall. Er ist das, was du gesehen hast.“',speaker:'AUFNAHME · DEINE MUTTER',line:'„Du hast damals drei Dinge gesagt: ein Licht, eine Tür und einen Namen.“',who:'message',choices:[['Das Band zurückspulen und jedes Geräusch notieren.','c7_rewind'],['Nach dem Namen suchen, den sie nicht ausgesprochen hat.','c7_name'],['Die Aufnahme sichern und das Studio durchsuchen.','c7_search']]},
{loc:'08:41 UHR · DIE KINDERZEICHNUNG',text:'In einer Schublade liegt eine Kinderzeichnung. Drei Strichfiguren vor einer roten Tür. Über der ersten steht V, über der zweiten A, über der dritten N. Du erkennst deine eigene krakelige Schrift.\n\nAuf der Rückseite steht: „Wenn die Uhr stehen bleibt, muss ich den richtigen Menschen wählen.“ Darunter das Datum, an dem deine Mutter verschwand. Du warst sechs Jahre alt – und hast offenbar etwas aufgeschrieben, das niemand finden sollte.',speaker:'VIVI · DEINE ERINNERUNG',line:'Für einen Sekundenbruchteil erinnerst du dich an eine Hand, die deine hielt. Du weißt nicht, wem sie gehörte.',who:'message',choices:[['Die Buchstaben A und N mit Adrian und Noah verbinden.','c7_letters'],['Die Zeichnung fotografieren und Mara schicken.','c7_mara'],['Versuchen, dich an die rote Tür zu erinnern.','c7_memory']]},
{loc:'09:03 UHR · MARAS GESTÄNDNIS',text:'Mara ruft zurück. Als du ihr die Zeichnung beschreibst, wird sie still. „Die rote Tür war im alten Archiv“, sagt sie schließlich. „Deine Mutter hat dort eine Kopie der Unterlagen versteckt.“\n\n„Warum haben Sie mir das nicht gesagt?“ – „Weil ich nicht wusste, ob du dich erinnerst. Und weil ich damals die Tür abgeschlossen habe.“ Du hältst den Atem an. „Sie haben mich dort eingeschlossen?“ – „Nein. Ich habe sie abgeschlossen, damit niemand hineinkam. Aber als ich zurückkehrte, warst du verschwunden.“',speaker:'MARA SEIDEL · TELEFON',line:'„Ich habe nie erfahren, wer dich aus dem Archiv gebracht hat.“',who:'message',choices:[['Mara glauben und sie zum Archiv bitten.','c7_believe'],['Sie fragen, warum sie die Tür wirklich abgeschlossen hat.','c7_why'],['Das Gespräch beenden und selbst zum Archiv fahren.','c7_archive']]},
{loc:'09:22 UHR · DIE ROTE TÜR',text:'Das Archiv liegt unter einem stillgelegten Verwaltungsgebäude. Die rote Tür ist hinter einem Regal verborgen. Dein Anhänger passt nicht ins Schloss – aber als du ihn gegen die Metallplatte hältst, klickt ein Magnetmechanismus.\n\nDahinter liegt eine Kassette mit Dokumenten. Das oberste Blatt trägt den Titel: PROJEKT MORGEN – ZEUGENPROTOKOLL. Drei Kürzel stehen darunter: V, A, N. Neben A steht „informiert“, neben N „beobachtet“. Neben V steht: „Erinnerung fragmentiert – Entscheidung offen.“',speaker:'VIVI · DEIN GEDANKE',line:'Du warst kein Gegenstand des Projekts. Du warst seine letzte Entscheidung.',who:'message',choices:[['Das gesamte Protokoll lesen.','c7_protocol'],['Nur die Seite mit dem Kürzel V herausnehmen.','c7_vpage'],['Die Kassette schließen und erst Verstärkung holen.','c7_backup']]},
{loc:'09:47 UHR · DIE VIERTE STIMME',text:'Zwischen den Seiten steckt ein kleiner Sprachchip. Du aktivierst ihn. Eine Männerstimme, die du nicht kennst, sagt: „Wenn sie sich erinnert, wird sie wissen, dass sie selbst die Tür geöffnet hat.“\n\nDann hörst du eine zweite Stimme. Deine eigene – kindlich, leise: „Ich habe ihn reingelassen.“ Das Gerät klickt. Auf dem Display erscheint eine letzte Zeile: ZEUGE C – NICHT IDENTIFIZIERT.\n\nDein Handy vibriert. Eine Nachricht von Adrian: „Ich weiß, was du gefunden hast. Bitte geh da raus. Dein Vater war nicht der Einzige, der an diesem Abend dort war.“',speaker:'UNBEKANNTE MÄNNERSTIMME',line:'„Zeuge C war nie Teil des Plans.“',who:'message',choices:[['Adrian anrufen und nach Zeuge C fragen.','c7_call_adrian'],['Noah schreiben: „Wer ist Zeuge C?“','c7_call_noah'],['Den Chip einstecken und niemandem davon erzählen.','c7_hide_chip']]}
];


const chapter8=[
{loc:'KAPITEL 8 · 18:06 UHR · DER MANN IM SCHATTEN',text:'Du verlässt das Archiv mit dem Sprachchip in deiner Tasche. Die Straße ist beinahe leer. Auf der gegenüberliegenden Seite steht ein Mann unter dem Vordach eines geschlossenen Geschäfts. Als du ihn ansiehst, hebt er kurz die Hand – nicht zum Gruß, eher wie jemand, der dich wiedererkennt.\n\nDein Handy vibriert. Noah: „Bitte geh nicht nach Hause. Ich muss dir etwas zeigen.“ Gleichzeitig erscheint Adrians Name auf dem Display. Du kannst nicht beide anrufen.',speaker:'VIVI · DEIN HANDY',line:'Zum ersten Mal fühlt sich jede Entscheidung wie ein möglicher Fehler an.',who:'message',choices:[['Noah treffen. Er kennt Zeuge C.','c8_noah'],['Adrian anrufen. Er weiß mehr über die Nacht.','c8_adrian'],['Dem Mann im Schatten folgen.','c8_shadow']]},
{loc:'18:24 UHR · NOAHS WAHRHEIT',text:'Noah wartet in einem kleinen Café nahe der Spree. Vor ihm liegt ein Umschlag. „Ich wollte dir das früher geben“, sagt er. „Aber ich hatte Angst, dass du danach nie wieder mit mir sprichst.“\n\nIm Umschlag liegt ein alter Schlüssel und ein Foto. Darauf stehen Noah, Adrian und ein dritter Junge vor einem Krankenhaus. Auf der Rückseite: „Für den Fall, dass Vivi sich erinnert.“ Noah sieht dich an. „Der dritte Junge ist Zeuge C.“',speaker:'NOAH BENNETT · 25',line:'„Sein Name ist Elias. Und er war damals mein bester Freund.“',who:'noah',choices:[['„Warum hast du mir das verschwiegen?“','c8_why'],['„Wo finde ich Elias?“','c8_elias'],['„Was ist in dieser Nacht im Krankenhaus passiert?“','c8_hospital']]},
{loc:'18:51 UHR · DAS FOTO',text:'Du drehst das Foto um. Im Hintergrund erkennst du eine Frau mit einem Verband am Handgelenk. Deine Mutter. Neben ihr steht ein Mann, dessen Gesicht mit schwarzem Stift durchgestrichen wurde.\n\nNoah erklärt, dass Elias nach jener Nacht aus Berlin verschwunden sei. Niemand habe gewusst, wohin. „Adrian hat behauptet, Elias wäre fortgeschickt worden. Deine Mutter sagte, er sei in Gefahr.“ Du betrachtest den Schlüssel. Auf dem Anhänger steht: ZIMMER 014.',speaker:'NOAH BENNETT · 25',line:'„Ich habe den Schlüssel behalten, weil ich gehofft habe, dass du eines Tages danach fragst.“',who:'noah',choices:[['Noah bitten, mich zu Zimmer 014 zu bringen.','c8_room'],['Adrian das Foto schicken und eine Erklärung verlangen.','c8_photo_adrian'],['Den Schlüssel selbst untersuchen.','c8_key']]},
{loc:'19:17 UHR · ZIMMER 014',text:'Der Schlüssel öffnet einen alten Schließfachraum im Bahnhof. Zimmer 014 ist kein gewöhnliches Fach. Dahinter liegt eine kleine Kassette mit einem Brief und einem zweiten Sprachchip.\n\nDer Brief trägt die Handschrift deiner Mutter: „Wenn du das liest, Vivi, hat jemand sein Versprechen gebrochen. Vertraue nicht dem Menschen, der dir die größte Angst nimmt. Vertraue dem, der dir die Wahrheit lässt – auch wenn sie weh tut.“',speaker:'VIVI · BRIEF DEINER MUTTER',line:'Unterzeichnet ist der Brief nur mit einem Wort: „Mama.“',who:'message',choices:[['Den zweiten Sprachchip sofort abspielen.','c8_play'],['Den Brief Noah zeigen.','c8_noah_letter'],['Den Brief einstecken und Adrian damit konfrontieren.','c8_adrian_letter']]},
{loc:'19:33 UHR · ELIAS',text:'Der Chip spielt eine kurze Aufnahme ab. Eine junge Männerstimme sagt: „Ich habe die Tür nicht geöffnet. Vivi hat mich herausgelassen.“ Dann ein Knacken. Eine zweite Stimme flüstert: „Wenn Adrian davon erfährt, wird er alles verlieren.“\n\nNoah wird blass. „Das ist Elias.“ Du willst nachfragen, doch hinter euch fällt die Tür des Schließfachraums zu. Schritte entfernen sich im Gang.',speaker:'AUFNAHME · ELIAS',line:'„Sag Vivi, dass ich mich an sie erinnere.“',who:'message',choices:[['Noah folgen und den Verfolger stellen.','c8_follow'],['Den zweiten Ausgang suchen.','c8_exit'],['Adrian anrufen und ihm alles erzählen.','c8_tell_adrian']]},
{loc:'19:46 UHR · DIE NACHRICHT',text:'Draußen wartet eine Nachricht auf deinem Handy. Unbekannte Nummer: „Du hast jetzt genug gehört. Elias lebt. Aber wenn du ihn findest, wird jemand anderes verschwinden.“\n\nDarunter ein Foto von einem Krankenhausarmband. Der Name ist verwischt. Das Datum ist lesbar: derselbe Tag, an dem deine Mutter verschwand.\n\nNoah sieht dich an. „Ich habe dir nicht alles gesagt. Aber ich werde dich nicht noch einmal allein entscheiden lassen, ob du mir glaubst.“',speaker:'UNBEKANNTE NUMMER',line:'„Der Verrat begann nicht bei Noah. Er begann bei uns allen.“',who:'message',choices:[['Noah sagen, dass er mir eine letzte Chance bekommt.','c8_chance'],['Ihm sagen, dass ich ihm nicht mehr vertraue.','c8_reject'],['Allein nach Elias suchen.','c8_find_elias']]}
];

const chapter9=[
{loc:'KAPITEL 9 · 22:17 UHR · WAS VON UNS BLEIBT',text:'Der Regen hat nachgelassen, aber die Stadt glänzt noch immer schwarz auf den Straßen. Du stehst vor Adrians Tür. Seit Elias’ Aufnahme geht dir ein Satz nicht aus dem Kopf: „Sie hat dich zurückgebracht.“\n\nAdrian öffnet, als hätte er dich erwartet. Sein Blick wandert über dein Gesicht. „Du hast mit Noah gesprochen.“ Es ist keine Frage.\n\n„Ich will keine weitere halbe Wahrheit“, sagst du. „Und ich will wissen, warum du mich all die Jahre gesucht hast.“',speaker:'VIVI · ADRIANS WOHNUNG',line:'Heute Nacht gibt es kein Ausweichen mehr.',who:'adrian',choices:[['Ihn direkt zur Rede stellen.','c9_demand'],['Erst fragen, ob er mir etwas verschweigt.','c9_careful'],['Abstand halten und ihn reden lassen.','c9_distance']]},
{loc:'22:31 UHR · DER ERSTE GRUND',text:'Adrian legt einen dünnen Ordner auf den Tisch. Darin: alte Zeitungsartikel, eine Vermisstenmeldung und ein Foto von dir als Kind. Du erkennst den roten Mantel, den deine Mutter dir damals immer angezogen hat.\n\n„Nach der Nacht im Krankenhaus hat deine Mutter dich fortgebracht“, sagt er. „Sie wollte, dass du ein normales Leben hast. Ich sollte dafür sorgen, dass niemand aus Projekt Morgen dich findet.“\n\n„Und stattdessen hast du mich gesucht.“ – „Jeden Geburtstag. Jedes Jahr. Erst aus Pflicht. Später, weil ich wissen musste, ob es dir gut geht.“',speaker:'ADRIAN VALE · 23',line:'„Ich habe dich nicht vergessen. Nicht einen einzigen Tag.“',who:'adrian',choices:[['„Warum bist du nie zu mir gekommen?“','c9_why'],['„Du hättest mir die Wahrheit sagen müssen.“','c9_truth'],['Seine Hand nehmen.','c9_hand']]},
{loc:'22:56 UHR · ZWISCHEN UNS',text:'Für einen Moment sagt keiner von euch etwas. Adrian steht nah vor dir, aber er berührt dich nicht. „Ich habe mir oft vorgestellt, was ich sagen würde, wenn du irgendwann vor mir stehst“, murmelt er. „Nichts davon klingt jetzt richtig.“\n\nDu spürst, wie viel unausgesprochen zwischen euch liegt. Seine Zurückhaltung macht es nicht leichter. Als du einen Schritt näher kommst, hebt er den Blick – dunkel, aufmerksam, beinahe fragend.\n\n„Sag mir, dass ich gehen soll“, sagt er leise. „Dann gehe ich.“',speaker:'ADRIAN · EIN ATEMZUG ENTFERNT',line:'Diesmal liegt die Entscheidung ganz bei dir.',who:'adrian',choices:[['Ihn küssen und die Spannung nicht länger verdrängen.','c9_kiss'],['Ihn bitten, mir Zeit zu geben.','c9_time'],['Ihn auf Noah und Elias ansprechen.','c9_noah']]},
{loc:'23:08 UHR · DIE NACHT GEHÖRT EUCH',text:'Als du ihn küsst, hält Adrian einen Herzschlag lang still – als müsste er sicher sein, dass du es wirklich willst. Dann legt er eine Hand an deine Wange und erwidert den Kuss mit einer Intensität, die all die Jahre des Schweigens in sich trägt.\n\nDu löst dich kurz von ihm. Sein Blick sucht deinen. „Immer noch ja?“, fragt er rau. Du antwortest, indem du ihn wieder zu dir ziehst. Die Welt draußen wird leiser. Zwischen Küssen, vorsichtigen Berührungen und geflüsterten Wahrheiten entscheidet ihr euch, diese Nacht miteinander zu verbringen. Was danach bleibt, ist mehr als Verlangen: eine Nähe, die keiner von euch einfach zurücknehmen kann.',speaker:'ADRIAN & VIVI · SPÄTER',line:'Manche Grenzen verschieben sich nicht. Sie werden bewusst geöffnet.',who:'adrian',choices:[['Bei ihm bleiben und die Nacht nicht abbrechen.','c9_stay'],['Eine Pause machen und über morgen sprechen.','c9_morning'],['Ihn fragen, ob er mich wirklich liebt.','c9_love']]},
{loc:'00:42 UHR · DIE LETZTE SEITE',text:'Später sitzt ihr nebeneinander auf dem Boden, die Ordnerseiten zwischen euch verteilt. Adrian zeigt auf eine handschriftliche Notiz deiner Mutter: „Wenn Vivi sich erinnert, muss sie selbst entscheiden, wem sie glaubt.“\n\nDarunter steht ein Name, den du bisher nur auf dem Foto gesehen hast: Dr. Maren Voss. Daneben ein Datum – der morgige Tag.\n\nAdrian wird blass. „Sie war die Leiterin von Projekt Morgen.“ – „Lebt sie noch?“ Er antwortet nicht sofort. Dann: „Sie hat heute Nachmittag versucht, mich zu erreichen.“',speaker:'VIVI · ADRIANS WOHNUNG',line:'Die Nacht ist noch nicht vorbei. Die Vergangenheit hat euch gefunden.',who:'message',choices:[['Adrian bitten, morgen mitzukommen.','c9_together'],['Allein zu Dr. Voss gehen.','c9_alone'],['Noah sofort die Notiz schicken.','c9_send']]},
{loc:'01:43 UHR · EIN NEUER ANRUF',text:'Dein Handy leuchtet auf. Unbekannte Nummer. 01:43.\n\nDu nimmst ab. Eine Frauenstimme sagt: „Vivi? Mein Name ist Maren Voss. Wenn Adrian bei dir ist, dann hör mir genau zu: Er hat dir erzählt, warum er dich gesucht hat. Aber nicht, was er in jener Nacht getan hat.“\n\nAdrian erstarrt. Die Stimme fährt fort: „Komm morgen allein. Und bring den Schlüssel aus dem Umschlag mit. Sonst erfährst du nie, was deine Mutter wirklich für dich geopfert hat.“ Dann bricht die Verbindung ab.',speaker:'UNBEKANNTE ANRUFERIN · 01:43',line:'Adrian sieht dich an. „Bitte geh nicht allein.“ Doch diesmal weißt du nicht, ob seine Angst dir gilt – oder seinem Geheimnis.',who:'message',choices:[['Ihm versprechen, nicht allein zu gehen.','c9_promise'],['Den Anruf verschweigen und selbst entscheiden.','c9_secret'],['Noah anrufen und einen Plan machen.','c9_plan']]}
];

const chapter10=[
{loc:'KAPITEL 10 · 09:12 UHR · DIE WAHRHEIT HAT EINEN NAMEN',text:'Der Morgen fühlt sich an, als hätte die Nacht nie aufgehört. Auf deinem Display steht noch immer die Nummer von Maren Voss. Adrian steht am Fenster, bereits angezogen. „Wenn wir zu ihr gehen, gibt es kein Zurück“, sagt er.\n\n„Es gab schon lange kein Zurück mehr.“ Du steckst den Schlüssel aus dem schwarzen Umschlag ein. Noah hat eine Nachricht geschickt: „Ich weiß, wo Voss uns empfangen will. Alte Klinik, Nordflügel.“',speaker:'VIVI · ADRIANS WOHNUNG',line:'Drei Menschen kennen Teile der Wahrheit. Heute müssen sie zusammenkommen.',who:'message',choices:[['Adrian mitnehmen und Noah dort treffen.','c10_together'],['Noah zuerst allein sprechen.','c10_noah'],['Ohne beide zur Klinik fahren.','c10_alone']]},
{loc:'10:03 UHR · DER NORDFLÜGEL',text:'Der Nordflügel ist seit Jahren geschlossen. Staub liegt auf den Fensterbänken, doch im letzten Raum brennt Licht. Maren Voss wartet hinter einem Schreibtisch. Die dunklen Haare sind inzwischen an den Schläfen silbrig. Du erkennst sie sofort: Es ist Mara, die Frau aus dem Lagerhaus. Damals hatte sie dir nur ihren Vornamen genannt.\n\n„Du hast die Augen deiner Mutter“, sagt sie. „Und ihre Art, Fragen zu stellen.“ Adrian bleibt hinter dir stehen. Noah kommt kurz darauf herein. Voss sieht alle drei an. „Dann ist es endlich so weit.“',speaker:'MAREN VOSS · EHEMALIGE LEITERIN',line:'„Projekt Morgen war nie ein Heilungsprojekt. Es war ein Versuch, Erinnerungen zu kontrollieren.“',who:'message',choices:[['Sie auffordern, alles zu erklären.','c10_explain'],['Nach deiner Mutter fragen.','c10_mother'],['Den Schlüssel auf den Tisch legen.','c10_key']]},
{loc:'10:19 UHR · DAS PROTOKOLL',text:'Voss öffnet einen Metallschrank. Darin liegen Tonbänder, Akten und ein dünnes Heft mit der Handschrift deiner Mutter. „Sie hatte herausgefunden, dass Kinder in der Klinik ohne Zustimmung ihrer Familien getestet wurden“, erklärt Voss. „Du warst nicht das Experiment. Du warst die Zeugin, die man zum Schweigen bringen wollte.“\n\nAdrian schließt die Augen. Noah flucht leise. Voss fährt fort: „Deine Mutter hat dich aus dem Gebäude gebracht. Elias half ihr. Adrian sollte euch den Weg freihalten. Doch jemand änderte den Fluchtplan – und danach fand ich deine Mutter, bevor sie die Beweise übergeben konnte.“',speaker:'MAREN VOSS · AKTENRAUM',line:'Voss hält deinem Blick stand. „Ich habe den Fluchtweg nicht verraten. Aber ich habe deine Mutter danach gefunden.“',who:'message',choices:[['Adrian ansehen und eine Antwort verlangen.','c10_adrian'],['Voss nach dem Namen fragen.','c10_name'],['Noah fragen, was er wusste.','c10_noahtruth']]},
{loc:'10:37 UHR · DER VERRAT VON DAMALS',text:'Voss legt eine Aufnahme auf den Tisch. Eine Männerstimme nennt einen Treffpunkt und sagt, dass „das Mädchen“ nicht gefunden werden dürfe. Dann hörst du den Namen: Viktor Vale. Adrians Vater.\n\nAdrian wirkt, als hätte ihn jemand getroffen. „Mein Vater hat den Fluchtweg verraten“, sagt er. „Ich habe es erst Jahre später erfahren. Ich habe ihn damals zur Rede gestellt – und danach jede Spur von dir gesucht.“\n\n„Du hast es gewusst und mir nichts gesagt.“ Deine Stimme klingt fremd. „Ich wollte erst Beweise haben“, antwortet er.',speaker:'ADRIAN VALE · DIE AUFNAHME',line:'Die Wahrheit erklärt sein Schweigen. Sie macht es nicht ungeschehen.',who:'adrian',choices:[['Adrian sagen, dass du Zeit brauchst.','c10_space'],['Seine Hand nehmen, aber Antworten verlangen.','c10_hand'],['Dich von ihm abwenden.','c10_leave']]},
{loc:'11:02 UHR · WAS DEINE MUTTER WOLLTE',text:'Im Heft deiner Mutter findest du einen Brief. „Meine Vivi“, steht auf der ersten Seite. Sie schreibt, dass sie dich nicht aus Scham oder Angst verlassen hat, sondern weil sie dich schützen wollte. Sie wollte, dass du selbst entscheiden kannst, wem du vertraust.\n\nAuf der letzten Seite steht ein Satz: „Wenn du das hier liest, suche nicht nach Schuld. Suche nach dem, was noch gerettet werden kann.“ Voss senkt den Blick. „Sie hat die Originaldaten versteckt. Der Schlüssel öffnet den letzten Schrank.“',speaker:'VIVI · DAS HEFT',line:'Der Schlüssel passt in ein Schloss, das in der Wand verborgen ist.',who:'message',choices:[['Den Schrank sofort öffnen.','c10_open'],['Voss fragen, ob deine Mutter noch lebt.','c10_alive'],['Noah und Adrian gemeinsam entscheiden lassen.','c10_decide']]},
{loc:'11:18 UHR · DER LETZTE SCHRANK',text:'Im Schrank liegt ein kleines Aufnahmegerät und ein Umschlag mit der Aufschrift „01:43“. Bevor du ihn öffnen kannst, ertönt draußen ein Alarm. Voss wird blass. „Sie haben den Zugriff bemerkt.“ Noah schaut zum Flur. Adrian stellt sich neben dich.\n\nDein Handy vibriert. Eine Nachricht von einer unbekannten Nummer: „Wenn du die Aufnahme abspielst, wirst du verstehen, warum deine Mutter damals zurückgeblieben ist.“ Du drückst auf Wiedergabe. Die Stimme deiner Mutter füllt den Raum: „Vivi, wenn du mich hörst, dann ist es Zeit, die letzte Nachricht zu öffnen.“',speaker:'STIMME DEINER MUTTER · 01:43',line:'Die Aufnahme endet mit einem Ort: dem alten Sendeturm.',who:'message',choices:[['Zum Sendeturm fahren.','c10_tower'],['Erst die Daten sichern.','c10_data'],['Voss zur Polizei bringen.','c10_police']]}
];
const chapter11=[
{loc:'KAPITEL 11 · 20:41 UHR · 01:43',text:'Der Sendeturm steht am Rand der Stadt. Wind rüttelt an den Metallgittern. In deiner Tasche liegt die Aufnahme deiner Mutter. Adrian und Noah sind beide gekommen, obwohl du ihnen nicht gesagt hast, dass sie dich begleiten sollen.\n\nAm Eingang klebt ein vergilbter Aufkleber: 01:43. Darunter steht ein Satz in der Handschrift deiner Mutter: „Wenn du dich erinnerst, bist du nicht mehr allein.“',speaker:'VIVI · ALTER SENDERTURM',line:'Heute endet das Versteckspiel.',who:'message',choices:[['Mit Adrian hineingehen.','c11_adrian'],['Noah den Vortritt lassen.','c11_noah'],['Beide bitten, draußen zu warten.','c11_alone']]},
{loc:'21:06 UHR · DIE STIMME',text:'Im Kontrollraum findest du ein altes Abspielgerät. Die Kassette beginnt mit dem vertrauten Atemzug deiner Mutter. „Vivi, ich weiß nicht, wann du das hören wirst. Vielleicht bist du noch klein. Vielleicht bist du längst erwachsen.“\n\nSie erzählt, dass sie die Beweise auf mehrere Orte verteilt hat. Der Sendeturm war der letzte sichere Ort. „Adrian hat versucht, uns zu retten. Noah hat Elias geholfen. Aber ich musste zurück, damit ihr drei entkommen konntet.“',speaker:'STIMME DEINER MUTTER · KASSETTE',line:'Du presst die Hand vor den Mund. Zum ersten Mal hörst du ihre Entscheidung aus ihrer eigenen Stimme.',who:'message',choices:[['Die Aufnahme bis zum Ende hören.','c11_listen'],['Adrian fragen, was danach geschah.','c11_after'],['Noah nach Elias fragen.','c11_elias']]},
{loc:'21:24 UHR · DER PREIS',text:'Die Aufnahme läuft weiter. Deine Mutter erklärt, dass sie die Originaldaten an eine Journalistin übergeben wollte. Doch sie wurde abgefangen. „Wenn ich nicht zurückkomme, soll Vivi nicht glauben, sie hätte mich retten müssen.“\n\nAdrian tritt näher. „Ich war am Tor. Ich hätte mit ihr zurückgehen können.“ Seine Stimme bricht beinahe. „Sie hat mich gezwungen, dich wegzubringen.“ Noah schaut auf den Boden. „Elias und ich haben euch geholfen. Danach hat man uns getrennt.“',speaker:'ADRIAN · LEISE',line:'Du begreifst, dass alle drei damals Kinder waren – und jeder etwas verloren hat.',who:'adrian',choices:[['Adrian sagen, dass es nicht seine Schuld war.','c11_forgive'],['Ihm sagen, dass du trotzdem wütend bist.','c11_angry'],['Noah in den Arm nehmen.','c11_noah']]},
{loc:'21:49 UHR · NÄHE IM STURM',text:'Der Sturm wird stärker. Während Noah draußen nach einem sicheren Ausgang sucht, bleibt Adrian bei dir. „Ich erwarte nicht, dass du mir verzeihst“, sagt er. „Ich wollte nur, dass du weißt, dass ich dich nie als Schuld gesehen habe.“\n\nDu legst die Hand an seine Wange. Er schließt kurz die Augen. Der Kuss, der folgt, ist nicht mehr nur Verlangen. Er ist eine Entscheidung, trotz allem Nähe zuzulassen. Als ihr euch löst, bleibt seine Stirn an deiner. „Wenn wir hier rausgehen, will ich nichts mehr vor dir verstecken.“',speaker:'VIVI & ADRIAN · KONTROLLRAUM',line:'Draußen ruft Noah: „Wir müssen los. Jetzt.“',who:'adrian',choices:[['Adrian noch einmal küssen.','c11_kiss'],['Mit ihm sofort hinausgehen.','c11_exit'],['Noah zuerst in Sicherheit bringen.','c11_rescue']]},
{loc:'22:03 UHR · ELIAS',text:'Am Fuß des Turms wartet Elias. Er ist blasser, als du ihn dir vorgestellt hast, aber lebendig. „Ich konnte nicht früher kommen“, sagt er. „Sie haben mich jahrelang festgehalten, weil ich die Originaldaten kannte. Vor wenigen Tagen hat mir ein ehemaliger Pfleger zur Flucht verholfen. Ich wusste, dass ihr hierherkommen würdet.“ Noah geht auf ihn zu, bleibt aber stehen. Zwischen den beiden liegt eine ganze Kindheit.\n\nElias überreicht dir einen kleinen Datenträger. „Deine Mutter hat ihn für dich zurückgelassen. Darauf ist nicht nur die Wahrheit über Projekt Morgen. Es ist auch ihre letzte Nachricht.“',speaker:'ELIAS · VOR DEM SENDERTURM',line:'Der Datenträger trägt nur ein Wort: VIVI.',who:'message',choices:[['Elias umarmen.','c11_hug'],['Noah und Elias allein sprechen lassen.','c11_private'],['Den Datenträger sofort öffnen.','c11_drive']]},
{loc:'22:26 UHR · DIE ENTSCHEIDUNG',text:'Auf dem Datenträger befinden sich die Originalakten und ein Video. Deine Mutter sitzt darin an einem Fenster. Sie wirkt müde, aber sie lächelt. „Wenn du das siehst, hast du es geschafft. Du hast die Wahrheit gefunden. Bitte mach aus deinem Leben nicht nur eine Suche nach mir.“\n\nDann nennt sie einen Namen: Viktor Vale. Sie sagt, dass er noch lebt und dass er die letzte Kopie der Daten besitzt. „Er wird versuchen, dich aufzuhalten. Aber du musst entscheiden, ob du ihn konfrontierst – oder endlich frei sein willst.“',speaker:'STIMME DEINER MUTTER · VIDEO',line:'Adrian sieht dich an. Noah wartet. Morgen wird alles anders sein.',who:'message',choices:[['Viktor konfrontieren.','c11_confront'],['Die Daten veröffentlichen und gehen.','c11_publish'],['Zuerst mit Adrian und Noah reden.','c11_talk']]}
];
const chapter12=[
{loc:'KAPITEL 12 · 01:12 UHR · DIE LETZTE NACHRICHT',text:'Die Stadt schläft. Du sitzt mit Adrian, Noah und Elias in einem kleinen Raum über einer geschlossenen Werkstatt. Die Daten sind gesichert. Die Wahrheit über Projekt Morgen kann nicht länger verschwinden.\n\nAuf deinem Handy erscheint eine Nachricht von Viktor Vale: „Du hast etwas, das mir gehört. Komm allein. 01:43. Dann erfährst du, was wirklich mit deiner Mutter geschehen ist.“',speaker:'VIVI · 01:12 UHR',line:'Der letzte Teil der Geschichte beginnt mit einer Entscheidung.',who:'message',choices:[['Viktor treffen – aber nicht allein.','c12_together'],['Die Nachricht ignorieren und die Daten veröffentlichen.','c12_publish'],['Viktor antworten und einen eigenen Ort bestimmen.','c12_trap']]},
{loc:'01:29 UHR · VIKTOR VALE',text:'Der Treffpunkt ist eine verlassene Lagerhalle. Viktor wartet im Licht einer einzelnen Lampe. Er sieht Adrian ähnlich, nur kälter. „Du hast deine Mutter nie wirklich gekannt“, sagt er. „Sie hat alles riskiert, um ein paar Akten zu retten.“\n\n„Sie hat mich gerettet“, antwortest du. Viktor lächelt dünn. „Sie hat dich zu einer Zeugin gemacht.“ Adrian tritt neben dich. „Sprich nicht über sie.“ Zum ersten Mal wirkt Viktor überrascht, seinen Sohn hier zu sehen.',speaker:'VIKTOR VALE · LAGERHALLE',line:'Du bist nicht mehr das Kind, das damals fortgebracht wurde.',who:'message',choices:[['Viktor die Wahrheit ins Gesicht sagen.','c12_truth'],['Ihn reden lassen und Beweise sammeln.','c12_evidence'],['Adrian zurückhalten und selbst sprechen.','c12_speak']]},
{loc:'01:43 UHR · DIE LETZTE AUFNAHME',text:'Viktor aktiviert einen kleinen Bildschirm. Darauf erscheint deine Mutter – dieselbe Aufnahme, die du auf dem Datenträger gesehen hast, aber diesmal mit einer zusätzlichen Sequenz. Sie spricht direkt in die Kamera: „Vivi, falls Viktor dir das zeigt, bedeutet es, dass er die Originalkopie noch immer besitzt. Er hat die Wahrheit über meinen letzten Abend versteckt. Nicht, weil er mich getötet hat – sondern weil er weiß, wer es getan hat.“\n\nViktor greift nach dem Gerät. Noah hält ihn auf. Elias ruft, dass die Übertragung läuft. Auf dem Bildschirm erscheint ein Name: Dr. Maren Voss. Jetzt verstehst du, was sie verschwiegen hat: Viktor verriet den Fluchtweg, aber Voss fing deine Mutter danach ab und ließ sie verschwinden, damit die Originaldaten nie ans Licht kamen. Die Ermittler haben inzwischen eine Fahndung nach ihr eingeleitet.',speaker:'STIMME DEINER MUTTER · 01:43',line:'Viktor sinkt auf einen Stuhl. Sein Schweigen ist Antwort genug.',who:'message',choices:[['Viktor der Polizei übergeben.','c12_police'],['Ihn zwingen, öffentlich auszusagen.','c12_testify'],['Dich abwenden und gehen.','c12_leave']]},
{loc:'02:05 UHR · WAS BLEIBT',text:'Als die Polizei eintrifft, ist die Übertragung bereits an mehrere Redaktionen gegangen. Die Akten sind öffentlich, die Namen können nicht mehr gelöscht werden. Elias wird medizinisch versorgt. Noah bleibt bei ihm. Adrian steht neben dir, ohne dich zu berühren.\n\n„Ich weiß nicht, was jetzt aus uns wird“, sagt er. „Ich will dich nicht mit einer Vergangenheit festhalten, die nicht deine Schuld war.“ Du siehst ihn an. Zum ersten Mal liegt die Zukunft offen vor euch.',speaker:'VIVI · VOR DER LAGERHALLE',line:'Die Wahrheit hat ihren Preis. Aber sie gehört jetzt dir.',who:'adrian',choices:[['Adrian eine gemeinsame Zukunft anbieten.','c12_adrian'],['Erst einmal allein weitergehen.','c12_independent'],['Noah sagen, dass eure Geschichte noch nicht vorbei ist.','c12_noah']]},
{loc:'EINIGE WOCHEN SPÄTER · NEUANFANG',text:'Einige Wochen sind vergangen. Die Ermittlungen laufen, die Klinik wird untersucht und Elias beginnt, sein Leben zurückzuholen. Du hast die Briefe deiner Mutter gelesen – nicht alle auf einmal, sondern dann, wenn du bereit warst.',speaker:'VIVI · EIN NEUER MORGEN',line:'Manchmal ist Liebe nicht das, was dich rettet. Sondern das, was dich frei sein lässt.',who:'message',choices:[['Zur letzten Nachricht weitergehen.','c12_continue']]},
{loc:'DIE LETZTE NACHRICHT · 01:43',text:'In der Nacht erhältst du eine letzte Nachricht. Diesmal ist die Nummer nicht unbekannt. Der Absender ist als „Mama“ gespeichert – obwohl du weißt, dass es nur eine alte Sicherung ist.\n\n„Meine Vivi. Du hast die Wahrheit gefunden. Aber noch wichtiger: Du hast dich selbst nicht verloren. Lebe. Liebe. Und hab keine Angst vor dem Morgen.“\n\nDu legst das Handy neben dich. Draußen wird der Himmel langsam heller. Zum ersten Mal seit Jahren bedeutet 01:43 nicht Angst. Es bedeutet, dass du weiterleben kannst.',speaker:'DIE LETZTE NACHRICHT',line:'ENDE · DIE LETZTE NACHRICHT',who:'message',choices:[['Mein persönliches Ende ansehen.','c12_finish'],['Die Geschichte von vorn beginnen.','c12_restart'],['Zur Bibliothek zurückkehren.','c12_library'],['Die letzte Nachricht noch einmal lesen.','c12_again']]}
];






function readSavedProgress(){
 try{
  const saved=JSON.parse(localStorage.getItem('novelia-progress')||'null');
  if(!saved || typeof saved!=='object') return null;
  const savedChapter=Math.min(12,Math.max(1,Number(saved.chapter)||1));
  const starts={1:0,2:story.length,3:story.length+chapter2.length,4:story.length+chapter2.length+chapter3.length,5:story.length+chapter2.length+chapter3.length+chapter4.length,6:story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length,7:story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length,8:story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length+chapter7.length,9:story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length+chapter7.length+chapter8.length,10:story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length+chapter7.length+chapter8.length+chapter9.length,11:story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length+chapter7.length+chapter8.length+chapter9.length+chapter10.length,12:story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length+chapter7.length+chapter8.length+chapter9.length+chapter10.length+chapter11.length};
  const lists={1:story,2:chapter2,3:chapter3,4:chapter4,5:chapter5,6:chapter6,7:chapter7,8:chapter8,9:chapter9,10:chapter10,11:chapter11,12:chapter12};
  const start=starts[savedChapter], end=start+lists[savedChapter].length-1;
  let savedIndex=Number.isFinite(Number(saved.index))?Math.trunc(Number(saved.index)):start;
  if(savedIndex>=0 && savedIndex<lists[savedChapter].length && savedChapter>1) savedIndex+=start;
  savedIndex=Math.min(end,Math.max(start,savedIndex));
  return {
   chapter:savedChapter,index:savedIndex,
   trust:Number(saved.trust)||0,adrian:Number(saved.adrian)||0,
   adrianBond:Number.isFinite(Number(saved.adrianBond))?Number(saved.adrianBond):35,
   noahBond:Number.isFinite(Number(saved.noahBond))?Number(saved.noahBond):35,
   finalChoice:['c12_new','c12_free','c12_friends'].includes(saved.finalChoice)?saved.finalChoice:''
  };
 }catch(e){return null;}
}
function restoreSavedProgress(){
 const saved=readSavedProgress();
 if(!saved) return false;
 chapter=saved.chapter;index=saved.index;trust=saved.trust;adrian=saved.adrian;
 adrianBond=saved.adrianBond;noahBond=saved.noahBond;finalChoice=saved.finalChoice;transitionText='';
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
 voiceRequest++;
 if('speechSynthesis' in window)window.speechSynthesis.cancel();
 // Beim Szenenwechsel laufende ElevenLabs-Wiedergabe beenden.
 if(currentAudio){currentAudio.pause();URL.revokeObjectURL(currentAudio.src);currentAudio=null;}
 updateBonds();
 const active=chapter===1?story:chapter===2?chapter2:chapter===3?chapter3:chapter===4?chapter4:chapter===5?chapter5:chapter===6?chapter6:chapter===7?chapter7:chapter===8?chapter8:chapter===9?chapter9:chapter===10?chapter10:chapter===11?chapter11:chapter12;
 const offset=chapter===1?0:chapter===2?story.length:chapter===3?story.length+chapter2.length:chapter===4?story.length+chapter2.length+chapter3.length:chapter===5?story.length+chapter2.length+chapter3.length+chapter4.length:chapter===6?story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length:chapter===7?story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length:chapter===8?story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length+chapter7.length:chapter===9?story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length+chapter7.length+chapter8.length:chapter===10?story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length+chapter7.length+chapter8.length+chapter9.length:chapter===11?story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length+chapter7.length+chapter8.length+chapter9.length+chapter10.length:story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length+chapter7.length+chapter8.length+chapter9.length+chapter10.length+chapter11.length;;
 let localIndex=index-offset;
 if(!Number.isInteger(localIndex)||localIndex<0||localIndex>=active.length){
  localIndex=0;index=offset;save();
 }
 const s=active[localIndex];$('chapterLabel').textContent=chapter===1?'Kapitel 1 · Der Fremde':chapter===2?'Kapitel 2 · Der schwarze Umschlag':chapter===3?'Kapitel 3 · Die Frau aus seiner Vergangenheit':chapter===4?'Kapitel 4 · Das Haus am Osthafen':chapter===5?'Kapitel 5 · Das Vermächtnis':chapter===6?'Kapitel 6 · Zwischen Lüge und Verlangen':chapter===7?'Kapitel 7 · Projekt Morgen':chapter===8?'Kapitel 8 · Der Verrat':chapter===9?'Kapitel 9 · Was von uns bleibt':chapter===10?'Kapitel 10 · Die Wahrheit hat einen Namen':chapter===11?'Kapitel 11 · 01:43':'Kapitel 12 · Die letzte Nachricht';$('progressText').textContent=`${localIndex+1}/${active.length}`;$('progressBar').style.width=((localIndex+1)/active.length*100)+'%';
 const safe=t=>String(t||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 let sceneText=s.text||'';
 // Kapitel 12: Der Zeitsprung führt die zuvor in der Szene davor gewählte Route weiter.
 if(chapter===12&&localIndex===4){
  if(finalChoice==='c12_new'){
   sceneText+='\n\nAdrian hält sein Versprechen. Er drängt dich nicht. Wenn ihr euch seht, fragt er zuerst, ob du bleiben möchtest. Zwischen euch wächst langsam etwas Neues – ohne Geheimnisse und ohne Forderungen. Und wenn du ihn küsst, dann weil du es willst. Nicht, weil die Vergangenheit es verlangt.';
  }else if(finalChoice==='c12_friends'){
   sceneText+='\n\nNoah besucht Elias regelmäßig. Nach und nach wird aus euren Gesprächen mehr als gemeinsames Schweigen über das, was geschehen ist. Noah verspricht dir nichts Großes. Er ist einfach da – ehrlich, manchmal unsicher und bereit, dir Zeit zu lassen. Adrian respektiert deine Entscheidung.';
  }else if(finalChoice==='c12_free'){
   sceneText+='\n\nDu nimmst dir Zeit für dich. Adrian und Noah respektieren deinen Abstand und erwarten keine Entscheidung von dir. Zum ersten Mal musst du dich nicht zwischen zwei Menschen entscheiden. Du darfst herausfinden, wer du sein möchtest, wenn die Vergangenheit nicht länger über deine Zukunft bestimmt.';
  }else{
   sceneText+='\n\nNoch ist offen, welchen Weg du gehen wirst. Adrian und Noah halten Abstand und lassen dir die Entscheidung. Du weißt nur eines: Diesmal wird niemand für dich bestimmen, wie deine Geschichte weitergeht.';
  }
 }
 // Kapitel 2: Die Vertrauensreaktion wird erst beim Öffnen der Szene ausgewertet.
 if(chapter===2&&localIndex===0){
  sceneText+='\n\n'+(trust>2?'Du erinnerst dich an seine vorsichtige Art, über deine Mutter zu sprechen. Vielleicht weiß er tatsächlich etwas.':'Adrians Worte klingen in deinem Kopf nach. Du bist dir noch nicht sicher, ob du ihm auch nur einen Schritt entgegenkommen solltest.');
 }
 // Kapitel 6: Die Reaktion auf Vivis Aufbruch hängt von der bisherigen Beziehung ab.
 if(chapter===6&&localIndex===0){
  if(noahBond>=adrianBond+9){
   sceneText='Der Name, den Noah nicht aussprechen wollte, bleibt zwischen euch hängen. Du verlässt das Haus der Vales, bevor jemand dich aufhalten kann. Adrian folgt dir bis zum Wagen, doch dein Handy vibriert zuerst: Noah. „Bitte geh nicht allein weiter. Ich hätte dir früher sagen müssen, was ich weiß.“\n\nAdrian bleibt einige Schritte entfernt stehen. „Wenn du jetzt gehst, wirst du Antworten bekommen. Aber nicht die, die du erwartest.“ Du siehst zwischen den beiden hin und her. Zum ersten Mal ist es nicht selbstverständlich, dass du Adrian folgst.\n\n'+(s.text||'');
  }else if(adrianBond>=noahBond+9){
   sceneText='Der Name, den Noah nicht aussprechen wollte, bleibt zwischen euch hängen. Du verlässt das Haus der Vales, bevor jemand dich aufhalten kann. Adrian folgt dir bis zum Wagen. „Wenn du jetzt gehst, wirst du Antworten bekommen. Aber nicht die, die du erwartest.“ Er hält inne, als würde er zum ersten Mal überlegen, ob er dich bitten darf zu bleiben.\n\n„Komm mit. Ich zeige dir etwas, das ich meiner Mutter nie gezeigt habe.“ Seine Stimme klingt nicht wie ein Befehl. Eher wie ein vorsichtiger Versuch, dir endlich zu vertrauen.\n\n'+(s.text||'');
  }else{
   sceneText='Der Name, den Noah nicht aussprechen wollte, bleibt zwischen euch hängen. Du verlässt das Haus der Vales, bevor jemand dich aufhalten kann. Adrian folgt dir bis zum Wagen. Noah bleibt in der Tür stehen, sagt aber nichts.\n\n„Wenn du jetzt gehst, wirst du Antworten bekommen. Aber nicht die, die du erwartest“, sagt Adrian. Du hast zwei Menschen vor dir, die beide etwas verschweigen. Diesmal willst du selbst entscheiden, wem du zuhörst.\n\n'+(s.text||'');
  }
 }
 // Kapitel 7: Die Beziehung beeinflusst, wessen Warnung Vivi zuerst ernst nimmt.
 if(chapter===7&&localIndex===0){
  if(adrianBond>=noahBond+9){
   sceneText='Die Datei MORGEN_0143 lässt dich nicht los. In den Metadaten steckt ein Hinweis: Studio 14, ein ehemaliges Tonstudio im alten Rundfunkgebäude. Noah schickt dir eine Adresse. Adrian schreibt fast gleichzeitig: „Geh nicht dorthin.“\n\nDu liest Adrians Nachricht ein zweites Mal. Er hat selten so deutlich um etwas gebeten. Trotzdem gehst du zum Studio – aber diesmal schreibst du ihm vorher, dass du dort bist. Im Gebäude riecht es nach Staub und nassem Beton. Hinter einer unscheinbaren Tür findest du ein Tonbandgerät. Auf dem Etikett steht in der Handschrift deiner Mutter: VIVI – ERSTE ERINNERUNG.\n\n'+(s.text||'');
  }else if(noahBond>=adrianBond+9){
   sceneText='Die Datei MORGEN_0143 lässt dich nicht los. In den Metadaten steckt ein Hinweis: Studio 14, ein ehemaliges Tonstudio im alten Rundfunkgebäude. Noah schickt dir eine Adresse. Adrian schreibt fast gleichzeitig: „Geh nicht dorthin.“\n\nNoah ruft an. „Wenn du hingehst, warte auf mich. Ich will nicht, dass du dort allein bist.“ Du gehst trotzdem los und schickst ihm den Standort. Im Gebäude riecht es nach Staub und nassem Beton. Hinter einer unscheinbaren Tür findest du ein Tonbandgerät. Auf dem Etikett steht in der Handschrift deiner Mutter: VIVI – ERSTE ERINNERUNG.\n\n'+(s.text||'');
  }else{
   sceneText='Die Datei MORGEN_0143 lässt dich nicht los. In den Metadaten steckt ein Hinweis: Studio 14, ein ehemaliges Tonstudio im alten Rundfunkgebäude. Noah schickt dir eine Adresse. Adrian schreibt fast gleichzeitig: „Geh nicht dorthin.“\n\nZwei Warnungen. Zwei Menschen, denen du nicht vollständig vertraust. Du gehst trotzdem. Im Gebäude riecht es nach Staub und nassem Beton. Hinter einer unscheinbaren Tür findest du ein Tonbandgerät. Auf dem Etikett steht in der Handschrift deiner Mutter: VIVI – ERSTE ERINNERUNG.\n\n'+(s.text||'');
  }
 }
 // Kapitel 8: Die zuvor gewählte Vertrauensrichtung verändert den Einstieg.
 if(chapter===8&&localIndex===0){
  if(noahBond>=adrianBond+9){
   sceneText='Du verlässt das Archiv mit dem Sprachchip in deiner Tasche. Die Straße ist beinahe leer. Auf der gegenüberliegenden Seite steht ein Mann unter dem Vordach eines geschlossenen Geschäfts. Als du ihn ansiehst, hebt er kurz die Hand – nicht zum Gruß, eher wie jemand, der dich wiedererkennt.\n\nNoah ruft an, noch bevor du dein Handy wegstecken kannst. „Bleib bitte dort. Ich bin in der Nähe und weiß, wer Zeuge C ist.“ Fast gleichzeitig erscheint Adrians Name auf dem Display. Du kannst nicht beide anrufen.\n\n'+(s.text||'');
  }else if(adrianBond>=noahBond+9){
   sceneText='Du verlässt das Archiv mit dem Sprachchip in deiner Tasche. Die Straße ist beinahe leer. Auf der gegenüberliegenden Seite steht ein Mann unter dem Vordach eines geschlossenen Geschäfts. Als du ihn ansiehst, hebt er kurz die Hand – nicht zum Gruß, eher wie jemand, der dich wiedererkennt.\n\nAdrian ruft an. „Geh nicht weiter. Ich habe herausgefunden, wer Zeuge C ist – aber ich erkläre es dir nicht am Telefon.“ Noah schreibt fast gleichzeitig: „Bitte triff mich. Ich muss dir etwas zeigen.“ Du kannst nicht beide Wege gleichzeitig gehen.\n\n'+(s.text||'');
  }else{
   sceneText='Du verlässt das Archiv mit dem Sprachchip in deiner Tasche. Die Straße ist beinahe leer. Auf der gegenüberliegenden Seite steht ein Mann unter dem Vordach eines geschlossenen Geschäfts. Als du ihn ansiehst, hebt er kurz die Hand – nicht zum Gruß, eher wie jemand, der dich wiedererkennt.\n\nDein Handy vibriert. Noah: „Bitte geh nicht nach Hause. Ich muss dir etwas zeigen.“ Gleichzeitig erscheint Adrians Name auf dem Display. Du kannst nicht beide anrufen.\n\n'+(s.text||'');
  }
 }
 // Kapitel 9: Die Beziehung beeinflusst, wie Adrian Vivi empfängt.
 if(chapter===9&&localIndex===0&&noahBond>=adrianBond+9){
  sceneText='Der Regen hat nachgelassen, aber die Stadt glänzt noch immer schwarz auf den Straßen. Du stehst vor Adrians Tür. Noahs letzte Nachricht leuchtet auf deinem Display: „Wenn du mit Adrian sprichst, frag ihn nach der Nacht im Krankenhaus. Er wird dir nicht alles freiwillig erzählen.“\n\nDu atmest tief durch und klopfst. Adrian öffnet beinahe sofort. Sein Blick fällt auf dein Handy. „Noah“, sagt er leise. Es ist keine Frage. Seit Elias’ Aufnahme geht dir ein Satz nicht aus dem Kopf: Adrian muss dir endlich erklären, warum er dich gesucht hat.\n\n'+(s.text||'');
 }
 // Kapitel 10 reagiert auf die bis hierhin aufgebaute Beziehung.
 if(chapter===10&&localIndex===0){
  if(noahBond>=adrianBond+9){
   sceneText='Der Morgen fühlt sich an, als hätte die Nacht nie aufgehört. Auf deinem Display steht noch immer die Nummer von Maren Voss. Noah wartet bereits an der Tür. „Ich habe die Klinik überprüft“, sagt er. „Der Nordflügel ist offen – und ich lasse dich diesmal nicht allein hineingehen.“ Adrian steht am Fenster. Er widerspricht nicht, aber sein Blick verrät, wie schwer ihm Noahs Nähe fällt.\n\n„Wenn wir zu ihr gehen, gibt es kein Zurück“, sagt Adrian. „Es gab schon lange kein Zurück mehr.“ Du steckst den Schlüssel aus dem schwarzen Umschlag ein. Heute müssen alle Teile der Wahrheit zusammenkommen.\n\n'+(s.text||'');
  }else if(adrianBond>=noahBond+9){
   sceneText='Der Morgen fühlt sich an, als hätte die Nacht nie aufgehört. Auf deinem Display steht noch immer die Nummer von Maren Voss. Adrian steht bereits neben dir, den Schlüssel aus dem schwarzen Umschlag in der Hand. „Ich gehe mit dir“, sagt er. „Diesmal ohne Ausreden.“ Noah hat eine Nachricht geschickt: „Ich weiß, wo Voss uns empfangen will. Alte Klinik, Nordflügel.“\n\nDu siehst Adrian an. „Wenn wir zu ihr gehen, gibt es kein Zurück.“ – „Ich weiß.“ Zum ersten Mal klingt seine Antwort nicht wie eine Warnung, sondern wie ein Versprechen, die Wahrheit mit dir auszuhalten.\n\n'+(s.text||'');
  }else{
   sceneText='Der Morgen fühlt sich an, als hätte die Nacht nie aufgehört. Auf deinem Display steht noch immer die Nummer von Maren Voss. Adrian steht am Fenster, bereits angezogen. Noah hat eine Nachricht geschickt: „Ich weiß, wo Voss uns empfangen will. Alte Klinik, Nordflügel.“\n\nDu entscheidest, dass heute keiner von beiden für dich sprechen wird. „Wir treffen uns dort. Aber die Fragen stelle ich.“ Adrian nickt. Noah antwortet nur: „Wir werden da sein.“ Du steckst den Schlüssel aus dem schwarzen Umschlag ein. Heute müssen alle Teile der Wahrheit zusammenkommen.\n\n'+(s.text||'');
  }
 }
 const normalizedText=String(sceneText).replace(/\\n/g,'\n');
 const narration=(transitionText?`<p class="choiceReaction">${safe(transitionText)}</p>`:'')+safe(normalizedText).replace(/\n/g,'<br><br>');
 const portrait=s.who==='adrian'?'assets/adrian-reference.jpg':s.who==='noah'?'assets/noah-reference.jpg':null;
 let speaker=portrait?`<div class="talkingStage" id="talkingStage"><img class="talkingPortrait" src="${portrait}" alt="${safe(s.speaker)}"><div class="talkingIdentity"><b>${safe(s.speaker)}</b><small>${s.who==='adrian'?'sieht dich direkt an':'sieht dich direkt an'}</small></div></div>`:(s.speaker?`<div class="speaker"><div><b>${safe(s.speaker)}</b><small>Eingehende Nachricht</small></div></div>`:'');
 let dialogue=s.line?`<div class="speechBubble ${s.who==='message'?'incoming':''}"><span class="speechLabel">${s.who==='adrian'?'ADRIAN':s.who==='noah'?'NOAH':'NACHRICHT'}</span><p>${safe(s.line)}</p>${portrait?`<button class="speakButton" id="speakLine" type="button">▶ Anhören</button><small class="voiceNote">NOVELIA-Stimme · ElevenLabs</small>`:''}</div>`:'';
 $('scene').innerHTML=`<div class="location">${safe(s.loc)}</div><p class="narration">${narration}</p>${speaker}${dialogue}`;
 const speakButton=$('speakLine');
 if(speakButton){speakButton.onclick=()=>speakCharacterLine(s.line,s.who);}
 $('choices').innerHTML=s.choices.map((c,i)=>`<button class="choice" data-choice="${i}"><span class="num">${String(i+1).padStart(2,'0')}</span><span>${safe(c[0])}</span></button>`).join('');
 $('choices').querySelectorAll('button').forEach(b=>b.onclick=()=>choose(Number(b.dataset.choice)));
 $('feedback').classList.add('hidden');$('choices').classList.remove('hidden');
 // After each scene change, position the first narration line just below the sticky header.
 requestAnimationFrame(()=>{const firstLine=$('scene').querySelector('.narration');if(firstLine)firstLine.scrollIntoView({behavior:'smooth',block:'start'});});
}
let elevenVoices=null;
let currentAudio=null;
let voiceRequest=0;
async function speakCharacterLine(line,who){
 const requestId=++voiceRequest;
 const stage=$('talkingStage'),button=$('speakLine');
 if(button){button.disabled=true;button.textContent=' Stimme wird vorbereitet …';}
 if(stage)stage.classList.remove('speaking');
 try{
  if(!elevenVoices){
   const list=await fetch('/.netlify/functions/eleven-voices',{cache:'no-store'});
   const data=await list.json();
   if(requestId!==voiceRequest)return;
   if(!list.ok)throw new Error(data.error||'Stimmen konnten nicht geladen werden.');
   elevenVoices=data.voices||[];
  }
  const wanted=who==='adrian'?'Adrian Vale - Novelia':'Noah Bennett - Novelia';
  let voice=elevenVoices.find(v=>v.name.toLowerCase()===wanted.toLowerCase());
  if(!voice) voice=elevenVoices.find(v=>v.name.toLowerCase().includes(who==='adrian'?'adrian vale':'noah bennet'));
  if(!voice)throw new Error(`Die gespeicherte Stimme „${wanted}“ wurde in deinem ElevenLabs-Konto nicht gefunden. Prüfe bitte, ob sie dort unter „Meine Stimmen“ gespeichert ist.`);
  const response=await fetch('/.netlify/functions/eleven-speech',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({text:String(line||''),voice_id:voice.id})});
  if(requestId!==voiceRequest)return;
  if(!response.ok){let err={};try{err=await response.json()}catch{}throw new Error(err.error||'Die Sprachausgabe ist fehlgeschlagen.');}
  const blob=await response.blob();
  if(requestId!==voiceRequest)return;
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
 const active=chapter===1?story:chapter===2?chapter2:chapter===3?chapter3:chapter===4?chapter4:chapter===5?chapter5:chapter===6?chapter6:chapter===7?chapter7:chapter===8?chapter8:chapter===9?chapter9:chapter===10?chapter10:chapter===11?chapter11:chapter12;
 const offset=chapter===1?0:chapter===2?story.length:chapter===3?story.length+chapter2.length:chapter===4?story.length+chapter2.length+chapter3.length:chapter===5?story.length+chapter2.length+chapter3.length+chapter4.length:chapter===6?story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length:chapter===7?story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length:chapter===8?story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length+chapter7.length:chapter===9?story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length+chapter7.length+chapter8.length:chapter===10?story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length+chapter7.length+chapter8.length+chapter9.length:chapter===11?story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length+chapter7.length+chapter8.length+chapter9.length+chapter10.length:story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length+chapter7.length+chapter8.length+chapter9.length+chapter10.length+chapter11.length;
 const s=active[index-offset];
 const choice=s.choices[n], key=choice[1];
 if(key==='c12_new'||key==='c12_free'||key==='c12_friends')finalChoice=key;
 if(key==='c12_adrian')finalChoice='c12_new';
 if(key==='c12_independent')finalChoice='c12_free';
 if(key==='c12_noah')finalChoice='c12_friends';
 if(key==='c12_finish'){finish();return;}
 if(key==='c12_restart'){start();return;}
 if(key==='c12_library'){save();updateLibraryStatus();show('library');return;}
 if(key==='c12_again'){transitionText='Du liest die letzte Nachricht deiner Mutter noch einmal.';render();return;}

 if(['question','bold','direct','defiant','truth','sharp'].includes(key))adrian++;
 if(['mother','careful','mother2','fate','listen'].includes(key))trust++;
 // Deine Antworten verändern die Nähe zu beiden Figuren – unabhängig vom allgemeinen Vertrauen.
 const bondChanges={question:[2,0],cool:[0,1],bold:[3,-1],protect:[1,0],careful:[0,2],direct:[2,-1],mother:[3,0],defiant:[1,-1],sharp:[1,0],mother2:[3,0],invite:[5,-1],truth:[3,0],fate:[3,0],doubt:[-3,1],noahcall:[-1,5],show:[-2,2],listen:[2,-1],envelope:[3,0],noah:[-2,3],alone:[-1,-1],date:[2,0],handwriting:[2,0],openalone:[0,1],hide:[-3,-1],building:[1,2],lie:[-2,-2],wholetruth:[-1,4],withmother:[0,5],decide:[0,3],vale:[1,0],callmother:[-1,-1],tomorrow:[1,0],c3_vivienne:[2,0],c3_noah:[-1,3],c3_space:[-1,-1],c3_past:[2,1],c3_noahtruth:[-1,4],c3_mother:[0,2],c3_want:[3,0],c3_trust:[1,1],c3_leave:[-2,1],c3_kiss:[6,-1],c3_boundary:[2,1],c3_challenge:[3,0],c3_call:[-1,1],c3_building:[2,1],c3_alone:[1,0],c3_adrian:[3,-1],c3_noahphoto:[-1,4],c3_save:[1,1],c4_noah:[-1,4],c4_adrian:[4,-1],c4_alone:[1,0],c4_place:[0,2],c4_handwriting:[2,0],c4_truth:[-1,4],c4_rewind:[1,1],c4_noahtruth:[-1,4],c4_pause:[0,1],c4_mara:[1,1],c4_mother:[2,0],c4_noahlie:[-2,3],c4_adrianpast:[3,-1],c4_memory:[1,1],c4_pendant:[1,0],c4_demand:[2,1],c4_secure:[0,3],c4_release:[-1,1],c5_noah:[-1,3],c5_independent:[1,1],c5_together:[0,3],c5_truth:[2,0],c5_adrian:[3,-1],c5_cautious:[1,1],c5_protect:[1,1],c5_signature:[3,-1],c5_who:[1,1],c5_noah_secret:[-1,4],c5_adrian_defend:[3,-1],c5_continue:[1,0],c5_friendship:[-1,3],c5_secret:[2,1],c5_distance:[-1,-1],c5_ask_adrian:[4,-1],c5_ask_noah:[-1,4],c5_missing_page:[1,1],c6_adrian:[4,-1],c6_noah:[-1,4],c6_alone:[1,1],c6_photo:[2,-1],c6_code:[1,0],c6_observed:[-2,-1],c6_recording:[2,0],c6_knock:[1,1],c6_card:[0,1],c6_meet_noah:[-1,4],c6_bring:[0,3],c6_hangup:[2,-2],c6_who:[2,0],c6_mother:[2,0],c6_want:[3,-1],c6_send_noah:[-1,3],c6_confront:[3,-1],c6_copy:[1,1],c7_adrian:[3,-1],c7_noah:[-1,3],c7_alone:[1,1],c7_rewind:[1,1],c7_name:[2,0],c7_search:[0,1],c7_letters:[1,1],c7_mara:[0,2],c7_memory:[2,0],c7_believe:[0,2],c7_why:[1,1],c7_archive:[1,0],c7_protocol:[2,1],c7_vpage:[1,0],c7_backup:[0,2],c7_call_adrian:[3,-1],c7_call_noah:[-1,3],c7_hide_chip:[1,1],c8_noah:[-1,4],c8_adrian:[4,-1],c8_shadow:[1,0],c8_why:[-1,3],c8_elias:[0,3],c8_hospital:[1,2],c8_room:[0,3],c8_photo_adrian:[3,-1],c8_key:[1,0],c8_play:[1,1],c8_noah_letter:[-1,3],c8_adrian_letter:[3,-1],c8_follow:[0,2],c8_exit:[1,1],c8_tell_adrian:[3,-1],c8_chance:[-1,3],c8_reject:[-1,-1],c8_find_elias:[1,0],c9_demand:[2,-1],c9_careful:[1,1],c9_distance:[-1,1],c9_why:[2,0],c9_truth:[1,1],c9_hand:[3,0],c9_kiss:[6,-1],c9_time:[1,1],c9_noah:[-1,3],c9_stay:[4,-1],c9_morning:[1,1],c9_love:[3,0],c9_together:[2,1],c9_alone:[1,0],c9_send:[-1,3],c9_promise:[2,1],c9_secret:[-1,-1],c9_plan:[-1,3],c10_together:[2,1],c10_noah:[-1,3],c10_alone:[1,0],c10_explain:[1,1],c10_mother:[2,0],c10_key:[1,0],c10_adrian:[3,-1],c10_name:[1,1],c10_noahtruth:[-1,3],c10_space:[-1,1],c10_hand:[3,0],c10_leave:[-2,0],c10_open:[1,0],c10_alive:[2,0],c10_decide:[1,2],c10_tower:[1,1],c10_data:[0,2],c10_police:[0,2],c11_adrian:[3,-1],c11_noah:[-1,3],c11_alone:[1,0],c11_listen:[1,1],c11_after:[3,-1],c11_elias:[-1,3],c11_forgive:[4,-1],c11_angry:[-2,0],c11_kiss:[5,-1],c11_exit:[1,1],c11_rescue:[0,3],c11_hug:[0,2],c11_private:[-1,3],c11_drive:[1,1],c11_confront:[2,-1],c11_publish:[0,2],c11_talk:[1,2],c12_together:[2,1],c12_publish:[0,2],c12_trap:[1,1],c12_truth:[2,-1],c12_evidence:[1,2],c12_speak:[2,0],c12_police:[0,2],c12_testify:[1,2],c12_leave:[-1,1],c12_adrian:[4,-1],c12_independent:[1,1],c12_noah:[-1,3],c12_new:[5,-1],c12_free:[1,1],c12_friends:[-1,3],c12_restart:[0,0],c12_library:[0,0],c12_again:[0,0]};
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
 c3_save:'Du machst einen Screenshot und sicherst das Original. Als du wieder aufblickst, ist eine neue Nachricht da: „Du hast bis morgen Mitternacht.“',
 c4_noah:'Noah antwortet nach wenigen Sekunden: „Ich komme. Aber versprich mir, dass du auf mich wartest.“',
 c4_adrian:'Adrian liest die Nachricht sofort. Seine Antwort kommt knapp: „Geh nicht hinein, bevor ich da bin.“',
 c4_alone:'Du steckst das Handy weg. Wenn dort Antworten liegen, willst du sie mit eigenen Augen sehen.',
 c4_place:'Noah blickt zur Hallendecke. „Hier haben unsere Mütter früher Unterlagen aufbewahrt. Ich dachte, der Ort wäre längst leer.“',
 c4_handwriting:'Noah betrachtet den Umschlag lange. „Vielleicht hat deine Mutter ihn für den Tag vorbereitet, an dem du zurückkommst.“',
 c4_truth:'Er senkt den Blick. „Ich wollte dich schützen. Aber ich weiß inzwischen, dass Schweigen alles schlimmer gemacht hat.“',
 c4_rewind:'Die Aufnahme knistert. Diesmal hörst du am Ende einen Satz, der vorher kaum zu verstehen war: „Sie darf den Schlüssel niemals bekommen.“',
 c4_noahtruth:'Noah schluckt. „Du warst als Kind hier. Ich weiß nicht, was du gesehen hast. Aber Adrian weiß es.“',
 c4_pause:'Du schließt kurz die Augen. Als du sie wieder öffnest, steht die Aufnahme still – doch jemand hat die Tür geöffnet.',
 c4_mara:'Die Frau sieht dich lange an. „Mara Seidel. Ich habe mit deiner Mutter gearbeitet. Und ich hätte früher zu dir kommen müssen.“',
 c4_mother:'Mara atmet zittrig aus. „Sie wollte etwas aufdecken. Jemand hat dafür gesorgt, dass sie es nicht mehr konnte.“',
 c4_noahlie:'Noah weicht deinem Blick aus. „Ich kannte ihren Namen. Ich wusste nicht, dass sie heute hier auftauchen würde.“',
 c4_adrianpast:'Mara nickt langsam. „Er hat dich nach Hause gebracht. Aber er hat deiner Mutter versprochen, dir nie zu erzählen, warum.“',
 c4_memory:'„Du hast eine Person gesehen, die nicht dort sein durfte“, sagt Mara. „Und du hast ihren Namen immer wieder gesagt.“',
 c4_pendant:'Der Anhänger ist kalt in deiner Hand. Auf der Rückseite ist ein winziger Buchstabe eingeritzt: V.',
 c4_demand:'Mara nickt. „Dann fangen wir mit dem Namen an, den deine Mutter aus allen Akten entfernen ließ.“',
 c4_secure:'Noah nimmt die Mappe vorsichtig an sich. „Ich sichere alles. Diesmal verschwindet nichts.“',
 c4_release:'Mara geht zur Tür. „Du wirst mich wiedersehen, Vivi. Und dann erzähle ich dir, warum ich die Tür abgeschlossen habe.“',
 c5_noah:'Noah hält deinem Blick stand. „Das ist fair. Ich werde dir nichts mehr verschweigen – auch wenn du mich danach hasst.“',
 c5_independent:'Du gehst als Erste auf die Tür zu. Niemand wird dir heute sagen, was du zu glauben hast.',
 c5_together:'Noah nickt. „Ich komme mit. Aber wenn du Antworten willst, müssen wir alle aufhören, uns gegenseitig zu schützen.“',
 c5_truth:'Vivienne schließt die Tür. „Dann hör zu. Und unterbrich mich, wenn du etwas nicht verstehst.“',
 c5_adrian:'Viviennes Blick wird hart. „Adrian hat unterschrieben, weil er dachte, er könnte damit jemanden retten.“',
 c5_cautious:'„Das ist mehr, als ich erwartet habe“, sagt Vivienne. „Vielleicht ist Vorsicht heute deine beste Entscheidung.“',
 c5_protect:'„Vor einem Mann, der glaubte, Menschen seien nur Figuren auf einem Brett“, antwortet Vivienne.',
 c5_signature:'„Adrian war jung. Sein Vater hatte ihn unter Druck gesetzt. Aber die Unterschrift war trotzdem seine Entscheidung.“',
 c5_who:'Vivienne sieht kurz zu Noah. „Dich. Deine Mutter wollte, dass du eine Wahl hast, bevor jemand sie dir abnimmt.“',
 c5_noah_secret:'Noah senkt den Blick. „Ich sollte dich beobachten und im Notfall warnen. Ich habe nicht damit gerechnet, dass du mir wichtig wirst.“',
 c5_adrian_defend:'„Weil er dich anlügt“, sagt Adrian. „Und weil ich nicht länger zusehen werde, wie er sich als dein Beschützer ausgibt.“',
 c5_continue:'Vivienne öffnet eine Schublade. „Dann muss ich dir erzählen, was in jener Nacht wirklich geschehen ist.“',
 c5_friendship:'„Am Anfang war es ein Auftrag“, sagt Noah. „Aber alles danach war echt. Das kann ich dir nicht beweisen. Nur sagen.“',
 c5_secret:'„Deine Mutter hat etwas gesehen, das nie hätte dokumentiert werden dürfen“, sagt Noah. „Und du warst dabei.“',
 c5_distance:'Du gehst zum Fenster. Hinter dir sagt niemand etwas. Zum ersten Mal scheinen alle zu verstehen, dass du entscheiden musst.',
 c5_ask_adrian:'Adrian schließt die Augen. „Ich war dort. Aber ich war nicht derjenige, der dich aus dem Haus getragen hat.“',
 c5_ask_noah:'Noah wird blass. „Ich weiß, wer es war. Aber wenn ich dir den Namen sage, gibt es kein Zurück.“',
 c5_missing_page:'Vivienne nimmt einen Schlüssel aus ihrer Tasche. „Die fehlende Seite liegt nicht in dieser Mappe. Sie ist dort, wo deine Mutter sie versteckt hat.“',
 c6_adrian:'Du folgst Adrian. Er wartet, bis du selbst durch die Tür gehst. Zum ersten Mal drängt er dich zu nichts.',
 c6_noah:'Du wählst Noahs Nummer. Er nimmt sofort ab: „Ich bin unterwegs. Diesmal bekommst du alles.“',
 c6_alone:'Du gehst, ohne dich umzudrehen. Die Stadt ist laut, aber in deinem Kopf wird es zum ersten Mal still.',
 c6_photo:'Adrian sieht auf das Bild. „Deine Mutter hat es mir gegeben. Sie wollte, dass ich dich erkenne, falls du jemals zurückkommst.“',
 c6_code:'„Der Zeitpunkt der Nachricht“, sagt Adrian. „01:43. Ich habe ihn nie vergessen.“',
 c6_observed:'„Nicht dich“, sagt er. „Die Gefahr um dich herum. Aber ich weiß, dass das für dich keinen Unterschied macht.“',
 c6_recording:'Adrian schaut auf den schwarzen Bildschirm. „Weil ich Angst hatte, dass sie mir darin sagt, dass ich dich nicht hätte suchen dürfen.“',
 c6_knock:'Drei Schläge. Eine Pause. Dann ein vierter, kaum hörbarer Ton – wie ein Schlüssel, der ins Schloss fällt.',
 c6_card:'Du steckst die Karte ein. Adrian widerspricht nicht. „Vielleicht ist es besser, wenn du sie selbst aufbewahrst.“',
 c6_meet_noah:'Noah nennt dir einen Ort am Kanal. „Komm allein, wenn du kannst. Ich will nicht, dass Adrian wieder entscheidet, was du hören darfst.“',
 c6_bring:'„Ich bringe es dir“, sagt Noah. „Und ich werde nicht versuchen, dich zu überreden.“',
 c6_hangup:'Du beendest das Gespräch. Adrian sagt nichts. Doch sein Blick verrät, dass er weiß, wie viel Vertrauen er gerade verloren hat.',
 c6_who:'„Menschen, die glauben, dass Projekt Morgen ihnen gehört“, antwortet Adrian. „Und die dich für den letzten Schlüssel halten.“',
 c6_mother:'„Sie ist nicht einfach verschwunden“, sagt er. „Sie hat sich versteckt. Zumindest glaube ich das.“',
 c6_want:'Adrian kommt einen Schritt näher, bleibt aber stehen. „Eine Chance, dir die Wahrheit zu sagen, bevor du mich endgültig verurteilst.“',
 c6_send_noah:'Du schickst die Datei. Noah antwortet sofort: „Lösch sie nicht. Ich kenne diesen Vermerk.“',
 c6_confront:'Adrian liest die Zeile erneut. „Zeuge A bin ich. Zeuge N ist Noah. Aber Subjekt V … das bist du.“',
 c6_copy:'Du sicherst die Datei an zwei Orten. Zum ersten Mal hast du etwas in der Hand, das keiner von ihnen dir wegnehmen kann.',
 c7_adrian:'Adrian antwortet sofort: „Ich komme. Und Vivi – fasse nichts an, bevor ich da bin.“',
 c7_noah:'Noah schickt nur: „Bleib dort. Ich weiß, was dieses Studio ist.“',
 c7_alone:'Du schaltest das Handy stumm. Wenn deine Mutter dir eine Spur hinterlassen hat, wirst du sie selbst lesen.',
 c7_rewind:'Du hörst das Band erneut. Im Hintergrund schlägt eine Uhr dreimal – danach fällt eine Tür ins Schloss.',
 c7_name:'Du notierst die Stelle. Genau dort bricht das Band ab. Jemand hat den Namen herausgeschnitten.',
 c7_search:'Hinter dem Tonbandgerät findest du eine Schublade mit einer Kinderzeichnung und einem Schlüsselanhänger.',
 c7_letters:'A und N. Adrian und Noah. Aber das dritte Kürzel auf dem Protokoll ist ein C.',
 c7_mara:'Mara bittet dich, niemandem von der Zeichnung zu erzählen. „Ich komme zum Archiv. Warte auf mich.“',
 c7_memory:'Ein Bild blitzt auf: rotes Licht, eine Hand an deiner Schulter und eine Stimme, die sagt: „Du darfst jetzt wählen.“',
 c7_believe:'Mara verspricht, dir nichts mehr zu verschweigen. Ob du ihr glaubst, wird sich erst zeigen.',
 c7_why:'„Ich wollte verhindern, dass jemand die Beweise vernichtet“, sagt Mara. „Ich wusste nicht, dass du noch drinnen warst.“',
 c7_archive:'Du steckst die Zeichnung ein und fährst los. Die rote Tür wartet seit Jahren auf dich.',
 c7_protocol:'Die Seiten beschreiben ein Schutzabkommen – aber die letzte Unterschrift wurde nachträglich hinzugefügt.',
 c7_vpage:'Auf deiner Seite steht nur ein Satz: „Sie muss selbst entscheiden, wem sie die Tür öffnet.“',
 c7_backup:'Du fotografierst alles und schickst den Standort an eine Person, der du zumindest teilweise vertraust.',
 c7_call_adrian:'Adrian schweigt lange. „Zeuge C ist die Person, die deine Mutter damals aus dem Archiv geholt hat.“',
 c7_call_noah:'Noah schreibt zurück: „Ich kenne den Namen. Aber ich glaube nicht, dass du bereit bist, ihn zu hören.“',
 c7_hide_chip:'Du steckst den Chip ein. Als du dich umdrehst, steht die Tür des Archivs einen Spalt offen.',
 c8_noah:'Noah schickt dir den Standort. „Komm allein, wenn du kannst. Es geht um Elias.“',
 c8_adrian:'Adrian nimmt sofort ab. „Vivi, egal was Noah dir erzählt – hör dir erst meine Seite an.“',
 c8_shadow:'Du gehst über die Straße. Als du das Vordach erreichst, ist der Mann verschwunden. Auf dem Boden liegt ein Schlüsselanhänger mit der Nummer 014.',
 c8_why:'Noah sieht auf das Foto. „Weil Elias damals etwas getan hat, das uns alle schützen sollte. Und ich hatte Angst, dass du mich dafür verantwortlich machst.“',
 c8_elias:'„Ich weiß es nicht“, sagt Noah. „Aber dieses Foto und der Schlüssel sind die einzige Spur, die geblieben ist.“',
 c8_hospital:'Noah erzählt, dass deine Mutter in jener Nacht im Krankenhaus war – nicht als Patientin, sondern um jemanden herauszuholen.',
 c8_room:'Noah nickt. „Ich bringe dich hin. Aber wenn wir die Tür öffnen, gibt es kein Zurück.“',
 c8_photo_adrian:'Adrian antwortet nur: „Woher hast du das?“ Dann ruft er an. Seine Stimme klingt angespannt.',
 c8_key:'Auf dem Schlüssel ist eine winzige Gravur: 014. Du erinnerst dich an die drei Schläge auf dem Tonband.',
 c8_play:'Die Aufnahme beginnt mit einem Atemzug. Dann hörst du Elias: „Vivi, du hast mich damals gerettet.“',
 c8_noah_letter:'Noah liest den Brief zweimal. „Deine Mutter wusste, dass du irgendwann selbst entscheiden musst, wem du glaubst.“',
 c8_adrian_letter:'Adrian liest den Satz und schließt die Augen. „Sie hat das auch zu mir gesagt. Ich habe nicht auf sie gehört.“',
 c8_follow:'Noah läuft los. Am Ende des Ganges fällt eine Tür zu – doch dahinter hörst du jemanden deinen Namen sagen.',
 c8_exit:'Du findest einen Seitengang. Draußen ist es dunkel geworden, und auf deinem Handy wartet eine neue Nachricht.',
 c8_tell_adrian:'Adrian sagt nur: „Bleib bei Noah. Ich komme.“ Zum ersten Mal klingt es nicht wie ein Befehl, sondern wie Angst.',
 c8_chance:'Noah nickt. „Ich werde dir zeigen, dass ich mehr bin als der Auftrag, mit dem alles angefangen hat.“',
 c8_reject:'Noah nimmt es hin. „Ich verstehe. Aber Elias ist noch da draußen. Bitte vergiss das nicht.“',
 c8_find_elias:'Du steckst den Schlüssel ein. Wenn Elias die Wahrheit kennt, wirst du ihn finden – mit oder ohne Noah.',
 c9_demand:'„Weil ich Angst hatte, dich wieder zu verlieren“, sagt Adrian. „Und weil ich nicht wusste, ob du mich überhaupt sehen wolltest.“',
 c9_careful:'Adrian senkt den Blick. „Ich habe dir nicht alles gesagt. Aber ich werde dich nicht noch einmal anlügen.“',
 c9_distance:'Er lässt dir den Raum. Zum ersten Mal wirkt er nicht unnahbar, sondern unsicher.',
 c9_why:'„Weil deine Mutter mich darum gebeten hat. Und weil ich dachte, ich würde dir schaden, wenn ich auftauche.“',
 c9_truth:'„Du hast recht“, sagt er. „Ich habe aus Angst entschieden, was du wissen darfst. Das war nicht fair.“',
 c9_hand:'Seine Finger schließen sich vorsichtig um deine. „Ich habe gehofft, dass du irgendwann selbst nach mir greifst.“',
 c9_kiss:'Adrian erwidert deinen Kuss erst zurückhaltend, dann mit einer lange unterdrückten Intensität. Er wartet auf dein Zeichen, bevor er dir näherkommt.',
 c9_time:'Er nickt sofort. „Du bestimmst das Tempo. Ich will nicht, dass du dich zu irgendetwas gedrängt fühlst.“',
 c9_noah:'Sein Kiefer spannt sich an. „Noah war damals näher an Elias, als er dir erzählt hat.“',
 c9_stay:'Ihr bleibt zusammen. Als die Nacht still wird, ist zwischen euch etwas entstanden, das sich nicht mehr einfach leugnen lässt.',
 c9_morning:'Ihr zieht euch an und redet bis weit nach Mitternacht. Die Nähe bleibt – ebenso wie die offenen Fragen.',
 c9_love:'Adrian sieht dich lange an. „Ich weiß nicht, ob ich das Wort verdient habe. Aber ja. Ich liebe dich.“',
 c9_together:'„Dann gehen wir zusammen“, sagt Adrian. „Aber diesmal entscheidest du, was wir mit der Wahrheit machen.“',
 c9_alone:'Er widerspricht nicht. Doch seine Sorge steht ihm ins Gesicht geschrieben.',
 c9_send:'Noah antwortet fast sofort: „Voss? Vivi, versprich mir, dass du nicht allein hingehst.“',
 c9_promise:'Adrian atmet hörbar aus. „Danke. Ich werde dir alles sagen, was ich weiß.“',
 c9_secret:'Du steckst das Handy weg. Adrian bemerkt deinen Blick, fragt aber nicht nach.',
 c9_plan:'Noah sagt nur: „Ich komme. Egal, was Adrian dazu sagt.“',
 c10_together:'Adrian nickt. „Diesmal keine Alleingänge.“ Noah wirkt erleichtert, bleibt aber wachsam.',
 c10_noah:'Noah hört dir zu. „Es gibt etwas, das ich dir vor Adrian sagen muss.“',
 c10_alone:'Du entscheidest, dass du die Wahrheit selbst hören willst. Niemand soll für dich sprechen.',
 c10_explain:'Voss verschränkt die Hände. „Dann hör zu. Und unterbrich mich, wenn etwas nicht stimmt.“',
 c10_mother:'Voss schaut auf das Heft. „Deine Mutter wollte vor allem, dass du eine Wahl hast.“',
 c10_key:'Das Schloss klickt. Voss wird blass, als sie das Fach erkennt.',
 c10_adrian:'Adrian hält deinem Blick stand. „Ich werde dir antworten. Auch wenn es mich alles kostet.“',
 c10_name:'„Viktor Vale“, sagt Voss. Adrian erstarrt.',
 c10_noahtruth:'Noah senkt den Blick. „Ich wusste, dass sein Vater darin verwickelt war. Nicht alles.“',
 c10_space:'Adrian nickt. „Ich gebe dir den Raum. Aber ich laufe nicht mehr vor der Wahrheit weg.“',
 c10_hand:'Er nimmt deine Hand, ohne sie festzuhalten. „Du darfst wütend sein.“',
 c10_leave:'Du gehst einen Schritt zurück. Adrian lässt dich gehen.',
 c10_open:'Der Schlüssel dreht sich. Hinter der Tür liegt ein Umschlag mit der Aufschrift 01:43.',
 c10_alive:'Voss antwortet nicht sofort. „Ich weiß nicht, ob sie noch lebt. Aber ich weiß, was sie dir hinterlassen hat.“',
 c10_decide:'Zum ersten Mal beraten alle drei mit dir, statt über dich zu entscheiden.',
 c10_tower:'Adrian nimmt den Datenträger. „Dann fahren wir zum Sendeturm.“',
 c10_data:'Noah kopiert die Dateien. „Wenn uns jemand aufhält, bleibt wenigstens eine Kopie.“',
 c10_police:'Voss widersetzt sich nicht. Doch ihr Blick bleibt auf dem Umschlag hängen.',
 c11_adrian:'Adrian geht neben dir. „Du musst das nicht allein tragen.“',
 c11_noah:'Noah bleibt dicht bei dir. „Ich schulde Elias und dir noch eine Wahrheit.“',
 c11_alone:'Beide bleiben zurück. Du gehst selbst in den Turm.',
 c11_listen:'Du hörst jede Sekunde. Die Stimme deiner Mutter klingt nah und doch unendlich weit entfernt.',
 c11_after:'Adrian atmet schwer aus. „Danach habe ich dich gesucht. Und jeden Tag gehofft, dass du sicher bist.“',
 c11_elias:'Noah schluckt. „Elias hat damals den Datenträger versteckt. Ich dachte, ich hätte ihn verloren.“',
 c11_forgive:'Adrian schließt kurz die Augen. „Danke. Aber du musst mir nicht vergeben, nur damit es leichter wird.“',
 c11_angry:'„Das darfst du sein“, sagt Adrian. „Ich hätte dir die Wahrheit früher sagen müssen.“',
 c11_kiss:'Er erwidert deinen Kuss, während der Sturm gegen die Fenster schlägt. Für einen Moment gibt es nur euch.',
 c11_exit:'Adrian nimmt deine Hand und führt dich zum Ausgang. Diesmal geht er nicht voraus.',
 c11_rescue:'Du läufst zu Noah. Gemeinsam bringt ihr Elias in Sicherheit.',
 c11_hug:'Elias wirkt überrascht, dann erwidert er deine Umarmung. „Du bist wirklich zurück“, flüstert er.',
 c11_private:'Noah nickt Elias zu. „Wir haben viel nachzuholen.“',
 c11_drive:'Die Dateien öffnen sich. Zwischen den Akten liegt ein Video deiner Mutter.',
 c11_confront:'„Ich werde mich nicht länger verstecken“, sagst du. Adrian stellt sich an deine Seite.',
 c11_publish:'Noah nickt. „Dann sorgen wir dafür, dass niemand die Beweise verschwinden lassen kann.“',
 c11_talk:'Adrian und Noah sehen sich an. Zum ersten Mal streiten sie nicht darum, wer dich beschützt.',
 c12_together:'Adrian und Noah bestehen darauf, dich zu begleiten. Diesmal lässt du sie – unter deinen Bedingungen.',
 c12_publish:'Du drückst auf Senden. Die Wahrheit verlässt den Raum und gehört nicht länger nur euch.',
 c12_trap:'Du nennst einen anderen Treffpunkt. Diesmal bestimmst du die Regeln.',
 c12_truth:'Viktor weicht deinem Blick aus. „Du weißt nicht, was damals wirklich passiert ist.“',
 c12_evidence:'Du lässt ihn reden, während Elias die Aufnahme sichert.',
 c12_speak:'Adrian tritt zurück. Du brauchst niemanden, der für dich antwortet.',
 c12_police:'Du übergibst Viktor den Ermittlern. Die Beweise sprechen für sich.',
 c12_testify:'Viktor muss sich öffentlich erklären. Seine Version der Geschichte hält dem Material nicht stand.',
 c12_leave:'Du gehst, ohne ihm eine weitere Minute deiner Zeit zu schenken.',
 c12_adrian:'Adrian lächelt vorsichtig. „Dann fangen wir langsam an. Ohne Geheimnisse.“',
 c12_independent:'Du entscheidest dich für dich selbst. Zum ersten Mal fühlt sich das nicht wie Flucht an.',
 c12_noah:'Noah nickt. „Ich werde da sein. Nicht als Beschützer – als Freund.“',
 c12_new:'Adrian küsst dich sanft. Diesmal gibt es keine Geheimnisse zwischen euch.',
 c12_free:'Du gehst deinen eigenen Weg. Die Zukunft gehört dir.',
 c12_friends:'Noah und Elias sehen dich an. Zum ersten Mal wirkt ein gemeinsamer Morgen möglich.',
 envelope:'Adrian legt den Umschlag vor dich. „Dann sollst du selbst entscheiden, was du davon hältst.“',
 noah:'Adrian presst die Lippen zusammen. „Noah war schon immer gut darin, nur die Hälfte zu erzählen.“',
 alone:'Adrian hebt beschwichtigend die Hände und geht zur Tür. „Ich lasse dich entscheiden, wann du Antworten willst.“',
 date:'Adrian betrachtet das Datum lange. „Es ist der Tag, an dem deine Mutter die Klinik verlassen wollte.“',
 handwriting:'„Weil ich sie oft genug gesehen habe“, sagt Adrian. „Und weil ich damals dabei war, als sie den Umschlag beschriftet hat.“',
 openalone:'Du wartest, bis Adrian den Raum verlassen hat. Erst dann öffnest du den Umschlag.',
 hide:'Noah schweigt einen Moment. „Weil ich nicht wusste, ob du mir danach noch zuhören würdest.“',
 building:'„Dort wurden die ersten Unterlagen zu Projekt Morgen aufbewahrt“, sagt Adrian. „Und dort ist etwas passiert, das wir nie hätten zulassen dürfen.“',
 lie:'Adrian sieht dich lange an. „Vielleicht haben wir beide gelogen. Aber nicht aus denselben Gründen.“',
 wholetruth:'Noah atmet tief durch. „Dann erzähle ich dir, was ich weiß. Auch wenn du mich danach hasst.“',
 withmother:'„Deine Mutter hat uns beide dorthin gebracht“, sagt Noah. „Sie wollte, dass wir etwas für sie aufbewahren.“',
 decide:'„Das solltest du auch“, sagt Noah. „Ich will nicht für dich entscheiden. Ich will nur, dass du die ganze Wahrheit kennst.“',
 vale:'Adrian sieht auf den Namen. „Vivienne Vale war meine Mutter. Aber das ist nicht die ganze Geschichte.“',
 callmother:'Du wählst die alte Nummer deiner Mutter. Es klingelt einmal – dann hörst du eine gespeicherte Nachricht.',
 tomorrow:'Adrian nickt. „Morgen. Aber diesmal ohne weitere Ausreden.“'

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
function save(){localStorage.setItem('novelia-progress',JSON.stringify({chapter,index,trust,adrian,adrianBond,noahBond,finalChoice}));}
function finish(){
 const endTitles={
  1:'Eine Tür. <i>Zwei Geheimnisse.</i>',
  2:'Ein Foto. <i>Eine neue Lüge.</i>',
  3:'Eine Nacht. <i>Eine neue Wahrheit.</i>',
  4:'Ein Name. <i>Eine Erinnerung.</i>',
  5:'Ein Auftrag. <i>Ein Verrat.</i>',
  6:'Nähe ist gefährlich. <i>Wahrheit auch.</i>',
  7:'Die Vergangenheit spricht. <i>Du hörst zu.</i>',
  8:'Ein Verrat. <i>Drei offene Fragen.</i>',
  9:'Was bleibt, <i>wenn die Wahrheit kommt?</i>',
  10:'Die Wahrheit hat <i>einen Namen.</i>',
  11:'01:43. <i>Die letzte Aufnahme.</i>',
  12:'Ein Ende. <i>Ein neuer Anfang.</i>'
 };
 $('endEyebrow').textContent=`KAPITEL ${chapter} · ENDE`;
 $('endTitle').innerHTML=endTitles[chapter]||'Ein Kapitel. <i>Ein neuer Schritt.</i>';
 $('nextChapter').classList.toggle('hidden',chapter>=12);
 $('nextChapter').textContent=`Kapitel ${chapter+1} beginnen`;
 let ending='';
 if(chapter===12&&finalChoice==='c12_new'){
  $('endTitle').innerHTML='Adrian. <i>Ein neuer Anfang.</i>';
  ending='Einige Wochen sind vergangen. Die Ermittlungen laufen, Elias beginnt sein Leben zurückzuholen. Adrian wartet auf dich – ohne Forderungen und ohne alte Versprechen. „Wenn wir etwas Neues beginnen, dann nur, weil wir beide es wollen.“ Du nimmst seine Hand. Zum ersten Mal fühlt sich Nähe nicht wie ein Risiko an, sondern wie eine Entscheidung.';
 }else if(chapter===12&&finalChoice==='c12_friends'){
  $('endTitle').innerHTML='Noah. <i>Ein gemeinsamer Morgen.</i>';
  ending='Einige Wochen sind vergangen. Die Ermittlungen laufen, Elias beginnt sein Leben zurückzuholen. Noah ist oft bei ihm – und auch bei dir. „Kein großes Versprechen“, sagt er. „Nur ein Anfang. Wenn du möchtest.“ Du lächelst. Zum ersten Mal darf etwas Schönes entstehen, ohne dass ein Geheimnis dahinterliegt.';
 }else if(chapter===12&&finalChoice==='c12_free'){
  $('endTitle').innerHTML='Vivi. <i>Dein eigener Weg.</i>';
  ending='Einige Wochen sind vergangen. Die Ermittlungen laufen, Elias beginnt sein Leben zurückzuholen. Du nimmst dir Zeit für dich und liest die Briefe deiner Mutter in deinem eigenen Tempo. Adrian und Noah respektieren deinen Abstand. Du weißt noch nicht, wohin dein Weg führt – aber diesmal entscheidest du selbst.';
 }else if(noahBond>=50) ending='Noah ist dir nähergekommen. Zwischen euch ist Vertrauen gewachsen – auch wenn nicht jede Frage zwischen euch geklärt ist.';
 else if(adrianBond>=50) ending='Adrian hat dich näher an sich herangelassen. Zwischen euch liegt etwas, das stärker wird, obwohl längst nicht alle Geheimnisse ausgesprochen sind.';
 else if(noahBond>adrianBond) ending='Du hast Noahs Seite aufmerksam wahrgenommen. Seine Offenheit bedeutet dir etwas, auch wenn du noch nicht weißt, wie weit du ihm vertrauen kannst.';
 else if(adrianBond>noahBond) ending='Du hast Adrian herausgefordert und zugleich hinter seine Fassade geblickt. Doch Nähe bedeutet nicht automatisch Vertrauen.';
 else ending='Du hast dir deinen eigenen Blick auf die Ereignisse bewahrt. Noch ist offen, wem du am Ende dein Vertrauen schenkst.';
 $('endingText').textContent=ending;
 show('end');save();
}
function start(){chapter=1;index=0;trust=0;adrian=0;adrianBond=35;noahBond=35;finalChoice='';transitionText='';save();render();show('reader')}
function startChapter2(){chapter=2;index=story.length;transitionText='';save();render();show('reader')}
function startChapter3(){chapter=3;index=story.length+chapter2.length;transitionText='';save();render();show('reader')}function startChapter4(){chapter=4;index=story.length+chapter2.length+chapter3.length;transitionText='';save();render();show('reader')}function startChapter5(){chapter=5;index=story.length+chapter2.length+chapter3.length+chapter4.length;transitionText='';save();render();show('reader')}function startChapter6(){chapter=6;index=story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length;transitionText='';save();render();show('reader')}function startChapter7(){chapter=7;index=story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length;transitionText='';save();render();show('reader')}function startChapter8(){chapter=8;index=story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length+chapter7.length;transitionText='';save();render();show('reader')}
function startChapter9(){chapter=9;index=story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length+chapter7.length+chapter8.length;transitionText='';save();render();show('reader')}
function startChapter10(){chapter=10;index=story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length+chapter7.length+chapter8.length+chapter9.length;transitionText='';save();render();show('reader')}
function startChapter11(){chapter=11;index=story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length+chapter7.length+chapter8.length+chapter9.length+chapter10.length;transitionText='';save();render();show('reader')}
function startChapter12(){chapter=12;index=story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length+chapter7.length+chapter8.length+chapter9.length+chapter10.length+chapter11.length;transitionText='';save();render();show('reader')}
$('begin').onclick=start;$('nextChapter').onclick=()=>{if(chapter===1)startChapter2();else if(chapter===2)startChapter3();else if(chapter===3)startChapter4();else if(chapter===4)startChapter5();else if(chapter===5)startChapter6();else if(chapter===6)startChapter7();else if(chapter===7)startChapter8();else if(chapter===8)startChapter9();else if(chapter===9)startChapter10();else if(chapter===10)startChapter11();else if(chapter===11)startChapter12();};$('continue').onclick=()=>{
 if(restoreSavedProgress()){render();show('reader');}
 else start();
};
$('backHome').onclick=()=>show('home');$('backHomeReader').onclick=()=>show('intro');$('restart').onclick=start;$('homeEnd').onclick=()=>show('home');
$('profileOpen').onclick=()=>{updateProfile();show('profile')};$('navProfile').onclick=()=>{updateProfile();show('profile')};
$('saveProfile').onclick=()=>{profile={name:$('playerName').value.trim()||'Alex',hair:$('hair').value,eyes:$('eyes').value,style:$('style').value};localStorage.setItem('novelia-profile',JSON.stringify(profile));updateProfile();alert('Deine Figur wurde auf diesem Gerät gespeichert.');};
$('profileDone').onclick=()=>show('home');
function updateLibraryStatus(){
 const p=readSavedProgress();
 const total=story.length+chapter2.length+chapter3.length+chapter4.length+chapter5.length+chapter6.length+chapter7.length+chapter8.length+chapter9.length+chapter10.length+chapter11.length+chapter12.length;
 const hasProgress=!!p;
 const currentChapter=p?.chapter||1;
 const currentIndex=Number.isFinite(p?.index)?p.index:0;
 const percent=hasProgress?Math.max(0,Math.min(100,Math.round(((currentIndex+1)/total)*100))):0;
 const chapterName=currentChapter===12?'Kapitel 12 · Die letzte Nachricht':currentChapter===11?'Kapitel 11 · 01:43':currentChapter===10?'Kapitel 10 · Die Wahrheit hat einen Namen':currentChapter===9?'Kapitel 9 · Was von uns bleibt':currentChapter===8?'Kapitel 8 · Der Verrat':currentChapter===7?'Kapitel 7 · Projekt Morgen':currentChapter===6?'Kapitel 6 · Zwischen Lüge und Verlangen':currentChapter===5?'Kapitel 5 · Das Vermächtnis':currentChapter===4?'Kapitel 4 · Das Haus am Osthafen':currentChapter===3?'Kapitel 3 · Die Frau aus seiner Vergangenheit':currentChapter===2?'Kapitel 2 · Der schwarze Umschlag':'Kapitel 1 · Der Fremde';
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
