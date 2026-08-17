const jwt = require("jsonwebtoken");

const login = (req, res) => {

    const { username, password } =
        req.body;

    if (
        username !== process.env.ADMIN_USERNAME ||
        password !== process.env.ADMIN_PASSWORD
    ) {

        return res.status(401).json({

            success: false,

            message:
                "Invalid username or password."

        });
    }

    const token = jwt.sign(

        {
            username: username,
            role: "admin"
        },

        process.env.JWT_SECRET,

        {
            expiresIn: "1h"
        }
    );

    res.json({

        success: true,

        message: "Login successful!",

        token: token

    });
};

module.exports = {
    login
};