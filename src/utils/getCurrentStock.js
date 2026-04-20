export async function getStockByItem(itemId) {
  const { data, error } = await supabase
    .from("stock_movements")
    .select("movement_type, quantity")
    .eq("item_id", itemId);

  if (error) throw error;

  let stock = 0;

  for (const m of data) {
    if (
      ["in", "production_output", "adjustment"].includes(m.movement_type)
    ) {
      stock += Number(m.quantity);
    } else {
      stock -= Number(m.quantity);
    }
  }

  return stock;
}