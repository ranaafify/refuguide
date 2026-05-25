const InstructionalContent = require('./instructional_content.model');

// Get all contents
const getAllContents = async () => {
    return await InstructionalContent.find()
        .populate('step_id', 'StepNumber StepTitle')
        .populate('procedure_id', 'procedure_name')
        .populate('language_id', 'language_name code')
        .sort({ last_updated: -1 });
};

// Get content by ID
const getContentById = async (id) => {
    return await InstructionalContent.findById(id)
        .populate('step_id', 'StepNumber StepTitle')
        .populate('procedure_id', 'procedure_name')
        .populate('language_id', 'language_name code');
};

// Get contents by step
const getContentsByStep = async (stepId) => {
    return await InstructionalContent.find({ step_id: stepId })
        .populate('step_id', 'StepNumber StepTitle')
        .populate('procedure_id', 'procedure_name')
        .populate('language_id', 'language_name code')
        .sort({ last_updated: -1 });
};

// Get contents by procedure
const getContentsByProcedure = async (procedureId) => {
    return await InstructionalContent.find({ procedure_id: procedureId })
        .populate('step_id', 'StepNumber StepTitle')
        .populate('procedure_id', 'procedure_name')
        .populate('language_id', 'language_name code')
        .sort({ last_updated: -1 });
};

// Get contents by language
const getContentsByLanguage = async (languageId) => {
    return await InstructionalContent.find({ language_id: languageId })
        .populate('step_id', 'StepNumber StepTitle')
        .populate('procedure_id', 'procedure_name')
        .populate('language_id', 'language_name code')
        .sort({ last_updated: -1 });
};

// Get contents with video
const getContentsWithVideo = async () => {
    return await InstructionalContent.find({ video_url: { $ne: null } })
        .populate('step_id', 'StepNumber StepTitle')
        .populate('procedure_id', 'procedure_name')
        .populate('language_id', 'language_name code');
};

// Get contents with image
const getContentsWithImage = async () => {
    return await InstructionalContent.find({ image_url: { $ne: null } })
        .populate('step_id', 'StepNumber StepTitle')
        .populate('procedure_id', 'procedure_name')
        .populate('language_id', 'language_name code');
};

// Search by title
const searchByTitle = async (title) => {
    return await InstructionalContent.find({
        title: new RegExp(title, 'i')
    })
        .populate('step_id', 'StepNumber StepTitle')
        .populate('procedure_id', 'procedure_name')
        .populate('language_id', 'language_name code');
};

// Get content by step and language
const getContentByStepAndLanguage = async (stepId, languageId) => {
    return await InstructionalContent.findOne({
        step_id: stepId,
        language_id: languageId
    })
        .populate('step_id', 'StepNumber StepTitle')
        .populate('procedure_id', 'procedure_name')
        .populate('language_id', 'language_name code');
};

// Create new content
const createContent = async (data) => {
    const content = new InstructionalContent(data);
    return await content.save();
};

// Update content
const updateContent = async (id, data) => {
    data.last_updated = Date.now();
    return await InstructionalContent.findByIdAndUpdate(
        id,
        data,
        { new: true }
    );
};

// Delete content
const deleteContent = async (id) => {
    return await InstructionalContent.findByIdAndDelete(id);
};

// Delete all by step
const deleteAllByStep = async (stepId) => {
    return await InstructionalContent.deleteMany({ step_id: stepId });
};

// Delete all by procedure
const deleteAllByProcedure = async (procedureId) => {
    return await InstructionalContent.deleteMany({ procedure_id: procedureId });
};

module.exports = {
    getAllContents,
    getContentById,
    getContentsByStep,
    getContentsByProcedure,
    getContentsByLanguage,
    getContentsWithVideo,
    getContentsWithImage,
    searchByTitle,
    getContentByStepAndLanguage,
    createContent,
    updateContent,
    deleteContent,
    deleteAllByStep,
    deleteAllByProcedure
};