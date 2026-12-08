# messy-to-action
Bridge

Messy in. Verified action out.

Bridge is a Gemini-powered web app that turns unstructured, real-world input (typed notes, voice, photos, medical history, alerts) into a ranked, fact-checked action plan that a person can act on in seconds.

Live demo: add your Vercel link here

The problem

In an emergency nobody writes clean reports. People send half-sentences, mixed languages, blurry photos and forwarded alerts, and the systems that could help (ambulances, hospitals, relief teams) need structured information fast.

What it does
Takes anything: type, speak (any language Gemini understands) or add a photo.
Structures it: extracts facts, each tied to the exact words it came from, rates urgency (critical, high, moderate, low) and ranks the steps.
Verifies it: automatically checks the plan's guidance against live Google Search results and shows how many claims are backed by official sources, with links and corrections.
Connects to the real world: one tap to call 112, find the nearest help on Google Maps, share the summary by WhatsApp or SMS, or add a reminder.
Speaks to other systems: exports the plan as structured JSON.
Remembers context: optional saved background (medications, allergies, past notes or an imported chat), kept only in the browser, so people do not re-explain.
Asks follow-ups: answer the open questions and the plan updates.
Shows its work: a built-in reliability test suite runs seven messy inputs live and shows where Bridge matches the expected urgency.
How Gemini is used
Feature	Gemini capability
Plan generation	gemini-2.5-flash with a JSON response schema (structured output)
Photos	Multimodal image input
Voice	Audio transcription
Fact-check	Grounding with Google Search
Tech

Plain HTML, CSS and JavaScript in a single index.html, plus one serverless function in api/gemini.js that relays requests to the Gemini API so the key stays on the server.

bridge-gemini/
  index.html      the app
  api/gemini.js   server relay (holds the API key via an environment variable)
Run it
Get a Gemini API key at aistudio.google.com/apikey.
Import this repo on Vercel.
Add an environment variable named GEMINI_API_KEY with your key, then deploy.

Never commit the key to the repo. Opening index.html as a plain file only runs the built-in demo, because the relay needs a server.

Limits and safety

Bridge supports decisions; it is not a medical device and does not replace emergency services or a clinician. AI can be wrong, so the app marks its confidence, lists what it could not verify and tells users to call their local emergency number (India: 112) first. See the terms and privacy section in the app. Nothing is stored by the relay; saved background stays in the user's browser.

Disclaimer

Built as a hackathon prototype. Provided as is, with no guarantee of availability or accuracy.
