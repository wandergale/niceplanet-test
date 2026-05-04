import db from '../database/db.js';
import Comments from '../models/CommentsModels.js';

const Comm = new Comments(db);

export const create = async (req, res) => {
  const { name, description } = req.body;

  
  try {
      const messagem = await Comm.createMessage(name, description);

      res.status(201).json({ message: `Comentario: ${description} salvo!` });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export const getAllMessages = async (req, res) => {
  try {
    
    const messages = await Comm.getAllMessages();

    res.status(200).json({ messages });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}