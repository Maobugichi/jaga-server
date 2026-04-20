import { supabase } from "../config/supabaseClient";

export const RecipeRepository = {
  async getByProductName(productName: string) {
    return supabase
      .from("batch_recipes")
      .select(`
        id,
        product_name,
        batch_recipe_items (
          quantity_per_batch,
          inventory_items (id, name)
        )
      `)
      .eq("product_name", productName)
      .single();
  },
};