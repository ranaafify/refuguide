const ResourceCenter = require('./resource_center.model');

// Get all resources
const getAllResources = async () => {
    return await ResourceCenter.find()
        .populate('language_id', 'language_name code')
        .sort({ createdAt: -1 });
};

// Get resource by ID
const getResourceById = async (id) => {
    return await ResourceCenter.findById(id)
        .populate('language_id', 'language_name code');
};

// Get resources by language
const getResourcesByLanguage = async (languageId) => {
    return await ResourceCenter.find({ language_id: languageId })
        .populate('language_id', 'language_name code')
        .sort({ createdAt: -1 });
};

// Get resources by category
const getResourcesByCategory = async (category) => {
    return await ResourceCenter.find({ category: category })
        .populate('language_id', 'language_name code')
        .sort({ createdAt: -1 });
};

// Get resources by language and category
const getResourcesByLanguageAndCategory = async (languageId, category) => {
    return await ResourceCenter.find({
        language_id: languageId,
        category: category
    })
        .populate('language_id', 'language_name code')
        .sort({ createdAt: -1 });
};

// Search resources by title
const searchByTitle = async (title) => {
    return await ResourceCenter.find({
        title: new RegExp(title, 'i')
    })
        .populate('language_id', 'language_name code')
        .sort({ createdAt: -1 });
};

// Search resources by content
const searchByContent = async (keyword) => {
    return await ResourceCenter.find({
        content: new RegExp(keyword, 'i')
    })
        .populate('language_id', 'language_name code')
        .sort({ createdAt: -1 });
};

// Count resources by category
const countByCategory = async () => {
    return await ResourceCenter.aggregate([
        {
            $group: {
                _id: '$category',
                count: { $sum: 1 }
            }
        },
        { $sort: { count: -1 } }
    ]);
};

// Count resources by language
const countByLanguage = async () => {
    return await ResourceCenter.aggregate([
        {
            $group: {
                _id: '$language_id',
                count: { $sum: 1 }
            }
        },
        { $sort: { count: -1 } }
    ]);
};

// Create new resource
const createResource = async (data) => {
    const resource = new ResourceCenter(data);
    return await resource.save();
};

// Update resource
const updateResource = async (id, data) => {
    return await ResourceCenter.findByIdAndUpdate(
        id,
        data,
        { new: true }
    );
};

// Delete resource
const deleteResource = async (id) => {
    return await ResourceCenter.findByIdAndDelete(id);
};

// Delete all resources by language
const deleteAllByLanguage = async (languageId) => {
    return await ResourceCenter.deleteMany({ language_id: languageId });
};

// Delete all resources by category
const deleteAllByCategory = async (category) => {
    return await ResourceCenter.deleteMany({ category: category });
};

module.exports = {
    getAllResources,
    getResourceById,
    getResourcesByLanguage,
    getResourcesByCategory,
    getResourcesByLanguageAndCategory,
    searchByTitle,
    searchByContent,
    countByCategory,
    countByLanguage,
    createResource,
    updateResource,
    deleteResource,
    deleteAllByLanguage,
    deleteAllByCategory
};