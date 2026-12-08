import { Router } from "express";
import { validateBody } from "../middlewares/validate.js";
import { loginSchema, registerSchema } from "../schemas/auth.schemas.js";
import { login, register } from "../controller/auth.controller.js";


const router = Router();

router.post('/register' , validateBody(registerSchema) , register);
router.post('/login' , validateBody(loginSchema) , login);

export default router;