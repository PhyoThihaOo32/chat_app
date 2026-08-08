import cloudinary from "../lib/cloudinary.js";
import Message from "../models/Message.js";
import User from "../models/User.js";

export const getAllContacts = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;
    console.log(loggedInUserId);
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

    const message = await Message.find({
      $or: [
        { senderId: myId, receiverId: userToChatId },
        { senderId: userToChatId, receiverId: myId },
      ],
    });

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

    let imageUrl;
    if (image) {
      // upload the image to cloudinary
      const uploadResponse = await cloudinary.uploader.upload(image);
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
        messages.map(
          (message) => message.senderId,
          isEqual(loggedInUserId)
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
