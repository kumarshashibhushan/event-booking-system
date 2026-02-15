const Booking = require("../models/Booking");
const { bookingQueue } = require("../jobs/queue");
const User = require("../models/User");

exports.bookEvent = async (req, res) => {
  const booking = await Booking.create({
    event: req.body.eventId,
    customer: req.user.id,
  });

  const user = await User.findById(req.user.id);

  await bookingQueue.add({ email: user.email });

  res.send(booking);
};
