require('dotenv').config();
const nodemailer = require('nodemailer');

(async () => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: parseInt(process.env.EMAIL_PORT, 10),
      secure: process.env.EMAIL_SECURE === "true", // false for port 587
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false, // important for local testing
      },
    });

    await transporter.verify();
    console.log("✅ SMTP connection verified successfully");

    const info = await transporter.sendMail({
      from: `"Analytiq 5.0" <${process.env.EMAIL_USER}>`,
      to: "yourtestrecipient@gmail.com", // replace with your real recipient
      subject: "SMTP Test - Gmail",
      html: "<p>Hello from Gmail SMTP 🎉</p>",
    });

    console.log("📧 Test email sent:", info.messageId);
  } catch (error) {
    console.error("❌ Error:", error);
  }
})();
