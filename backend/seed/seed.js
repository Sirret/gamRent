// fills the database with test users and listings
// run with: npm run seed (this clears all users, listings and inquiries first)
const dotenv = require('dotenv');
dotenv.config();

const mongoose = require('mongoose');
const User = require('../models/User');
const Listing = require('../models/Listing');
const Inquiry = require('../models/Inquiry');
const samplePhotos = require('./samplePhotos.json');

// every seed account uses this password
const password = process.env.SEED_PASSWORD || 'password123';

// gets a sample photo by name as { url, publicId }
const photo = (name) => {
  const found = samplePhotos.find((p) => p.name === name);
  return { url: found.url, publicId: found.publicId };
};

// rough centre of each area for the map pin
const centres = {
  Banjul: { lat: 13.4549, lng: -16.579 },
  Bakau: { lat: 13.4781, lng: -16.6819 },
  Fajara: { lat: 13.47, lng: -16.695 },
  Serrekunda: { lat: 13.4382, lng: -16.6781 },
  Kanifing: { lat: 13.4467, lng: -16.67 },
  Kotu: { lat: 13.456, lng: -16.705 },
  Kololi: { lat: 13.449, lng: -16.72 },
  Brufut: { lat: 13.38, lng: -16.747 },
  Sukuta: { lat: 13.41, lng: -16.708 },
  Brikama: { lat: 13.271, lng: -16.649 },
  Lamin: { lat: 13.37, lng: -16.65 },
};

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected');

  await Inquiry.deleteMany({});
  await Listing.deleteMany({});
  await User.deleteMany({});
  console.log('Old data cleared');

  // users: create one by one so the password hook hashes each password
  await User.create({ name: 'GamRent Admin', email: 'admin@gmail.com', password, role: 'admin' });
  const landlord1 = await User.create({ name: 'Awa Jallow', email: 'landlord1@gmail.com', password, phone: '7701234', role: 'landlord' });
  const landlord2 = await User.create({ name: 'Lamin Ceesay', email: 'landlord2@gmail.com', password, phone: '+2203345678', role: 'landlord' });
  const renter1 = await User.create({ name: 'Fatou Sowe', email: 'renter1@gmail.com', password, phone: '2123456', role: 'renter' });
  const renter2 = await User.create({ name: 'Musa Darboe', email: 'renter2@gmail.com', password, phone: '9987654', role: 'renter' });
  console.log('5 users added');

  const listings = await Listing.create([
    {
      title: 'Bright two bedroom flat in Bakau',
      description: 'Clean flat on a quiet street, a short walk to the market and the beach. Water and power are reliable.',
      area: 'Bakau', address: 'Old Cape Road', pricePerMonth: 15000, bedrooms: 2, bathrooms: 1, furnished: false,
      photos: [photo('apartment-1'), photo('kitchen-1')], location: centres.Bakau, owner: landlord1._id,
    },
    {
      title: 'Furnished apartment near Fajara beach',
      description: 'Fully furnished apartment with air conditioning, a big living room and parking inside the compound.',
      area: 'Fajara', address: 'Atlantic Road', pricePerMonth: 35000, bedrooms: 3, bathrooms: 2, furnished: true,
      photos: [photo('apartment-2'), photo('living-room-1')], location: centres.Fajara, owner: landlord1._id,
    },
    {
      title: 'Single room in Serrekunda',
      description: 'Simple self contained room with its own toilet, close to Westfield and the main car park.',
      area: 'Serrekunda', address: 'Sayerr Jobe Avenue', pricePerMonth: 3000, bedrooms: 1, bathrooms: 1, furnished: false,
      photos: [photo('bedroom-1')], location: centres.Serrekunda, owner: landlord1._id,
    },
    {
      title: 'Family house with a yard in Brikama',
      description: 'Four bedroom house with a big yard, a borehole and a fence all round. Good for a family.',
      area: 'Brikama', address: 'Near Brikama market', pricePerMonth: 12000, bedrooms: 4, bathrooms: 2, furnished: false,
      photos: [photo('apartment-3')], location: centres.Brikama, owner: landlord1._id,
    },
    {
      title: 'Modern studio in Kololi',
      description: 'Small modern studio near the Senegambia strip, with a kitchenette and fast internet included.',
      area: 'Kololi', address: 'Senegambia', pricePerMonth: 9000, bedrooms: 0, bathrooms: 1, furnished: true,
      photos: [photo('apartment-4'), photo('kitchen-1')], location: centres.Kololi, owner: landlord1._id,
    },
    {
      title: 'Two bedroom apartment in Kotu',
      description: 'Upstairs apartment with a balcony, five minutes from Kotu beach and the bird watching spots.',
      area: 'Kotu', address: 'Kotu Stream Road', pricePerMonth: 18000, bedrooms: 2, bathrooms: 1, furnished: false,
      photos: [photo('apartment-5')], location: centres.Kotu, owner: landlord1._id, status: 'taken',
    },
    {
      title: 'Large villa in Brufut Gardens',
      description: 'Five bedroom villa with a garden, a generator and space for three cars. Quiet gated area.',
      area: 'Brufut', address: 'Brufut Gardens Estate', pricePerMonth: 40000, bedrooms: 5, bathrooms: 3, furnished: true,
      photos: [photo('apartment-6'), photo('living-room-1')], location: centres.Brufut, owner: landlord2._id,
    },
    {
      title: 'Cosy room in Sukuta',
      description: 'Room in a shared compound with a friendly family, close to the highway and taxis.',
      area: 'Sukuta', address: 'Sukuta Salagi', pricePerMonth: 3500, bedrooms: 1, bathrooms: 1, furnished: false,
      photos: [photo('bedroom-1')], location: centres.Sukuta, owner: landlord2._id,
    },
    {
      title: 'Three bedroom house in Lamin',
      description: 'Newly painted house with tiled floors, a kitchen and a small garden. Water tank on the roof.',
      area: 'Lamin', address: 'Lamin village', pricePerMonth: 10000, bedrooms: 3, bathrooms: 2, furnished: false,
      photos: [photo('apartment-7')], location: centres.Lamin, owner: landlord2._id,
    },
    {
      title: 'Apartment in the centre of Banjul',
      description: 'Two bedroom apartment in the city centre, walking distance to offices, the ferry and Albert Market.',
      area: 'Banjul', address: 'Independence Drive', pricePerMonth: 14000, bedrooms: 2, bathrooms: 1, furnished: false,
      photos: [photo('apartment-1'), photo('bedroom-1')], location: centres.Banjul, owner: landlord2._id,
    },
    {
      title: 'Flat near Kanifing municipal offices',
      description: 'Ground floor flat with two rooms and a sitting room, close to shops, banks and schools.',
      area: 'Kanifing', address: 'Kanifing Layout', pricePerMonth: 8000, bedrooms: 2, bathrooms: 1, furnished: false,
      photos: [photo('apartment-3'), photo('kitchen-1')], location: centres.Kanifing, owner: landlord2._id,
    },
    {
      title: 'Sea view apartment in Bakau',
      description: 'Top floor apartment with a view of the ocean, air conditioning and a security guard at night.',
      area: 'Bakau', address: 'Cape Point', pricePerMonth: 30000, bedrooms: 3, bathrooms: 2, furnished: true,
      photos: [photo('apartment-2'), photo('living-room-1')], location: { lat: 13.484, lng: -16.676 }, owner: landlord2._id, status: 'taken',
    },
  ]);
  console.log(`${listings.length} listings added`);

  // inquiries on available listings, the landlord is copied from the listing owner
  const ask = (listing, renter, message, status) => ({ listing: listing._id, renter: renter._id, landlord: listing.owner, message, status });
  await Inquiry.create([
    ask(listings[0], renter1, 'Hello, is the Bakau flat still free? I would like to see it this weekend.', 'new'),
    ask(listings[2], renter1, 'Is water included in the price of the Serrekunda room?', 'replied'),
    ask(listings[6], renter2, 'Can the rent for the villa be paid every three months?', 'closed'),
    ask(listings[9], renter2, 'I work in Banjul. Is there parking near the apartment?', 'new'),
  ]);
  console.log('4 inquiries added');

  console.log(`Done. Log in with any seed email and the password: ${password}`);
  await mongoose.disconnect();
};

seed().catch(async (error) => {
  console.log('Seed failed:', error.message);
  await mongoose.disconnect();
});
