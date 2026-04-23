export interface AssistantData {
  firstName: string;
  lastName: string;
  email: string;
  password?: string;
}

export interface Assistant {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface AssistantResponse {
  status: boolean;
  message: string;
  data: Assistant;
}
