import { Injectable } from '@nestjs/common';

@Injectable()
export class ChatService {
  private messages: { sender: string; text: string }[] = [];

  saveMessage(message: { sender: string; text: string }) {
    this.messages.push(message);
  }

  getMessages() {
    return this.messages;
  }
}
