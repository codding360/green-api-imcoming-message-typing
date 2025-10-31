/**
 * Green API List Message Types
 * Типизация для сообщений со списками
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

// Данные строки в списке
export interface ListRow {
  title: string;
  rowId: string;
  description?: string;
}

// Данные секции списка
export interface ListSection {
  title: string;
  rows: ListRow[];
}

// Данные сообщения со списком
export interface ListMessageData {
  contentText: string;
  title: string;
  footer: string;
  buttonText: string;
  sections: ListSection[];
  forwardingScore: number;
  isForwarded: boolean;
}

// Данные сообщения
export interface MessageData {
  typeMessage: "listMessage";
  listMessage: ListMessageData;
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

