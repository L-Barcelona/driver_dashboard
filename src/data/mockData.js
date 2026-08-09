export const mockDriver = {
  id: 'DRV-001',
  name: 'Juan Dela Cruz',
  email: 'juan.delacruz@fleetops.com',
  status: 'Active',
  licenseNumber: 'LIC-2023-45678',
  licenseExpiry: '2025-12-31',
  department: 'Operations',
  profilePicture: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  rating: 4.8,
  onTimeAttendance: '95%'
};

export const mockVehicle = {
  id: 'VH-001',
  name: 'Toyota Hilux 2023',
  plateNumber: 'ABC-1234',
  type: 'Delivery Truck',
  assignedDate: '2023-01-15',
  image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=400&h=300&fit=crop'
};

export const mockAttendance = [
  {
    id: 1,
    date: '2026-08-09',
    vehicle: 'Toyota Hilux 2023',
    status: 'Present',
    timeIn: '08:00 AM',
    timeOut: '05:00 PM',
    verificationStatus: 'Verified'
  },
  {
    id: 2,
    date: '2026-08-08',
    vehicle: 'Toyota Hilux 2023',
    status: 'Present',
    timeIn: '07:55 AM',
    timeOut: '05:15 PM',
    verificationStatus: 'Verified'
  },
  {
    id: 3,
    date: '2026-08-07',
    vehicle: 'Toyota Hilux 2023',
    status: 'Present',
    timeIn: '08:05 AM',
    timeOut: '05:00 PM',
    verificationStatus: 'Verified'
  },
  {
    id: 4,
    date: '2026-08-06',
    vehicle: 'Toyota Hilux 2023',
    status: 'Absent',
    timeIn: '-',
    timeOut: '-',
    verificationStatus: 'Pending'
  },
  {
    id: 5,
    date: '2026-08-05',
    vehicle: 'Toyota Hilux 2023',
    status: 'Present',
    timeIn: '07:45 AM',
    timeOut: '05:30 PM',
    verificationStatus: 'Verified'
  },
  {
    id: 6,
    date: '2026-08-04',
    vehicle: 'Toyota Hilux 2023',
    status: 'Present',
    timeIn: '08:00 AM',
    timeOut: '05:00 PM',
    verificationStatus: 'Verified'
  },
  {
    id: 7,
    date: '2026-08-03',
    vehicle: 'Toyota Hilux 2023',
    status: 'Present',
    timeIn: '07:50 AM',
    timeOut: '05:10 PM',
    verificationStatus: 'Verified'
  },
  {
    id: 8,
    date: '2026-08-02',
    vehicle: 'Toyota Hilux 2023',
    status: 'Present',
    timeIn: '08:10 AM',
    timeOut: '04:55 PM',
    verificationStatus: 'Verified'
  },
];

export const mockPayroll = [
  {
    id: 1,
    date: '2026-08-01',
    grossAmount: 25000,
    cashAdvance: 0,
    deductions: 2500,
    netAmount: 22500,
    status: 'Paid'
  },
  {
    id: 2,
    date: '2026-07-01',
    grossAmount: 25000,
    cashAdvance: 5000,
    deductions: 3000,
    netAmount: 17000,
    status: 'Paid'
  },
  {
    id: 3,
    date: '2026-06-01',
    grossAmount: 25000,
    cashAdvance: 0,
    deductions: 2500,
    netAmount: 22500,
    status: 'Paid'
  },
  {
    id: 4,
    date: '2026-05-01',
    grossAmount: 24000,
    cashAdvance: 2000,
    deductions: 2600,
    netAmount: 19400,
    status: 'Unpaid'
  },
  {
    id: 5,
    date: '2026-04-01',
    grossAmount: 24000,
    cashAdvance: 0,
    deductions: 2400,
    netAmount: 21600,
    status: 'Paid'
  },
];

export const mockNotifications = [
  {
    id: 1,
    type: 'attendance_verified',
    title: 'Attendance Verified',
    description: 'Your attendance for August 8, 2026 has been verified.',
    timestamp: '2026-08-09 09:30 AM',
    icon: 'CheckCircle'
  },
  {
    id: 2,
    type: 'payroll_released',
    title: 'Payroll Released',
    description: 'Your payroll for August 2026 has been released.',
    timestamp: '2026-08-08 04:00 PM',
    icon: 'DollarSign'
  },
  {
    id: 3,
    type: 'attendance_rejected',
    title: 'Attendance Rejected',
    description: 'Your attendance for August 6, 2026 was rejected due to unclear vehicle image.',
    timestamp: '2026-08-07 10:15 AM',
    icon: 'XCircle'
  },
  {
    id: 4,
    type: 'vehicle_updated',
    title: 'Assigned Vehicle Updated',
    description: 'Your assigned vehicle has been updated to Toyota Hilux 2023.',
    timestamp: '2026-08-01 02:00 PM',
    icon: 'Truck'
  },
  {
    id: 5,
    type: 'attendance_verified',
    title: 'Attendance Verified',
    description: 'Your attendance for July 31, 2026 has been verified.',
    timestamp: '2026-08-01 09:00 AM',
    icon: 'CheckCircle'
  },
];

export const mockStats = {
  totalAttendanceThisMonth: 22,
  presentDays: 21,
  absentDays: 1,
  latestPayrollStatus: 'Paid',
  attendanceThisMonth: 21,
  totalHoursThisMonth: 168,
  averageRating: 4.8,
  onTimeAttendance: '95%'
};