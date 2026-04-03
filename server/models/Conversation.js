import mongoose, { Schema } from "mongoose";

const conversationSchema = new Schema({
    shopId: { type: mongoose.Schema.Types.ObjectId, ref: "Shop", required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    createdAt: { type: Date, default: Date.now },
  });


  export default mongoose.model("Conversation", conversationSchema);