import express from "express";
const router = express.Router();
import {
  getAllContacts,
  getMessagesByUserId,
  sendMessage,
  getChatPartners,
} from "../controller/message.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";
import { arcjetProtection } from "../middleware/arcjet.middleware.js";

// protect route
router.use(arcjetProtection, protectRoute);

// get all contacts
router.get("/contacts", getAllContacts);

// // get all chats
router.get("/chats", getChatPartners);

// // get messages by userId
router.get("/:id", getMessagesByUserId);

// // send a message
router.post("/send/:id", sendMessage);

export default router;
