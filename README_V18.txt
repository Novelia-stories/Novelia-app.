NOVELIA V18 – ElevenLabs-Sprachausgabe (Integrationspaket)

Diese Version enthält zwei Netlify Functions:
- eleven-voices: lädt die Stimmen aus dem ElevenLabs-Konto
- eleven-speech: wandelt Dialogtext serverseitig in MP3 um

Sicherheit:
Der API-Schlüssel wird ausschließlich serverseitig aus der Netlify-Umgebungsvariable ELEVENLABS_API_KEY gelesen. Er wird nicht in app.js oder index.html eingebettet.

WICHTIG ZUM DEPLOY:
Diese Version benötigt Netlify Functions. Ein normaler statischer Drag-and-drop-Upload wie bei den bisherigen NOVELIA-Versionen reicht dafür nicht zuverlässig aus. Die Functions müssen von Netlify als Functions bereitgestellt werden (z. B. über ein verbundenes Git-Repository oder Netlify CLI/Build-Deploy). Erst danach funktionieren die URLs /.netlify/functions/eleven-voices und /.netlify/functions/eleven-speech.

Die App sucht die gespeicherten Stimmen mit den Namen:
- Adrian Vale - Novelia
- Noah Bennet - Novelia
Wenn eine Stimme in deinem ElevenLabs-Konto anders heißt, muss der Name in app.js angepasst werden.
