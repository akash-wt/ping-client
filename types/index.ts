export interface User {
  username: string
  password: string
}

export interface SignUpFormData {
  username: string
  password: string
  confirmPassword: string
}

export interface SignInFormData {
  username: string
  password: string
}

export interface WebsiteTick {
  id: number;
  response_time_ms: number;
  status: "Up" | "Down" | "Unknown";
  region_id: number,
  website_id: string;
  createdAt: string;
  url:string
}

export interface WebsiteOverViewCount {
  upCount: number;
  downCount: number;
  avgResponseCount: number,
  warningCount: number
}
