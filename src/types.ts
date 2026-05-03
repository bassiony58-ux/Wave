export type Screen = 
  | 'onboarding' 
  | 'auth-landing'
  | 'login'
  | 'signup'
  | 'profile-setup'
  | 'dashboard' 
  | 'monitor' 
  | 'history' 
  | 'reading-details'
  | 'reports' 
  | 'profile' 
  | 'settings' 
  | 'assistant' 
  | 'environmental' 
  | 'emergency'
  | 'meds'
  | 'devices'
  | 'share'
  | 'account';

export interface Reading {
  id: string;
  timestamp: Date;
  status: 'normal' | 'mild' | 'severe';
  message: string;
  respirationRate: number;
  wheezeIndex: 'Low' | 'Medium' | 'High';
  inhalerAdministered?: boolean;
}

export interface Medication {
  id: string;
  name: string;
  type: 'rescue' | 'controller';
  dosage: string;
}

export interface ChildProfile {
  name: string;
  age: number;
  gender: string;
  weight: string;
  height: string;
  condition: string;
  allergies: string[];
  medications: Medication[];
  notes: string;
}
