/* Broker — mock property data (Uganda) and helpers. No backend; this stands in for a future API. */

// Real Unsplash photos, grouped by property type. IDs verified to resolve (200) before use.
const UNSPLASH = {
  house: [
    'photo-1580587771525-78b9dba3b914', 'photo-1600596542815-ffad4c1539a9',
    'photo-1628012209120-d9db7abf7eab', 'photo-1646985645910-5b9b1dd7b9e2'
  ],
  villa: [
    'photo-1531971589569-0d9370cbe1e5', 'photo-1613490493576-7fde63acd811',
    'photo-1505843513577-22bb7d21e455', 'photo-1544984243-ec57ea16fe25'
  ],
  apartmentExt: [
    'photo-1515263487990-61b07816b324', 'photo-1545324418-cc1a3fa10c00',
    'photo-1624204386084-dd8c05e32226', 'photo-1516501312919-d0cb0b7b60b8'
  ],
  apartmentInt: [
    'photo-1522708323590-d24dbb6b0267', 'photo-1502672260266-1c1ef2d93688',
    'photo-1583847268964-b28dc8f51f92', 'photo-1560448204-e02f11c3d0e2'
  ],
  office: [
    'photo-1497366811353-6870744d04b2', 'photo-1497215728101-856f4ea42174',
    'photo-1568992687947-868a62a9f521', 'photo-1497366754035-f200968a6e72'
  ],
  warehouse: [
    'photo-1587293852726-70cdb56c2866', 'photo-1553413077-190dd305871c',
    'photo-1586528116311-ad8dd3c8310d', 'photo-1684695749267-233af13276d0'
  ],
  land: [
    'photo-1587745890135-20db8c79b027', 'photo-1495107334309-fcf20504a5ab',
    'photo-1461175827210-5ceac3e39dd2', 'photo-1506695041619-5dd4f46960b7'
  ],
  studio: [
    'photo-1531835551805-16d864c8d311', 'photo-1466098672325-c9ddda4b7975',
    'photo-1585128792103-0b591f96512e', 'photo-1619989652700-9984844cb0ea'
  ]
};

function unsplashUrl(id) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;
}

function propertyImages(...ids) {
  return ids.map(unsplashUrl);
}

