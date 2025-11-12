import cloudinary from "../config/cloudinary.js"
import generateToken from "../config/util.js" // import { generateToken  from "../config/util.js"
import User from "../models/user.model.js"
import bcryptjs from 'bcryptjs'

export const signUp = async (req, res) => {
    try {
        const { fullName, email, password } = req.body
        if (!fullName || !email || !password) {
            return res.status(400).json({ message: "All fields are required" })
        }
        if (password.length < 6) {
            return res.status(400).json({ message: "Password should be at least 6 characters long" })
        }
        // email check will come here

        const existingUser = await User.findOne({ email }) // existingUser
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" })
        }

        const hashPassword = await bcryptjs.hash(password, 10)

        const newUser = new User({
            fullName,
            email,
            password: hashPassword,
            profilePic: ""
        })

        await newUser.save()
        generateToken(res, newUser._id)
        return res.status(201).json({ message: "User created successfully" })

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "internal server error in signUp controller" })
    }

}

export const signIn = async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({ message: "All fields are required" })
        }

        let existingUser = await User.findOne({ email })

        if (!existingUser) {
            return res.status(400).json({ message: "User does not exist" })
        }

        const isPasswordCorrect = await bcryptjs.compare(password, existingUser.password)

        if (!isPasswordCorrect) {
            return res.status(400).json({ message: "invalid credentials" })
        }

        generateToken(res, existingUser._id)

        return res.status(200).json({ message: "User signed in successfully" })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "internal server error in signIn controller" })
    }

}

export const logOut = (_, res) => {
    try {
        res.clearCookie("jwt", { maxAge: 0 })
        return res.status(200).json({ message: "User logged out successfully" })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "internal server error in logout controller" })
    }
}

export const updateProfile = async (req, res) => {
    try {
        const { profilePic } = req.body
        if (!profilePic || !profilePic.trim()) {
            return res.status(400).json({ message: "Profile picture is required" });
        }
        const userId = req.user?._id || req.userId // this is correctly retrieved from the middleware
        const uploadResponse = await cloudinary.uploader.upload(profilePic)

        const updatedUser = await User.findByIdAndUpdate(userId, { profilePic: uploadResponse.secure_url }, { new: true }) // new:true to update the profile on spot

        res.status(200).json({ message: "Profile updated successfully", updatedUser })

    } catch (error) {
        return res.status(500).json({ message: "internal server error in updateProfile controller" })
    }
}

