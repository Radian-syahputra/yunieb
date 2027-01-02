import express, {Request, Response} from 'express';

import authRouter from './modules/auth/authRouter'
import categoryRouter from "./modules/category/categoryRouter"
import postRouter from "./modules/post/postRouter"
import uploadRouter from "./modules/upload/uploadRouter"
import commentRouter from "./modules/comment/commentRouter"
import likesRouter from "./modules//like/likeRouter"
import bookmarkRoter from "./modules/bookmark/bookmarkRouter"

import {connectDB} from './config/db'
import cookieParser from 'cookie-parser';
import { errorHandler } from './middleware/errorHandler';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json({limit : "3mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())

// Router API
app.use("/api/auth", authRouter)
app.use("/api/categories", categoryRouter)
app.use("/api/posts", postRouter)
app.use("/api/uploads", uploadRouter)
app.use("/api/posts/:postId/comments", commentRouter)
app.use("/api/posts/:postId/like", likesRouter)
app.use("/api", bookmarkRoter)

app.get('/', (_req: Request, res : Response) => {
    res.status(200).json({message: 'Server Berjalan'});
});

app.use(errorHandler)

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server Berjalan Di http://localhost:${PORT}`);
    }) 

}

startServer()
