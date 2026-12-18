export interface AdminUser {
  name: string;
  email: string;
  role: string;
}

export interface AdminNavSubItem {
  label: string;
  href: string;
  description: string;
}

export interface AdminNavItem {
  label: string;
  href: string;
  icon: 'dashboard' | 'layanan' | 'karir' | 'konten' | 'pengaturan';
  description: string;
  section?: 'menu' | 'sistem';
  children?: AdminNavSubItem[];
}

export type RequestStatus = 'Menunggu' | 'Diproses' | 'Selesai' | 'Ditolak';

export interface ServiceRequestItem {
  id: string;
  clientName: string;
  serviceType: string;
  scheduleDate: string;
  location: string;
  status: RequestStatus;
}

export interface JobApplicantItem {
  id: string;
  applicantName: string;
  position: string;
  submittedAt: string;
  phone: string;
  status: RequestStatus;
}

export interface ActivityItem {
  id: string;
  code: string;
  title: string;
  category: 'Layanan' | 'Karir';
  timestamp: string;
  status: RequestStatus;
  href?: string;
}
