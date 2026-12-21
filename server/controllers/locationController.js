import Location from '../models/Location.js';

// @desc    Get all active service locations
// @route   GET /api/v1/locations
// @access  Public
export const getLocations = async (req, res) => {
  try {
    const locations = await Location.find({ isActive: true }).sort({ name: 1 });
    res.json({
      success: true,
      count: locations.length,
      locations,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single location by slug
// @route   GET /api/v1/locations/:slug
// @access  Public
export const getLocationBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    let location = await Location.findOne({ slug });

    if (!location && slug.match(/^[0-9a-fA-F]{24}$/)) {
      location = await Location.findById(slug);
    }

    if (!location) {
      return res.status(404).json({ success: false, message: 'Location profile not found' });
    }

    res.json({ success: true, location });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new location hub
// @route   POST /api/v1/locations
// @access  Private/Admin
export const createLocation = async (req, res) => {
  try {
    let slug = req.body.slug;
    if (!slug) {
      slug = req.body.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
    }

    const location = await Location.create({
      ...req.body,
      slug,
    });

    res.status(201).json({ success: true, location });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update location
// @route   PUT /api/v1/locations/:id
// @access  Private/Admin
export const updateLocation = async (req, res) => {
  try {
    const location = await Location.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!location) {
      return res.status(404).json({ success: false, message: 'Location not found' });
    }

    res.json({ success: true, location });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete location
// @route   DELETE /api/v1/locations/:id
// @access  Private/Admin
export const deleteLocation = async (req, res) => {
  try {
    const location = await Location.findByIdAndDelete(req.params.id);
    if (!location) {
      return res.status(404).json({ success: false, message: 'Location not found' });
    }
    res.json({ success: true, message: 'Location deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
