let nodemailer = require('nodemailer');

let transporter = nodemailer.createTransport({
    host: "sandbox.smtp.mailtrap.io",
    port: 2525,
    auth: {
        user: "89c0396b64702e",
        pass: "51e738369b3b02"
    }
});

module.exports = {
    sendPasswordEmail: async function (toEmail, username, password) {
        let mailOptions = {
            from: '"Admin" <admin@example.com>',
            to: toEmail,
            subject: 'Tai khoan cua ban da duoc tao',
            html: `
                <h3>Chao ${username},</h3>
                <p>Tai khoan cua ban da duoc tao thanh cong.</p>
                <p><strong>Username:</strong> ${username}</p>
                <p><strong>Password:</strong> ${password}</p>
                <p>Vui long doi mat khau sau khi dang nhap.</p>
            `
        };
        let info = await transporter.sendMail(mailOptions);
        return info;
    }
};