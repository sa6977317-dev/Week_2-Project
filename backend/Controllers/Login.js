import bcrypt from "bcrypt";
import jsonwebtoken from "jsonwebtoken";
import userInfo from "../Models/userData.js";

const Login = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await userInfo.findOne({ email });

    if (!user) {
      return res.status(200).json({ message: "User not found" });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(200).json({ message: "Invalid Credentials" });
    }

    // Generate JWT token
    const token = jsonwebtoken.sign(
      { name: user.name, email: user.email },
      process.env.SECRET_KEY
    );

    return res.status(200).json({
      message: "Login successful",
      token,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export default Login;
