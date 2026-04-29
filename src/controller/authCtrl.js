import bcrypt from 'bcrypt'
import JWT from 'jsonwebtoken'
import User from '../model/userModel.js';

import dotenv from 'dotenv';
dotenv.config()

const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY

const authCtrl = {
    signup: async (req, res) => {
        try {
            const { firstname, lastname, email, password } = req.body;

            if (!firstname || !lastname || !email || !password) {
                return res.status(400).json({ message: "Please fill all fields!" });
            }

            const oldUser = await User.findOne({ email });

            if (oldUser) {
                return res.status(400).json({ message: "This email already exists!" });
            }

            const hashedPassword = await bcrypt.hash(password, 10);

            const user = await User.create({
                firstname,
                lastname,
                email,
                password: hashedPassword
            });

            const { password: _, ...otherDetails } = user._doc;

            const token = JWT.sign(
                { id: user._id, email: user.email },
                JWT_SECRET_KEY,
                { expiresIn: "8h" }
            );

            res.status(201).json({
                message: "SignUp successfully!",
                user: otherDetails,
                token
            });

        } catch (error) {
            res.status(500).json({ message: error.message });
            console.log(error);
        }
    },
    login: async (req, res) => {
        try {
            const { email, password } = req.body;

            if (!email || !password) {
                return res.status(400).json({ message: "Please fill all fields!" });
            }

            const user = await User.findOne({ email });

            if (!user) {
                return res.status(400).json({ message: "Email or password is wrong!" });
            }

            const verifyPassword = await bcrypt.compare(password, user.password);

            if (!verifyPassword) {
                return res.status(403).json({ message: "Email or password is wrong!" });
            }

            const { password: _, ...otherDetails } = user._doc;

            const token = JWT.sign(otherDetails, JWT_SECRET_KEY, { expiresIn: '8h' });

            res.status(200).json({ message: "Login successfully!", user: otherDetails, token });

        } catch (error) {
            res.status(503).json({ message: error.message });
            console.log(error);
        }
    }

}

export default authCtrl;