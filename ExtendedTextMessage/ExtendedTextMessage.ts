/**
 * Green API Extended Text Message Types
 * Типизация для расширенных текстовых сообщений (ссылки, цитаты, реклама)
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

// Данные контакта
export interface Contact {
  displayName: string;
  vcard: string;
}

// Базовые данные расширенного текстового сообщения
export interface BaseExtendedTextMessageData {
  text: string;
  description?: string;
  title?: string;
  jpegThumbnail?: string;
  forwardingScore?: number;
  isForwarded?: boolean;
}

// Данные расширенного текстового сообщения с цитатой
export interface ExtendedTextMessageDataWithQuote extends BaseExtendedTextMessageData {
  stanzaId: string;
  participant: string;
}

// Данные рекламного сообщения
export interface AdvertisingExtendedTextMessageData extends BaseExtendedTextMessageData {
  containsAutoReply: boolean;
  mediaType: string;
  showAdAttribution: boolean;
  sourceId: string;
  sourceType: string;
  sourceUrl: string;
  conversionSource: string;
  entryPointConversionApp: string;
  thumbnailUrl: string;
  previewType: string;
}

// Цитируемое сообщение - контакт
export interface QuotedContactMessage {
  stanzaId: string;
  participant: string;
  typeMessage: "contactMessage";
  contact: Contact;
}

// Цитируемое сообщение - изображение
export interface QuotedImageMessage {
  stanzaId: string;
  participant: string;
  typeMessage: "imageMessage";
  downloadUrl: string;
  caption: string;
  jpegThumbnail: string;
}

// Объединенный тип цитируемых сообщений
export type QuotedMessage = QuotedContactMessage | QuotedImageMessage;

// Данные сообщения
export type MessageData =
  | {
      typeMessage: "extendedTextMessage";
      extendedTextMessageData: BaseExtendedTextMessageData;
    }
  | {
      typeMessage: "extendedTextMessage";
      extendedTextMessageData: AdvertisingExtendedTextMessageData;
    }
  | {
      typeMessage: "quotedMessage";
      extendedTextMessageData: ExtendedTextMessageDataWithQuote;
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

