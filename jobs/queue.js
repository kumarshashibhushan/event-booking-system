const Queue = require("bull");

const bookingQueue = new Queue("bookingQueue", process.env.REDIS_URL);
const eventQueue = new Queue("eventQueue", process.env.REDIS_URL);

module.exports = { bookingQueue, eventQueue };
