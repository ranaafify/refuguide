const Booking = require('./Booking.model');

// Get all bookings
const getAllBookings = async () => {
    return await Booking.find()
        .populate('userprofile_id', 'first_name last_name email')
        .populate('resource_center_id', 'name location');
};

// Get booking by ID
const getBookingById = async (id) => {
    return await Booking.findById(id)
        .populate('userprofile_id', 'first_name last_name email')
        .populate('resource_center_id', 'name location');
};

// Get bookings by userprofile ID
const getBookingsByUserProfile = async (userprofileId) => {
    return await Booking.find({ userprofile_id: userprofileId })
        .populate('userprofile_id', 'first_name last_name email')
        .populate('resource_center_id', 'name location');
};

// Get bookings by status
const getBookingsByStatus = async (status) => {
    return await Booking.find({ booking_status: status })
        .populate('userprofile_id', 'first_name last_name email')
        .populate('resource_center_id', 'name location');
};

// Get bookings by resource center
const getBookingsByResourceCenter = async (resourceCenterId) => {
    return await Booking.find({ resource_center_id: resourceCenterId })
        .populate('userprofile_id', 'first_name last_name email')
        .populate('resource_center_id', 'name location');
};

// Get bookings by date
const getBookingsByDate = async (date) => {
    return await Booking.find({ booking_date: date })
        .populate('userprofile_id', 'first_name last_name email')
        .populate('resource_center_id', 'name location');
};

// Create new booking
const createBooking = async (data) => {
    const booking = new Booking(data);
    return await booking.save();
};

// Update booking
const updateBooking = async (id, data) => {
    return await Booking.findByIdAndUpdate(
        id,
        data,
        { new: true }
    );
};

// Cancel booking
const cancelBooking = async (id) => {
    return await Booking.findByIdAndUpdate(
        id,
        { booking_status: 'Cancelled' },
        { new: true }
    );
};

// Confirm booking
const confirmBooking = async (id) => {
    return await Booking.findByIdAndUpdate(
        id,
        { booking_status: 'Confirmed' },
        { new: true }
    );
};

// Complete booking
const completeBooking = async (id) => {
    return await Booking.findByIdAndUpdate(
        id,
        { booking_status: 'Completed' },
        { new: true }
    );
};

// Delete booking
const deleteBooking = async (id) => {
    return await Booking.findByIdAndDelete(id);
};

module.exports = {
    getAllBookings,
    getBookingById,
    getBookingsByUserProfile,
    getBookingsByStatus,
    getBookingsByResourceCenter,
    getBookingsByDate,
    createBooking,
    updateBooking,
    cancelBooking,
    confirmBooking,
    completeBooking,
    deleteBooking
};