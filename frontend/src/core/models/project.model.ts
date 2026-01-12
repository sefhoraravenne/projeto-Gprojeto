export interface Project {
  id: string;
  name: string;
  details: string;
  clientId: string;
  clientName?: string;
  managerId: string;
  managerName?: string;
  commercialId: string;
  commercialName?: string;
  startDate: string; // ISO 8601 format
  endDate: string; // ISO 8601 format
  budget: number;
}