const PROPERTIES = [
  {
    id: 1, title: 'Modern 4-Bedroom Villa with Pool', purpose: 'sale', type: 'Villa',
    location: 'Kololo', district: 'Kampala', price: 1250000000, priceUnit: '',
    beds: 4, baths: 4, size: 450, sizeUnit: 'sqm', featured: true,
    description: 'A stunning contemporary villa in the heart of Kololo featuring an infinity pool, landscaped gardens, and panoramic city views. Finished to a high standard with imported fittings, a home office, and a self-contained boys’ quarters.',
    amenities: ['Swimming Pool', 'Backup Generator', 'Borehole Water', 'CCTV Security', 'Double Garage', 'Solar Water Heating', 'Servant Quarters', 'Perimeter Wall'],
    agent: { name: 'Sarah Nakato', phone: '+256 785 986 846', email: 'sarah@broker.com' },
    datePosted: '2026-07-10',
    images: propertyImages(UNSPLASH.villa[0], UNSPLASH.villa[1], UNSPLASH.apartmentInt[0])
  },
  {
    id: 2, title: 'Executive 3-Bedroom Apartment', purpose: 'rent', type: 'Apartment',
    location: 'Naguru', district: 'Kampala', price: 3500000, priceUnit: '/month',
    beds: 3, baths: 3, size: 180, sizeUnit: 'sqm', featured: true,
    description: 'Fully furnished executive apartment in a secure gated complex with a gym, rooftop lounge, and 24/7 security. Walking distance to top international schools and embassies.',
    amenities: ['Furnished', 'Gym', 'Elevator', '24/7 Security', 'Parking', 'Rooftop Lounge', 'Backup Power', 'Internet Ready'],
    agent: { name: 'Brian Okello', phone: '+256 785 986 846', email: 'brian@broker.com' },
    datePosted: '2026-07-15',
    images: propertyImages(UNSPLASH.apartmentExt[0], UNSPLASH.apartmentInt[1], UNSPLASH.apartmentInt[2])
  },
  {
    id: 3, title: 'Commercial Office Space – Nakasero', purpose: 'lease', type: 'Commercial',
    location: 'Nakasero', district: 'Kampala', price: 12000000, priceUnit: '/month',
    beds: 0, baths: 2, size: 600, sizeUnit: 'sqm', featured: true,
    description: 'Prime open-plan office space on the 4th floor of a modern commercial building in Nakasero central business district. Ideal for corporate HQ, banks, or NGOs. Includes reserved parking and standby generator.',
    amenities: ['Reserved Parking', 'Standby Generator', 'Central AC', 'Conference Rooms', 'Fibre Internet', 'Reception Area', 'Elevator', 'CCTV Security'],
    agent: { name: 'Grace Atim', phone: '+256 785 986 846', email: 'grace@broker.com' },
    datePosted: '2026-06-28',
    images: propertyImages(UNSPLASH.office[0], UNSPLASH.office[1], UNSPLASH.office[2])
  },
  {
    id: 4, title: 'Cozy 2-Bedroom Bungalow', purpose: 'sale', type: 'House',
    location: 'Kiwatule', district: 'Kampala', price: 320000000, priceUnit: '',
    beds: 2, baths: 2, size: 220, sizeUnit: 'sqm', featured: false,
    description: 'A charming family bungalow on a quiet street in Kiwatule, sitting on a 15-decimal plot with mature fruit trees. Great starter home close to schools, shops, and the ring road.',
    amenities: ['Fruit Garden', 'Borehole', 'Perimeter Fence', 'Carport', 'Water Tank', 'Ready Title'],
    agent: { name: 'Sarah Nakato', phone: '+256 785 986 846', email: 'sarah@broker.com' },
    datePosted: '2026-07-02',
    images: propertyImages(UNSPLASH.house[0], UNSPLASH.house[3], UNSPLASH.apartmentInt[3])
  },
  {
    id: 5, title: 'Fully Furnished Studio Sublet', purpose: 'sublet', type: 'Studio',
    location: 'Bukoto', district: 'Kampala', price: 900000, priceUnit: '/month',
    beds: 1, baths: 1, size: 45, sizeUnit: 'sqm', featured: false,
    description: 'Short-term sublet available immediately, remaining 8 months on lease. Fully furnished studio with kitchenette, ideal for young professionals or students. Utilities included in rent.',
    amenities: ['Furnished', 'Utilities Included', 'Wi-Fi', 'Security Guard', 'Shared Compound'],
    agent: { name: 'Brian Okello', phone: '+256 785 986 846', email: 'brian@broker.com' },
    datePosted: '2026-07-18',
    images: propertyImages(UNSPLASH.studio[0], UNSPLASH.studio[1], UNSPLASH.studio[2])
  },
  {
    id: 6, title: '5-Acre Prime Land – Along Entebbe Road', purpose: 'sale', type: 'Land',
    location: 'Kajjansi', district: 'Wakiso', price: 900000000, priceUnit: '',
    beds: 0, baths: 0, size: 5, sizeUnit: 'acres', featured: true,
    description: 'Flat, ready-for-development land with a clean title, fronting the Entebbe expressway feeder road. Suitable for a residential estate, warehousing, or a fuel station. Electricity and piped water at the boundary.',
    amenities: ['Clean Title', 'Electricity at Boundary', 'Piped Water', 'Road Frontage', 'Flat Terrain'],
    agent: { name: 'Grace Atim', phone: '+256 785 986 846', email: 'grace@broker.com' },
    datePosted: '2026-06-20',
    images: propertyImages(UNSPLASH.land[0], UNSPLASH.land[1], UNSPLASH.land[2])
  },
  {
    id: 7, title: 'Family Home for Rent – Muyenga', purpose: 'rent', type: 'House',
    location: 'Muyenga', district: 'Kampala', price: 6500000, priceUnit: '/month',
    beds: 5, baths: 4, size: 380, sizeUnit: 'sqm', featured: true,
    description: 'Spacious 5-bedroom family home on Muyenga hill with a large garden, staff quarters, and secure parking for 4 cars. Quiet leafy neighborhood popular with diplomats and executives.',
    amenities: ['Staff Quarters', 'Garden', 'Secure Parking', 'Generator Ready', 'Water Tank', 'Alarm System'],
    agent: { name: 'Sarah Nakato', phone: '+256 785 986 846', email: 'sarah@broker.com' },
    datePosted: '2026-07-05',
    images: propertyImages(UNSPLASH.house[1], UNSPLASH.house[2], UNSPLASH.apartmentInt[0])
  },
  {
    id: 8, title: 'Retail Shop Space – City Centre', purpose: 'lease', type: 'Commercial',
    location: 'Kampala Road', district: 'Kampala', price: 4500000, priceUnit: '/month',
    beds: 0, baths: 1, size: 90, sizeUnit: 'sqm', featured: false,
    description: 'Ground-floor retail shop on busy Kampala Road with high foot traffic, ideal for a boutique, electronics, or phone shop. Roll-up shutter door and storage mezzanine included.',
    amenities: ['High Foot Traffic', 'Roll-up Shutter', 'Storage Mezzanine', 'Shared Restrooms'],
    agent: { name: 'Brian Okello', phone: '+256 785 986 846', email: 'brian@broker.com' },
    datePosted: '2026-07-01',
    images: propertyImages(UNSPLASH.office[3], UNSPLASH.office[0], UNSPLASH.office[1])
  },
  {
    id: 9, title: 'Lakeview 3-Bedroom Apartment', purpose: 'sale', type: 'Apartment',
    location: 'Munyonyo', district: 'Kampala', price: 680000000, priceUnit: '',
    beds: 3, baths: 3, size: 210, sizeUnit: 'sqm', featured: false,
    description: 'Waterfront apartment with unobstructed views of Lake Victoria. Building amenities include a private beach access, swimming pool, and gym. Sold with a ready title on completion.',
    amenities: ['Lake View', 'Swimming Pool', 'Gym', 'Private Beach Access', 'Elevator', 'Backup Generator'],
    agent: { name: 'Grace Atim', phone: '+256 785 986 846', email: 'grace@broker.com' },
    datePosted: '2026-06-15',
    images: propertyImages(UNSPLASH.apartmentExt[1], UNSPLASH.apartmentInt[0], UNSPLASH.apartmentInt[1])
  },
  {
    id: 10, title: 'Self-Contained Single Room – Sublet', purpose: 'sublet', type: 'Studio',
    location: 'Ntinda', district: 'Kampala', price: 450000, priceUnit: '/month',
    beds: 1, baths: 1, size: 28, sizeUnit: 'sqm', featured: false,
    description: 'Affordable self-contained single room available for immediate sublet, 5 months remaining on the lease. Tarmac access, close to Ntinda shopping complex and taxi stage.',
    amenities: ['Tarmac Access', 'Water Included', 'Shared Compound', 'Near Shops'],
    agent: { name: 'Brian Okello', phone: '+256 785 986 846', email: 'brian@broker.com' },
    datePosted: '2026-07-20',
    images: propertyImages(UNSPLASH.studio[3], UNSPLASH.studio[0], UNSPLASH.studio[1])
  },
  {
    id: 11, title: 'Gated Community 3-Bedroom Townhouse', purpose: 'rent', type: 'House',
    location: 'Najjera', district: 'Wakiso', price: 2800000, priceUnit: '/month',
    beds: 3, baths: 3, size: 160, sizeUnit: 'sqm', featured: false,
    description: 'Modern townhouse inside a gated community with shared playground, 24-hour security, and ample visitor parking. Close to Kira Road and international schools.',
    amenities: ['Gated Community', 'Playground', '24-Hour Security', 'Visitor Parking', 'Backup Water'],
    agent: { name: 'Sarah Nakato', phone: '+256 785 986 846', email: 'sarah@broker.com' },
    datePosted: '2026-07-12',
    images: propertyImages(UNSPLASH.house[2], UNSPLASH.house[0], UNSPLASH.apartmentInt[2])
  },
  {
    id: 12, title: '10-Decimal Residential Plot', purpose: 'sale', type: 'Land',
    location: 'Kira', district: 'Wakiso', price: 150000000, priceUnit: '',
    beds: 0, baths: 0, size: 10, sizeUnit: 'decimals', featured: false,
    description: 'Affordable residential plot in a fast-developing Kira neighborhood, surrounded by completed homes. Ready title, agreeable terrain, murram road access all the way to the plot.',
    amenities: ['Ready Title', 'Murram Road Access', 'Residential Zone', 'Near Schools'],
    agent: { name: 'Grace Atim', phone: '+256 785 986 846', email: 'grace@broker.com' },
    datePosted: '2026-06-30',
    images: propertyImages(UNSPLASH.land[3], UNSPLASH.land[0], UNSPLASH.land[1])
  },
  {
    id: 13, title: 'Warehouse & Yard – Industrial Area', purpose: 'lease', type: 'Commercial',
    location: 'Nakawa', district: 'Kampala', price: 9000000, priceUnit: '/month',
    beds: 0, baths: 2, size: 1200, sizeUnit: 'sqm', featured: false,
    description: 'Large warehouse with an open storage yard in Nakawa industrial area. Three-phase power, loading dock, and easy truck access. Suitable for logistics, manufacturing, or distribution.',
    amenities: ['Three-Phase Power', 'Loading Dock', 'Truck Access', 'Open Yard', 'Perimeter Wall'],
    agent: { name: 'Brian Okello', phone: '+256 785 986 846', email: 'brian@broker.com' },
    datePosted: '2026-06-25',
    images: propertyImages(UNSPLASH.warehouse[0], UNSPLASH.warehouse[1], UNSPLASH.warehouse[2])
  },
  {
    id: 14, title: 'Furnished 2-Bedroom Sublet – Bugolobi', purpose: 'sublet', type: 'Apartment',
    location: 'Bugolobi', district: 'Kampala', price: 2200000, priceUnit: '/month',
    beds: 2, baths: 2, size: 110, sizeUnit: 'sqm', featured: true,
    description: 'Tastefully furnished apartment available for sublet due to relocation, 6 months remaining. Includes access to the building pool, gym, and secure underground parking.',
    amenities: ['Furnished', 'Swimming Pool', 'Gym', 'Underground Parking', 'Elevator', 'Backup Generator'],
    agent: { name: 'Sarah Nakato', phone: '+256 785 986 846', email: 'sarah@broker.com' },
    datePosted: '2026-07-19',
    images: propertyImages(UNSPLASH.apartmentExt[2], UNSPLASH.apartmentInt[3], UNSPLASH.apartmentInt[0])
  },
  {
    id: 15, title: '6-Bedroom Mansion with Guest Wing', purpose: 'sale', type: 'Villa',
    location: 'Buziga', district: 'Kampala', price: 2100000000, priceUnit: '',
    beds: 6, baths: 6, size: 700, sizeUnit: 'sqm', featured: true,
    description: 'An impressive mansion on Buziga hill with a separate guest wing, home cinema, and wine cellar. Landscaped gardens with a gazebo and koi pond, plus a 4-car garage.',
    amenities: ['Home Cinema', 'Wine Cellar', 'Guest Wing', '4-Car Garage', 'Koi Pond', 'Solar Backup', 'Borehole', 'CCTV Security'],
    agent: { name: 'Grace Atim', phone: '+256 785 986 846', email: 'grace@broker.com' },
    datePosted: '2026-06-10',
    images: propertyImages(UNSPLASH.villa[2], UNSPLASH.villa[3], UNSPLASH.apartmentInt[1])
  },
  {
    id: 16, title: 'Affordable 1-Bedroom Apartment for Rent', purpose: 'rent', type: 'Apartment',
    location: 'Kyaliwajjala', district: 'Wakiso', price: 700000, priceUnit: '/month',
    beds: 1, baths: 1, size: 55, sizeUnit: 'sqm', featured: false,
    description: 'Budget-friendly apartment in a quiet compound with reliable water supply and a secure gate. Great for a young couple or single tenant, close to public transport.',
    amenities: ['Secure Gate', 'Reliable Water', 'Near Public Transport', 'Parking Space'],
    agent: { name: 'Brian Okello', phone: '+256 785 986 846', email: 'brian@broker.com' },
    datePosted: '2026-07-14',
    images: propertyImages(UNSPLASH.apartmentExt[3], UNSPLASH.apartmentInt[1], UNSPLASH.apartmentInt[2])
  }
];

