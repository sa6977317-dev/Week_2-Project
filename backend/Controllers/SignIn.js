import bcrypt from "bcrypt";
import jsonwebtoken from "jsonwebtoken";
import userInfo from "../Models/userData.js";

const signup = async (req, res) => {
  try {
    const data = req.body;

    // Check if user already exists
    const existingUser = await userInfo.findOne({ email: data.email });

    if (existingUser) {
      return res.status(200).json({ message: "Data Already Present" });
    }

    // 🔹 Check admin condition BEFORE hashing
    let admin = data.email === process.env.EMAIL_ADMIN ? true : false;

    // Hash password
    const hashedPassword = await bcrypt.hash(data.password, 10);

    // Create new user
    await userInfo.create({
      name: data.name,
      email: data.email,
      password: hashedPassword,
      admin: admin, // ✅ set admin true/false
    });

    // Generate JWT token
    const token = jsonwebtoken.sign(
      {
        name: data.name,
        email: data.email,
      },
      process.env.SECRET_KEY
    );

    return res.status(200).json({
      message: "Signup successful",
      token,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export default signup;
