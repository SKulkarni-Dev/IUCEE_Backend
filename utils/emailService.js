const axios = require("axios");

const sendConfirmationEmail = async (fullName, email, areaOfInterest) => {

    await axios.post(
        "https://api.brevo.com/v3/smtp/email",
        {
            sender: {
                name: "IUCEE Student Chapter",
                email: "kletechiucee26@gmail.com"
            },

            to: [
                {
                    email,
                    name: fullName
                }
            ],

            subject: "🎉 Registration Successful - IUCEE Student Chapter",

            htmlContent: `
                <div style="font-family:Arial,sans-serif;padding:30px;background:#f5f5f5;">
                    <div style="max-width:600px;margin:auto;background:#fff;border-radius:10px;padding:30px;">
                        <h2 style="color:#2563eb;">Welcome to IUCEE Student Chapter!</h2>

                        <p>Hi <b>${fullName}</b>,</p>

                        <p>Thank you for registering with the <b>IUCEE Student Chapter</b>.</p>

                        <p>Your registration has been received successfully.</p>

                        <hr>

                        <p><b>Name:</b> ${fullName}</p>
                        <p><b>Email:</b> ${email}</p>
                        <p><b>Area of Interest:</b> ${areaOfInterest}</p>

                        <hr>

                        <p>We look forward to seeing you at our upcoming events.</p>

                        <br>

                        <p>Regards,<br><b>IUCEE Student Chapter</b></p>
                    </div>
                </div>
            `
        },
        {
            headers: {
                "api-key": process.env.BREVO_API_KEY,
                "Content-Type": "application/json"
            }
        }
    );

};

module.exports = sendConfirmationEmail;