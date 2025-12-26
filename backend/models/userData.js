import mongoose from "mongoose";

const userSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: Number, required: false },
    password: { type: String, required: true },
    admin: { type: Boolean, default: false },
  },
  { timestamps: true, runValidators: true }
);

const userInfo = mongoose.model("accounts", userSchema);
export default userInfo;
