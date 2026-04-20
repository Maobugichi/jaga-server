export interface RecipeItem {
  quantity_per_batch: number;
  inventory_items: {
    id: string;
    name: string;
  };
}

export interface Recipe {
  id: string;
  product_name: string;
  batch_recipe_items: RecipeItem[];
}