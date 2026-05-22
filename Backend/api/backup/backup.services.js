const Backup = require('./backup.model');

// Get all backups
const getAllBackups = async () => {
    return await Backup.find()
        .populate('document_id', 'document_type file_path Status')
        .sort({ backup_date: -1 });
};

// Get backup by ID
const getBackupById = async (id) => {
    return await Backup.findById(id)
        .populate('document_id', 'document_type file_path Status');
};

// Get backups by document
const getBackupsByDocument = async (documentId) => {
    return await Backup.find({ document_id: documentId })
        .populate('document_id', 'document_type file_path Status')
        .sort({ backup_date: -1 });
};

// Get backups by storage type
const getBackupsByStorage = async (storage) => {
    return await Backup.find({ backup_storage: storage })
        .populate('document_id', 'document_type file_path Status')
        .sort({ backup_date: -1 });
};

// Get backups by date range
const getBackupsByDateRange = async (startDate, endDate) => {
    return await Backup.find({
        backup_date: {
            $gte: new Date(startDate),
            $lte: new Date(endDate)
        }
    })
        .populate('document_id', 'document_type file_path Status')
        .sort({ backup_date: -1 });
};

// Get latest backup for a document
const getLatestBackupByDocument = async (documentId) => {
    return await Backup.findOne({ document_id: documentId })
        .populate('document_id', 'document_type file_path Status')
        .sort({ backup_date: -1 });
};

// Count backups by storage
const countByStorage = async () => {
    return await Backup.aggregate([
        {
            $group: {
                _id: '$backup_storage',
                count: { $sum: 1 }
            }
        },
        { $sort: { count: -1 } }
    ]);
};

// Create new backup
const createBackup = async (data) => {
    const backup = new Backup(data);
    return await backup.save();
};

// Update backup
const updateBackup = async (id, data) => {
    return await Backup.findByIdAndUpdate(
        id,
        data,
        { new: true }
    );
};

// Delete backup
const deleteBackup = async (id) => {
    return await Backup.findByIdAndDelete(id);
};

// Delete all backups by document
const deleteAllByDocument = async (documentId) => {
    return await Backup.deleteMany({ document_id: documentId });
};

module.exports = {
    getAllBackups,
    getBackupById,
    getBackupsByDocument,
    getBackupsByStorage,
    getBackupsByDateRange,
    getLatestBackupByDocument,
    countByStorage,
    createBackup,
    updateBackup,
    deleteBackup,
    deleteAllByDocument
};