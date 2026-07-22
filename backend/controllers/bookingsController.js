const { addBooking, getAllBookings, getBookingById } = require("../models/bookingsModel");

function generateRoomId() {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let id = "KisanSathi-";
  for (let i = 0; i < 10; i += 1) {
    id += chars[Math.floor(Math.random() * chars.length)];
  }
  return id;
}

exports.createBooking = async (req, res) => {
  const { expertId, expertName, mode, date, timeSlot, topic, crop, description, farmerName } = req.body;

  if (!expertId || !mode || !date || !timeSlot || !topic) {
    return res.status(400).json({ success: false, message: "Missing required fields" });
  }

  const roomId = generateRoomId();
  const meetLink = mode === "Video Call" ? `https://meet.jit.si/${roomId}` : null;

  const booking = {
    id: `booking-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    expertId,
    expertName,
    farmerName: farmerName || "Farmer",
    mode,
    date,
    timeSlot,
    topic,
    crop: crop || "",
    description: description || "",
    roomId,
    meetLink,
    status: "confirmed",
  };

  try {
    const savedBooking = await addBooking(booking);
    return res.status(201).json({
      success: true,
      data: savedBooking,
      message: `Booking confirmed! ${mode === "Video Call" ? "Your video call link is ready." : "Voice call details shared."}`,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to create booking.", error: error.message });
  }
};

exports.listBookings = async (req, res) => {
  try {
    const bookings = await getAllBookings();
    return res.json({ success: true, data: bookings });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to load bookings.", error: error.message });
  }
};

exports.getBookingById = async (req, res) => {
  try {
    const booking = await getBookingById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: "Booking not found" });
    }
    return res.json({ success: true, data: booking });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to load booking.", error: error.message });
  }
};
