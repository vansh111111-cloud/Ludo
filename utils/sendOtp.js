const transporter = require("./mailer");

const sendOtp = async (email, username, otp)=>{

    const mailOptions={

        from:`LUDO X <${process.env.EMAIL_USER}>`,

        to:email,

        subject:"Your LUDO X Verification Code",

        html:`

        <div style="font-family:Arial,sans-serif;background:#0f0f0f;padding:30px;color:#ffffff">

            <div style="max-width:600px;margin:auto;background:#1c1c1c;border-radius:12px;padding:30px">

                <h1 style="color:#ff3b3b;text-align:center">
                    LUDO X
                </h1>

                <h2>Hello ${username},</h2>

                <p>

                    Thank you for creating your account.

                </p>

                <p>

                    Your verification code is:

                </p>

                <div style="font-size:36px;font-weight:bold;letter-spacing:8px;background:#ffffff;color:#000;padding:20px;border-radius:8px;text-align:center">

                    ${otp}

                </div>

                <p>

                    This OTP will expire in
                    <b>3 minutes.</b>

                </p>

                <p>

                    Never share this OTP with anyone.

                </p>

                <hr>

                <p style="font-size:12px;color:#999">

                    If you didn't request this account,
                    please ignore this email.

                </p>

            </div>

        </div>

        `

    };

    await transporter.sendMail(mailOptions);

};

module.exports=sendOtp;
