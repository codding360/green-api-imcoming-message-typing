/**
 * Green API Poll Update Message Types
 * Типизация для обновлений опросов (голосование)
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

// Голосование за опцию
export interface PollVote {
  optionName: string;
  optionVoters: string[];
}

// Данные обновления опроса
export interface PollUpdateMessageData {
  stanzaId: string;
  name: string;
  votes: PollVote[];
  multipleAnswers: boolean;
}

// Данные сообщения
export interface MessageData {
  typeMessage: "pollUpdateMessage";
  pollMessageData: PollUpdateMessageData;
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

