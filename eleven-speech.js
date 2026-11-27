exports.handler = async function (event) {
  if (event.httpMethod !== 'POST') return { statusCode: 405, headers: { Allow: 'POST' }, body: 'Method Not Allowed' };
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) return { statusCode: 500, body: JSON.stringify({ error: 'Der ElevenLabs-Schlüssel fehlt in Netlify.' }) };
  let payload;
  try { payload = JSON.parse(event.body || '{}'); } catch { return { statusCode: 400, body: JSON.stringify({ error: 'Ungültige Anfrage.' }) }; }
  const text = String(payload.text || '').trim();
  const voiceId = String(payload.voice_id || '').trim();
  if (!text || text.length > 2500 || !voiceId) return { statusCode: 400, body: JSON.stringify({ error: 'Text oder Stimme fehlt. Bitte höchstens 2.500 Zeichen senden.' }) };
  try {
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`, {
      method: 'POST',
      headers: { 'xi-api-key': key, 'content-type': 'application/json', 'accept': 'audio/mpeg' },
      body: JSON.stringify({ text, model_id: 'eleven_multilingual_v2', voice_settings: { stability: 0.48, similarity_boost: 0.78, style: 0.28, use_speaker_boost: true } })
    });
    if (!response.ok) {
      let message = 'Die Sprachausgabe konnte nicht erstellt werden.';
      try { const e = await response.json(); message = e?.detail?.message || e?.detail?.status || message; } catch {}
      return { statusCode: response.status, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ error: message }) };
    }
    const audio = Buffer.from(await response.arrayBuffer());
    return { statusCode: 200, isBase64Encoded: true, headers: { 'content-type': 'audio/mpeg', 'cache-control': 'no-store' }, body: audio.toString('base64') };
  } catch (error) {
    return { statusCode: 502, body: JSON.stringify({ error: 'Verbindung zu ElevenLabs fehlgeschlagen.' }) };
  }
};
