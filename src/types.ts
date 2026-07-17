export interface BOMItem {
  id: string;
  partNumber: string;
  description: string;
  quantity: number;
  material: string;
  weight: number;
  category: 'Standard' | 'Custom' | 'Assembly';
}

export interface DrawingError {
  id: string;
  type: 'Dimension' | 'Annotation' | 'Standard';
  severity: 'Warning' | 'Critical';
  message: string;
  location?: string;
}

export interface StandardPartParams {
  type: 'Fastener' | 'Bearing' | 'Bracket';
  size: string;
  material: string;
  spec: string;
}
