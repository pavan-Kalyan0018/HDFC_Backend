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
                choosegame:user.choosegame,
                token,
            },
            msg: "User logged in successfully!",
        });
    } else {
        return res.json({
            isSuccess: false,
            msg: "Invalid authentication!!",
        });
    }
}
const verifyToken = async (req, res) => {
  const user = await User.findOne({
    where: { email: req.user.email, token: req.token },
  });
  if (user) {
    return res.status(200).json({
      isSuccess: true,
      msg: "Valid user",
      user: {
        name: `${user.firstName} ${user.lastName}`,
        email: user.email,
        id: user.id,
        token: req.token,
        roles: await user.getRoles({
          attributes: ["id", "name", "permissions"],
          where: { isDeleted: 0 },
        }),
      },
    });
  }
  res.status(401).json({
    isSuccess: false,
    msg: "Unauthorized!",
  });
};

const logout = async (req, res) => {
    const user = await User.findOne({
      where: { email: req.user.email, token: req.token },
    });

    if (user) {
      user.token = null;
      await user.save();
      return res
        .status(200)
        .json({ isSuccess: true, msg: "Successfully logged out!" });
    } else {
      return res.status(400).json({ isSuccess: false, msg: "Logout failed!" });
    }
  };
  const validateEmail = async (req, res) => {
    const { email } = req.body;

    const user = await User.findOne({
      where: { email: email },
    });
    if (user) {
      return res.json({
        isSuccess: true,
        msg: "Please enter your new password",
      });
    } else {
      return res.json({
        isSuccess: false,
        msg: "User does not exist or invalid secret key!",
      });
    }
  };
  const updatePassword = async (req, res) => {
    const {  email, newPassword } = req.body;
    const user = await User.findOne({ where: { email: email } });
    if (user) {
      const todayDate = new Date();
      const result = todayDate.setDate(
        todayDate.getDate() + process.env.PASSWORDEXPIRY
      );
      user.password = newPassword;
      user.passwordExpiry = new Date(result);
      await user.save();

      return res.json({
        isSuccess: true,
        msg: "Password has been updated successfully",
      });
    } else {
      throw new Error("You are trying to mulfunctioning!!");
    }
  };


module.exports = {
    register,
    login,
    verifyToken,
    logout,
    validateEmail,
    updatePassword
};