const nodemailer = require('nodemailer');

class MailService {
    constructor() {

        this.transporter = nodemailer.createTransport({
            host: process.env.MAIL_HOST,
            port: 465,
            secure: true,
            auth: {
                user: process.env.MAIL_USER,
                pass: process.env.MAIL_PASSWORD
            },
            tls: {
                rejectUnauthorized: false
            },
            connectionTimeout: 10000
        });

    }

    async sendPasswordResetEmail(email, name, resetLink) {
        console.log(email);
        const info = await this.transporter.sendMail({
            from: process.env.MAIL_FROM,
            to: email,
            subject: 'Reset Your Password',
            html: `<h2>Hello ${name},</h2>

                <p>You requested to reset your password.</p>

                <p>
                    Click the button below to reset it.
                </p>

                <a
                    href="${resetLink}"
                    style="
                        background:#0d6efd;
                        color:#fff;
                        padding:10px 18px;
                        text-decoration:none;
                        border-radius:4px;
                    "
                >
                    Reset Password
                </a>

                <p>
                    This link will expire in 1 hour.
                </p>

                <p>
                    If you didn't request this, please ignore this email.
                </p>`
        });

        console.log('Mail sent info:', info.messageId, info.response);
    }
}

module.exports = new MailService();
