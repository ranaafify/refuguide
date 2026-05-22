const Payment = require('./payment.model');

// Get all payments
const getAllPayments = async () => {
    return await Payment.find()
        .populate('booking_id', 'booking_date purpose booking_status')
        .populate('userprofile_id', 'first_name last_name email')
        .populate('step_id', 'name');
};

// Get payment by ID
const getPaymentById = async (id) => {
    return await Payment.findById(id)
        .populate('booking_id', 'booking_date purpose booking_status')
        .populate('userprofile_id', 'first_name last_name email')
        .populate('step_id', 'name');
};

// Get payments by booking
const getPaymentsByBooking = async (bookingId) => {
    return await Payment.find({ booking_id: bookingId })
        .populate('booking_id', 'booking_date purpose booking_status')
        .populate('userprofile_id', 'first_name last_name email');
};

// Get payments by userprofile
const getPaymentsByUserProfile = async (userprofileId) => {
    return await Payment.find({ userprofile_id: userprofileId })
        .populate('booking_id', 'booking_date purpose booking_status')
        .populate('userprofile_id', 'first_name last_name email');
};

// Get payments by status
const getPaymentsByStatus = async (status) => {
    return await Payment.find({ payment_status: status })
        .populate('booking_id', 'booking_date purpose booking_status')
        .populate('userprofile_id', 'first_name last_name email');
};

// Get payments by method
const getPaymentsByMethod = async (method) => {
    return await Payment.find({ payment_method: method })
        .populate('booking_id', 'booking_date purpose booking_status')
        .populate('userprofile_id', 'first_name last_name email');
};

// Get total amount by userprofile
const getTotalAmountByUser = async (userprofileId) => {
    const result = await Payment.aggregate([
        { $match: { userprofile_id: userprofileId, payment_status: 'Completed' } },
        { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    return result[0]?.total || 0;
};

// Create new payment
const createPayment = async (data) => {
    const payment = new Payment(data);
    return await payment.save();
};

// Update payment
const updatePayment = async (id, data) => {
    return await Payment.findByIdAndUpdate(
        id,
        data,
        { new: true }
    );
};

// Complete payment
const completePayment = async (id) => {
    return await Payment.findByIdAndUpdate(
        id,
        { payment_status: 'Completed' },
        { new: true }
    );
};

// Fail payment
const failPayment = async (id) => {
    return await Payment.findByIdAndUpdate(
        id,
        { payment_status: 'Failed' },
        { new: true }
    );
};

// Refund payment
const refundPayment = async (id) => {
    return await Payment.findByIdAndUpdate(
        id,
        { payment_status: 'Refunded' },
        { new: true }
    );
};

// Cancel payment
const cancelPayment = async (id) => {
    return await Payment.findByIdAndUpdate(
        id,
        { payment_status: 'Cancelled' },
        { new: true }
    );
};

// Delete payment
const deletePayment = async (id) => {
    return await Payment.findByIdAndDelete(id);
};

module.exports = {
    getAllPayments,
    getPaymentById,
    getPaymentsByBooking,
    getPaymentsByUserProfile,
    getPaymentsByStatus,
    getPaymentsByMethod,
    getTotalAmountByUser,
    createPayment,
    updatePayment,
    completePayment,
    failPayment,
    refundPayment,
    cancelPayment,
    deletePayment
};