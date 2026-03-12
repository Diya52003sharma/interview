export interface PatientContact {
  address: string | null;
  number: string | null;
  email: string | null;
}

export interface Patient {
  patient_id: number;
  patient_name: string;
  age: number;
  photo_url: string | null;
  contact: PatientContact[];
  medical_issue: string;
}

export interface PatientsApiResponse {
  data: Patient[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface FilterState {
  medicalIssue: string;
  ageRange: string;
}

export type SortField = "patient_name" | "age" | "medical_issue" | "patient_id";
export type SortOrder = "asc" | "desc";
