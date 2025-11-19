export interface Teacher {
  id: number;
  name: string;
  role: string;
  image: string;
  color: string;
}

export interface BlogPost {
  id: number;
  title: string;
  category: string;
  image: string;
  exerpt: string;
}

export interface AIResponse {
  text: string;
  error?: string;
}