// User role types - converted to JSDoc comments for documentation
// UserRole = 'employee' | 'hr_manager' | 'admin'

// User interface
// User = {
//   id: string;
//   name: string;
//   email: string;
//   role: UserRole;
//   employeeId: string;
//   department: string;
//   designation: string;
//   avatar?: string;
// }

// Employee interface
// Employee = {
//   id: string;
//   employeeId: string;
//   name: string;
//   email: string;
//   phone: string;
//   department: string;
//   designation: string;
//   manager: string;
//   location: string;
//   joiningDate: string;
//   status: 'active' | 'probation' | 'resigned' | 'terminated';
//   salary?: number;
//   avatar?: string;
//   skills?: string[];
//   emergencyContact?: {
//     name: string;
//     relationship: string;
//     phone: string;
//   };
//   bankInfo?: {
//     accountNumber: string;
//     bankName: string;
//     ifsc: string;
//   };
// }

// Document interface
// Document = {
//   id: string;
//   name: string;
//   type: string;
//   status: 'pending' | 'verified' | 'rejected';
//   uploadDate: string;
//   expiryDate?: string;
//   url?: string;
// }

// Department interface
// Department = {
//   id: string;
//   name: string;
//   headCount: number;
//   manager: string;
// }
