/**
 * Green API Deleted Message Types
 * Типизация для уведомлений об удаленных сообщениях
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

// Данные удаленного сообщения
export interface DeletedMessageData {
  stanzaId: string;
}

// Данные сообщения
export interface MessageData {
  typeMessage: "deletedMessage";
  deletedMessageData: DeletedMessageData;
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