const PURPOSE_LABELS = { sale: 'For Sale', rent: 'For Rent', lease: 'For Lease', sublet: 'For Sublet' };

function formatUGX(amount) {
  return 'UGX ' + Number(amount).toLocaleString('en-UG');
}

function formatPrice(p) {
  return formatUGX(p.price) + (p.priceUnit || '');
}

function getPropertyById(id) {
  return PROPERTIES.find(p => String(p.id) === String(id));
}

function filterProperties(filters) {
  return PROPERTIES.filter(p => {
    if (filters.purpose && filters.purpose !== 'any' && p.purpose !== filters.purpose) return false;
    if (filters.type && filters.type !== 'any' && p.type !== filters.type) return false;
    if (filters.location) {
      const q = filters.location.trim().toLowerCase();
      if (q && !(p.location.toLowerCase().includes(q) || p.district.toLowerCase().includes(q) || p.title.toLowerCase().includes(q))) return false;
    }
    if (filters.minPrice && p.price < Number(filters.minPrice)) return false;
    if (filters.maxPrice && p.price > Number(filters.maxPrice)) return false;
    if (filters.beds && filters.beds !== 'any' && p.beds < Number(filters.beds)) return false;
    return true;
  });
}

/* ===========================================================
   Seller submission review workflow (localStorage-backed demo).
   No server here, so this only works within one browser: a listing
   submitted on one device is only visible to an admin on that same
   browser/device, not shared across visitors.
   =========================================================== */

