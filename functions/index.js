const functions = require("firebase-functions");
const admin = require("firebase-admin");
const nodemailer = require("nodemailer");

admin.initializeApp();

// IMPORTANT: You will need to configure these environment variables.
// I will guide you on how to do this securely.
const gmailEmail = functions.config().gmail.email;
const gmailPassword = functions.config().gmail.password;

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: gmailEmail,
    pass: gmailPassword,
  },
});

exports.sendEmailOnNewMessage = functions.firestore
  .document("messages/{messageId}")
  .onCreate((snap) => {
    const messageData = snap.data();

    const mailOptions = {
      from: `"Your Portfolio" <${gmailEmail}>`,
      to: "gchakotiya@gmail.com",
      subject: `New Contact Form Message from ${messageData.name}`,
      html: `
        <p><strong>Name:</strong> ${messageData.name}</p>
        <p><strong>Email:</strong> ${messageData.email}</p>
        <p><strong>Message:</strong></p>
        <p>${messageData.message}</p>
      `,
    };

    return transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error("Error sending email:", error);
        return;
      }
      console.log("Email sent successfully:", info.response);
    });
  });
