export interface EmergencyPack {
  id: string;
  salespersonEmail: string;
  salespersonName: string;
  totalPacks: number;
  notes?: string;
  items: EmergencyPackItem[];
  createdAt: string;
  updatedAt: string;
}

export interface EmergencyPackItem {
  id: string;
  packId: string;
  productType: string;
  productSerialNumber: string;
  productName?: string;
  quantity: number;
  createdAt: string;
}

export interface EmergencyPackDistribution {
  id: string;
  packId: string;
  packItemId?: string;
  productName?: string;
  productType: string;
  productSerialNumber: string;
  quantity: number;
  distributedAt: string;
}