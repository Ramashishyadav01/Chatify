import { resendClient, sender } from "../lib/resend.js";
import {
  createWelcomeEmailTemplate,
  createResetPasswordEmailTemplate,
  createResetSuccessEmailTemplate,
} from "../emails/emailTemplates.js";

export const sendWelcomeEmail = async (email, name, clientURL) => {
  const { data, error } = await resendClient.emails.send({
    from: `${sender.name} <${sender.email}>`,
    to: email,
    subject: "Welcome to Chatify!",
    html: createWelcomeEmailTemplate(name, clientURL),
  });

  if (error) {
    console.error("Error sending welcome email:", error);
    throw new Error("Failed to send welcome email");
  }

  console.log("Welcome Email sent successfully", data);
};

export const sendResetPasswordEmail = async (email, name, resetURL) => {
  const { data, error } = await resendClient.emails.send({
    from: `${sender.name} <${sender.email}>`,
    to: email,
    subject: "Reset your Chatify password",
    html: createResetPasswordEmailTemplate(name, resetURL),
  });

  if (error) {
    console.error("Error sending password reset email:", error);
    throw new Error("Failed to send password reset email");
  }

  console.log("Password reset email sent successfully", data);
};

export const sendResetSuccessEmail = async (email, name) => {
  const { data, error } = await resendClient.emails.send({
    from: `${sender.name} <${sender.email}>`,
    to: email,
    subject: "Chatify password successfully reset",
    html: createResetSuccessEmailTemplate(name),
  });

  if (error) {
    console.error("Error sending reset success email:", error);
  } else {
    console.log("Password reset success email sent", data);
  }
};
