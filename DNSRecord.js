const mongoose = require('mongoose');

const dnsRecordSchema = new mongoose.Schema({
  domain: {
    type: String,
    required: [true, 'Domain name is required'],
    trim: true,
    lowercase: true,
    match: [/^[a-zA-Z0-9][a-zA-Z0-9\-\.]+[a-zA-Z]{2,}$/, 'Invalid domain format']
  },
  type: {
    type: String,
    required: [true, 'Record type is required'],
    enum: ['A', 'AAAA', 'CNAME', 'MX', 'TXT', 'NS', 'PTR', 'SRV', 'SOA'],
    uppercase: true
  },
  value: {
    type: String,
    required: [true, 'Record value is required'],
    trim: true
  },
  ttl: {
    type: Number,
    default: 3600,
    min: [60, 'TTL must be at least 60 seconds'],
    max: [86400, 'TTL cannot exceed 86400 seconds']
  },
  priority: {
    type: Number,
    default: null // Used for MX and SRV records
  },
  zone: {
    type: String,
    required: [true, 'Zone is required'],
    trim: true,
    lowercase: true
  },
  active: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Index for fast lookups
dnsRecordSchema.index({ domain: 1, type: 1 });
dnsRecordSchema.index({ zone: 1 });

const DNSRecord = mongoose.model('DNSRecord', dnsRecordSchema);
module.exports = DNSRecord;
