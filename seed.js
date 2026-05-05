require('dotenv').config({ path: '../.env.example' });
const mongoose = require('mongoose');
const DNSRecord = require('../models/DNSRecord');
const User = require('../models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/dns_manager';

const sampleRecords = [
  { domain: 'example.com', type: 'A', value: '93.184.216.34', ttl: 3600, zone: 'example.com', active: true },
  { domain: 'www.example.com', type: 'CNAME', value: 'example.com', ttl: 3600, zone: 'example.com', active: true },
  { domain: 'mail.example.com', type: 'A', value: '93.184.216.50', ttl: 3600, zone: 'example.com', active: true },
  { domain: 'example.com', type: 'MX', value: 'mail.example.com', ttl: 3600, priority: 10, zone: 'example.com', active: true },
  { domain: 'example.com', type: 'TXT', value: 'v=spf1 include:_spf.google.com ~all', ttl: 3600, zone: 'example.com', active: true },
  { domain: 'example.com', type: 'NS', value: 'ns1.example.com', ttl: 86400, zone: 'example.com', active: true },
  { domain: 'example.com', type: 'NS', value: 'ns2.example.com', ttl: 86400, zone: 'example.com', active: true },
  { domain: 'test.org', type: 'A', value: '1.2.3.4', ttl: 300, zone: 'test.org', active: true },
  { domain: 'api.test.org', type: 'A', value: '1.2.3.5', ttl: 300, zone: 'test.org', active: true },
  { domain: 'cdn.test.org', type: 'CNAME', value: 'cdn.cloudflare.com', ttl: 300, zone: 'test.org', active: false },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing
    await DNSRecord.deleteMany({});
    await User.deleteMany({});

    // Create admin user
    await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin'
    });

    // Create viewer user
    await User.create({
      name: 'Viewer User',
      email: 'viewer@example.com',
      password: 'viewer123',
      role: 'viewer'
    });

    // Create sample DNS records
    await DNSRecord.insertMany(sampleRecords);

    console.log('✅ Seeded successfully!');
    console.log('👤 Admin: admin@example.com / admin123');
    console.log('👁  Viewer: viewer@example.com / viewer123');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err);
    process.exit(1);
  }
}

seed();
