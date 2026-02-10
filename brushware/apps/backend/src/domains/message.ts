import mongoose from 'mongoose';
import { IMessage } from '../types/message';

const messageSchema = new mongoose.Schema<IMessage>({
  content: String,
  email: String,
  subject: String,
  timestamp: {
    type: Date,
    default: Date.now
  }

});


const Message = mongoose.model<IMessage>('Message', messageSchema);

export default Message;