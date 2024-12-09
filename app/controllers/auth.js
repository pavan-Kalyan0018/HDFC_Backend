const bcrypt = require("bcrypt");
const { User } = require("../../models")
const { generateToken } = require("../utils/auth");
const nodemailer = require("nodemailer");

const register = async (req, res) => {
    const {employecode, name, email,mobilenumber,chosegame, password } = req.body;
    const user = await User.findOne({ where: { email: email } });

    if (user) {
        throw new Error("User already exists! Please login with your credentials.");
    }

    const today = new Date();
    const result = today.setDate(
        today.getDate() + process.env.PASSWORDEXPIRY
    );
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
        employeeCode:employecode,
        name,
        email,
        mobilenumber,
        choosegame:chosegame,
        password:hashedPassword,
        passwordExpiry: new Date(result)
    })
    if (newUser) {
        const transporter = nodemailer.createTransport({
            host: process.env.EMAIL_HOST,
            port: parseInt(process.env.EMAIL_PORT, 10),
            secure: process.env.EMAIL_SECURE === "true",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        const mailOptions = {
            from: `"Analytiq 5.0" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "Thank You for Registering for Analytiq 5.0!",
            html: `
                <h3>Dear ${name},</h3>
                <p>Thank you for registering for <strong>Analytiq 5.0!</strong> We're thrilled to have you on board for this exciting online gaming event.</p>
                <p>We will be live soon on <a href="https://games.coact.live/analytiq5/login" target="_blank">https://games.coact.live/analytiq5/login</a></p>
                <p>Warm regards, <br><strong>Team Analytiq 5.0 </strong></p>
            `,
        };

        await transporter.sendMail(mailOptions);
        return res.status(201).send({
            isSuccess: true,
            msg: "User is created successfully! Please login",
        });
    } else {
        throw new Error("Something went wrong while creating the account!");
    }
}

const login = async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.json({
        isSuccess: false,
        msg: "Invalid Authentication! User not found",
      });
    }
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (passwordMatch) {
        const token = await generateToken({
            userId: user.id,
            employeeCode: user.employeeCode,
            email: user.email,
            name: user.firstName,
            classId: user.classId,
        });

        user.token = token;
        await user.save();

        return res.status(200).json({
            isSuccess: true,
            user: {
                name: user.name,
                email: user.email,
                id: user.id,
                token,
            },
            msg: "User logged in successfully!",
        });
    } else {
        return res.json({
            isSuccess: false,
            msg: "Invalid authentication!!", // Password mismatch
        });
    }
}

module.exports = {
    register,
    login
};