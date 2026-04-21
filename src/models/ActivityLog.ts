export interface ActivityLogResponse {
  id: string;
  user_id: string;
  user_name: string;
  action: string;
  details: Record<string, unknown>;
  ip_address: string;
  created_at: string;
}
