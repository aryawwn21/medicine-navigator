// ─────────────────────────────────────────
// data/sellers.js  –  Static pharmacy data
// ─────────────────────────────────────────

export const SELLERS = [
  { shop_name: 'Green Pharmacy - Delhi',    lat: 28.6139, lon: 77.2090, city: 'Delhi',     rating: 4.5, phone: '+91-11-2345-6789', hours: '8AM–10PM',  medicines: { Paracetamol: 20, Aspirin: 30, Cetrizine: 18, Vitamin_C: 45 } },
  { shop_name: 'HealthPlus - Mumbai',       lat: 19.0760, lon: 72.8777, city: 'Mumbai',    rating: 4.7, phone: '+91-22-3456-7890', hours: '24 Hours',   medicines: { Paracetamol: 19, Ibuprofen: 25, Omeprazole: 35, Metformin: 60 } },
  { shop_name: 'MediCare - Bangalore',      lat: 12.9716, lon: 77.5946, city: 'Bangalore', rating: 4.3, phone: '+91-80-4567-8901', hours: '7AM–11PM',   medicines: { Aspirin: 32, Ibuprofen: 27, Cough_Syrup: 42, Amoxicillin: 80 } },
  { shop_name: 'Apollo Health - Chennai',   lat: 13.0827, lon: 80.2707, city: 'Chennai',   rating: 4.8, phone: '+91-44-5678-9012', hours: '24 Hours',   medicines: { Paracetamol: 21, Cetrizine: 15, Omeprazole: 33, Vitamin_D: 120 } },
  { shop_name: 'CityMeds - Hyderabad',      lat: 17.3850, lon: 78.4867, city: 'Hyderabad', rating: 4.2, phone: '+91-40-6789-0123', hours: '9AM–9PM',    medicines: { Cough_Syrup: 40, Paracetamol: 20, Metformin: 58, Aspirin: 28 } },
  { shop_name: 'Pharma World - Kolkata',    lat: 22.5726, lon: 88.3639, city: 'Kolkata',   rating: 4.4, phone: '+91-33-7890-1234', hours: '8AM–10PM',   medicines: { Ibuprofen: 22, Paracetamol: 24, Vitamin_C: 40, Cetrizine: 16 } },
  { shop_name: 'Wellness Store - Pune',     lat: 18.5204, lon: 73.8567, city: 'Pune',      rating: 4.6, phone: '+91-20-8901-2345', hours: '7AM–11PM',   medicines: { Aspirin: 28, Cough_Syrup: 38, Ibuprofen: 26, Amoxicillin: 75 } },
  { shop_name: 'Ahmedabad Medico',          lat: 23.0225, lon: 72.5714, city: 'Ahmedabad', rating: 4.1, phone: '+91-79-9012-3456', hours: '9AM–9PM',    medicines: { Paracetamol: 18, Ibuprofen: 24, Omeprazole: 30, Vitamin_D: 115 } },
  { shop_name: 'Jaipur Pharma',             lat: 26.9124, lon: 75.7873, city: 'Jaipur',    rating: 4.3, phone: '+91-141-012-3456', hours: '8AM–10PM',   medicines: { Cetrizine: 14, Aspirin: 29, Cough_Syrup: 36, Metformin: 55 } },
  { shop_name: 'Lucknow Drug House',        lat: 26.8467, lon: 80.9462, city: 'Lucknow',   rating: 4.0, phone: '+91-522-123-4567', hours: '9AM–9PM',    medicines: { Paracetamol: 22, Cough_Syrup: 37, Vitamin_C: 38, Amoxicillin: 82 } },
  { shop_name: 'Surat MediZone',            lat: 21.1702, lon: 72.8311, city: 'Surat',     rating: 4.5, phone: '+91-261-234-5678', hours: '8AM–11PM',   medicines: { Paracetamol: 17, Ibuprofen: 23, Aspirin: 27, Cetrizine: 13 } },
  { shop_name: 'Nagpur HealthCare',         lat: 21.1458, lon: 79.0882, city: 'Nagpur',    rating: 4.2, phone: '+91-712-345-6789', hours: '9AM–10PM',   medicines: { Omeprazole: 32, Metformin: 57, Vitamin_D: 110, Cough_Syrup: 39 } },
  { shop_name: 'MedEx - Indore',            lat: 22.7196, lon: 75.8577, city: 'Indore',    rating: 4.4, phone: '+91-731-456-7890', hours: '8AM–10PM',   medicines: { Paracetamol: 19, Aspirin: 26, Amoxicillin: 78, Ibuprofen: 24 } },
  { shop_name: 'Bhopal PharmaCare',         lat: 23.2599, lon: 77.4126, city: 'Bhopal',    rating: 4.1, phone: '+91-755-567-8901', hours: '9AM–9PM',    medicines: { Cetrizine: 15, Cough_Syrup: 35, Vitamin_C: 42, Metformin: 60 } },
  { shop_name: 'Patna Medical Store',       lat: 25.5941, lon: 85.1376, city: 'Patna',     rating: 3.9, phone: '+91-612-678-9012', hours: '8AM–10PM',   medicines: { Paracetamol: 21, Ibuprofen: 26, Aspirin: 30, Omeprazole: 34 } },
];

export const MEDICINE_LIST = [
  'Paracetamol', 'Aspirin', 'Ibuprofen', 'Cetrizine',
  'Cough_Syrup', 'Omeprazole', 'Metformin', 'Amoxicillin',
  'Vitamin_C', 'Vitamin_D',
];

export const CITY_COORDS = {
  delhi:     [28.6139, 77.2090],
  mumbai:    [19.0760, 72.8777],
  bangalore: [12.9716, 77.5946],
  bengaluru: [12.9716, 77.5946],
  chennai:   [13.0827, 80.2707],
  kolkata:   [22.5726, 88.3639],
  hyderabad: [17.3850, 78.4867],
  pune:      [18.5204, 73.8567],
  jaipur:    [26.9124, 75.7873],
  lucknow:   [26.8467, 80.9462],
  surat:     [21.1702, 72.8311],
  nagpur:    [21.1458, 79.0882],
  indore:    [22.7196, 75.8577],
  bhopal:    [23.2599, 77.4126],
  patna:     [25.5941, 85.1376],
  ahmedabad: [23.0225, 72.5714],
};
