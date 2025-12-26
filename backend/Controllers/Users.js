import jsonwebtoken from "jsonwebtoken";
import userInfo from "../Models/userData.js";

const Users = async (req, res) => {
  const token = req.headers.token;

  if (!token) {
    return res.status(200).json("User UnAuthorized");
  }

  // 2️⃣ Verify & decode token
  let decoded;
  try {
    decoded = jsonwebtoken.verify(token, process.env.SECRET_KEY);

    let userinfo = await userInfo.findOne({ email: decoded.email });

    if (userinfo.admin) {
      let usersData = await userInfo.find();

      usersData = usersData.filter((item) => item.admin !== true);

      return res.status(200).json({ message: usersData });
    } else {
      return res.status(401).json({ message: "User UnAuthorized" });
    }
  } catch (error) {
    return res.status(200).json({ message: error });
  }
};

export default Users;
