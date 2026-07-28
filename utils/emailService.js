const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: "smtp-relay.brevo.com",
    port: 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});
const sendConfirmationEmail = async (fullName, email, areaOfInterest) => {

    const mailOptions = {
        from: `"IUCEE Student Chapter" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "🎉 Registration Successful - IUCEE Student Chapter",
        html: `
            <div style="font-family:Arial,sans-serif;padding:30px;background:#f5f5f5;">
                <div style="max-width:600px;margin:auto;background:white;border-radius:10px;padding:30px;">

                    <h2 style="color:#2563eb;">
                        Welcome to IUCEE Student Chapter!
                    </h2>

                    <p>Hi <strong>${fullName}</strong>,</p>

                    <p>
                        Thank you for registering with the
                        <strong>IUCEE Student Chapter</strong>.
                    </p>

                    <p>
                        Your registration has been received successfully.
                    </p>

                    <hr>

                    <h3>Your Details</h3>

                    <p><strong>Name:</strong> ${fullName}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Area of Interest:</strong> ${areaOfInterest}</p>

                    <hr>

                    <p>
                        We will contact you soon regarding upcoming
                        events, workshops, mentorship programs and opportunities.
                    </p>

                    <br>

                    <p>
                        Regards,<br>
                        <strong>IUCEE Student Chapter</strong>
                    </p>

                </div>
            </div>
        `
    };

    try {
    console.log("Checking SMTP connection...");
    await transporter.verify();
    console.log("✅ SMTP connection verified");

    console.log("Sending email...");
    const info = await transporter.sendMail(mailOptions);

    console.log("✅ Email sent:", info.messageId);

} catch (err) {
    console.error("❌ SMTP Error:");
    console.error(err);
    throw err;
}
};

module.exports = sendConfirmationEmail;