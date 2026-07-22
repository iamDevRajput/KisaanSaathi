const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    expertId: { type: String, required: true },
    expertName: { type: String },
    farmerName: { type: String, default: "Farmer" },
    mode: { type: String, required: true },
    date: { type: String, required: true },
    timeSlot: { type: String, required: true },
    topic: { type: String, required: true },
    crop: { type: String, default: "" },
    description: { type: String, default: "" },
    roomId: { type: String },
    meetLink: { type: String },
    status: { type: String, default: "confirmed" },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Booking = mongoose.model("Booking", bookingSchema);

async function addBooking(booking) {
  return Booking.create(booking);
}

async function getAllBookings() {
  return Booking.find().sort({ createdAt: -1 }).lean();
}

async function getBookingById(id) {
  return Booking.findOne({ id }).lean();
}

module.exports = {
  Booking,
  addBooking,
  getAllBookings,
  getBookingById,
};
