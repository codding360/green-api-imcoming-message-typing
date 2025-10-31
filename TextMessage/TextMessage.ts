/**
 * Green API Incoming Message Types
 * Типизация для входящих уведомлений от Green API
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
  chatName: string;
  senderName: string;
  senderContactName: string;
}

// Типы сообщений
export type MessageType =
  | "textMessage"
  | "quotedMessage"
  | "imageMessage"
  | "videoMessage"
  | "audioMessage"
  | "documentMessage"
  | "contactMessage"
  | "locationMessage"
  | "extendedTextMessage";

// Данные текстового сообщения
export interface TextMessageData {
  textMessage: string;
}

// Расширенные текстовые данные (для цитат)
export interface ExtendedTextMessageData {
  text: string;
  stanzaId: string;
  participant: string;
}

// Расширенное текстовое сообщение (для ссылок)
export interface ExtendedTextMessage {
  description: string;
  title: string;
  previewType: string;
  jpegThumbnail: string | null;
}

// Данные контакта
export interface Contact {
  displayName: string;
  vcard: string;
}

// Данные геопозиции
export interface Location {
  nameLocation: string;
  address: string;
  jpegThumbnail: string;
  latitude: number;
  longitude: number;
}

// Данные файлового сообщения
export interface FileMessageData {
  downloadUrl: string;
  caption: string;
  fileName: string;
  jpegThumbnail: string;
  mimeType: string;
  forwardingScore: number;
  isForwarded: boolean;
}

// Цитируемое сообщение
export type QuotedMessage =
  | {
      stanzaId: string;
      participant: string;
      typeMessage: "textMessage";
      textMessage: string;
    }
  | {
      stanzaId: string;
      participant: string;
      typeMessage: "imageMessage" | "videoMessage" | "audioMessage" | "documentMessage";
      downloadUrl: string;
      caption: string;
      jpegThumbnail: string;
    }
  | {
      stanzaId: string;
      participant: string;
      typeMessage: "contactMessage";
      contact: Contact;
    }
  | {
      stanzaId: string;
      participant: string;
      typeMessage: "locationMessage";
      location: Location;
    }
  | {
      stanzaId: string;
      participant: string;
      typeMessage: "extendedTextMessage";
      textMessage: string;
      extendedTextMessage: ExtendedTextMessage;
    };

// Данные сообщения
export type MessageData =
  | {
      typeMessage: "textMessage";
      textMessageData: TextMessageData;
    }
  | {
      typeMessage: "quotedMessage";
      extendedTextMessageData: ExtendedTextMessageData;
      quotedMessage: QuotedMessage;
    }
  | {
      typeMessage: "documentMessage" | "imageMessage" | "videoMessage" | "audioMessage";
      fileMessageData: FileMessageData;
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

// Коды ошибок Green API
export type ErrorCode = "{{SWE001}}" | "{{SWE002}}" | "{{SWE003}}" | "{{SWE999}}";
