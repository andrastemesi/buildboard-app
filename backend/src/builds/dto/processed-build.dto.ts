export interface ProcessedBuildData {
  // Required fields for both create and update
  name: string;
  
  // Optional fields
  description?: string | null;
  
  // Core Components
  caseId?: number | null;
  customCase?: string | null;
  
  pcbId?: number | null;
  customPcb?: string | null;
  pcbPartOfKit?: boolean;
  
  plateId?: number | null;
  customPlate?: string | null;
  platePartOfKit?: boolean;
  
  // Detail Components
  switchesId?: number | null;
  customSwitches?: string | null;
  switchesPartOfKit?: boolean;
  
  keycapsId?: number | null;
  customKeycaps?: string | null;
  keycapsPartOfKit?: boolean;
  
  stabilizersId?: number | null;
  customStabilizers?: string | null;
  stabilizersPartOfKit?: boolean;
  
  // Additional fields
  totalPrice?: string | null;
  photos?: string[];
  tags?: string[];
}