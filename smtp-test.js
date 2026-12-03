const nodemailer = require('nodemailer');

async function test() {

    const transporter = nodemailer.createTransport({
        host: 'mail.bluediamondresearch.com',
        port: 465,
        secure: true,
        auth: {
            user: 'tarun@bluediamondresearch.com',
            pass: 'YOUR_PASSWORD'
        },
        logger: true,
        debug: true
    });

    try {

        await transporter.verify();
        console.log("Verified!");

        const info = await transporter.sendMail({
            from: 'dev@webwiders.com',
            to: 'pboalvjkuxidwfomgg@onldm.net',
            subject: 'SMTP Test',
            text: 'Hello'
        });

        console.log(info);

    } catch (err) {
        console.error(err);
    }
}

test();