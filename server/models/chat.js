// models/chat.js
import mongoose from 'mongoose';

const chatSchema = new mongoose.Schema({
   shopId: { type: mongoose.Schema.Types.ObjectId, ref: 'Shop', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  message: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  // replyTo: { type: mongoose.Schema.Types.ObjectId, ref: "Chat", default: null }, // ✅ Links reply to a message
  conversationId: { type: mongoose.Schema.Types.ObjectId, ref: "Conversation", required: true }, // ✅ Groups messages
  isRead: { type: Boolean, default: false },
  senderType: { type: String, enum: ["user", "shop"], required: true },
});

export default mongoose.model('Chat', chatSchema);
