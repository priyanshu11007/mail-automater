require("dotenv").config();
const fs = require("fs");
const nodemailer = require("nodemailer");

// ✅ Load sender credentials from .env
const senderEmail = process.env.SENDER_EMAIL;
const senderPassword = process.env.SENDER_PASSWORD;

// ✅ Load HR JSON file (default or passed as argument)
const filePath = process.argv[2] || "hr_list.json";
if (!fs.existsSync(filePath)) {
  console.error(`❌ JSON file "${filePath}" not found.`);
  process.exit(1);
}

// ✅ Read HR list
const hrList = JSON.parse(fs.readFileSync(filePath, "utf8"));

// ✅ Create transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: senderEmail,
    pass: senderPassword,
  },
});

// ✅ Mail template
const createMailBody = (firstName, lastName, companyName) => `
Hi ${firstName},

I hope you’re doing well. I’m Priyanshu Priyadarshi, a final-year B.E. student at MS Ramaiah Institute of Technology, and I’m interested in Software Development Engineer (SDE) opportunities — both internship and full-time — at ${companyName}.

I have a strong foundation in C++, Data Structures & Algorithms, and backend development using Node.js, Express.js, and MongoDB. I’m eager to apply my skills to real-world challenges and contribute effectively to your team.

Please find my resume attached for your review.

Best regards,
Priyanshu Priyadarshi
📧 priyadarshi6982@gmail.com | 📱 +91 9128958080
`;

// ✅ Main function
async function sendMails() {
  for (const hr of hrList) {
    const { firstName, lastName, companyName, emailId } = hr;

    const mailOptions = {
      from: senderEmail,
      to: emailId,
      subject: `Application for SDE Internship / Full-Time Role at ${companyName}`,
      text: createMailBody(firstName, lastName, companyName),
      attachments: [
        {
          filename: "Priyanshu_Priyadarshi_Resume.pdf",
          path: "./resume.pdf",
        },
      ],
    };

    try {
      await transporter.sendMail(mailOptions);
      console.log(`✅ Mail sent successfully to ${firstName} ${lastName} (${companyName})`);
    } catch (err) {
      console.error(`❌ Failed to send mail to ${firstName} ${lastName} (${companyName}):`, err.message);
    }
  }
}

// ✅ Run
sendMails();
