import { Router } from "express";
import { validateBody } from "../middlewares/validate.js";
import { registerSchema } from "../schemas/auth.schemas.js";
import { register } from "../controller/auth.controller.js";


const router = Router();

router.post('/register' , validateBody(registerSchema) , register)

export default router;