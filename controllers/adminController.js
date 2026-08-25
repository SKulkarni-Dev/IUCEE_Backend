const jwt = require("jsonwebtoken");

const admins = [
    {
        username: "sumanyu",
        password: "Sumanyu_10"
    },
    {
        username: "clubadmin",
        password: "Admin_1234"
    }
];

const loginAdmin = async (req, res) => {

    const { username, password } = req.body;

    const admin = admins.find(
        a => a.username === username && a.password === password
    );

    if (!admin) {
        return res.status(401).json({
            success: false,
            message: "Invalid username or password"
        });
    }

    const token = jwt.sign(
        { username: admin.username },
        process.env.JWT_SECRET,
        { expiresIn: "12h" }
    );

    res.json({
        success: true,
        token
    });
};
const verifyAdmin = (req, res) => {

    res.json({
        success: true,
        admin: req.admin
    });

};

module.exports = {
    loginAdmin,
    verifyAdmin
};