/**
 * Green API Contacts Array Message Types
 * Типизация для сообщений с массивами контактов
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

// Данные одного контакта
export interface Contact {
  displayName: string;
  vcard: string;
}

// Данные массива контактов
export interface ContactsArrayMessageData {
  contacts: Contact[];
  forwardingScore: number;
  isForwarded: boolean;
}

// Данные локации для цитат
export interface Location {
  nameLocation: string;
  address: string;
  jpegThumbnail: string;
  latitude: number;
  longitude: number;
}

// Цитируемое текстовое сообщение
export interface QuotedTextMessage {
  stanzaId: string;
  participant: string;
  typeMessage: "textMessage";
  textMessage: string;
}

// Цитируемое медиа сообщение (изображение, видео, аудио, документ)
export interface QuotedMediaMessage {
  stanzaId: string;
  participant: string;
  typeMessage: "imageMessage" | "videoMessage" | "audioMessage" | "documentMessage";
  downloadUrl: string;
  caption: string;
  fileName?: string;
  jpegThumbnail: string;
}

// Цитируемое сообщение с контактом
export interface QuotedContactMessage {
  stanzaId: string;
  participant: string;
  typeMessage: "contactMessage";
  contact: Contact;
}

// Цитируемое сообщение с локацией
export interface QuotedLocationMessage {
  stanzaId: string;
  participant: string;
  typeMessage: "locationMessage";
  location: Location;
}

// Объединенный тип цитируемых сообщений
export type QuotedMessage =
  | QuotedTextMessage
  | QuotedMediaMessage
  | QuotedContactMessage
  | QuotedLocationMessage;

// Данные сообщения
export type MessageData =
  | {
      typeMessage: "contactsArrayMessage";
      messageData: ContactsArrayMessageData;
    }
  | {
      typeMessage: "contactsArrayMessage";
      messageData: ContactsArrayMessageData;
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

