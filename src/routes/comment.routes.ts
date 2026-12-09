import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { validateBody, validateParam } from "../middlewares/validate.js";
import { paramSchema } from "../schemas/global.schemas.js";
import { addComment, getComments } from "../controller/comment.controller.js";
import { commentSchema } from "../schemas/comment.schemas.js";


const router = Router();

router.get('/posts/:id/comments',authMiddleware,validateParam(paramSchema),getComments);
router.post('/posts/:id/comments',authMiddleware,validateParam(paramSchema) , validateBody(commentSchema),addComment);



export default router;