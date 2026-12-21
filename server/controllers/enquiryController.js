import Enquiry from '../models/Enquiry.js';
import { sendEnquiryNotificationEmail } from '../utils/emailService.js';

// Generate unique sequential or timestamp-based ID
const generateEnquiryId = async () => {
  const year = new Date().getFullYear();
  const count = await Enquiry.countDocuments();
  const seq = String(count + 1001).padStart(4, '0');
  return `RDC-${year}-${seq}`;
};

// @desc    Submit new corporate enquiry / site inspection request
// @route   POST /api/v1/enquiries
// @access  Public
export const createEnquiry = async (req, res) => {
  try {
    const {
      fullName,
      companyName,
      mobileNumber,
      email,
      city,
      state,
      facilityType,
      serviceRequired,
      division,
      projectSize,
      projectDescription,
      preferredInspectionDate,
      attachments,
      source,
    } = req.body;

    if (!fullName || !companyName || !mobileNumber || !email || !city || !facilityType || !projectDescription) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all mandatory fields: name, company, phone, email, city, facility type, and description.',
      });
    }

    const enquiryId = await generateEnquiryId();

    const enquiry = await Enquiry.create({
      enquiryId,
      fullName,
      companyName,
      mobileNumber,
      email,
      city,
      state: state || '',
      facilityType,
      serviceRequired: serviceRequired || 'Robotic HVAC Duct Cleaning',
      division: division || 'general',
      projectSize: projectSize || '',
      projectDescription,
      preferredInspectionDate: preferredInspectionDate ? new Date(preferredInspectionDate) : null,
      attachments: attachments || [],
      source: source || 'Website Form',
      pipelineStatus: 'New',
      statusHistory: [
        {
          status: 'New',
          updatedBy: 'System / Web Intake',
          comment: `Enquiry generated via ${source || 'Website Form'}`,
        },
      ],
    });

    // Simultaneously trigger automated email notification to engineering desk & customer
    sendEnquiryNotificationEmail({
      enquiryId: enquiry.enquiryId,
      fullName,
      companyName,
      mobileNumber,
      email,
      city,
      facilityType,
      serviceRequired: serviceRequired || 'Robotic HVAC Duct Cleaning',
      projectSize,
      projectDescription,
      preferredInspectionDate,
      source,
    }).catch((err) => console.error('[Email Notification Error]:', err.message));

    res.status(201).json({
      success: true,
      message: 'Your enquiry has been received. Our senior engineering team will contact you shortly.',
      enquiryId: enquiry.enquiryId,
      enquiry,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all enquiries with filters & pipeline states
// @route   GET /api/v1/enquiries
// @access  Private/Admin
export const getEnquiries = async (req, res) => {
  try {
    const {
      pipelineStatus,
      priority,
      division,
      search,
      page = 1,
      limit = 50,
    } = req.query;

    let query = {};

    if (pipelineStatus && pipelineStatus !== 'all') {
      query.pipelineStatus = pipelineStatus;
    }
    if (priority && priority !== 'all') {
      query.priority = priority;
    }
    if (division && division !== 'all') {
      query.division = division;
    }
    if (search) {
      query.$or = [
        { enquiryId: { $regex: search, $options: 'i' } },
        { fullName: { $regex: search, $options: 'i' } },
        { companyName: { $regex: search, $options: 'i' } },
        { mobileNumber: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { city: { $regex: search, $options: 'i' } },
      ];
    }

    const total = await Enquiry.countDocuments(query);
    const enquiries = await Enquiry.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({
      success: true,
      count: enquiries.length,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      enquiries,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single enquiry by ID
// @route   GET /api/v1/enquiries/:id
// @access  Private/Admin
export const getEnquiryById = async (req, res) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id);
    if (!enquiry) {
      return res.status(404).json({ success: false, message: 'Enquiry record not found' });
    }
    res.json({ success: true, enquiry });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update enquiry pipeline status
// @route   PATCH /api/v1/enquiries/:id/status
// @access  Private/Admin
export const updatePipelineStatus = async (req, res) => {
  try {
    const { status, comment } = req.body;
    const enquiry = await Enquiry.findById(req.params.id);

    if (!enquiry) {
      return res.status(404).json({ success: false, message: 'Enquiry not found' });
    }

    enquiry.pipelineStatus = status;
    enquiry.statusHistory.push({
      status,
      updatedBy: req.user?.name || 'Administrator',
      updatedAt: new Date(),
      comment: comment || `Status updated to ${status}`,
    });

    await enquiry.save();

    res.json({
      success: true,
      message: `Enquiry status changed to ${status}`,
      enquiry,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add internal note to enquiry
// @route   POST /api/v1/enquiries/:id/notes
// @access  Private/Admin
export const addInternalNote = async (req, res) => {
  try {
    const { note } = req.body;
    if (!note) {
      return res.status(400).json({ success: false, message: 'Note text is required' });
    }

    const enquiry = await Enquiry.findById(req.params.id);
    if (!enquiry) {
      return res.status(404).json({ success: false, message: 'Enquiry not found' });
    }

    enquiry.internalNotes.push({
      note,
      addedBy: req.user?.name || 'Admin',
      date: new Date(),
    });

    await enquiry.save();

    res.json({
      success: true,
      message: 'Note added successfully',
      internalNotes: enquiry.internalNotes,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update full enquiry details
// @route   PUT /api/v1/enquiries/:id
// @access  Private/Admin
export const updateEnquiry = async (req, res) => {
  try {
    const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!enquiry) {
      return res.status(404).json({ success: false, message: 'Enquiry not found' });
    }

    res.json({ success: true, enquiry });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete enquiry
// @route   DELETE /api/v1/enquiries/:id
// @access  Private/Admin
export const deleteEnquiry = async (req, res) => {
  try {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
    if (!enquiry) {
      return res.status(404).json({ success: false, message: 'Enquiry not found' });
    }
    res.json({ success: true, message: 'Enquiry removed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
