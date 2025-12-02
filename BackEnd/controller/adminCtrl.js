const jwt = require("jsonwebtoken")

//fixed  adminn credeitials
const ADMIN_EMAIL = "admin@example.com";
const ADMIN_PASSWORD = "admin123";

//LOGIN ONLY
exports.loginAdmin = async (req, res) => {
    const {email, password} = req.body;

    //check credentials
    if (email !==ADMIN_EMAIL|| password !==ADMIN_PASSWORD) {
        return res.status(400).json({message: "Invalid crendentials"});

    }

    //create token
    const token = jwt.sign(
        {email: ADMIN_EMAIL},
        "mysecretykey",
        {expiresIn: "1d" }
    );

    return res.json({
        message: "Login succesful",
        token,
    });
};