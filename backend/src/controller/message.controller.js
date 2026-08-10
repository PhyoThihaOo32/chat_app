import mongoose from "mongoose";
import cloudinary from "../lib/cloudinary.js";
import Message from "../models/Message.js";
import User from "../models/User.js";

export const getAllContacts = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;
    const filteredUsers = await User.find({
      _id: { $ne: loggedInUserId },
    }).select("-password");

    res.status(200).json(filteredUsers);
  } catch (error) {
    console.error("Error in getAllContacts", error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const getMessagesByUserId = async (req, res) => {
  try {
    const myId = req.user._id;
    const { id: userToChatId } = req.params;

    // without this, a non-id like /api/messages/hello throws a CastError
    // and surfaces as a 500 instead of a 400
    if (!mongoose.isValidObjectId(userToChatId)) {
      return res.status(400).json({ message: "Invalid user id." });
    }

    const message = await Message.find({
      $or: [
        { senderId: myId, receiverId: userToChatId },
        { senderId: userToChatId, receiverId: myId },
      ],
    }).sort({ createdAt: 1 }); // oldest first - find() order is not guaranteed

    res.status(200).json(message);
  } catch (error) {
    console.log("Error in getMessage controller.", error);
    res.status(500).json({
      message: "Internal Server Error.",
    });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const { text, image } = req.body;
    const { id: receiverId } = req.params;
    const senderId = req.user._id;

    if (!mongoose.isValidObjectId(receiverId)) {
      return res.status(400).json({ message: "Invalid receiver id." });
    }

    // neither field is required by the schema, so without this an empty
    // POST creates a blank message
    if (!text?.trim() && !image) {
      return res
        .status(400)
        .json({ message: "Message must have text or an image." });
    }

    let imageUrl;
    if (image) {
      // basic validation for data URI images to reduce abuse risk
      if (typeof image !== "string") {
        return res.status(400).json({ message: "Invalid image format" });
      }

      const dataUriMatch = image.match(
        /^data:(image\/(png|jpeg|jpg|webp));base64,([A-Za-z0-9+/=]+)$/,
      );

      if (!dataUriMatch) {
        return res.status(400).json({
          message:
            "Invalid image data URI. Expected base64-encoded PNG/JPEG/WEBP.",
        });
      }

      const mimeType = dataUriMatch[1];
      const base64Payload = dataUriMatch[3];

      // enforce a maximum image size (e.g. 5MB) to avoid overly large uploads
      const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB
      const imageSizeBytes = Buffer.byteLength(base64Payload, "base64");

      if (imageSizeBytes > MAX_IMAGE_SIZE_BYTES) {
        return res
          .status(413)
          .json({ message: "Image is too large. Max size is 5MB." });
      }

      // upload the validated image to Cloudinary using a preset
      const uploadResponse = await cloudinary.uploader.upload(image, {
        upload_preset: "message_images", // configure this preset in Cloudinary
        resource_type: "image",
        overwrite: false,
      });

      imageUrl = uploadResponse.secure_url;
    }

    const newMessage = new Message({
      senderId,
      receiverId,
      text,
      image: imageUrl,
    });
    await newMessage.save();

    // todo: send message in real-time if user is online - socket.io
    res.status(201).json(newMessage);
  } catch (error) {
    console.log("Error in sendMessage route,", error);
    res.status(500).json({
      message: "Internal Server Error.",
    });
  }
};

// get chatPartners
export const getChatPartners = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;

    // find all the messages that user send or received
    const messages = await Message.find({
      $or: [{ senderId: loggedInUserId }, { receiverId: loggedInUserId }],
    });

    // get the chatPartnerId
    const chatPartnerIds = [
      // remove the duplicated id
      ...new Set(
        // if user the one who send the message then get the id of the receiver if not(user is the receiver) then get the sender Id
        messages.map((message) =>
          message.senderId.equals(loggedInUserId)
            ? message.receiverId.toString()
            : message.senderId.toString(),
        ),
      ),
    ];

    // get chatPartners
    const chatPartners = await User.find({
      _id: { $in: chatPartnerIds },
    }).select("-password");

    res.status(200).json(chatPartners);
  } catch (error) {
    console.error("Error in getChatPartners route.", error);
    res.status(500).json({
      message: "Internal Server Error.",
    });
  }
};
