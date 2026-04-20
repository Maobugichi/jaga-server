import { RecipeRepository } from "../repositories/recipe.repository";
import { Recipe } from "../types/recipe.types";

export const RecipeService = {
  async getRecipe(productName: string): Promise<Recipe> {
    const { data, error } = await RecipeRepository.getByProductName(
      productName
    );

    if (error) throw new Error(error.message);

    return data;
  },
};