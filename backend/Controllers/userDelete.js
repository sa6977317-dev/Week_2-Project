import userInfo from "../Models/userData.js";

const userDelete = async (req, res) => {
  let data = req.body;

  try {
    await userInfo.deleteOne({ _id: data._id });

    return res.status(400).json({ message: "User Removed" });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ message: error });
  }
};

export default userDelete;
