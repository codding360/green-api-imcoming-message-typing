/**
 * Green API Buttons Message Types
 * Типизация для сообщений с кнопками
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

// Данные кнопки
export interface Button {
  buttonId: string;
  buttonText: string;
}

// Данные сообщения с кнопками
export interface ButtonsMessageData {
  contentText: string;
  footer: string;
  buttons: Button[];
  forwardingScore: number;
  isForwarded: boolean;
}

// Данные сообщения
export interface MessageData {
  typeMessage: "buttonsMessage";
  buttonsMessage: ButtonsMessageData;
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

