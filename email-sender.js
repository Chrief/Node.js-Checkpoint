const nodemailer = require("nodemailer");

async function sendEmail() {
  // Create test account (fake email)
  let testAccount = await nodemailer.createTestAccount();

  // Create transporter
  let transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    secure: false,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });

  // Email details
  let info = await transporter.sendMail({
    from: '"Node Test" <node@test.com>',
    to: "student@test.com",
    subject: "Hello from Node",
    text: "This is a test email sent using Nodemailer!",
  });

  console.log("✅ Email sent successfully!");
  console.log("📩 Preview URL: ", nodemailer.getTestMessageUrl(info));
}

sendEmail();
