export type ItemType =
  | "raw_material"
  | "packaging_material"
  | "finished_good";

export interface InventoryItem {
  id: string;
  name: string;
  sku?: string;
  item_type: ItemType;
  unit: string;
  created_at: string;
}