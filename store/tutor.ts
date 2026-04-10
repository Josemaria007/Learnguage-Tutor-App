import { defineStore } from 'pinia';
import { apiRequest } from '~/helpers/api-client';

// Type definitions
interface Student {
  id: number;
  name: string;
  level: string;
  avatar: string;
  lessonCount: number;
  hoursLearned: number;
}

interface ProgressNote {
  id: number;
  text: string;
  date: string;
}

interface DashboardSummary {
  upcomingLessons: number;
  earningsMonth: number;
  unreadMessages: number;
  pendingRequests: number;
}

interface TodayScheduleItem {
  id: number;
  studentName: string;
  subject: string;
  time: string;
  status: string;
}

interface Earnings {
  balance: number;
  pending: number;
}

interface PaymentHistoryItem {
  id: number;
  date: string;
  studentName: string;
  duration: string;
  amount: number;
  status: string;
}

interface PendingLesson {
  id: number;
  studentName: string;
  subject: string;
  date: string;
  time: string;
}

// MOCK DATA
const mockStudents: Student[] = [
  { id: 1, name: 'John Doe', level: 'French - A2 Level', avatar: 'https://i.pravatar.cc/150?img=1', lessonCount: 15, hoursLearned: 12.5 },
  { id: 2, name: 'Jane Smith', level: 'Yoruba - B1 Level', avatar: 'https://i.pravatar.cc/150?img=2', lessonCount: 25, hoursLearned: 20 },
  { id: 3, name: 'Peter Jones', level: 'English - C1 Level', avatar: 'https://i.pravatar.cc/150?img=3', lessonCount: 10, hoursLearned: 10 },
];
const mockProgressNotes: Record<number, ProgressNote[]> = {
  1: [{ id: 1, text: 'John is improving quickly.', date: '2025-09-15' }],
  2: [{ id: 1, text: 'Jane has mastered the basics.', date: '2025-09-14' }],
  3: [],
};

// Mock dashboard summary data
const mockDashboardSummary: DashboardSummary = {
  upcomingLessons: 5,
  earningsMonth: 1250.75,
  unreadMessages: 3,
  pendingRequests: 2,
};

// Mock today's schedule data
const mockTodaySchedule: TodayScheduleItem[] = [
  { id: 1, studentName: 'John Doe', subject: 'French Conversation', time: '10:00 AM - 11:00 AM', status: 'confirmed' },
  { id: 2, studentName: 'Jane Smith', subject: 'Yoruba Grammar', time: '2:00 PM - 3:00 PM', status: 'pending' },
];

// Mock earnings data
const mockEarnings: Earnings = {
  balance: 2500.00,
  pending: 350.50,
};

// Mock payment history
const mockPaymentHistory: PaymentHistoryItem[] = [
  { id: 1, date: '2025-09-10', studentName: 'John Doe', duration: '60 min', amount: 50.00, status: 'Paid' },
  { id: 2, date: '2025-09-08', studentName: 'Jane Smith', duration: '45 min', amount: 37.50, status: 'Paid' },
  { id: 3, date: '2025-09-05', studentName: 'Peter Jones', duration: '60 min', amount: 50.00, status: 'Paid' },
];

// Mock API functions (simplified for brevity)
const fetchStudentsMock = async (): Promise<{ data: Student[] }> => new Promise(resolve => setTimeout(() => resolve({ data: mockStudents }), 500));
const fetchProgressNotesMock = async (studentId: number): Promise<{ data: ProgressNote[] }> => new Promise(resolve => setTimeout(() => resolve({ data: mockProgressNotes[studentId] || [] }), 500));
const addProgressNoteMock = async (studentId: number, noteText: string): Promise<{ data: ProgressNote }> => {
  const newNote: ProgressNote = { id: Date.now(), text: noteText, date: new Date().toISOString().split('T')[0] };
  if (!mockProgressNotes[studentId]) mockProgressNotes[studentId] = [];
  mockProgressNotes[studentId].unshift(newNote);
  return new Promise(resolve => setTimeout(() => resolve({ data: newNote }), 200));
};

// Mock functions for dashboard data
const fetchDashboardSummaryMock = async (): Promise<{ data: DashboardSummary }> => new Promise(resolve => setTimeout(() => resolve({ data: mockDashboardSummary }), 500));
const fetchTodayScheduleMock = async (): Promise<{ data: TodayScheduleItem[] }> => new Promise(resolve => setTimeout(() => resolve({ data: mockTodaySchedule }), 500));
const fetchEarningsMock = async (): Promise<{ data: Earnings }> => new Promise(resolve => setTimeout(() => resolve({ data: mockEarnings }), 500));
const fetchPaymentHistoryMock = async (): Promise<{ data: PaymentHistoryItem[] }> => new Promise(resolve => setTimeout(() => resolve({ data: mockPaymentHistory }), 500));
const requestPayoutMock = async (amount: number): Promise<{ data: { success: boolean } }> => {
  console.log(`Payout of $${amount} requested.`);
  // Simulate balance update
  mockEarnings.balance -= amount;
  mockEarnings.pending += amount;
  return new Promise(resolve => setTimeout(() => resolve({ data: { success: true } }), 500));
};


