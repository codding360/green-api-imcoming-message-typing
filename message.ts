/**
 * Green API Incoming Message Types
 * Полная типизация всех типов входящих сообщений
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

// ============ Контакты ============
export interface Contact {
  displayName: string;
  vcard: string;
}

// ============ Локация ============
export interface Location {
  nameLocation: string;
  address: string;
  jpegThumbnail: string;
  latitude: number;
  longitude: number;
}

// ============ Текстовое сообщение ============
export interface TextMessageData {
  textMessage: string;
}

// ============ Расширенное текстовое сообщение ============
export interface ExtendedTextMessageData {
  text: string;
  description?: string;
  title?: string;
  jpegThumbnail?: string | null;
  previewType?: string;
  forwardingScore?: number;
  isForwarded?: boolean;
  stanzaId?: string;
  participant?: string;
}

// Рекламное расширенное текстовое сообщение
export interface AdvertisingExtendedTextMessageData extends ExtendedTextMessageData {
  containsAutoReply: boolean;
  mediaType: string;
  showAdAttribution: boolean;
  sourceId: string;
  sourceType: string;
  sourceUrl: string;
  conversionSource: string;
  entryPointConversionApp: string;
  thumbnailUrl: string;
}

// ============ Файловые сообщения ============
export interface FileMessageData {
  downloadUrl: string;
  caption: string;
  fileName: string;
  jpegThumbnail: string;
  mimeType: string;
  forwardingScore: number;
  isForwarded: boolean;
}

// Стикер (расширенные данные файла)
export interface StickerFileMessageData extends FileMessageData {
  isAnimated: boolean;
}

// Локация с данными о пересылке
export interface LocationMessageData extends Location {
  forwardingScore: number;
  isForwarded: boolean;
}

// Контакт с данными о пересылке
export interface ContactMessageData {
  displayName: string;
  vcard: string;
  forwardingScore: number;
  isForwarded: boolean;
}

// Массив контактов
export interface ContactsArrayMessageData {
  contacts: Contact[];
  forwardingScore: number;
  isForwarded: boolean;
}

// ============ Цитируемые сообщения ============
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
      fileName?: string;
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
      extendedTextMessage: {
        description: string;
        title: string;
        previewType: string;
        jpegThumbnail: string | null;
      };
    }
  | {
      stanzaId: string;
      participant: string;
    };

// ============ Кнопки ============
export interface Button {
  buttonId: string;
  buttonText: string;
}

export interface ButtonsMessageData {
  contentText: string;
  footer: string;
  buttons: Button[];
  forwardingScore: number;
  isForwarded: boolean;
}

// ============ Список ============
export interface ListRow {
  title: string;
  rowId: string;
  description?: string;
}

export interface ListSection {
  title: string;
  rows: ListRow[];
}

export interface ListMessageData {
  contentText: string;
  title: string;
  footer: string;
  buttonText: string;
  sections: ListSection[];
  forwardingScore: number;
  isForwarded: boolean;
}

// ============ Шаблонные кнопки ============
export interface UrlTemplateButton {
  urlButton: {
    displayText: string;
    url: string;
  };
  index: number;
}

export interface CallTemplateButton {
  callButton: {
    displayText: string;
    phoneNumber: string;
  };
  index: number;
}

export interface QuickReplyTemplateButton {
  quickReplyButton: {
    displayText: string;
    id: string;
  };
  index: number;
}

export type TemplateButton = UrlTemplateButton | CallTemplateButton | QuickReplyTemplateButton;

export interface TemplateMessageData {
  contentText: string;
  footer: string;
  buttons: TemplateButton[];
  forwardingScore: number;
  isForwarded: boolean;
}

// ============ Интерактивные кнопки ============
export interface CopyButton {
  type: "copy";
  buttonId: string;
  buttonText: string;
  copyCode: string;
}

export interface CallButton {
  type: "call";
  buttonId: string;
  buttonText: string;
  phoneNumber: string;
}

export interface UrlButton {
  type: "url";
  buttonId: string;
  buttonText: string;
  url: string;
}

export type InteractiveButton = CopyButton | CallButton | UrlButton;

export interface InteractiveButtonsData {
  titleText: string;
  contentText: string;
  footerText: string;
  buttons: InteractiveButton[];
}

// ============ Опросы ============
export interface PollOption {
  optionName: string;
}

export interface PollMessageData {
  name: string;
  options: PollOption[];
  multipleAnswers: boolean;
}

export interface PollVote {
  optionName: string;
  optionVoters: string[];
}

export interface PollUpdateMessageData {
  stanzaId: string;
  name: string;
  votes: PollVote[];
  multipleAnswers: boolean;
}

// ============ Удаленное сообщение ============
export interface DeletedMessageData {
  stanzaId: string;
}

// ============ Объединенный тип MessageData ============
export type MessageData =
  | {
      typeMessage: "textMessage";
      textMessageData: TextMessageData;
    }
  | {
      typeMessage: "extendedTextMessage";
      extendedTextMessageData: ExtendedTextMessageData;
    }
  | {
      typeMessage: "quotedMessage";
      extendedTextMessageData: ExtendedTextMessageData;
      quotedMessage: QuotedMessage;
    }
  | {
      typeMessage: "imageMessage" | "videoMessage" | "audioMessage" | "documentMessage";
      fileMessageData: FileMessageData;
      quotedMessage?: QuotedMessage;
    }
  | {
      typeMessage: "stickerMessage";
      fileMessageData: StickerFileMessageData;
      quotedMessage?: QuotedMessage;
    }
  | {
      typeMessage: "locationMessage";
      locationMessageData: LocationMessageData;
      quotedMessage?: QuotedMessage;
    }
  | {
      typeMessage: "contactMessage";
      contactMessageData: ContactMessageData;
      quotedMessage?: QuotedMessage;
    }
  | {
      typeMessage: "contactsArrayMessage";
      messageData: ContactsArrayMessageData;
      quotedMessage?: QuotedMessage;
    }
  | {
      typeMessage: "buttonsMessage";
      buttonsMessage: ButtonsMessageData;
    }
  | {
      typeMessage: "listMessage";
      listMessage: ListMessageData;
    }
  | {
      typeMessage: "templateMessage";
      templateMessage: TemplateMessageData;
    }
  | {
      typeMessage: "interactiveButtons";
      interactiveButtons: InteractiveButtonsData;
    }
  | {
      typeMessage: "reactionMessage";
      extendedTextMessageData: {
        text: string;
      };
      quotedMessage: {
        stanzaId: string;
        participant: string;
      };
    }
  | {
      typeMessage: "pollMessage";
      pollMessageData: PollMessageData;
    }
  | {
      typeMessage: "pollUpdateMessage";
      pollMessageData: PollUpdateMessageData;
    }
  | {
      typeMessage: "deletedMessage";
      deletedMessageData: DeletedMessageData;
    };

// ============ Основной интерфейс уведомления ============
export interface IncomingMessageReceived {
  typeWebhook: "incomingMessageReceived";
  instanceData: InstanceData;
  timestamp: number;
  idMessage: string;
  senderData: SenderData;
  messageData: MessageData;
}

// ============ Утилитарные функции ============

// Проверка типа сообщения
export function getMessageType(message: IncomingMessageReceived): MessageData["typeMessage"] {
  return message.messageData.typeMessage;
}

// Проверка, является ли чат групповым
export function isGroupChat(message: IncomingMessageReceived): boolean {
  return message.senderData.chatId.endsWith("@g.us");
}

// Проверка, является ли чат личным
export function isPrivateChat(message: IncomingMessageReceived): boolean {
  return message.senderData.chatId.endsWith("@c.us");
}

// Type guards для проверки типа сообщения
export function isTextMessage(messageData: MessageData): messageData is Extract<MessageData, { typeMessage: "textMessage" }> {
  return messageData.typeMessage === "textMessage";
}

export function isImageMessage(messageData: MessageData): messageData is Extract<MessageData, { typeMessage: "imageMessage" }> {
  return messageData.typeMessage === "imageMessage";
}

export function isVideoMessage(messageData: MessageData): messageData is Extract<MessageData, { typeMessage: "videoMessage" }> {
  return messageData.typeMessage === "videoMessage";
}

export function isAudioMessage(messageData: MessageData): messageData is Extract<MessageData, { typeMessage: "audioMessage" }> {
  return messageData.typeMessage === "audioMessage";
}

export function isDocumentMessage(messageData: MessageData): messageData is Extract<MessageData, { typeMessage: "documentMessage" }> {
  return messageData.typeMessage === "documentMessage";
}

export function isLocationMessage(messageData: MessageData): messageData is Extract<MessageData, { typeMessage: "locationMessage" }> {
  return messageData.typeMessage === "locationMessage";
}

export function isContactMessage(messageData: MessageData): messageData is Extract<MessageData, { typeMessage: "contactMessage" }> {
  return messageData.typeMessage === "contactMessage";
}

export function isContactsArrayMessage(messageData: MessageData): messageData is Extract<MessageData, { typeMessage: "contactsArrayMessage" }> {
  return messageData.typeMessage === "contactsArrayMessage";
}

export function isStickerMessage(messageData: MessageData): messageData is Extract<MessageData, { typeMessage: "stickerMessage" }> {
  return messageData.typeMessage === "stickerMessage";
}

export function isReactionMessage(messageData: MessageData): messageData is Extract<MessageData, { typeMessage: "reactionMessage" }> {
  return messageData.typeMessage === "reactionMessage";
}

export function isPollMessage(messageData: MessageData): messageData is Extract<MessageData, { typeMessage: "pollMessage" }> {
  return messageData.typeMessage === "pollMessage";
}

export function isPollUpdateMessage(messageData: MessageData): messageData is Extract<MessageData, { typeMessage: "pollUpdateMessage" }> {
  return messageData.typeMessage === "pollUpdateMessage";
}

export function isDeletedMessage(messageData: MessageData): messageData is Extract<MessageData, { typeMessage: "deletedMessage" }> {
  return messageData.typeMessage === "deletedMessage";
}

