import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { getPosts } from "../controller/post.controller.js";

const router = Router();

router.get('/',authMiddleware,getPosts);


export default router;