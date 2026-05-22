const Agency = require('./agency.model');

// Get all agencies
const getAllAgencies = async () => {
    return await Agency.find().sort({ agency_name: 1 });
};

// Get agency by ID
const getAgencyById = async (id) => {
    return await Agency.findById(id);
};

// Get agency by name
const getAgencyByName = async (name) => {
    return await Agency.findOne({
        agency_name: new RegExp(name, 'i')
    });
};

// Get agency by email
const getAgencyByEmail = async (email) => {
    return await Agency.findOne({ agency_email: email.toLowerCase() });
};

// Get agencies by type
const getAgenciesByType = async (type) => {
    return await Agency.find({ agency_type: type }).sort({ agency_name: 1 });
};

// Search agencies by address
const getAgenciesByAddress = async (address) => {
    return await Agency.find({
        agency_address: new RegExp(address, 'i')
    }).sort({ agency_name: 1 });
};

// Create new agency
const createAgency = async (data) => {
    const agency = new Agency(data);
    return await agency.save();
};

// Update agency
const updateAgency = async (id, data) => {
    return await Agency.findByIdAndUpdate(
        id,
        data,
        { new: true }
    );
};

// Delete agency
const deleteAgency = async (id) => {
    return await Agency.findByIdAndDelete(id);
};

module.exports = {
    getAllAgencies,
    getAgencyById,
    getAgencyByName,
    getAgencyByEmail,
    getAgenciesByType,
    getAgenciesByAddress,
    createAgency,
    updateAgency,
    deleteAgency
};