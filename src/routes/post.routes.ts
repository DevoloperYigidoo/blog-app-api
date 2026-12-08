import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { getPosts, getPostsMe , getPostById } from "../controller/post.controller.js";
import { validateParam } from "../middlewares/validate.js";
import { paramSchema } from "../schemas/global.schemas.js";

const router = Router();

router.get('/',authMiddleware,getPosts);
router.get('/me',authMiddleware,getPostsMe);
router.get('/:id',authMiddleware,validateParam(paramSchema),getPostById);




export default router;