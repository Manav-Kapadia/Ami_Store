const nodemailer = require('nodemailer');

const sendContactQuery = async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ message: 'Please fill in all fields' });
  }

  try {
    // Config for Nodemailer
    // Note: In production, Manav needs to add real credentials to .env
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER || 'manavkapadia001@gmail.com',
        pass: process.env.EMAIL_PASS, // App password from Gmail
      },
    });

    const mailOptions = {
      from: email,
      to: 'manavkapadia001@gmail.com',
      subject: `New Query from Ami Store: ${subject}`,
      text: `
        Name: ${name}
        Email: ${email}
        Subject: ${subject}
        Message: ${message}
      `,
    };

    // If EMAIL_PASS is not set, we'll log it and mock success for now
    if (!process.env.EMAIL_PASS) {
      console.log('--- Mock Email Sending ---');
      console.log(mailOptions.text);
      console.log('--------------------------');
      return res.status(200).json({ 
        message: 'Query submitted successfully! (Mocked until EMAIL_PASS is configured in .env)' 
      });
    }

    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: 'Query sent successfully!' });
  } catch (error) {
    console.error('Email sending error:', error);
    res.status(500).json({ message: 'Failed to send query. Please try again later.' });
  }
};

module.exports = { sendContactQuery };
