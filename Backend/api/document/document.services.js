const Document = require('./document.model');

// Get all documents
const getAllDocuments = async () => {
    return await Document.find()
        .populate('userprofile_id', 'first_name last_name email');
};

// Get document by ID
const getDocumentById = async (id) => {
    return await Document.findById(id)
        .populate('userprofile_id', 'first_name last_name email');
};

// Get documents by userprofile
const getDocumentsByUserProfile = async (userprofileId) => {
    return await Document.find({ userprofile_id: userprofileId })
        .populate('userprofile_id', 'first_name last_name email');
};

// Get documents by type
const getDocumentsByType = async (type) => {
    return await Document.find({ document_type: type })
        .populate('userprofile_id', 'first_name last_name email');
};

// Get documents by status
const getDocumentsByStatus = async (status) => {
    return await Document.find({ Status: status })
        .populate('userprofile_id', 'first_name last_name email');
};

// Create new document
const createDocument = async (data) => {
    const document = new Document(data);
    return await document.save();
};

// Update document
const updateDocument = async (id, data) => {
    return await Document.findByIdAndUpdate(
        id,
        data,
        { new: true }
    );
};

// Approve document
const approveDocument = async (id) => {
    return await Document.findByIdAndUpdate(
        id,
        { Status: 'Approved' },
        { new: true }
    );
};

// Reject document
const rejectDocument = async (id) => {
    return await Document.findByIdAndUpdate(
        id,
        { Status: 'Rejected' },
        { new: true }
    );
};

// Under review document
const underReviewDocument = async (id) => {
    return await Document.findByIdAndUpdate(
        id,
        { Status: 'UnderReview' },
        { new: true }
    );
};

// Delete document
const deleteDocument = async (id) => {
    return await Document.findByIdAndDelete(id);
};

module.exports = {
    getAllDocuments,
    getDocumentById,
    getDocumentsByUserProfile,
    getDocumentsByType,
    getDocumentsByStatus,
    createDocument,
    updateDocument,
    approveDocument,
    rejectDocument,
    underReviewDocument,
    deleteDocument
};