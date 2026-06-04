import type { Product } from "@/types/product";
import { deriveStatus } from "@/utils/status";

type Seed = Omit<Product, "id" | "status" | "createdAt" | "updatedAt"> & {
  daysAgo: number;
};

const seeds: Seed[] = [
  { name: "Yealink T31G", productType: "Poste fixe", quantity: 24, serialNumber: "YLT31G-001", brand: "Yealink", category: "SEWAN", description: "IP phone Gigabit 2 lignes", daysAgo: 2 },
  { name: "Yealink T46U", productType: "Poste fixe", quantity: 8, serialNumber: "YLT46U-014", brand: "Yealink", category: "Classique", description: "IP phone professionnel", daysAgo: 5 },
  { name: "Snom D717", productType: "Poste fixe", quantity: 0, serialNumber: "SNM-D717-22", brand: "Snom", category: "Reconditionné", description: "Poste fixe IP entrée de gamme", daysAgo: 14 },
  { name: "Yealink W73P", productType: "DECT", quantity: 15, serialNumber: "YLW73P-101", brand: "Yealink", category: "SEWAN", description: "Combiné DECT + base", daysAgo: 3 },
  { name: "Gigaset N870", productType: "DECT", quantity: 2, serialNumber: "GS-N870-04", brand: "Gigaset", category: "Classique", description: "Base DECT multicellulaire", daysAgo: 9 },
  { name: "Mikrotik LtAP LTE6", productType: "Mikrotik 4G", quantity: 11, serialNumber: "MTK-LTAP-77", brand: "Mikrotik", category: "SEWAN", description: "Routeur 4G professionnel", daysAgo: 1 },
  { name: "Mikrotik hAP ac3 LTE6", productType: "Mikrotik 4G", quantity: 6, serialNumber: "MTK-HAP-201", brand: "Mikrotik", category: "Reconditionné", description: "Routeur dual-band 4G", daysAgo: 21 },
  { name: "Sagemcom F@st 5688", productType: "Routeur fibre", quantity: 18, serialNumber: "SGM-5688-12", brand: "Sagemcom", category: "SEWAN", description: "ONT + routeur Wi-Fi 6", daysAgo: 4 },
  { name: "Huawei HG8245H", productType: "Routeur fibre", quantity: 3, serialNumber: "HW-8245H-09", brand: "Huawei", category: "Classique", description: "ONT GPON 4 ports", daysAgo: 11 },
  { name: "Nokia G-140W-C", productType: "Routeur fibre", quantity: 0, serialNumber: "NK-140WC-55", brand: "Nokia", category: "Reconditionné", description: "ONT XGS-PON", daysAgo: 30 },
  { name: "Cisco SG350-10", productType: "Switch", quantity: 9, serialNumber: "CSC-SG350-10", brand: "Cisco", category: "SEWAN", description: "Switch 10 ports manageable", daysAgo: 6 },
  { name: "Netgear GS308", productType: "Switch", quantity: 22, serialNumber: "NTG-GS308-44", brand: "Netgear", category: "Classique", description: "Switch 8 ports Gigabit", daysAgo: 7 },
  { name: "TP-Link TL-SG1024", productType: "Switch", quantity: 1, serialNumber: "TPL-SG1024-3", brand: "TP-Link", category: "Reconditionné", description: "Switch 24 ports rackable", daysAgo: 18 },
  { name: "Yealink W56H", productType: "DECT", quantity: 7, serialNumber: "YLW56H-058", brand: "Yealink", category: "Classique", description: "Combiné DECT supplémentaire", daysAgo: 8 },
  { name: "Mikrotik Chateau LTE12", productType: "Mikrotik 4G", quantity: 4, serialNumber: "MTK-CHT-12", brand: "Mikrotik", category: "SEWAN", description: "Routeur 4G+ Wi-Fi", daysAgo: 12 },
];

const now = Date.now();
const day = 86400000;

export const mockProducts: Product[] = seeds.map((s, i) => {
  const created = new Date(now - s.daysAgo * day).toISOString();
  return {
    id: `p_${(i + 1).toString().padStart(4, "0")}`,
    name: s.name,
    productType: s.productType,
    quantity: s.quantity,
    serialNumber: s.serialNumber,
    brand: s.brand,
    category: s.category,
    description: s.description,
    status: deriveStatus(s.quantity),
    createdAt: created,
    updatedAt: created,
  };
});
