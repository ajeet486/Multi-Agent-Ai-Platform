import express from "express"
const router=express.Router()
import {agent} from "../controllers/agent.controller.js"



router.post("/chat",agent)

export default router