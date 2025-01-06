const bcrypt = require("bcrypt");
const { User, Role } = require("../../models");
const { generateToken } = require("../utils/auth");
const nodemailer = require("nodemailer");
const { Op } = require("sequelize");

const register = async (req, res) => {
  const { employecode, name, email, mobilenumber, chosegame, password } =
    req.body;
  const user = await User.findOne({ where: { email: email } });

  if (user) {
    throw new Error("User already exists! Please login with your credentials.");
  }

  const today = new Date();
  const result = today.setDate(today.getDate() + process.env.PASSWORDEXPIRY);
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await User.create({
    employeeCode: employecode,
    name,
    email,
    mobilenumber,
    choosegame: chosegame,
    password: hashedPassword,
    passwordExpiry: new Date(result),
  });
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
      msg: "User is created successfully! Kindly check your mail for login details",
    });
  } else {
    throw new Error("Something went wrong while creating the account!");
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({
      where: { email: req.body.email },
      include: {
        model: Role,
        as: "roles", // This must match the alias defined in the association
        attributes: ["id", "name"],
      },
    });

    if (!user) {
      return res.status(404).json({
        isSuccess: false,
        msg: "Invalid Authentication! User not found",
      });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(401).json({
        isSuccess: false,
        msg: "Wrong password",
      });
    }

    const token = await generateToken({
      userId: user.id,
      employeeCode: user.employeeCode,
      email: user.email,
      name: user.name,
      classId: user.classId,
    });

    user.token = token;
    user.isLoggedIn = true;
    user.lastLogin = new Date();
    user.lastActive = new Date();
    await user.save();

    return res.status(200).json({
      isSuccess: true,
      user: {
        name: user.name,
        email: user.email,
        id: user.id,
        choosegame: user.choosegame,
        token,
        isLoggedIn: user.isLoggedIn,
        lastLogin: user.lastLogin,
      },
      msg: "User logged in successfully!",
    });
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({
      isSuccess: false,
      msg: "An error occurred during login.",
    });
  }
};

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
  const { userId } = req.body;
  if (!userId) {
    return res
      .status(400)
      .json({ isSuccess: false, msg: "Missing authToken or userId" });
  }
  const user = await User.findOne({
    where: { id: userId },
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
      subject: "Password Reset Request from Analytiq 5.0!",
      html: `
          <h3>Hello,</h3>
          <p>We received a request to reset your password.</p>
          <p>If you requested this, please click the link below to set your new password:</p>
          <a href="http://localhost:4000/set-new-pword?email=${encodeURIComponent(
            email
          )}">Set New Password</a>
          <p>If you did not request this, please ignore this email.</p>
        `,
    };
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error("Error sending email:", error);
        return res.json({
          isSuccess: false,
          msg: "Error sending verification email. Please try again later.",
        });
      }
      return res.json({
        isSuccess: true,
        msg: "Please check your email for the verification link to set a new password.",
      });
    });
  } else {
    return res.json({
      isSuccess: false,
      msg: "User does not exist or invalid email!",
    });
  }
};
const updatePassword = async (req, res) => {
  const { email, newPassword } = req.body;
  const user = await User.findOne({ where: { email: email } });
  if (user) {
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    const todayDate = new Date();
    const result = todayDate.setDate(
      todayDate.getDate() + process.env.PASSWORDEXPIRY
    );
    user.password = hashedPassword;
    user.passwordExpiry = new Date(result);
    await user.save();
    return res.json({
      isSuccess: true,
      msg: "Password has been updated successfully",
    });
  } else {
    return res.json({
      isSuccess: false,
      msg: "User not found",
    });
  }
};
const getuserdetailsById = async (req, res) => {
  try {
    const id = req.params.id;

    const user = await User.findOne({
      where: { id: id },
      include: {
        model: Role,
        as: "roles",
        through: { attributes: [] },
        attributes: ["name"],
      },
    });

    if (!user) {
      return res.status(404).json({
        isSuccess: false,
        msg: "User not found",
      });
    }

    return res.status(200).json({
      isSuccess: true,
      user: {
        name: user.name,
        employeeCode: user.employeeCode,
        email: user.email,
        choosegame: user.choosegame,
        roles: user.roles.map((role) => role.name), // Access using alias
      },
    });
  } catch (error) {
    console.error("Error fetching user details:", error);
    return res.status(500).json({
      isSuccess: false,
      msg: "An error occurred while fetching user details",
    });
  }
};

const getLoggedInUsers = async (req, res, next) => {
  const count = await User.count({
    where: { isLoggedIn: true },
  });
  res.json({ isSuccess: true, count });
};

const getLiveUsers = async (req, res, next) => {
  const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
  const count = await User.count({
    where: {
      lastActive: { [Op.gt]: fiveMinutesAgo },
    },
  });
  res.json({ isSuccess: true, count });
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: [
        "id",
        "employeeCode",
        "name",
        "email",
        "choosegame",
        "isLoggedIn",
        "lastLogin",
        "createdAt",
        "updatedAt",
      ],
    });

    if (!users.length) {
      return res.status(404).json({
        isSuccess: false,
        msg: "No users found",
      });
    }

    return res.status(200).json({
      isSuccess: true,
      users,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    return res.status(500).json({
      isSuccess: false,
      msg: "An error occurred while fetching users",
    });
  }
};

module.exports = {
  register,
  login,
  verifyToken,
  logout,
  validateEmail,
  updatePassword,
  getuserdetailsById,
  getLoggedInUsers,
  getLiveUsers,
  getAllUsers,
};
