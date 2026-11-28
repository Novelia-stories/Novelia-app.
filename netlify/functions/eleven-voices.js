exports.handler = async function () {
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) return { statusCode: 500, body: JSON.stringify({ error: 'Der ElevenLabs-Schlüssel fehlt in Netlify.' }) };
  try {
    const response = await fetch('https://api.elevenlabs.io/v1/voices', {
      headers: { 'xi-api-key': key, 'accept': 'application/json' }
    });
    const data = await response.json();
    if (!response.ok) return { statusCode: response.status, body: JSON.stringify({ error: data?.detail?.message || 'Stimmen konnten nicht geladen werden.' }) };
    const voices = (data.voices || []).map(v => ({ id: v.voice_id, name: v.name, category: v.category || '' }));
    return { statusCode: 200, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' }, body: JSON.stringify({ voices }) };
  } catch (error) {
    return { statusCode: 502, body: JSON.stringify({ error: 'ElevenLabs ist gerade nicht erreichbar.' }) };
  }
};
