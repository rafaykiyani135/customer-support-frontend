const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export interface Inquiry {
  id: number;
  user_message: string;
  ai_category: string;
  ai_reply: string;
  urgency: string;
  created_at: string;
  updated_at?: string;
}

export interface ProcessResponse {
  category: string;
  urgency: string;
  reply: string;
}

export const api = {
  async createInquiry(message: string) {
    const response = await fetch(`${API_BASE_URL}/process/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ user_message: message }),
    });
    if (!response.ok) throw new Error("Failed to process inquiry");
    return response.json();
  },

  async getAllInquiries() {
    const response = await fetch(`${API_BASE_URL}/inquiries/all`);
    if (!response.ok) throw new Error("Failed to fetch inquiries");
    return response.json();
  },

  async getInquiry(id: number) {
    const response = await fetch(`${API_BASE_URL}/inquiries/${id}`);
    if (!response.ok) throw new Error("Failed to fetch inquiry");
    return response.json();
  },

  async resetDatabase() {
    const response = await fetch(`${API_BASE_URL}/inquiries/reset/all`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to reset database");
    return response.json();
  },
};
