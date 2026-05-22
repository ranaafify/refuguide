const Appointment = require('./appointment.model');

// Get all appointments
const getAllAppointments = async () => {
    return await Appointment.find()
        .populate('agency_id', 'name location')
        .populate('booking_id', 'booking_date purpose booking_status');
};

// Get appointment by ID
const getAppointmentById = async (id) => {
    return await Appointment.findById(id)
        .populate('agency_id', 'name location')
        .populate('booking_id', 'booking_date purpose booking_status');
};

// Get appointments by agency
const getAppointmentsByAgency = async (agencyId) => {
    return await Appointment.find({ agency_id: agencyId })
        .populate('agency_id', 'name location')
        .populate('booking_id', 'booking_date purpose booking_status');
};

// Get appointments by booking
const getAppointmentsByBooking = async (bookingId) => {
    return await Appointment.find({ booking_id: bookingId })
        .populate('agency_id', 'name location')
        .populate('booking_id', 'booking_date purpose booking_status');
};

// Get appointments by status
const getAppointmentsByStatus = async (status) => {
    return await Appointment.find({ Status: status })
        .populate('agency_id', 'name location')
        .populate('booking_id', 'booking_date purpose booking_status');
};

// Get appointments by location
const getAppointmentsByLocation = async (location) => {
    return await Appointment.find({
        location: new RegExp(location, 'i')
    })
        .populate('agency_id', 'name location')
        .populate('booking_id', 'booking_date purpose booking_status');
};

// Create new appointment
const createAppointment = async (data) => {
    const appointment = new Appointment(data);
    return await appointment.save();
};

// Update appointment
const updateAppointment = async (id, data) => {
    return await Appointment.findByIdAndUpdate(
        id,
        data,
        { new: true }
    );
};

// Cancel appointment
const cancelAppointment = async (id) => {
    return await Appointment.findByIdAndUpdate(
        id,
        { Status: 'Cancelled' },
        { new: true }
    );
};

// Complete appointment
const completeAppointment = async (id) => {
    return await Appointment.findByIdAndUpdate(
        id,
        { Status: 'Completed' },
        { new: true }
    );
};

// Mark as NoShow
const noShowAppointment = async (id) => {
    return await Appointment.findByIdAndUpdate(
        id,
        { Status: 'NoShow' },
        { new: true }
    );
};

// Delete appointment
const deleteAppointment = async (id) => {
    return await Appointment.findByIdAndDelete(id);
};

module.exports = {
    getAllAppointments,
    getAppointmentById,
    getAppointmentsByAgency,
    getAppointmentsByBooking,
    getAppointmentsByStatus,
    getAppointmentsByLocation,
    createAppointment,
    updateAppointment,
    cancelAppointment,
    completeAppointment,
    noShowAppointment,
    deleteAppointment
};