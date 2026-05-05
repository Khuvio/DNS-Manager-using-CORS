const DNSRecord = require('../models/DNSRecord');

// GET /api/dns - Get all DNS records (with optional filters)
exports.getAllRecords = async (req, res, next) => {
  try {
    const { zone, type, domain, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (zone) filter.zone = zone.toLowerCase();
    if (type) filter.type = type.toUpperCase();
    if (domain) filter.domain = { $regex: domain, $options: 'i' };

    const skip = (page - 1) * limit;
    const [records, total] = await Promise.all([
      DNSRecord.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      DNSRecord.countDocuments(filter)
    ]);

    res.json({
      success: true,
      data: records,
      pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / limit) }
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/dns/:id - Get single record
exports.getRecord = async (req, res, next) => {
  try {
    const record = await DNSRecord.findById(req.params.id);
    if (!record) return res.status(404).json({ success: false, message: 'DNS record not found' });
    res.json({ success: true, data: record });
  } catch (err) {
    next(err);
  }
};

// POST /api/dns - Create new DNS record
exports.createRecord = async (req, res, next) => {
  try {
    const { domain, type, value, ttl, priority, zone } = req.body;

    // Check for duplicate
    const existing = await DNSRecord.findOne({ domain, type, value, zone });
    if (existing) {
      return res.status(409).json({ success: false, message: 'A record with this domain, type, and value already exists in this zone' });
    }

    const record = await DNSRecord.create({
      domain, type, value, ttl, priority, zone,
      createdBy: req.user?._id
    });

    res.status(201).json({ success: true, data: record, message: 'DNS record created successfully' });
  } catch (err) {
    next(err);
  }
};

// PUT /api/dns/:id - Update DNS record
exports.updateRecord = async (req, res, next) => {
  try {
    const record = await DNSRecord.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true, runValidators: true }
    );
    if (!record) return res.status(404).json({ success: false, message: 'DNS record not found' });
    res.json({ success: true, data: record, message: 'DNS record updated successfully' });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/dns/:id - Delete DNS record
exports.deleteRecord = async (req, res, next) => {
  try {
    const record = await DNSRecord.findByIdAndDelete(req.params.id);
    if (!record) return res.status(404).json({ success: false, message: 'DNS record not found' });
    res.json({ success: true, message: 'DNS record deleted successfully' });
  } catch (err) {
    next(err);
  }
};

// GET /api/dns/zones - List all unique zones
exports.getZones = async (req, res, next) => {
  try {
    const zones = await DNSRecord.distinct('zone');
    const stats = await Promise.all(zones.map(async (zone) => {
      const count = await DNSRecord.countDocuments({ zone });
      const types = await DNSRecord.distinct('type', { zone });
      return { zone, recordCount: count, types };
    }));
    res.json({ success: true, data: stats });
  } catch (err) {
    next(err);
  }
};

// GET /api/dns/lookup/:domain - Simulate DNS lookup
exports.lookupDomain = async (req, res, next) => {
  try {
    const { domain } = req.params;
    const { type } = req.query;
    const filter = { domain: domain.toLowerCase() };
    if (type) filter.type = type.toUpperCase();

    const records = await DNSRecord.find(filter).sort({ type: 1 });
    res.json({
      success: true,
      domain,
      records,
      found: records.length > 0
    });
  } catch (err) {
    next(err);
  }
};

// PATCH /api/dns/:id/toggle - Toggle active status
exports.toggleRecord = async (req, res, next) => {
  try {
    const record = await DNSRecord.findById(req.params.id);
    if (!record) return res.status(404).json({ success: false, message: 'DNS record not found' });
    record.active = !record.active;
    await record.save();
    res.json({ success: true, data: record, message: `Record ${record.active ? 'activated' : 'deactivated'}` });
  } catch (err) {
    next(err);
  }
};
