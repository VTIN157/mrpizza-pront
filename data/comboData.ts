export interface ComboItem {
  id: string;
  name: string;
  items: string[];
  price: number;
  badge?: string;
}
export interface ComboGroup {
  id: string;
  title: string;
  combos: ComboItem[];
}

export const comboGroups: ComboGroup[] = [];
