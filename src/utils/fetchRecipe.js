export async function getRecipe(productName) {
  const { data: recipe, error } = await supabase
    .from("batch_recipes")
    .select(`
      id,
      product_name,
      batch_recipe_items (
        quantity_per_batch,
        inventory_items (
          id,
          name
        )
      )
    `)
    .eq("product_name", productName)
    .single();

  if (error) throw error;
  return recipe;
}