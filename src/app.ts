import dotenv from "dotenv";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRouter from "./routes/auth.routes.js"
import postRouter from "./routes/post.routes.js"
import commentRouter from "./routes/comment.routes.js"
import { globalError } from "./middlewares/globalError.js";

dotenv.config();

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json({limit:'20kb'}));
app.use(express.urlencoded({extended:false}));
app.use(cookieParser())

app.use('/auth',authRouter);
app.use('/posts',postRouter);
app.use(commentRouter);


app.use(globalError)

app.listen(process.env.PORT || 3000 , () => console.log("Server çalışıyor..."));


