# MediNav Pro

A medicine finder web application built with React and Vite. Search for medicines by name and city, view nearby pharmacies on an interactive map, compare prices, and manage your search history.

---

## Tech Stack

- **React 18** — UI framework
- **Vite 5** — Build tool and dev server
- **Leaflet** — Interactive maps
- **Font Awesome 6** — Icons
- **Nominatim (OpenStreetMap)** — Free geocoding API

---

## Features

- User authentication (sign up / sign in) with form validation
- Medicine search by name and city with autocomplete and radius filter
- Interactive Leaflet map with pharmacy pins, popups, and fly-to animation
- Pharmacy directory with search, city filter, and sorting
- Side-by-side price comparison for up to 3 pharmacies
- Favourites — save pharmacies across navigation
- Search history with timestamps and one-click re-search
- Dashboard with stats, quick actions, and top-rated pharmacies

---

## Getting Started

**Prerequisites:** Node.js v18+

```bash
git clone https://github.com/aryawwn21/medinav-pro.git
cd medinav-pro
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

**Demo account**

| Username | Password   |
|----------|------------|
| demo     | Demo@1234  |

---

## Project Structure

```
src/
├── App.jsx                  # Root shell and routing
├── context/AppContext.jsx   # Global state management
├── data/sellers.js          # Pharmacy and medicine data
├── utils/geo.js             # Haversine, geocoding, helpers
├── components/
│   ├── Badge/
│   ├── MedicineChip/
│   ├── Navbar/
│   ├── SearchBar/
│   ├── ShopCard/
│   ├── Sidebar/
│   ├── Spinner/
│   ├── StarRating/
│   ├── StatBox/
│   └── Toast/
└── pages/
    ├── Auth/
    ├── Dashboard/
    ├── Search/
    ├── Map/
    ├── Directory/
    ├── Compare/
    ├── Favourites/
    └── History/
---

## Available Scripts

| Command           | Description                    |
|-------------------|--------------------------------|
| `npm run dev`     | Start development server       |
| `npm run build`   | Build for production           |
| `npm run preview` | Preview the production build   |

---

## Adding Pharmacies

Add a new entry to `src/data/sellers.js`:

```js
{
  shop_name: 'Your Pharmacy',
  lat: 28.7041,
  lon: 77.1025,
  city: 'Delhi',
  rating: 4.5,
  phone: '+91-XX-XXXX-XXXX',
  hours: '9AM-9PM',
  medicines: {
    Paracetamol: 20,
    Aspirin: 30,
  }
}
```

---

## Cities Covered

Delhi, Mumbai, Bangalore, Chennai, Hyderabad, Kolkata, Pune, Ahmedabad, Jaipur, Lucknow, Surat, Nagpur, Indore, Bhopal, Patna

---

## License

MIT
