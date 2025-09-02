export interface Registration {
  id: string;
  fullName: string;
  studentId: string;
  faculty: string;
  major: string;
  semester: number;
  email: string;
  phone: string;
  emergencyContact: string;
  emergencyPhone: string;
  experience: 'beginner' | 'intermediate' | 'advanced';
  motivation: string;
  medicalConditions: string;
  registrationDate: string;
}