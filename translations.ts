
export type Language = 'id' | 'en';

export const translations = {
  id: {
    sidebar: {
      dashboard: 'Beranda',
      lessons: 'Materi Belajar',
      solver: 'Tanya Tutor AI',
      quiz: 'Latihan Soal',
      formulas: 'Bank Rumus & Cepat',
      profile: 'Profil Saya',
      subscription: 'Status Langganan',
      premium: 'Paket Premium PRO',
      language: 'Bahasa'
    },
    modes: {
      biasa: 'Biasa (Basic)',
      pro: 'Pro (Advanced)',
      flash: 'Flash (Summary)'
    },
    difficulty: {
      title: 'Tingkat Kesulitan',
      Mudah: 'Mudah',
      Sedang: 'Sedang',
      Sulit: 'Sulit',
      Kompetisi: 'Kompetisi (OSN)',
      Olimpiade: 'Olimpiade / Riset'
    },
    formulas: {
      title: 'Eksiklopedia Rumus',
      subtitle: 'Bank rumus lengkap untuk 18 cabang matematika.',
      search: 'Cari rumus, teorema, atau level...',
      standard: 'Notasi Standar',
      fast: 'Metode Cepat / Analisis Lanjut',
      example: 'Contoh & Aplikasi',
      allGrades: 'Semua',
      gradeSD: 'SD',
      gradeSMP: 'SMP',
      gradeSMA: 'SMA',
      gradeS1: 'S1 (Sarjana)',
      gradeS2: 'S2 (Magister)',
      gradeS3: 'S3 (Doktor)'
    },
    dashboard: {
      greeting: 'Halo, Calon Juara! 👋',
      subGreeting: 'Mode belajar apa yang ingin kamu gunakan hari ini?',
      totalPoints: 'Total Poin',
      streak: 'Streak Belajar',
      completed: 'Materi Selesai',
      activity: 'Aktivitas Belajar Pekan Ini',
      recommendation: 'Target Belajar Hari Ini',
      learnNow: 'Mulai',
      viewAll: 'Lihat Semua Materi →',
      days: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']
    },
    solver: {
      welcome: 'Halo! Saya Mathema. Kirimkan soal matematika dari level manapun (bahkan soal riset S3), saya akan bantu jelaskan logikanya.',
      placeholder: 'Ketik soal atau lampirkan foto...',
      thinking: 'Menganalisis logika soal...',
      error: 'Maaf, terjadi kesalahan saat memproses jawaban.',
      aiInstruction: 'Anda adalah tutor matematika tingkat dunia. Berikan penjelasan logis untuk tingkat sekolah dasar hingga riset doktoral. Gunakan bahasa Indonesia.'
    },
    quiz: {
      title: 'Arena Latihan',
      subtitle: 'Uji kemampuanmu dengan soal-soal kurikulum dan kompetisi.',
      loading: 'Menyiapkan tantangan...',
      finished: 'Latihan Selesai!',
      yourScore: 'Skor Akhir',
      tryAnother: 'Coba Topik Lain',
      start: 'Mulai',
      questionOf: 'SOAL {current} DARI {total}',
      feedback: {
        perfect: 'Luar biasa! Kamu memiliki bakat olimpiade.',
        good: 'Bagus! Kamu memahami konsep dengan baik.',
        keepTrying: 'Teruslah berlatih, matematika adalah soal jam terbang.'
      }
    }
  },
  en: {
    sidebar: {
      dashboard: 'Dashboard',
      lessons: 'Lessons',
      solver: 'Ask AI Tutor',
      quiz: 'Practice Quiz',
      formulas: 'Formula Bank',
      profile: 'My Profile',
      subscription: 'Subscription Status',
      premium: 'Premium PRO Plan',
      language: 'Language'
    },
    modes: {
      biasa: 'Basic',
      pro: 'Pro',
      flash: 'Flash'
    },
    difficulty: {
      title: 'Difficulty Level',
      Mudah: 'Easy',
      Sedang: 'Medium',
      Sulit: 'Hard',
      Kompetisi: 'Competition',
      Olimpiade: 'Olympiad / Research'
    },
    formulas: {
      title: 'Formula Encyclopedia',
      subtitle: 'Complete formula bank for 18 branches of mathematics.',
      search: 'Search formulas, theorems, or levels...',
      standard: 'Standard Notation',
      fast: 'Shortcuts / Advanced Analysis',
      example: 'Example & Applications',
      allGrades: 'All',
      gradeSD: 'Primary',
      gradeSMP: 'Junior High',
      gradeSMA: 'Senior High',
      gradeS1: 'BSc (Undergrad)',
      gradeS2: 'MSc (Masters)',
      gradeS3: 'PhD (Doctoral)'
    },
    dashboard: {
      greeting: 'Hello, Future Champ! 👋',
      subGreeting: 'Which learning mode do you prefer today?',
      totalPoints: 'Total Points',
      streak: 'Study Streak',
      completed: 'Lessons Completed',
      activity: 'Learning Activity This Week',
      recommendation: 'Target Lessons Today',
      learnNow: 'Start',
      viewAll: 'View All Lessons →',
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    },
    solver: {
      welcome: 'Hello! I am Mathema. Send me any math problem (even PhD research level), and I will explain the logic.',
      placeholder: 'Type a problem or attach a photo...',
      thinking: 'Analyzing logic...',
      error: 'Sorry, an error occurred while processing the answer.',
      aiInstruction: 'You are a world-class math tutor. Provide logical explanations from elementary to doctoral research levels in English.'
    },
    quiz: {
      title: 'Practice Arena',
      subtitle: 'Test your skills with curriculum and competition problems.',
      loading: 'Preparing challenges...',
      finished: 'Practice Finished!',
      yourScore: 'Final Score',
      tryAnother: 'Try Another Topic',
      start: 'Start',
      questionOf: 'QUESTION {current} OF {total}',
      feedback: {
        perfect: 'Amazing! You have Olympiad talent.',
        good: 'Great job! You understand the concepts well.',
        keepTrying: 'Keep practicing, math is about experience.'
      }
    }
  }
};
