const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;
  const hash = await bcrypt.hash(password, 10);

  const user = await User.create({ name, email, password: hash, role });
  res.send(user);
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).send("Email and password required");

    const user = await User.findOne({ email });
    if (!user) return res.status(400).send("Invalid credentials");

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).send("Invalid credentials");

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
    );

    res.send({ token });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};
