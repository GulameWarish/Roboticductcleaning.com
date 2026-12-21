import Enquiry from '../models/Enquiry.js';
import Project from '../models/Project.js';
import Service from '../models/Service.js';
import Blog from '../models/Blog.js';
import Testimonial from '../models/Testimonial.js';

// @desc    Get executive dashboard metrics
// @route   GET /api/v1/dashboard/stats
// @access  Private/Admin
export const getDashboardStats = async (req, res) => {
  try {
    const totalEnquiries = await Enquiry.countDocuments();
    const newEnquiries = await Enquiry.countDocuments({ pipelineStatus: 'New' });
    const contactedLeads = await Enquiry.countDocuments({ pipelineStatus: 'Contacted' });
    const qualifiedLeads = await Enquiry.countDocuments({ pipelineStatus: 'Qualified' });
    const inspectionScheduled = await Enquiry.countDocuments({ pipelineStatus: 'Inspection Scheduled' });
    const quotationSent = await Enquiry.countDocuments({ pipelineStatus: 'Quotation Sent' });
    const negotiationLeads = await Enquiry.countDocuments({ pipelineStatus: 'Negotiation' });
    const wonProjects = await Enquiry.countDocuments({ pipelineStatus: 'Won' });
    const lostProjects = await Enquiry.countDocuments({ pipelineStatus: 'Lost' });

    const totalProjects = await Project.countDocuments();
    const totalServices = await Service.countDocuments();
    const totalBlogs = await Blog.countDocuments();
    const totalTestimonials = await Testimonial.countDocuments();

    // Recent 10 enquiries
    const recentEnquiries = await Enquiry.find()
      .sort({ createdAt: -1 })
      .limit(10);

    // Pipeline breakdown
    const pipelineBreakdown = [
      { status: 'New', count: newEnquiries, color: '#3b82f6' },
      { status: 'Contacted', count: contactedLeads, color: '#6366f1' },
      { status: 'Qualified', count: qualifiedLeads, color: '#8b5cf6' },
      { status: 'Inspection Scheduled', count: inspectionScheduled, color: '#f59e0b' },
      { status: 'Quotation Sent', count: quotationSent, color: '#f97316' },
      { status: 'Negotiation', count: negotiationLeads, color: '#ec4899' },
      { status: 'Won', count: wonProjects, color: '#10b981' },
      { status: 'Lost', count: lostProjects, color: '#ef4444' },
    ];

    res.json({
      success: true,
      stats: {
        totalEnquiries,
        newEnquiries,
        qualifiedLeads,
        inspectionScheduled,
        quotationSent,
        wonProjects,
        lostProjects,
        totalProjects,
        totalServices,
        totalBlogs,
        totalTestimonials,
      },
      pipelineBreakdown,
      recentEnquiries,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