export const useTutorStore = defineStore('tutor', {
  state: (): {
    dashboardSummary: DashboardSummary;
    todaySchedule: TodayScheduleItem[];
    isLoadingDashboard: boolean;
    errorDashboard: any;
    isLoadingSchedule: boolean;
    errorSchedule: any;
    students: Student[];
    activeStudentId: number | null;
    progressNotes: ProgressNote[];
    isLoadingStudents: boolean;
    isLoadingNotes: boolean;
    isAddingNote: boolean;
    earnings: Earnings;
    paymentHistory: PaymentHistoryItem[];
    pendingLessons: PendingLesson[];
    lessons: any[];
    // profile state
    profile: any | null;
    isLoadingProfile: boolean;
    errorProfile: any;
  } => ({
    // Dashboard data
    dashboardSummary: {
      upcomingLessons: 0,
      earningsMonth: 0,
      unreadMessages: 0,
      pendingRequests: 0,
    },
    todaySchedule: [],

    // Loading and error states
    isLoadingDashboard: false,
    errorDashboard: null,
    isLoadingSchedule: false,
    errorSchedule: null,

    // Student management data
    students: [],
    activeStudentId: null,
    progressNotes: [],
    isLoadingStudents: false,
    isLoadingNotes: false,
    isAddingNote: false,

    // Earnings and Payouts
    earnings: {
      balance: 0,
      pending: 0,
    },
    paymentHistory: [],
    pendingLessons: [],
    lessons: [],
    // Tutor profile
    profile: null as any,
    isLoadingProfile: false,
    errorProfile: null as any,
  }),
  actions: {
    // Profile actions
    async fetchProfile() {
      this.isLoadingProfile = true;
      this.errorProfile = null;
      try {
        const response = await apiRequest.get('/api/tutor/profile');
        this.profile = response.data;
      } catch (error) {
        console.error('Failed to fetch profile:', error);
        this.errorProfile = error;
        this.profile = null;
      } finally {
        this.isLoadingProfile = false;
      }
    },

    async updateProfile(payload: any) {
      // payload can contain fields and optionally File objects: profile_image, intro_video, cv
      try {
        const formData = new FormData();
        // primitive fields
        for (const key of Object.keys(payload)) {
          const value = (payload as any)[key];
          if (value === undefined || value === null) continue;
          // Files are appended as-is
          if (value instanceof File) {
            formData.append(key, value);
          } else if (Array.isArray(value) || typeof value === 'object') {
            formData.append(key, JSON.stringify(value));
          } else {
            formData.append(key, String(value));
          }
        }

        const response = await apiRequest.put('/api/tutor/profile', formData);
        this.profile = response.data;
        return response.data;
      } catch (error) {
        console.error('Failed to update profile:', error);
        throw error;
      }
    },
    async fetchDashboardSummary() {
      this.isLoadingDashboard = true;
      this.errorDashboard = null;
      try {
        const response = await apiRequest.get('/api/tutor/dashboard-summary') as { data: DashboardSummary };
        this.dashboardSummary = response.data;
        this.isLoadingDashboard = false;
      } catch (error) {
        console.error('Failed to fetch dashboard summary:', error);
        this.errorDashboard = error;
        this.isLoadingDashboard = false;
        // Use mock data as fallback
        this.dashboardSummary = mockDashboardSummary;
      }
    },
    async fetchTodaySchedule() {
      this.isLoadingSchedule = true;
      this.errorSchedule = null;
      try {
        const response = await apiRequest.get('/api/tutor/schedule') as { data: { events: any[] } };
        const events = response.data.events || [];
        const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
        const todayLessons = events.filter((event: any) => event.start.startsWith(today));
        // Map to expected shape
        this.todaySchedule = todayLessons.map((event: any) => ({
          id: event.id,
          studentName: event.title.split(' with ')[1] || 'Unknown',
          subject: event.content || 'Lesson',
          time: `${new Date(event.start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - ${new Date(event.end).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
          status: event.class === 'booked-lesson' ? 'confirmed' : 'pending',
        }));
        this.isLoadingSchedule = false;
      } catch (error) {
        console.error('Failed to fetch today schedule:', error);
        this.errorSchedule = error;
        this.isLoadingSchedule = false;
        // Use mock data as fallback
        this.todaySchedule = mockTodaySchedule;
      }
    },
    async fetchPendingLessons() {
      try {
        const response = await apiRequest.get('/api/tutor/lessons/pending') as { data: any[] };
        // Assuming response.data is array of lessons
        console.log('Pending lessons:', response.data);
      } catch (error) {
        console.error('Failed to fetch pending lessons:', error);
      }
    },
    async updateLessonStatus(lessonId: number, status: string) {
      try {
        await apiRequest.post(`/tutor/lessons/${lessonId}/status`, { status });
        // Refresh pending lessons
        this.fetchPendingLessons();
        // Refresh dashboard summary
        this.fetchDashboardSummary();
      } catch (error) {
        console.error('Failed to update lesson status:', error);
      }
    },
    async fetchLessons() {
      try {
        const response = await apiRequest.get('/api/tutor/lessons') as { data: any[] };
        this.lessons = response.data;
      } catch (error) {
        console.error('Failed to fetch lessons:', error);
        // Use mock data as fallback
        this.lessons = [
          { id: 1, title: 'Lesson with John Doe', date: '2025-09-17', startTime: '10:00', status: 'Booked' },
          { id: 2, title: 'Lesson with Jane Smith', date: '2025-09-18', startTime: '14:00', status: 'Booked' },
        ];
      }
    },
    async selectStudent(studentId: number | null) {
      this.activeStudentId = studentId;
      if (studentId) {
        this.fetchProgressNotes(studentId);
      } else {
        this.progressNotes = [];
      }
    },
    async fetchProgressNotes(studentId: number) {
      this.isLoadingNotes = true;
      try {
        const response = await apiRequest.get(`/api/tutor/students/${studentId}/progress-notes/`) as { data: ProgressNote[] };
        this.progressNotes = response.data;
      } catch (error) {
        console.error('Failed to fetch progress notes:', error);
        // Fallback to mock data
        const mockResponse = await fetchProgressNotesMock(studentId);
        this.progressNotes = mockResponse.data;
      } finally {
        this.isLoadingNotes = false;
      }
    },
    async addProgressNote(noteText: string) {
      if (!this.activeStudentId) return;
      this.isAddingNote = true;
      try {
        const response = await apiRequest.post(`/api/tutor/students/${this.activeStudentId}/progress-notes/`, { note: noteText }) as { data: ProgressNote };
        this.progressNotes.unshift(response.data);
      } catch (error) {
        console.error('Failed to add progress note:', error);
        // Fallback to mock
        const mockResponse = await addProgressNoteMock(this.activeStudentId, noteText);
        this.progressNotes.unshift(mockResponse.data);
      } finally {
        this.isAddingNote = false;
      }
    },
    async fetchEarnings() {
      try {
        const response = await apiRequest.get('/api/tutor/earnings/') as { data: Earnings };
        this.earnings = response.data;
      } catch (error) {
        console.error('Failed to fetch earnings:', error);
        this.earnings = mockEarnings; // Fallback
      }
    },
    async fetchPaymentHistory() {
      try {
        const response = await apiRequest.get('/api/tutor/earnings/history/') as { data: PaymentHistoryItem[] };
        this.paymentHistory = response.data;
      } catch (error) {
        console.error('Failed to fetch payment history:', error);
        this.paymentHistory = mockPaymentHistory; // Fallback
      }
    },
    async requestPayout(amount: number) {
      try {
        await apiRequest.post('/api/tutor/payouts/request/', { amount });
        // Re-fetch earnings to show updated balance
        this.fetchEarnings();
      } catch (error) {
        console.error('Payout request failed:', error);
      }
    },
    async fetchConversations() {
      try {
        const response = await apiRequest.get('/api/tutor/conversations/') as { data: any[] };
        // Assuming response.data is array of conversations
        // For now, just log
        console.log('Conversations:', response.data);
      } catch (error) {
        console.error('Failed to fetch conversations:', error);
      }
    },
    async fetchStudents() {
      this.isLoadingStudents = true;
      try {
        const response = await apiRequest.get('/api/tutor/students/') as { data: Student[] };
        this.students = response.data;
      } catch (error) {
        console.error('Failed to fetch students:', error);
        this.students = mockStudents; // Fallback
      } finally {
        this.isLoadingStudents = false;
      }
    },
    async createLesson(payload: { studentId: string; date: string; startTime: string; duration: number }) {
      try {
        const response = await apiRequest.post('/api/tutor/lessons', payload);
        // Optionally refresh lessons or schedule after creating
        this.fetchLessons();
        this.fetchDashboardSummary();
        return response.data;
      } catch (error) {
        console.error('Failed to create lesson:', error);
        throw error;
      }
    },
    async fetchSchedule() {
      this.isLoadingSchedule = true;
      this.errorSchedule = null;
      try {
        const response = await apiRequest.get('/api/tutor/lessons/');
        this.lessons = response.data || [];
      } catch (error) {
        console.error('Failed to fetch lessons:', error);
        this.errorSchedule = error;
        this.lessons = [];
      } finally {
        this.isLoadingSchedule = false;
      }
    },
  },
  getters: {
    activeStudent: (state) => state.activeStudentId ? state.students.find(s => s.id === state.activeStudentId) : null,
  },
});