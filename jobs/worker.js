const { bookingQueue, eventQueue } = require("./queue");

bookingQueue.process(async (job) => {
  console.log("Sending booking confirmation email to:", job.data.email);
});

eventQueue.process(async (job) => {
  console.log("Notifying customers about event update:", job.data.eventId);
});
