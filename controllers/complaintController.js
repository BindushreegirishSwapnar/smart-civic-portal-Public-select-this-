const Complaint = require('../models/Complaint');
const User = require('../models/User');
const { 
    detectDuplicateComplaints, 
    findNearbyComplaints, 
    calculatePriority 
} = require('../utils/complaintHelper');
const { sendComplaintStatusEmail } = require('../utils/emailService');
const { routeComplaintToOffice } = require('../utils/officeRouter');

/**
 * @desc    Create new complaint
 * @route   POST /api/complaints
 * @access  Private
 */
exports.createComplaint = async (req, res) => {
    try {
        const { category, title, description, location } = req.body;
        
        // Parse location if it's a string
        const locationData = typeof location === 'string' ? JSON.parse(location) : location;

        // Check for duplicate complaints
        const duplicate = await detectDuplicateComplaints(
            category,
            locationData.coordinates.lat,
            locationData.coordinates.lng
        );

        let complaintData = {
            userId: req.user.id,
            category,
            title,
            description,
            location: locationData,
            priority: calculatePriority(category, 0)
        };

        // Automatically route to appropriate office
        const officeRouting = routeComplaintToOffice(
            locationData.coordinates.lat,
            locationData.coordinates.lng,
            category
        );
        
        complaintData.assignedOffice = officeRouting.assignedOffice;
        complaintData.officeDetails = officeRouting.officeDetails;

        if (duplicate) {
            complaintData.isDuplicate = true;
            complaintData.duplicateOf = duplicate._id;
        }

        // Handle image uploads
        if (req.files && req.files.length > 0) {
            complaintData.images = req.files.map(file => file.filename);
        }

        const complaint = await Complaint.create(complaintData);

        // Add initial timeline entry
        complaint.timeline.push({
            status: 'submitted',
            comment: `Complaint submitted and routed to ${complaint.officeDetails.name}`,
            updatedBy: req.user.id
        });

        await complaint.save();

        res.status(201).json({
            success: true,
            data: complaint,
            isDuplicate: !!duplicate,
            duplicateComplaint: duplicate,
            routedTo: {
                office: complaint.assignedOffice,
                details: complaint.officeDetails
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

/**
 * @desc    Get all complaints (with filters)
 * @route   GET /api/complaints
 * @access  Private
 */
exports.getComplaints = async (req, res) => {
    try {
        const { category, status, priority, search } = req.query;
        let query = {};

        // Build query based on user role
        if (req.user.role === 'citizen') {
            query.userId = req.user.id;
        } else if (req.user.role === 'worker') {
            query.assignedTo = req.user.id;
        }

        // Apply filters
        if (category) query.category = category;
        if (status) query.status = status;
        if (priority) query.priority = priority;
        if (search) {
            query.$or = [
                { complaintId: { $regex: search, $options: 'i' } },
                { title: { $regex: search, $options: 'i' } }
            ];
        }

        const complaints = await Complaint.find(query)
            .populate('userId', 'name email')
            .populate('assignedTo', 'name')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: complaints.length,
            data: complaints
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

/**
 * @desc    Get single complaint
 * @route   GET /api/complaints/:id
 * @access  Private
 */
exports.getComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id)
            .populate('userId', 'name email phone')
            .populate('assignedTo', 'name email')
            .populate('timeline.updatedBy', 'name');

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: 'Complaint not found'
            });
        }

        res.status(200).json({
            success: true,
            data: complaint
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

/**
 * @desc    Update complaint status
 * @route   PUT /api/complaints/:id/status
 * @access  Private (Admin/Worker)
 */
exports.updateComplaintStatus = async (req, res) => {
    try {
        const { status, comment } = req.body;

        const complaint = await Complaint.findById(req.params.id).populate('userId', 'email');

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: 'Complaint not found'
            });
        }

        // Update status
        complaint.status = status;

        // Add timeline entry
        complaint.timeline.push({
            status,
            comment: comment || `Status updated to ${status}`,
            updatedBy: req.user.id
        });

        // If resolved, set resolved date
        if (status === 'resolved') {
            complaint.resolvedAt = Date.now();
        }

        await complaint.save();

        // Send email notification
        try {
            await sendComplaintStatusEmail(
                complaint.userId.email,
                complaint.complaintId,
                status
            );
        } catch (emailError) {
            console.log('Email notification failed:', emailError);
        }

        res.status(200).json({
            success: true,
            data: complaint
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

/**
 * @desc    Assign complaint to worker
 * @route   PUT /api/complaints/:id/assign
 * @access  Private (Admin only)
 */
exports.assignComplaint = async (req, res) => {
    try {
        const { workerId } = req.body;

        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: 'Complaint not found'
            });
        }

        // Verify worker exists
        const worker = await User.findById(workerId);
        if (!worker || worker.role !== 'worker') {
            return res.status(400).json({
                success: false,
                message: 'Invalid worker ID'
            });
        }

        complaint.assignedTo = workerId;
        complaint.status = 'assigned';

        complaint.timeline.push({
            status: 'assigned',
            comment: `Assigned to ${worker.name}`,
            updatedBy: req.user.id
        });

        await complaint.save();

        res.status(200).json({
            success: true,
            data: complaint
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

/**
 * @desc    Upload resolution image
 * @route   PUT /api/complaints/:id/resolve
 * @access  Private (Worker)
 */
exports.resolveComplaint = async (req, res) => {
    try {
        const { comment } = req.body;

        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: 'Complaint not found'
            });
        }

        if (req.file) {
            complaint.resolutionImage = req.file.filename;
        }

        complaint.resolutionComment = comment;
        complaint.status = 'resolved';
        complaint.resolvedAt = Date.now();

        complaint.timeline.push({
            status: 'resolved',
            comment: comment || 'Complaint resolved',
            updatedBy: req.user.id
        });

        await complaint.save();

        res.status(200).json({
            success: true,
            data: complaint
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

/**
 * @desc    Get nearby complaints
 * @route   GET /api/complaints/nearby/:lat/:lng
 * @access  Public
 */
exports.getNearbyComplaints = async (req, res) => {
    try {
        const { lat, lng } = req.params;
        const radius = req.query.radius || 2;

        const nearby = await findNearbyComplaints(
            parseFloat(lat),
            parseFloat(lng),
            parseFloat(radius)
        );

        res.status(200).json({
            success: true,
            count: nearby.length,
            data: nearby
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

/**
 * @desc    Get complaint statistics
 * @route   GET /api/complaints/stats
 * @access  Private (Admin)
 */
exports.getComplaintStats = async (req, res) => {
    try {
        const totalComplaints = await Complaint.countDocuments();
        const resolvedComplaints = await Complaint.countDocuments({ status: 'resolved' });
        const pendingComplaints = await Complaint.countDocuments({ 
            status: { $in: ['submitted', 'assigned', 'in_progress'] } 
        });

        const categoryStats = await Complaint.aggregate([
            {
                $group: {
                    _id: '$category',
                    count: { $sum: 1 }
                }
            }
        ]);

        const priorityStats = await Complaint.aggregate([
            {
                $group: {
                    _id: '$priority',
                    count: { $sum: 1 }
                }
            }
        ]);

        res.status(200).json({
            success: true,
            data: {
                total: totalComplaints,
                resolved: resolvedComplaints,
                pending: pendingComplaints,
                byCategory: categoryStats,
                byPriority: priorityStats
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

/**
 * @desc    Upvote complaint
 * @route   PUT /api/complaints/:id/upvote
 * @access  Private
 */
exports.upvoteComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: 'Complaint not found'
            });
        }

        complaint.upvotes += 1;
        complaint.priority = calculatePriority(complaint.category, complaint.upvotes);

        await complaint.save();

        res.status(200).json({
            success: true,
            data: complaint
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
