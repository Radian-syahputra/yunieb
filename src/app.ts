import express, {Request, Response} from 'express';
import {env} from './config/env' 


const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req : Request, res : Response) => {
    res.send('Hello, World!');
})  

app.listen(PORT, () => {
    console.log(`Server Berjalan Di http://localhost:${PORT}`);
}) 