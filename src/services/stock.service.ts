import { MovementRepository } from "../repositories/movement.repository";

export const StockService = {
  async getStock(itemId: string): Promise<number> {
    const { data } = await MovementRepository.findByItem(itemId);

    let stock = 0;

    data?.forEach((m: any) => {
      if (
        ["in", "production_output", "adjustment"].includes(m.movement_type)
      ) {
        stock += Number(m.quantity);
      } else {
        stock -= Number(m.quantity);
      }
    });

    return stock;
  },
};