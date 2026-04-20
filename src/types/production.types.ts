export interface ProduceBatchDTO {
  productName: string;
  batches: number;
}

export interface RequiredMaterial {
  itemId: string;
  name: string;
  quantity: number;
}