const STORAGE_KEYS = {
  pending: 'broker_pending_listings',
  approved: 'broker_approved_listings',
  rejected: 'broker_rejected_listings',
  nextId: 'broker_next_listing_id'
};

function readStore(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function writeStore(key, arr) {
  localStorage.setItem(key, JSON.stringify(arr));
}

function getPendingListings() { return readStore(STORAGE_KEYS.pending); }
function getApprovedListings() { return readStore(STORAGE_KEYS.approved); }
function getRejectedListings() { return readStore(STORAGE_KEYS.rejected); }

function nextListingId() {
  const current = Number(localStorage.getItem(STORAGE_KEYS.nextId)) || 1000;
  localStorage.setItem(STORAGE_KEYS.nextId, String(current + 1));
  return current;
}

function submitListing(data) {
  const pending = getPendingListings();
  const submission = Object.assign({}, data, {
    id: nextListingId(),
    refNumber: 'BRK-' + Math.floor(100000 + Math.random() * 900000),
    submittedAt: new Date().toISOString()
  });
  pending.push(submission);
  writeStore(STORAGE_KEYS.pending, pending);
  return submission;
}

const TYPE_IMAGE_MAP = {
  House: [UNSPLASH.house[0], UNSPLASH.house[1], UNSPLASH.apartmentInt[0]],
  Apartment: [UNSPLASH.apartmentExt[0], UNSPLASH.apartmentInt[0], UNSPLASH.apartmentInt[1]],
  Villa: [UNSPLASH.villa[0], UNSPLASH.villa[1], UNSPLASH.apartmentInt[2]],
  Land: [UNSPLASH.land[0], UNSPLASH.land[1], UNSPLASH.land[2]],
  Commercial: [UNSPLASH.office[0], UNSPLASH.office[1], UNSPLASH.warehouse[0]],
  Studio: [UNSPLASH.studio[0], UNSPLASH.studio[1], UNSPLASH.studio[2]]
};

function imagesForType(type) {
  const ids = TYPE_IMAGE_MAP[type] || TYPE_IMAGE_MAP.House;
  return propertyImages(...ids);
}

// Prefer the seller's own uploaded photos; pad out to 3 with stock photos for their type
// only if they uploaded fewer than that (or none), so a gallery slot is never left broken.
function resolveListingImages(submission) {
  const uploaded = submission.images || [];
  if (uploaded.length >= 3) return uploaded.slice(0, 3);
  return uploaded.concat(imagesForType(submission.type)).slice(0, 3);
}

function approveListing(id) {
  const pending = getPendingListings();
  const idx = pending.findIndex(p => p.id === id);
  if (idx === -1) return null;
  const [submission] = pending.splice(idx, 1);
  const published = Object.assign({}, submission, {
    featured: false,
    images: resolveListingImages(submission),
    agent: { name: submission.sellerName, phone: submission.sellerPhone, email: submission.sellerEmail },
    datePosted: new Date().toISOString().slice(0, 10),
    approvedAt: new Date().toISOString()
  });
  const approved = getApprovedListings();
  approved.push(published);
  writeStore(STORAGE_KEYS.pending, pending);
  writeStore(STORAGE_KEYS.approved, approved);
  return published;
}

function rejectListing(id, reason) {
  const pending = getPendingListings();
  const idx = pending.findIndex(p => p.id === id);
  if (idx === -1) return null;
  const [submission] = pending.splice(idx, 1);
  const rejected = getRejectedListings();
  rejected.push(Object.assign({}, submission, { rejectedAt: new Date().toISOString(), reason: reason || '' }));
  writeStore(STORAGE_KEYS.pending, pending);
  writeStore(STORAGE_KEYS.rejected, rejected);
  return true;
}

function unpublishListing(id) {
  const approved = getApprovedListings();
  const idx = approved.findIndex(p => p.id === id);
  if (idx === -1) return null;
  approved.splice(idx, 1);
  writeStore(STORAGE_KEYS.approved, approved);
  return true;
}

function restoreListing(id) {
  const rejected = getRejectedListings();
  const idx = rejected.findIndex(p => p.id === id);
  if (idx === -1) return null;
  const [submission] = rejected.splice(idx, 1);
  delete submission.rejectedAt;
  delete submission.reason;
  const pending = getPendingListings();
  pending.push(submission);
  writeStore(STORAGE_KEYS.rejected, rejected);
  writeStore(STORAGE_KEYS.pending, pending);
  return true;
}

// Merge admin-approved seller submissions into the live catalog on every page load.
getApprovedListings().forEach(p => PROPERTIES.push(p));
