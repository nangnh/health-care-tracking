export type Meal = {
  id: string;
  name: string;
  category: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  imageUrl: string;
  createdAt: string; // ISO date string
}

export type MealCategory = {
  id: string;
  name: string;
  icon: string; // URL or icon name
}

export type Exercise = {
  id: string;
  name: string;
  duration: number; // in minutes
  caloriesBurned: number;
  createdAt: string; // ISO date string
}

export type Blog = {
  id: string;
  title: string;
  summary: string;
  imageUrl: string;
  publishedAt: string; // ISO date string
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

export interface ProgressData {
  id: number
  month: string
  bodyFat: number
  weight: number
  bmi: number
}

export interface MealData {
  id: number
  date: string
  type: string
  image: string
  calories: number
  description: string
}

export interface BodyData {
  id: number
  weight: number
  bodyFat: number
  muscle: number
  createdAt: string
  label: string
}

export interface Pagination {
  page: number
  itemPerPage: number
  total: number
  totalPages: number
}