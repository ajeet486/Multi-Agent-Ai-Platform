
import express from "express";
const router = express.Router();
import { login, logOut } from "../controllers/auth.controller.js";



router.post("/login",login);
router.get("/logout",logOut)
export default router;