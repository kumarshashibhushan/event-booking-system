require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");

connectDB();

const app = express();
app.use(express.json());

// Mount auth routes both under /auth and at root so /register and /auth/register work
app.use("/auth", require("./routes/authRoutes"));
app.use("/", require("./routes/authRoutes"));
app.use("/events", require("./routes/eventRoutes"));
app.use("/book", require("./routes/bookingRoutes"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
