/**
 * Green API Quoted Message Types
 * Типизация для цитируемых сообщений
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
  senderName: string;
  senderContactName: string;
}

// Данные расширенного текстового сообщения с цитатой
export interface ExtendedTextMessageData {
  text: string;
  stanzaId: string;
  participant: string;
}

// Данные сообщения
export interface MessageData {
  typeMessage: "quotedMessage";
  extendedTextMessageData: ExtendedTextMessageData;
}

// Основной интерфейс уведомления
export interface IncomingMessageReceived {
  typeWebhook: "incomingMessageReceived";
  instanceData: InstanceData;
  timestamp: number;
  idMessage: string;
  senderData: SenderData;
  messageData: MessageData;
}

