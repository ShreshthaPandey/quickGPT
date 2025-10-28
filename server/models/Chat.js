import mongoose from "mongoose";

const ChatSchema = new mongoose.Schema({
    userId: { type: String, ref: 'user', required: true },
    userName: { type: String, required: true },
    name: { type: String, required: true },
    messages: [
        {
            isImage: { type: Boolean, required: true }, // Fixed
            isPublished: { type: Boolean, default: false },
            role: { type: String, required: true },
            timestamp: { type: Number, required: true },
            content: { type: String } // Add this line
        }
    ]
}, { timestamps: true });

const Chat = mongoose.model('Chat', ChatSchema);

export default Chat;
