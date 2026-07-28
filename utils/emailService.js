const Brevo = require("@getbrevo/brevo");

const apiInstance = new Brevo.TransactionalEmailsApi();

apiInstance.setApiKey(
    Brevo.TransactionalEmailsApiApiKeys.apiKey,
    process.env.BREVO_API_KEY
);

const sendConfirmationEmail = async (fullName, email, areaOfInterest) => {

    const emailData = {
        sender: {
            name: "IUCEE Student Chapter",
            email: "kletechiucee26@gmail.com"
        },

        to: [
            {
                email: email,
                name: fullName
            }
        ],

        subject: "🎉 Registration Successful - IUCEE Student Chapter",

        htmlContent: `
        <div style="font-family:Arial,sans-serif;padding:30px;background:#f5f5f5;">
            <div style="max-width:600px;margin:auto;background:#ffffff;border-radius:10px;padding:30px">

                <h2 style="color:#2563eb">
                    Welcome to IUCEE Student Chapter!
                </h2>

                <p>Hi <b>${fullName}</b>,</p>

                <p>
                    Thank you for registering with the
                    <b>IUCEE Student Chapter</b>.
                </p>

                <p>Your registration has been received successfully.</p>

                <hr>

                <p><b>Name:</b> ${fullName}</p>
                <p><b>Email:</b> ${email}</p>
                <p><b>Area of Interest:</b> ${areaOfInterest}</p>

                <hr>

                <p>
                    We look forward to seeing you at our upcoming
                    events, workshops and mentorship programs.
                </p>

                <br>

                <p>
                    Regards,<br>
                    <b>IUCEE Student Chapter</b>
                </p>

            </div>
        </div>
        `
    };

    await apiInstance.sendTransacEmail(emailData);
};

module.exports = sendConfirmationEmail;