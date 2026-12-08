// Vercel serverless relay: keeps your Gemini key on the server so visitors need none.
// Set GEMINI_API_KEY in Vercel > Project > Settings > Environment Variables.
const MODELS = ["gemini-2.5-flash", "gemini-flash-latest", "gemini-2.0-flash"];

module.exports = async function handler(req, res) {
  const key = process.env.GEMINI_API_KEY;
  if (req.method === "GET") return res.status(200).json({ ready: !!key });
  if (req.method !== "POST") return res.status(405).json({ error: { message: "POST only." } });
  if (!key) return res.status(500).json({ error: { message: "Server key is not configured." } });

  const model = String(req.query.model || MODELS[0]);
  if (!MODELS.includes(model)) return res.status(400).json({ error: { message: "Model not allowed." } });

  const body = typeof req.body === "string" ? req.body : JSON.stringify(req.body || {});
  try {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key }, body }
    );
    const text = await r.text();
    res.status(r.status).setHeader("Content-Type", "application/json").send(text);
  } catch (e) {
    res.status(502).json({ error: { message: "Relay could not reach Google: " + e.message } });
  }
};
