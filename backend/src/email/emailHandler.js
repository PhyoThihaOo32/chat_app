import { resendClient, sender } from "../lib/resend.js";
import { createWelcomeEmail } from "./emailTemplate.js";

export const sendWelcomeEmail = async (email, userName, url) => {
  const { subject, html, text } = createWelcomeEmail({
    userName,
    url,
  });

  const { data, error } = await resendClient.emails.send({
    from: `${sender.name} <${sender.email}>`,
    to: email,
    subject,
    html,
    text, // HTML-only mail scores worse with spam filters
  });

  if (error) {
    console.error("Error sending Welcome Email", error);
    throw new Error("Failed to send welcome Email.");
  }
  console.log("Welcome Email sent successfully.", data);
};
