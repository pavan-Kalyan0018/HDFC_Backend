const bcrypt = require("bcrypt");
const { User } = require("../../models")
const { generateToken } = require("../utils/auth");


const register = async (req, res) => {
    const {employeeCode, name, email,mobilenumber, password } = req.body;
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
        employeeCode,
        name,
        email,
        mobilenumber,
        password:hashedPassword,
        passwordExpiry: new Date(result)
    })
    if (newUser) {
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