import Chat from '../model/chatModel.js';
import Message from '../model/messageModel.js'

import fs from 'fs'
import path from 'path'

const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY

const chatCtrl = {
    createChat: async (req, res) => {
        try {
            const { firstId, secondId } = req.params;
            const chat = await Chat.findOne({ members: { $all: [firstId, secondId] } });
            if (chat) {
                return res.status(200).json({ message: "Found Chat!", chat })
            }

            const newChat = await Chat.create({ members: { firstId, secondId } });
            return res.status(201).json({ message: "Found Chat!", chat: newChat });

            res.status(200).json({ message: "All Users!", users });
        } catch (error) {
            res.status(503).json({ message: error.message });
            console.log(error);

        };
    },
    userChats: async (req, res) => {
        try {
            const {id} = req.params;
            const chat = await Chat.findOne({ members: { $all: [firstId, secondId] } });
            if (chat) {
                return res.status(200).json({ message: "Found Chat!", chat })
            }

            const newChat = await Chat.create({ members: { firstId, secondId } });
            return res.status(201).json({ message: "Found Chat!", chat: newChat });

            res.status(200).json({ message: "All Users!", users });
        } catch (error) {
            res.status(503).json({ message: error.message });
            console.log(error);

        };
    },

    getAllChats: async (req, res) => {
        try {
            const chats = await Chat.find();

            res.status(200).json({message: "All chats", chats});
            
        } catch (error) {
            console.log(error);
            res.status(503).json({ message: error.message });
        }
    },
    deleteChat: async (req, res) => {
        try {
            const {id} = req.params;

            const chat = await Chat.findByIdAndDelete(id);

            if(!chat) {
                return res.status(404).json({message: "Chat not found!"});
            }

            res.status(201).json({message: "Chat deleted!", chat});

        } catch (error) {
            console.log(error);
            res.status(503).json({ message: error.message });
        }
    },


}

export default chatCtrl;