export interface MessageResponse {
  id: string;
  sender_id: string;
  receiver_id: string;
  listing_id: string | null;
  body: string;
  read_at: string | null;
  created_at: string;
}
