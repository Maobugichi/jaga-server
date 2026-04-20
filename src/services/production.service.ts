import { RecipeService } from "./recipe.service";
import { StockService } from "./stock.service";
import { MovementRepository } from "../repositories/movement.repository";
import { InventoryRepository } from "../repositories/inventory.repository";
import { ProduceBatchDTO, RequiredMaterial } from "../types/production.types";

export const ProductionService = {
  async produce(dto: ProduceBatchDTO) {
    const recipe = await RecipeService.getRecipe(dto.productName);

    if (!recipe) throw new Error("Recipe not found");

    const required = new Map<string, RequiredMaterial>();

    // 1. Build requirement map
    for (const item of recipe.batch_recipe_items) {
      const qty = item.quantity_per_batch * dto.batches;

      required.set(item.inventory_items.id, {
        itemId: item.inventory_items.id,
        name: item.inventory_items.name,
        quantity: qty,
      });
    }

    // 2. Validate stock
    for (const req of required.values()) {
      const available = await StockService.getStock(req.itemId);

      if (available < req.quantity) {
        throw new Error(
          `Insufficient stock for ${req.name} (need ${req.quantity}, have ${available})`
        );
      }
    }

    // 3. Deduct raw materials
    const movements = Array.from(required.values()).map((req) => ({
      item_id: req.itemId,
      movement_type: "production_use",
      quantity: req.quantity,
      reference: `${dto.productName} x${dto.batches}`,
    }));

    await MovementRepository.insertMany(movements);

    // 4. Add finished goods
    const finished = await InventoryRepository.findByName(dto.productName);

    if (finished.data) {
      await MovementRepository.insertMany([
        {
          item_id: finished.data.id,
          movement_type: "production_output",
          quantity: dto.batches,
          reference: `${dto.productName} production`,
        },
      ]);
    }

    return {
      productName: dto.productName,
      batches: dto.batches,
      consumed: Object.fromEntries(required),
    };
  },
};