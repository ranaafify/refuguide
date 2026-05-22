const Support = require('./support.model');

// Get all support tickets
const getAllSupports = async () => {
    return await Support.find()
        .populate('userprofile_id', 'first_name last_name email')
        .sort({ submission_date: -1 });
};

// Get support by ID
const getSupportById = async (id) => {
    return await Support.findById(id)
        .populate('userprofile_id', 'first_name last_name email');
};

// Get supports by userprofile
const getSupportsByUserProfile = async (userprofileId) => {
    return await Support.find({ userprofile_id: userprofileId })
        .populate('userprofile_id', 'first_name last_name email')
        .sort({ submission_date: -1 });
};

// Get supports by status
const getSupportsByStatus = async (status) => {
    return await Support.find({ status: status })
        .populate('userprofile_id', 'first_name last_name email')
        .sort({ submission_date: -1 });
};

// Search supports by subject
const getSupportsBySubject = async (subject) => {
    return await Support.find({
        subject: new RegExp(subject, 'i')
    })
        .populate('userprofile_id', 'first_name last_name email')
        .sort({ submission_date: -1 });
};

// Count tickets by status
const countByStatus = async () => {
    return await Support.aggregate([
        {
            $group: {
                _id: '$status',
                count: { $sum: 1 }
            }
        },
        { $sort: { _id: 1 } }
    ]);
};

// Create new support ticket
const createSupport = async (data) => {
    const support = new Support(data);
    return await support.save();
};

// Update support
const updateSupport = async (id, data) => {
    return await Support.findByIdAndUpdate(
        id,
        data,
        { new: true }
    );
};

// Mark as InProgress
const markInProgress = async (id) => {
    return await Support.findByIdAndUpdate(
        id,
        { status: 'InProgress' },
        { new: true }
    );
};

// Mark as Resolved
const markResolved = async (id) => {
    return await Support.findByIdAndUpdate(
        id,
        { status: 'Resolved' },
        { new: true }
    );
};

// Mark as Closed
const markClosed = async (id) => {
    return await Support.findByIdAndUpdate(
        id,
        { status: 'Closed' },
        { new: true }
    );
};

// Mark as Cancelled
const markCancelled = async (id) => {
    return await Support.findByIdAndUpdate(
        id,
        { status: 'Cancelled' },
        { new: true }
    );
};

// Delete support ticket
const deleteSupport = async (id) => {
    return await Support.findByIdAndDelete(id);
};

module.exports = {
    getAllSupports,
    getSupportById,
    getSupportsByUserProfile,
    getSupportsByStatus,
    getSupportsBySubject,
    countByStatus,
    createSupport,
    updateSupport,
    markInProgress,
    markResolved,
    markClosed,
    markCancelled,
    deleteSupport
};