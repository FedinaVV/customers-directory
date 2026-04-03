export type Push = {
  user_id: string;
  date_start: string | null;
  push_message: string;
}


export type Customer = {
  user_id: number;
  template: string;
  first_name: string;
  last_name: string;
  barcode: string;
  phone: string;
  discount: string;
  bonus: string;
  summ: string;
  summ_all: string;
  link: string;
  created_at: string;
}
