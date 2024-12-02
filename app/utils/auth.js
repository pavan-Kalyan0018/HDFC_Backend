const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const hashpassword = async (password) => {
    const saltrounds = 10;
    const salt = await bcrypt.genSalt(saltrounds);
    return bcrypt.hash(password, salt);
};
const generateToken = (user) => {
    return jwt.sign(user, process.env.SECRET_KEY, { expiresIn: "1h" });
};
module.exports = {
    hashpassword,
    generateToken,
};
