const express = require('express');
const router = express.Router();
const Service = require('../models/Service');
const japApi = require('../utils/japApi');

router.get('/', async (req, res) => {
  try {
    let services = await Service.find();

    // Si no hay servicios o están antiguos (> 1h), refrescar desde JAP
    if (
      services.length === 0 ||
      (Date.now() - new Date(services[0].updatedAt).getTime()) > 3600000
    ) {
      const japServices = await japApi.getServices();

      if (japServices && Array.isArray(japServices)) {
        await Service.deleteMany({});

        const servicesToInsert = japServices.map((s) => ({
          service_id: s.service.toString(),
          name: s.name,
          type: s.type,
          category: s.category,
          rate: parseFloat(s.rate),
          min: parseInt(s.min),
          max: parseInt(s.max),
          dripfeed: s.dripfeed === 'true' || s.dripfeed === true,
          refill: s.refill === 'true' || s.refill === true,
          cancel: s.cancel === 'true' || s.cancel === true,
          updatedAt: new Date()
        }));

        await Service.insertMany(servicesToInsert);
        services = await Service.find();
      }
    }

    const servicesWithMargin = services.map((service) => ({
      ...service.toObject(),
      selling_rate: (service.rate * 1.2).toFixed(4)
    }));

    res.json(servicesWithMargin);
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Failed to fetch services', error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const service = await Service.findOne({ service_id: req.params.id });

    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    const serviceWithMargin = {
      ...service.toObject(),
      selling_rate: (service.rate * 1.2).toFixed(4)
    };

    res.json(serviceWithMargin);
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Failed to fetch service', error: error.message });
  }
});

module.exports = router;
