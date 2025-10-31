/**
 * Green API Poll Message Types
 * Типизация для сообщений с опросами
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

// Опция опроса
export interface PollOption {
  optionName: string;
}

// Данные опроса
export interface PollMessageData {
  name: string;
  options: PollOption[];
  multipleAnswers: boolean;
}

// Данные сообщения
export interface MessageData {
  typeMessage: "pollMessage";
  pollMessageData: PollMessageData;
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

