NOVELIA V4 – Kapitel 1 spielbarer Prototyp

Neu:
- Kapitel 1 mit vier Szenen und drei Entscheidungen je Szene
- unterschiedliche Reaktionen auf Entscheidungen
- einfacher Vertrauens-/Adrian-Wert und variierende Kapitel-Ende-Zusammenfassung
- Fortschritt lokal gespeichert und Fortsetzen möglich
- Profilseite mit Name, Haarfarbe, Augenfarbe und Kleidungsstil
- Referenzporträts von Adrian, Noah und der Hauptfigur als Bildmaterial

Wichtig:
Das ist weiterhin ein Frontend-Prototyp. Die Auswahl von Haar-/Augenfarbe speichert Werte, generiert aber noch kein neues individuelles Gesicht. Dafür braucht es als nächsten Schritt einen richtigen Avatar-Generator mit mehreren visuellen Ebenen oder eine Bildgenerierung pro Figur. Es gibt noch kein Konto, Cloud-Sync, echte Sprachausgabe, KI-Chat, Zahlung oder serverseitiges Speichern.
Auf ship.page muss der neue ZIP-Inhalt als neue Version/Website veröffentlicht werden. Bei einer neuen Adresse ggf. die neue URL verwenden.

Version 5: Dialoge wurden deutlicher als sichtbare Sprechblasen hervorgehoben. Die vorherige Version hatte die Zeilen zwar als Text gerendert, aber die Darstellung war nicht klar genug. Audio/echte Sprachausgabe ist weiterhin nicht implementiert.

Version 6: Kapitel 1 wurde auf sechs Szenen erweitert. Adrian erhält einen deutlich größeren Porträt-Auftritt mit sichtbaren Sprechblasen und Noah tritt mit einer eigenen Nachricht als Cliffhanger auf. Sichtbare \n-Zeichen in Erzähltexten werden bereinigt. Profilangaben bleiben lokal im Browser.

Version 7: Choices now advance directly to the next scene. The chosen response appears once as a short integrated reaction at the beginning of the next scene; the extra 'Weiterlesen' step is removed. Newline rendering corrected to proper paragraph breaks.

Version 8: When a new scene renders after a choice, the reader automatically scrolls smoothly to the first narration sentence, with space reserved for the sticky header.

Version 9: Die zweite unbekannte Nachricht wird nicht mehr doppelt im Erzähltext und in der Nachrichtenblase angezeigt. Zeilenumbruch-Normalisierung wurde vereinfacht.

Version 10: Kapitel 2 „Der schwarze Umschlag“ ergänzt. Kapitel 1 endet mit einer Freischaltung für Kapitel 2; Fortschritt speichert Kapitel und Szene lokal. Kapitel 2 enthält fünf Szenen mit Wahlmöglichkeiten und variierenden Reaktionen.

V11 Fehlerkorrektur: Initialisierungsfehler behoben. Kapitel- und Vertrauensvariablen werden vor dem Erstellen der Kapitel-2-Szenen initialisiert, damit die App auf dem Startbildschirm nicht mit einem JavaScript-Fehler abbricht und die Schaltflächen reagieren.


V12: Die vollständige NOVELIA-App-Oberfläche ist zurück: Start, Entdecken, Bibliothek, Community und Profil. „Die letzte Nachricht“ ist als einzelne Geschichte in die App eingebunden. Die Community und weitere Story-Karten sind derzeit Platzhalter; Fortschritt und Profil werden lokal auf diesem Gerät gespeichert.
\nV15 – Bibliothek ausgebaut: zeigt Lesestatus, Kapitel, Fortschrittsbalken und eine direkte Weiterlesen-Funktion. Fortschritt bleibt lokal im Browser. Neustart überschreibt den lokalen Story-Fortschritt nach Bestätigung.\n