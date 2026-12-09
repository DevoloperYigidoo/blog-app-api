import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { validateBody, validateParam } from "../middlewares/validate.js";
import { paramSchema } from "../schemas/global.schemas.js";
import { addComment, getComments , deleteComment,updateComment} from "../controller/comment.controller.js";
import { commentSchema } from "../schemas/comment.schemas.js";


const router = Router();

router.get('/posts/:id/comments',authMiddleware,validateParam(paramSchema),getComments);
router.post('/posts/:id/comments',authMiddleware,validateParam(paramSchema) , validateBody(commentSchema),addComment);
router.put('/posts/:id/comments/:comment_id',authMiddleware,validateParam(paramSchema) , validateBody(commentSchema),updateComment);
router.delete('/posts/:id/comments/:comment_id',authMiddleware,validateParam(paramSchema) , deleteComment);



export default router;