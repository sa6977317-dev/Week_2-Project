import express from "express";
import signup from "../Controllers/SignIn.js";
import Login from "../Controllers/Login.js";
import Home from "../Controllers/Home.js";
import Users from "../Controllers/Users.js";
import userDelete from "../Controllers/userDelete.js";

let router = express.Router();

router.post("/signup", signup);

router.post("/login", Login);

router.get("/home", Home);

router.get("/users", Users);

router.delete("/user", userDelete);

export default router;
