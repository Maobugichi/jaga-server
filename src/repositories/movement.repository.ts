import { supabase } from "../config/supabaseClient";

export const MovementRepository = {
  async insertMany(movements: any[]) {
    return supabase.from("stock_movements").insert(movements);
  },

  async findByItem(itemId: string) {
    return supabase
      .from("stock_movements")
      .select("movement_type, quantity")
      .eq("item_id", itemId);
  },
};