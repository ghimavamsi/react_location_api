export default async function handler(req, res) {
  const { lat, lon } = req.query;

  if (!lat || !lon) {
    res.status(400).json({ error: "lat and lon required" });
    return;
  }

  const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
    lat
  )}&lon=${encodeURIComponent(lon)}&addressdetails=1`;

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "live-location-vercel (himavamsigumpu@gmail.com)"
      }
    });

    if (!response.ok) {
      const txt = await response.text();
      res.status(502).json({ error: "Nominatim upstream error", details: txt });
      return;
    }

    const data = await response.json();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err?.message || err });
  }
}
