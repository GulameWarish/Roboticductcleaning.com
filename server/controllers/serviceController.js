import Service from '../models/Service.js';

// @desc    Get all services
// @route   GET /api/v1/services
// @access  Public
export const getServices = async (req, res) => {
  try {
    const { division, category, search, activeOnly } = req.query;
    let query = {};

    if (activeOnly !== 'false') {
      query.isActive = true;
    }
    if (division && division !== 'all') {
      query.division = division;
    }
    if (category) {
      query.category = category;
    }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { shortDescription: { $regex: search, $options: 'i' } },
        { fullDescription: { $regex: search, $options: 'i' } },
      ];
    }

    const services = await Service.find(query).sort({ order: 1, createdAt: 1 });
    res.json({
      success: true,
      count: services.length,
      services,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single service by slug or ID
// @route   GET /api/v1/services/:slug
// @access  Public
export const getServiceBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    let service = await Service.findOne({ slug });

    if (!service && slug.match(/^[0-9a-fA-F]{24}$/)) {
      service = await Service.findById(slug);
    }

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }

    res.json({
      success: true,
      service,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new service
// @route   POST /api/v1/services
// @access  Private/Admin
export const createService = async (req, res) => {
  try {
    let slug = req.body.slug;
    if (!slug) {
      slug = req.body.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
    }

    const existing = await Service.findOne({ slug });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: `Service with slug '${slug}' already exists`,
      });
    }

    const service = await Service.create({
      ...req.body,
      slug,
    });

    res.status(201).json({
      success: true,
      service,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update service
// @route   PUT /api/v1/services/:id
// @access  Private/Admin
export const updateService = async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }

    res.json({
      success: true,
      service,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete service
// @route   DELETE /api/v1/services/:id
// @access  Private/Admin
export const deleteService = async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }

    res.json({
      success: true,
      message: 'Service deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
