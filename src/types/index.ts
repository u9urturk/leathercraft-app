export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  features: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}