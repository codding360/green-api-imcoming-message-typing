/**
 * Green API Interactive Buttons Types
 * Типизация для интерактивных кнопок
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

// Кнопка копирования
export interface CopyButton {
  type: "copy";
  buttonId: string;
  buttonText: string;
  copyCode: string;
}

// Кнопка звонка
export interface CallButton {
  type: "call";
  buttonId: string;
  buttonText: string;
  phoneNumber: string;
}

// Кнопка с URL
export interface UrlButton {
  type: "url";
  buttonId: string;
  buttonText: string;
  url: string;
}

// Объединенный тип кнопок
export type InteractiveButton = CopyButton | CallButton | UrlButton;

// Данные интерактивных кнопок
export interface InteractiveButtonsData {
  titleText: string;
  contentText: string;
  footerText: string;
  buttons: InteractiveButton[];
}

// Данные сообщения
export interface MessageData {
  typeMessage: "interactiveButtons";
  interactiveButtons: InteractiveButtonsData;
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

