const Language = require('./language.model');

// Get all languages
const getAllLanguages = async () => {
    return await Language.find()
        .populate('resource_center_id', 'name location')
        .populate('content_id', 'title');
};

// Get language by ID
const getLanguageById = async (id) => {
    return await Language.findById(id)
        .populate('resource_center_id', 'name location')
        .populate('content_id', 'title');
};

// Get language by code
const getLanguageByCode = async (code) => {
    return await Language.findOne({ code: code.toUpperCase() })
        .populate('resource_center_id', 'name location')
        .populate('content_id', 'title');
};

// Get language by name
const getLanguageByName = async (name) => {
    return await Language.findOne({
        language_name: new RegExp(name, 'i')
    })
        .populate('resource_center_id', 'name location')
        .populate('content_id', 'title');
};

// Get languages by resource center
const getLanguagesByResourceCenter = async (resourceCenterId) => {
    return await Language.find({ resource_center_id: resourceCenterId })
        .populate('resource_center_id', 'name location')
        .populate('content_id', 'title');
};

// Get languages by content
const getLanguagesByContent = async (contentId) => {
    return await Language.find({ content_id: contentId })
        .populate('resource_center_id', 'name location')
        .populate('content_id', 'title');
};

// Create new language
const createLanguage = async (data) => {
    const language = new Language(data);
    return await language.save();
};

// Update language
const updateLanguage = async (id, data) => {
    return await Language.findByIdAndUpdate(
        id,
        data,
        { new: true }
    );
};

// Delete language
const deleteLanguage = async (id) => {
    return await Language.findByIdAndDelete(id);
};

module.exports = {
    getAllLanguages,
    getLanguageById,
    getLanguageByCode,
    getLanguageByName,
    getLanguagesByResourceCenter,
    getLanguagesByContent,
    createLanguage,
    updateLanguage,
    deleteLanguage
};