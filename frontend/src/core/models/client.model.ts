export interface Client {
  id: string;
  name: string;
  commercialManagerId: string;
  entryDate: string; // ISO 8601 format
  active: boolean;
}
