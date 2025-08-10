const nodemailer = require("nodemailer");
const transporter = nodemailer.createTransport({
  host: "smtp.zoho.in",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// const transporter = nodemailer.createTransport({
//   service: 'gmail',
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
// });

module.exports.emailConsultation = async (req, res) => {

  try {
    let mailOptions = {
      from: process.env.EMAIL_USER,
      to: "usa@eb5indians.com",
      subject: `New Inquiry | ABOUT EB-5`,
      html: `
  <h2>New Inquiry | ABOUT EB-5 Submission</h2>
      `,
    };

    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: "Email consultation successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Email not sent!", error });
  }
}

module.exports.liveChat = async (req, res) => {
  const { inputText } = req.body;

  try {
    let mailOptions = {
      from: process.env.EMAIL_USER,
      to: "usa@eb5indians.com",
      subject: `New Inquiry | Live Chat`,
      html: `
  <p><strong>Live Chat:</strong> ${inputText}</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: "Live Chat successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Email not sent!", error });
  }
}

module.exports.eb5Roadmap = async (req, res) => {
  const { email } = req.body;

  try {
    let mailOptions = {
      from: process.env.EMAIL_USER,
      to: "usa@eb5indians.com",
      subject: `New Inquiry | EB5 Roadmap`,
      html: `
        <p>Whatsapp No.: ${email}</p>
      `,
    };

    await transporter.sendMail(mailOptions);


    console.log("✅ Email sent successfully to:", email);

    res.json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Email not sent!", error });
  }
}

module.exports.newsletter = async (req, res) => {
  const { email } = req.body;

  try {
    let mailOptions = {
      from: process.env.EMAIL_USER,
      to: "usa@eb5indians.com",
      subject: `New Inquiry | EB5 Visa News`,
      html: `
        <p>Whatsapp No.: ${email}</p>
      `,
    };

    await transporter.sendMail(mailOptions);


    console.log("✅ Email sent successfully to:", email);

    res.json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Email not sent!", error });
  }
}

module.exports.eligibilityMail = async (req, res) => {
  const { name, email, phone, visaStatus, investmentAmount } = req.body;

  try {
    let mailOptions = {
      from: process.env.EMAIL_USER,
      to: "usa@eb5indians.com",
      subject: `New Inquiry | EB5 Eligibility`,
      html: `
  <p><strong>Full Name:</strong> ${name}</p>
  <p><strong>Email Address:</strong> ${email}</p>
  <p><strong>Phone Number:</strong> ${phone}</p>
  <p><strong>Visa Status:</strong> ${visaStatus || "Not provided"}</p>
  <p><strong>Investment Amount:</strong> ${investmentAmount || "Not provided"}</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Email not sent!", error });
  }
}


module.exports.downloadGuideMail = async (req, res) => {
  const { name, email, phone } = req.body;

  try {
    let mailOptions = {
      from: process.env.EMAIL_USER,
      to: "usa@eb5indians.com",
      subject: `New Inquiry | Download EB5 Visa Guide`,
      html: `
  <p><strong>Full Name:</strong> ${name}</p>
  <p><strong>Email Address:</strong> ${email}</p>
  <p><strong>Phone Number:</strong> ${phone}</p>`,
    };

    //  let userMailOptions = {
    //   from: process.env.EMAIL_USER,
    //   to: email,
    //   subject: `Eligible for EB5`,
    //   html: `
    //     Thank you for submitting form, we will contact you soon.
    //   `,
    // };

    await transporter.sendMail(mailOptions);
    // await transporter.sendMail(userMailOptions);
    res.json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Email not sent!", error });
  }
}

module.exports.contactUsMail = async (req, res) => {
  const { name, email, phone, message } = req.body;

  try {
    let mailOptions = {
      from: process.env.EMAIL_USER,
      to: "rutulkakadiya973@gmail.com",
      subject: `EB5 Download Guide`,
      html: `
  <h2>EB5 Download Guide Submission</h2>
  <p><strong>Full Name:</strong> ${name}</p>
  <p><strong>Email Address:</strong> ${email}</p>
  <p><strong>Phone Number:</strong> ${phone}</p>
  <p><strong>Message:</strong> ${message}</p>`,
    };

    //  let userMailOptions = {
    //   from: process.env.EMAIL_USER,
    //   to: email,
    //   subject: `Eligible for EB5`,
    //   html: `
    //     Thank you for submitting form, we will contact you soon.
    //   `,
    // };

    await transporter.sendMail(mailOptions);
    // await transporter.sendMail(userMailOptions);
    res.json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Email not sent!", error });
  }
}