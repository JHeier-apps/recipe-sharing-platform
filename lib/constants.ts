import type { RecipeCategory } from "@/supabase/types";

export const RECIPE_CATEGORIES: { value: RecipeCategory; label: string }[] = [
  { value: "appetizers", label: "Appetizers" },
  { value: "main-courses", label: "Main Courses" },
  { value: "desserts", label: "Desserts" },
  { value: "sides", label: "Sides" },
  { value: "beverages", label: "Beverages" },
  { value: "other", label: "Other" },
];
