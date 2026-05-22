const Step = require('./step.model');

// Get all steps
const getAllSteps = async () => {
    return await Step.find()
        .populate('procedure_id', 'procedure_name procedure_type')
        .sort({ StepNumber: 1 });
};

// Get step by ID
const getStepById = async (id) => {
    return await Step.findById(id)
        .populate('procedure_id', 'procedure_name procedure_type');
};

// Get steps by procedure
const getStepsByProcedure = async (procedureId) => {
    return await Step.find({ procedure_id: procedureId })
        .populate('procedure_id', 'procedure_name procedure_type')
        .sort({ StepNumber: 1 });
};

// Get mandatory steps by procedure
const getMandatorySteps = async (procedureId) => {
    return await Step.find({
        procedure_id: procedureId,
        IsMandatory: true
    })
        .populate('procedure_id', 'procedure_name procedure_type')
        .sort({ StepNumber: 1 });
};

// Get optional steps by procedure
const getOptionalSteps = async (procedureId) => {
    return await Step.find({
        procedure_id: procedureId,
        IsMandatory: false
    })
        .populate('procedure_id', 'procedure_name procedure_type')
        .sort({ StepNumber: 1 });
};

// Get step by number and procedure
const getStepByNumber = async (procedureId, stepNumber) => {
    return await Step.findOne({
        procedure_id: procedureId,
        StepNumber: stepNumber
    }).populate('procedure_id', 'procedure_name procedure_type');
};

// Count steps by procedure
const countStepsByProcedure = async (procedureId) => {
    return await Step.countDocuments({ procedure_id: procedureId });
};

// Create new step
const createStep = async (data) => {
    const step = new Step(data);
    return await step.save();
};

// Update step
const updateStep = async (id, data) => {
    return await Step.findByIdAndUpdate(
        id,
        data,
        { new: true }
    );
};

// Delete step
const deleteStep = async (id) => {
    return await Step.findByIdAndDelete(id);
};

// Delete all steps by procedure
const deleteAllByProcedure = async (procedureId) => {
    return await Step.deleteMany({ procedure_id: procedureId });
};

module.exports = {
    getAllSteps,
    getStepById,
    getStepsByProcedure,
    getMandatorySteps,
    getOptionalSteps,
    getStepByNumber,
    countStepsByProcedure,
    createStep,
    updateStep,
    deleteStep,
    deleteAllByProcedure
};