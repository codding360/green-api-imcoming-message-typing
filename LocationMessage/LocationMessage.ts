/**
 * Green API Location Message Types
 * Типизация для сообщений с геопозицией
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

// Данные геопозиции
export interface LocationMessageData {
  nameLocation: string;
  address: string;
  jpegThumbnail: string;
  latitude: number;
  longitude: number;
  forwardingScore: number;
  isForwarded: boolean;
}

// Цитируемое текстовое сообщение
export interface QuotedTextMessage {
  stanzaId: string;
  participant: string;
  typeMessage: "textMessage";
  textMessage: string;
}

// Данные сообщения
export type MessageData =
  | {
      typeMessage: "locationMessage";
      locationMessageData: LocationMessageData;
    }
  | {
      typeMessage: "locationMessage";
      locationMessageData: LocationMessageData;
      quotedMessage: QuotedTextMessage;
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

