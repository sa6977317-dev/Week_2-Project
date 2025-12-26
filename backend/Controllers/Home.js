import jsonwebtoken from "jsonwebtoken";
import userInfo from "../Models/userData.js";

const Home = async (req, res) => {
  try {
    // 1️⃣ Get token from headers
    const token = req.headers.token;

    if (!token) {
      return res.status(200).json("User UnAuthorized");
    }

    // 2️⃣ Verify & decode token
    let decoded;
    try {
      decoded = jsonwebtoken.verify(token, process.env.SECRET_KEY);
    } catch (error) {
      return res.status(200).json("User UnAuthorized");
    }

    // 3️⃣ Extract email from token
    const { email } = decoded;

    if (!email) {
      return res.status(200).json("User UnAuthorized");
    }

    // 4️⃣ Find user by email
    const user = await userInfo.findOne({ email }).select("-password");

    if (!user) {
      return res.status(200).json("User UnAuthorized");
    }

    // 5️⃣ Send user data back
    return res.status(200).json({
      message: user,
    });
  } catch (error) {
    console.error(error);
    return res.status(200).json("User UnAuthorized");
  }
};

export default Home;
