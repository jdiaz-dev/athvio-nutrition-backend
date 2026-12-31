import { randomUUIDv7 } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import { GetChatDto } from 'src/modules/patients/chats/infrastructure/in/dtos/get-chat-dto';
import { SaveChatCommentDto } from 'src/modules/patients/chats/infrastructure/in/dtos/save-chat-comment.dto';
import { Chat } from 'src/modules/patients/chats/infrastructure/out/chat.schema';
import { ChatsPersistenceService } from 'src/modules/patients/chats/infrastructure/out/chats-persistence.service';
import { ChatRequester } from 'src/modules/patients/chats/infrastructure/out/chema.types';

@Injectable()
export class ChatManagerService {
  constructor(private cps: ChatsPersistenceService) {}

  private generateParamRequester(professional: string, patient: string): ChatRequester {
    return professional ? { professional, patient } : { patient };
  }
  async addChatComment({ professional, patient, comment }: SaveChatCommentDto, selectors: Record<string, number>): Promise<Chat> {
    const chat = await this.cps.saveChatComment(
      {
        chatRequester: this.generateParamRequester(professional, patient),
        newComment: { uuid: randomUUIDv7(), ...comment },
      },
      selectors,
    );

    return chat;
  }

  async getChat({ professional, patient }: GetChatDto): Promise<Chat> {
    const chat = await this.cps.getChat(this.generateParamRequester(professional, patient));
    if (!chat) return await this.cps.createChat({ uuid: randomUUIDv7(), professional, patient });

    return chat;
  }
}
