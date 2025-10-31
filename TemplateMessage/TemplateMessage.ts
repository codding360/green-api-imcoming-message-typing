/**
 * Green API Template Message Types
 * Типизация для шаблонных сообщений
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

// Кнопка с URL
export interface UrlButton {
  urlButton: {
    displayText: string;
    url: string;
  };
  index: number;
}

// Кнопка для звонка
export interface CallButton {
  callButton: {
    displayText: string;
    phoneNumber: string;
  };
  index: number;
}

// Кнопка быстрого ответа
export interface QuickReplyButton {
  quickReplyButton: {
    displayText: string;
    id: string;
  };
  index: number;
}

// Объединенный тип кнопок
export type TemplateButton = UrlButton | CallButton | QuickReplyButton;

// Данные шаблонного сообщения
export interface TemplateMessageData {
  contentText: string;
  footer: string;
  buttons: TemplateButton[];
  forwardingScore: number;
  isForwarded: boolean;
}

// Данные сообщения
export interface MessageData {
  typeMessage: "templateMessage";
  templateMessage: TemplateMessageData;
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

