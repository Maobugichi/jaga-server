import { supabase } from "../config/supabaseClient";

export const InventoryRepository = {
  async findByName(name: string) {
    return supabase
      .from("inventory_items")
      .select("*")
      .eq("name", name)
      .single();
  },
};