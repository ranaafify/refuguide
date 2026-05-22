const FeedBack = require('./feedBack.model');

// Get all feedbacks
const getAllFeedBacks = async () => {
    return await FeedBack.find()
        .populate('userprofile_id', 'first_name last_name email')
        .sort({ createdAt: -1 });
};

// Get feedback by ID
const getFeedBackById = async (id) => {
    return await FeedBack.findById(id)
        .populate('userprofile_id', 'first_name last_name email');
};

// Get feedbacks by userprofile
const getFeedBacksByUserProfile = async (userprofileId) => {
    return await FeedBack.find({ userprofile_id: userprofileId })
        .populate('userprofile_id', 'first_name last_name email')
        .sort({ createdAt: -1 });
};

// Get feedbacks by rating
const getFeedBacksByRating = async (rating) => {
    return await FeedBack.find({ rating: rating })
        .populate('userprofile_id', 'first_name last_name email')
        .sort({ createdAt: -1 });
};

// Get average rating
const getAverageRating = async () => {
    const result = await FeedBack.aggregate([
        {
            $group: {
                _id: null,
                averageRating: { $avg: '$rating' },
                totalFeedbacks: { $sum: 1 }
            }
        }
    ]);
    return result[0] || { averageRating: 0, totalFeedbacks: 0 };
};

// Get rating count breakdown
const getRatingBreakdown = async () => {
    return await FeedBack.aggregate([
        {
            $group: {
                _id: '$rating',
                count: { $sum: 1 }
            }
        },
        { $sort: { _id: -1 } }
    ]);
};

// Create new feedback
const createFeedBack = async (data) => {
    const feedBack = new FeedBack(data);
    return await feedBack.save();
};

// Update feedback
const updateFeedBack = async (id, data) => {
    return await FeedBack.findByIdAndUpdate(
        id,
        data,
        { new: true }
    );
};

// Delete feedback
const deleteFeedBack = async (id) => {
    return await FeedBack.findByIdAndDelete(id);
};

// Delete all feedbacks by userprofile
const deleteAllByUserProfile = async (userprofileId) => {
    return await FeedBack.deleteMany({ userprofile_id: userprofileId });
};

module.exports = {
    getAllFeedBacks,
    getFeedBackById,
    getFeedBacksByUserProfile,
    getFeedBacksByRating,
    getAverageRating,
    getRatingBreakdown,
    createFeedBack,
    updateFeedBack,
    deleteFeedBack,
    deleteAllByUserProfile
};