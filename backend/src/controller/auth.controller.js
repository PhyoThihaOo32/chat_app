import validator from "validator";
const { isEmail, isStrongPassword } = validator;
import User from "./../models/User.js"; // import User model
import bcrypt from "bcryptjs";
import { generateToken } from "../lib/utils.js";
import { sendWelcomeEmail } from "../email/emailHandler.js";
import { ENV } from "./../lib/env.js";
import cloudinary from "../lib/cloudinary.js";

export const signup = async (req, res) => {
  const { fullName, password } = req.body ?? {};
  const email = String(req.body?.email ?? "")
    .toLowerCase()
    .trim();
  try {
    // validation
    // typeof check: isStrongPassword throws on a non-string (number, object,
    // array), which would surface as a 500 instead of a clean 400
    if (!fullName || !email || typeof password !== "string" || !password) {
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
        message:
          "Password must be at least 8 characters and include an uppercase letter, a lowercase letter, a number, and a symbol.",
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

    // generate token
    generateToken(newUser._id, res);

    // not awaited: a Resend outage must not fail a signup that already succeeded
    sendWelcomeEmail(newUser.email, newUser.fullName, ENV.CLIENT_URL).catch(
      (error) => {
        console.error("Welcome email Failed.", error.message);
      },
    );

    return res.status(201).json({
      _id: newUser._id,
      fullName: newUser.fullName,
      email: newUser.email,
      profilePic: newUser.profilePic,
    });
  } catch (error) {
    // two requests can both pass the findOne check before either saves;
    // the unique index is what actually catches it
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email already exist",
      });
    }
    console.log("Error in signup controller: ", error.message);
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const login = async (req, res) => {
  const email = String(req.body?.email ?? "")
    .toLowerCase()
    .trim();
  const { password } = req.body ?? {};

  try {
    // bcrypt.compare throws "Illegal arguments" on a missing/non-string
    // password, which would surface as a 500 instead of a clean 400
    if (!email || typeof password !== "string" || !password) {
      return res.status(400).json({
        message: "Email and password are required.",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: `Invalid credentails.`, // never tell the client which one is incorrect: password or email
      });
    }

    // check the password - compare with hashed password
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect)
      return res.status(400).json({
        message: `Invalid Credentials.`,
      });

    // generate token
    generateToken(user._id, res);

    res.status(200).json({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      profilePic: user.profilePic,
    });
  } catch (error) {
    console.log("Error in login controller: ", error.message);
    res.status(500).json({ message: "Internal Server Error." });
  }
};

export const logout = (_, res) => {
  // empty the cookie
  // the browser only overwrites a cookie when httpOnly/sameSite/secure match
  // the ones it was set with, so these must mirror generateToken()
  res.cookie("jwt", "", {
    maxAge: 0,
    httpOnly: true,
    sameSite: "strict",
    secure: ENV.NODE_ENV === "production",
  });
  res.status(200).json({
    message: "Logged out Successfully.",
  });
};

export const updateProfile = async (req, res) => {
  try {
    const { profilePic } = req.body;
    if (!profilePic)
      return res.status(400).json({
        message: "Profile Pic is required.",
      });

    const userId = req.user._id;
    const uploadResponse = await cloudinary.uploader.upload(profilePic);
    /**
     * secure_url   → HTTPS URL of the uploaded image
     * public_id    → Cloudinary identifier for the image
     * width        → Image width
     * height       → Image height
     * format       → Image format
     */
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { profilePic: uploadResponse.secure_url },
      { new: true },
    );

    res.status(200).json({
      _id: updatedUser._id,
      fullName: updatedUser.fullName,
      email: updatedUser.email,
      profilePic: updatedUser.profilePic,
    });
  } catch (error) {
    console.log("Error in updateProfile controller: ", error.message);
    res.status(500).json({ message: "Internal Server Error." });
  }
};
