const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const validator = require("validator");
const jwt = require("jsonwebtoken");
const createToken = (_id) => {
  return jwt.sign(
    { _id }, 
    "asasd2345234fasfasd#%#%^#^", 
    { expiresIn: "3d" }
  );
};
const signupUser = async (req, res) => {
  const { email, password } = req.body;
     if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  if(!validator.isEmail(email))
  {
    return res.status(400).json({ message: "Email is not valid ." });
  }
  if(!validator.isStrongPassword(password))
  {
    return res.status(400).json({ message: "Password is not strong enough." })
  }
  try {
    const exist = await User.findOne({ email });
    if (exist) {
      return res.status(409).json({ message: "The user already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    const user = await User.create({ email, password: hash });
      const token = createToken(user._id);
    res.status(201).json({
      message: "User creation successful.",
          Token : token
    }); 
  } catch (err) {
    console.error("Signup error:", err); // log actual error
    res.status(400).json({ message: "Failed to create user due to error." });
  }
};


const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Incorrect email" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = createToken(user._id);
    res.status(200).json({
      message: "Login successful.",
      Token : token,
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Error logging in to the server." });
  }
};


module.exports = {
  signupUser,
  loginUser,
};
