export interface Admin {
  id?: number;       // optional, because when logging in you might not send it
  email: string;
  password: string;
}
