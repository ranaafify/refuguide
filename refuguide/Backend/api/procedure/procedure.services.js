const Procedure = require('./procedure.model');

// Get all procedures
const getAllProcedures = async () => {
    return await Procedure.find()
        .populate('agency_id', 'agency_name agency_type agency_email')
        .sort({ procedure_name: 1 });
};

// Get procedure by ID
const getProcedureById = async (id) => {
    return await Procedure.findById(id)
        .populate('agency_id', 'agency_name agency_type agency_email');
};

// Get procedure by name
const getProcedureByName = async (name) => {
    return await Procedure.findOne({
        procedure_name: new RegExp(name, 'i')
    }).populate('agency_id', 'agency_name agency_type agency_email');
};

// Get procedures by agency
const getProceduresByAgency = async (agencyId) => {
    return await Procedure.find({ agency_id: agencyId })
        .populate('agency_id', 'agency_name agency_type agency_email')
        .sort({ procedure_name: 1 });
};

// Search procedures by description
const searchByDescription = async (keyword) => {
    return await Procedure.find({
        procedure_description: new RegExp(keyword, 'i')
    }).populate('agency_id', 'agency_name agency_type agency_email');
};

// Get recently updated procedures
const getRecentlyUpdated = async () => {
    return await Procedure.find()
        .populate('agency_id', 'agency_name agency_type agency_email')
        .sort({ LastUpdated: -1 })
        .limit(10);
};

// Count procedures by agency
const countByAgency = async () => {
    return await Procedure.aggregate([
        {
            $group: {
                _id: '$agency_id',
                count: { $sum: 1 }
            }
        },
        { $sort: { count: -1 } }
    ]);
};

// Create new procedure
const createProcedure = async (data) => {
    const procedure = new Procedure(data);
    return await procedure.save();
};

// Update procedure
const updateProcedure = async (id, data) => {
    data.LastUpdated = Date.now();
    return await Procedure.findByIdAndUpdate(
        id,
        data,
        { new: true }
    );
};

// Delete procedure
const deleteProcedure = async (id) => {
    return await Procedure.findByIdAndDelete(id);
};

// Delete all procedures by agency
const deleteAllByAgency = async (agencyId) => {
    return await Procedure.deleteMany({ agency_id: agencyId });
};

module.exports = {
    getAllProcedures,
    getProcedureById,
    getProcedureByName,
    getProceduresByAgency,
    searchByDescription,
    getRecentlyUpdated,
    countByAgency,
    createProcedure,
    updateProcedure,
    deleteProcedure,
    deleteAllByAgency
};