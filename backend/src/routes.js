import express from 'express';
import { create, getAllMessages } from './controllers/messageController.js';

const routes = express.Router();

routes.post('/create', create);
routes.get('/messages', getAllMessages);


export default routes;