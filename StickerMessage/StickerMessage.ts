/**
 * Green API Sticker Message Types
 * Типизация для сообщений со стикерами
 */

// Базовые типы
export interface InstanceData {
  idInstance: number;
  wid: string;
  typeInstance: "whatsapp";
}

export interface SenderData {
  chatId: string;
  sender: string;
  chatName?: string;
  senderName: string;
  senderContactName: string;
}

// Данные файла стикера
export interface StickerFileMessageData {
  downloadUrl: string;
  caption: string;
  fileName: string;
  jpegThumbnail: string;
  isAnimated: boolean;
  mimeType: string;
  forwardingScore: number;
  isForwarded: boolean;
}

// Минимальные данные цитируемого сообщения
export interface QuotedMessage {
  stanzaId: string;
  participant: string;
}

// Данные сообщения
export type MessageData =
  | {
      typeMessage: "stickerMessage";
      fileMessageData: StickerFileMessageData;
    }
  | {
      typeMessage: "stickerMessage";
      fileMessageData: StickerFileMessageData;
      quotedMessage: QuotedMessage;
    };

// Основной интерфейс уведомления
export interface IncomingMessageReceived {
  typeWebhook: "incomingMessageReceived";
  instanceData: InstanceData;
  timestamp: number;
  idMessage: string;
  senderData: SenderData;
  messageData: MessageData;
}

