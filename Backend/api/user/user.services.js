const User = require('./user.model');

// Get all users
const getAllUsers = async () => {
    return await User.find();
};

// Get user by ID
const getUserById = async (id) => {
    return await User.findById(id);
};

// Get users by RoleType
const getUsersByRole = async (role) => {
    return await User.find({ RoleType: role });
};

// Get users by AccountStatus
const getUsersByStatus = async (status) => {
    return await User.find({ AccountStatus: status });
};

// Create one user
const createUser = async (data) => {
    const user = new User(data);
    return await user.save();
};

// Create many users
const createManyUsers = async (data) => {
    return await User.insertMany(data);
};

// Update user
const updateUser = async (id, data) => {
    return await User.findByIdAndUpdate(
        id,
        data,
        { new: true }
    );
};

// Delete user
const deleteUser = async (id) => {
    return await User.findByIdAndDelete(id);
};

module.exports = {
    getAllUsers,
    getUserById,
    getUsersByRole,
    getUsersByStatus,
    createUser,
    createManyUsers,
    updateUser,
    deleteUser
};