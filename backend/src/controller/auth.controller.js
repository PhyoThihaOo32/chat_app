import validator from "validator";
const { isEmail, isStrongPassword } = validator;
import User from "./../models/User.js"; // import User model
import bcrypt from "bcryptjs";
import { generateToken } from "../lib/utils.js";
import { sendWelcomeEamil } from "../email/emailHandler.js";
import { ENV } from "./../lib/env.js";

export const signup = async (req, res) => {
  const { fullName, password } = req.body ?? {};
  const email = String(req.body?.email ?? "")
    .toLowerCase()
    .trim();
  try {
    // validation
    if (!fullName || !email || !password) {
      return res.status(400).json({
        message: "All fields are required.",
      });
    }

    // if valid email
    if (!isEmail(email)) {
      return res.status(400).json({
        message: "Invalid Email.",
      });
    }

    // if valid password
    if (!isStrongPassword(password)) {
      return res.status(400).json({
        message: "Invalid Password.",
      });
    }

    // if email already exist

    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({
        message: "Email already exist",
      });
    }

    // hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt); // take user password - add salt -> then hash

    // create new user

    const newUser = await User.create({
      fullName,
      email,
      password: hashedPassword,
    });
    console.log(newUser);

    if (newUser) {
      // generate token
      generateToken(newUser._id, res);
      sendWelcomeEamil(newUser.email, newUser.fullName, ENV.CLIENT_URL).catch(
        (error) => {
          console.error("Welcome email Failed.", error);
        },
      );

      return res.status(201).json({
        _id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        profilePic: newUser.profilePic,
      });
    }
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
