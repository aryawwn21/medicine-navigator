// ─────────────────────────────────────────
// utils/geo.js  –  Distance, geocoding & formatting helpers
// ─────────────────────────────────────────

/** Great-circle distance in km between two lat/lon points. */
export function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dlat = ((lat2 - lat1) * Math.PI) / 180;
  const dlon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dlat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
    Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dlon / 2) ** 2;
  return R * 2 * Math.asin(Math.sqrt(a));
}

/**
 * Filter & sort sellers that stock `medicine` within `maxKm` of user.
 * Returns enriched objects with { distance, matchedMed, price }.
 */
export function findNearby(sellers, userLat, userLon, medicine, maxKm = 500) {
  const key = medicine.toLowerCase().replace(/ /g, '_');
  return sellers
    .filter(s => Object.keys(s.medicines).some(k => k.toLowerCase() === key))
    .map(s => {
      const medKey = Object.keys(s.medicines).find(k => k.toLowerCase() === key);
      return {
        ...s,
        distance: parseFloat(haversine(userLat, userLon, s.lat, s.lon).toFixed(2)),
        matchedMed: medKey,
        price: s.medicines[medKey],
      };
    })
    .filter(s => s.distance <= maxKm)
    .sort((a, b) => a.distance - b.distance);
}

/** Reverse-geocode an address string → [lat, lon] via Nominatim. */
export async function geocodeAddress(address) {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&limit=1`,
      { headers: { 'User-Agent': 'MediNavProApp/1.0' } }
    );
    const data = await res.json();
    if (data && data[0]) return [parseFloat(data[0].lat), parseFloat(data[0].lon)];
  } catch (_) { /* network failure – handled by caller */ }
  return [null, null];
}

/** Format a UTC timestamp to a human-readable locale string. */
export function formatTimestamp(ts) {
  return new Date(ts).toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

/** Convert a decimal rating → { full, half, empty } star counts. */
export function ratingBreakdown(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return { full, half, empty };
}

/** Greeting based on current hour. */
export function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  return 'evening';
}
