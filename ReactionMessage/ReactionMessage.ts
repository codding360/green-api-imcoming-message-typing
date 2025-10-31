/**
 * Green API Reaction Message Types
 * Типизация для сообщений-реакций (эмодзи на сообщения)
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

// Данные расширенного текстового сообщения (эмодзи)
export interface ExtendedTextMessageData {
  text: string;
}

// Цитируемое сообщение (на которое ставится реакция)
export interface QuotedMessage {
  stanzaId: string;
  participant: string;
}

// Данные сообщения
export interface MessageData {
  typeMessage: "reactionMessage";
  extendedTextMessageData: ExtendedTextMessageData;
  quotedMessage: QuotedMessage;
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

