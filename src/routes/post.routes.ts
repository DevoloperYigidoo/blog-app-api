import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { getPosts, getPostsMe , getPostById , addPost ,deletePost, updatePost } from "../controller/post.controller.js";
import { validateBody, validateParam } from "../middlewares/validate.js";
import { paramSchema } from "../schemas/global.schemas.js";
import { postSchema } from "../schemas/post.schemas.js";

const router = Router();

router.get('/',authMiddleware,getPosts);
router.get('/me',authMiddleware,getPostsMe);
router.get('/:id',authMiddleware,validateParam(paramSchema),getPostById);
router.post('/',authMiddleware,validateBody(postSchema),addPost);
router.put('/:id',authMiddleware,validateParam(paramSchema),validateBody(postSchema),updatePost);
router.delete('/:id',authMiddleware,validateParam(paramSchema),deletePost);



export default router;