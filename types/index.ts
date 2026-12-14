export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ResumeItem {
  period: string;
  title: string;
  organization: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  highlight?: boolean;
}

export interface CourseItem {
  id: string;
  title: string;
  category: "دوره آموزشی" | "مشاوره و پکیج" | "فایل رایگان";
  price: number;
  discountPrice?: number;
  isFree?: boolean;
  badge?: string;
  duration?: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
}