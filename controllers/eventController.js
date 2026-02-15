const Event = require("../models/Event");
const Booking = require("../models/Booking");
const { eventQueue } = require("../jobs/queue");

exports.createEvent = async (req, res) => {
  const event = await Event.create({
    ...req.body,
    organizer: req.user.id,
  });
  res.send(event);
};

exports.updateEvent = async (req, res) => {
  const event = await Event.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  const bookings = await Booking.find({ event: event._id }).populate(
    "customer",
  );

  await eventQueue.add({ eventId: event._id });

  res.send(event);
};

exports.getEvents = async (req, res) => {
  const events = await Event.find();
  res.send(events);
};
