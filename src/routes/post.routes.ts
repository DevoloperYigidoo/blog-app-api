import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { getPosts, getPostsMe } from "../controller/post.controller.js";

const router = Router();

router.get('/',authMiddleware,getPosts);
router.get('/me',authMiddleware,getPostsMe);



export default router;