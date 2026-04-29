import express from 'express';
import fileupload from 'express-fileupload';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';
import {Server} from 'socket.io';

dotenv.config()

import http from 'http'
import path from 'path';

// router
import authRouter from './src/router/authRouter.js';
import userRouter from './src/router/userRouter.js';
import chatRouter from './src/router/chatRouter.js';

const app = express()
const PORT = process.env.PORT || 4001;

const httpServer = http.createServer(app);

const io = new Server(httpServer, {
    cors: {
        // origin: "Suxbatxona.netlify.app"
        origin: "*",
        method: ['GET', 'POST']
    }
})

// to say files for public
app.use(express.static(path.join('src', 'public')));

// middleware'
app.use(express.json());
app.use(express.urlencoded({extended: true}))
app.use(fileupload());
app.use(cors());

// routes usage
app.use('/api', authRouter);
app.use('/api', userRouter);
app.use('/api', chatRouter);

// socket codes

const MONGO_URL = process.env.MONGO_URL;


mongoose.connect(MONGO_URL).then(() => {
    httpServer.listen(PORT, () => console.log(`Server running on port: ${PORT}`))

}).catch(error => {
    console.log(error); 
})