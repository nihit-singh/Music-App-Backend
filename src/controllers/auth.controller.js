const userModel = require('../model/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const registerUser = async(req,res) => {
    const { username, email, password, role='user' } = req.body;

    const userAlreadyExist = await userModel.findOne({
        $or: [
            {username},
            {email}
        ]
    });

    if(userAlreadyExist) {
        return res.status(409).send("User already exists");
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username,
        email,
        password: hash,
        role,
    })

    const token = jwt.sign({
        id: user._id,
        role: user.role,
    }, process.env.JWT_SECRET);

    res.cookie("token", token);

     res.status(201).json({
        message: "User registered successfully",
        user: user
     })
}

const loginUser = async(req,res) => {
    const { username, email, password } = req.body;

    const user = await userModel.findOne({
        $or: [
            {username},
            {email}
        ]
    });

    if(!user) {
        return res.status(401).json({
            message: "Invalid Credentials"
        });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid) {
        return res.status(401).json({
            message: "Invalid Credentials"
        });
    }

    const token = jwt.sign({
        id: user._id,
        role: user.role,
    }, process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(200).json({
        message: "Login successfully",
        user: user
    });
}


module.exports = {registerUser, loginUser};

