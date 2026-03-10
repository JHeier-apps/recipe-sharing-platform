export type RecipeCategory = "appetizers" | "main-courses" | "desserts" | "sides" | "beverages" | "other";

export interface Recipe {
  id: string;
  title: string;
  description: string | null;
  ingredients: string[];
  steps: string[];
  image_url: string | null;
  category: RecipeCategory;
  user_id: string;
  created_at: string;
  updated_at: string;
}

export interface Database {
  public: {
    Tables: {
      recipes: {
        Row: Recipe;
        Insert: Omit<Recipe, "id" | "created_at" | "updated_at"> & {
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Omit<Recipe, "id" | "user_id" | "created_at">>;
      };
      profiles: {
        Row: {
          id: string;
          email: string | null;
          display_name: string | null;
          avatar_url: string | null;
          bio: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email?: string | null;
          display_name?: string | null;
          avatar_url?: string | null;
          bio?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<{
          email: string | null;
          display_name: string | null;
          avatar_url: string | null;
          bio: string | null;
          updated_at: string;
        }>;
      };
    };
  };
}
