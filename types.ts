
export interface Crystal {
  id: string;
  name: string;
  color: string;
  element: string;
  chakra: 'Root' | 'Sacral' | 'Solar Plexus' | 'Heart' | 'Throat' | 'Third Eye' | 'Crown';
  description: string;
  properties: string[];
  image: string;
}

export interface HealingMethod {
  id: string;
  title: string;
  description: string;
  howTo: string[];
}

export interface Prescription {
  stoneName: string;
  hindiName: string;
  teluguName: string;
  color: string;
  weight: string;
  wearingInstructions: string;
  healingProperties: string;
  cleansingMethod: string;
  advice: string;
}

export interface IdentificationResult {
  name: string;
  hindiName: string;
  teluguName: string;
  confidence: string;
  primaryProperty: string;
  chakra: string;
  history: string;
}

export type AppState = 'home' | 'methods' | 'consult' | 'scanner';
