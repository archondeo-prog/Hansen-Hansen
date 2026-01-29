
import { Lesson, Formula } from './types';

export const LESSON_CATEGORIES = [
  "Aritmetika",
  "Aljabar Elementer",
  "Fungsi & Relasi",
  "Geometri Datar",
  "Geometri Ruang",
  "Trigonometri",
  "Kalkulus",
  "Kalkulus Multivariabel",
  "Aljabar Linear",
  "Matematika Diskrit",
  "Statistika",
  "Probabilitas",
  "Persamaan Diferensial",
  "Analisis Real & Kompleks",
  "Topologi",
  "Analisis Fungsional",
  "Teori Bilangan",
  "Matematika Terapan"
];

export const MOCK_FORMULAS: Formula[] = [
  // 1. ARITMETIKA
  {
    id: 'f1_1', title: 'Operasi Dasar & Pecahan', category: 'Aritmetika', grade: 'SD', difficulty: 'Mudah',
    standardFormula: 'a+b, a-b, a×b, a÷b | a/b',
    example: '1/2 + 1/4 = 3/4',
    description: 'Empat operasi dasar (penjumlahan, pengurangan, perkalian, pembagian) dan representasi bagian (pecahan).',
    visualDiagram: 'circle'
  },
  {
    id: 'f1_2', title: 'Persentase, Rasio & Mutlak', category: 'Aritmetika', grade: 'SMP', difficulty: 'Sedang',
    standardFormula: 'p% = p/100 | a:b = a/b | |x|',
    example: '|-5| = 5. Rasio 2:3.',
    description: 'Persentase untuk per seratus, Rasio untuk perbandingan, and Nilai Mutlak untuk jarak dari nol.',
    visualDiagram: 'vector'
  },
  {
    id: 'f1_3', title: 'FPB & KPK', category: 'Aritmetika', grade: 'SD', difficulty: 'Sedang',
    standardFormula: 'FPB(a,b), KPK(a,b)',
    example: 'FPB(12,18)=6, KPK(12,18)=36',
    description: 'Faktor Persekutuan Terbesar dan Kelipatan Persekutuan Terkecil.',
    visualDiagram: 'square'
  },

  // 2. ALJABAR ELEMENTER
  {
    id: 'f2_1', title: 'Identitas Kuadrat', category: 'Aljabar Elementer', grade: 'SMP', difficulty: 'Sulit',
    standardFormula: '(a±b)² = a²±2ab+b² | a²-b² = (a-b)(a+b)',
    fastMethod: 'Gunakan selisih kuadrat untuk perkalian cepat angka berdekatan.',
    example: '19 x 21 = (20-1)(20+1) = 400-1 = 399',
    description: 'Rumus dasar untuk ekspansi dan faktorisasi polinomial derajat dua.',
    visualDiagram: 'square'
  },
  {
    id: 'f2_2', title: 'Persamaan Kuadrat (Rumus ABC)', category: 'Aljabar Elementer', grade: 'SMA', difficulty: 'Sulit',
    standardFormula: 'ax²+bx+c=0 | x = (-b±√D)/2a',
    example: 'x²-5x+6=0 => x=2, x=3',
    description: 'Mencari akar-akar persamaan kuadrat menggunakan diskriminan D=b²-4ac.',
    visualDiagram: 'graph'
  },

  // 3. FUNGSI & RELASI
  {
    id: 'f3_1', title: 'Komposisi & Invers', category: 'Fungsi & Relasi', grade: 'SMA', difficulty: 'Sulit',
    standardFormula: '(f∘g)(x)=f(g(x)) | f(f⁻¹(x))=x',
    example: 'f(x)=2x, g(x)=x+1 => f(g(x))=2x+2',
    description: 'Penggabungan dua fungsi dan pencarian fungsi kebalikan.',
    visualDiagram: 'graph'
  },

  // 4. GEOMETRI DATAR
  {
    id: 'f4_1', title: 'Luas & Keliling Bangun Datar', category: 'Geometri Datar', grade: 'SD', difficulty: 'Mudah',
    standardFormula: 'L_persegi=s², L_segitiga=½at, L_lingkaran=πr²',
    example: 'Segitiga a=10, t=5 => L=25',
    description: 'Kumpulan rumus luas untuk persegi, persegi panjang, segitiga, dan lingkaran.',
    visualDiagram: 'triangle'
  },

  // 5. GEOMETRI RUANG
  {
    id: 'f5_1', title: 'Volume Bangun Ruang', category: 'Geometri Ruang', grade: 'SMP', difficulty: 'Sedang',
    standardFormula: 'V_kubus=s³, V_tabung=πr²t, V_bola=4/3πr³',
    example: 'Bola r=3 => V=36π',
    description: 'Menghitung isi atau kapasitas bangun tiga dimensi.',
    visualDiagram: 'circle'
  },

  // 6. TRIGONOMETRI
  {
    id: 'f6_1', title: 'Sin, Cos, Tan & Identitas', category: 'Trigonometri', grade: 'SMA', difficulty: 'Sulit',
    standardFormula: 'sin=de/mi, cos=sa/mi, tan=sin/cos | sin²x+cos²x=1',
    example: 'sin 30° = 1/2',
    description: 'Perbandingan sisi dalam segitiga siku-siku dan identitas Pythagoras trigonometri.',
    visualDiagram: 'triangle'
  },

  // 7. KALKULUS
  {
    id: 'f7_1', title: 'Turunan & Integral Dasar', category: 'Kalkulus', grade: 'SMA', difficulty: 'Sulit',
    standardFormula: 'd/dx(xⁿ)=nxⁿ⁻¹ | ∫xⁿdx=xⁿ⁺¹/(n+1)+C',
    example: 'Turunan sin x = cos x',
    description: 'Konsep dasar perubahan sesaat dan akumulasi area.',
    visualDiagram: 'graph'
  },

  // 8. KALKULUS MULTIVARIABEL
  // Fixed: Added missing 'example' property
  {
    id: 'f8_1', title: 'Gradien, Divergensi, Rotasi', category: 'Kalkulus Multivariabel', grade: 'S1', difficulty: 'Olimpiade',
    standardFormula: '∇f, ∇⋅F, ∇×F | Teorema Gauss & Stokes',
    example: '∇(x²+y²) = (2x, 2y)',
    description: 'Kalkulus pada medan vektor dan fungsi banyak variabel.',
    visualDiagram: 'vector'
  },

  // 9. ALJABAR LINEAR
  // Fixed: Added missing 'example' property
  {
    id: 'f9_1', title: 'Matriks & Eigenvalue', category: 'Aljabar Linear', grade: 'S1', difficulty: 'Sulit',
    standardFormula: 'det(A), A⁻¹, det(A-λI)=0',
    example: 'det([[1,2],[3,4]]) = 1*4 - 2*3 = -2',
    description: 'Operasi matriks, determinan, invers, dan nilai karakteristik.',
    visualDiagram: 'vector'
  },

  // 10. MATEMATIKA DISKRIT
  // Fixed: Added missing 'example' property
  {
    id: 'f10_1', title: 'Logika, Himpunan, Kombinatorika', category: 'Matematika Diskrit', grade: 'S1', difficulty: 'Sedang',
    standardFormula: 'p∧q, A∪B, n!, (n r)',
    example: '{1,2} ∪ {2,3} = {1,2,3}',
    description: 'Matematika objek terpisah: logika, teori himpunan, dan perhitungan peluang diskrit.',
    visualDiagram: 'graph'
  },

  // 11. STATISTIKA
  // Fixed: Added missing 'example' property
  {
    id: 'f11_1', title: 'Mean, Varians, Regresi', category: 'Statistika', grade: 'SMP', difficulty: 'Sedang',
    standardFormula: 'x̄=Σx/n, σ²=Σ(x-μ)²/n, y=ax+b',
    example: 'Mean dari 2, 4, 6 adalah (2+4+6)/3 = 4',
    description: 'Analisis data, penyebaran, dan pemodelan linear.',
    visualDiagram: 'graph'
  },

  // 12. PROBABILITAS
  // Fixed: Added missing 'example' property
  {
    id: 'f12_1', title: 'Peluang & Teorema Bayes', category: 'Probabilitas', grade: 'SMA', difficulty: 'Sulit',
    standardFormula: 'P(A)=n(A)/n(S) | P(A|B) = P(B|A)P(A)/P(B)',
    example: 'Peluang muncul angka 1 pada dadu = 1/6',
    description: 'Teori kemungkinan dan probabilitas bersyarat.',
    visualDiagram: 'graph'
  },

  // 13. PERSAMAAN DIFERENSIAL
  // Fixed: Added missing 'example' property
  {
    id: 'f13_1', title: 'ODE & PDE Dasar', category: 'Persamaan Diferensial', grade: 'S1', difficulty: 'Olimpiade',
    standardFormula: 'dy/dx=ky => y=Ceᵏˣ | Heat/Wave/Laplace Eq',
    example: "y'' + y = 0 memiliki solusi y = A sin x + B cos x",
    description: 'Persamaan yang melibatkan fungsi dan turunannya.',
    visualDiagram: 'vector'
  },

  // 14. ANALISIS REAL & KOMPLEKS
  // Fixed: Added missing 'example' property
  {
    id: 'f14_1', title: 'Taylor & Bilangan Kompleks', category: 'Analisis Real & Kompleks', grade: 'S2', difficulty: 'Olimpiade',
    standardFormula: 'f(x)=Σfⁿ(a)/n!(x-a)ⁿ | z=a+bi, |z|=√a²+b²',
    example: 'e^x = 1 + x + x²/2! + ...',
    description: 'Aproksimasi fungsi dan analisis pada bidang kompleks.',
    visualDiagram: 'vector'
  },

  // 15. TOPOLOGI
  // Fixed: Added missing 'example' property
  {
    id: 'f15_1', title: 'Ruang Metrik & Homeomorfisme', category: 'Topologi', grade: 'S3', difficulty: 'Olimpiade',
    standardFormula: 'd(x,y), f:X≅Y',
    example: 'Donat (torus) homeomorfik dengan cangkir kopi.',
    description: 'Studi tentang sifat ruang yang awet terhadap deformasi kontinu.',
    visualDiagram: 'circle'
  },

  // 16. ANALISIS FUNGSIONAL
  // Fixed: Added missing 'example' property
  {
    id: 'f16_1', title: 'Ruang Banach & Hilbert', category: 'Analisis Fungsional', grade: 'S3', difficulty: 'Olimpiade',
    standardFormula: '‖x‖, ⟨x,y⟩',
    example: 'L²[0,1] adalah ruang Hilbert.',
    description: 'Studi ruang vektor berdimensi tak hingga.',
    visualDiagram: 'vector'
  },

  // 17. TEORI BILANGAN
  // Fixed: Added missing 'example' property
  {
    id: 'f17_1', title: 'Modulo & Teorema Fermat', category: 'Teori Bilangan', grade: 'SMP', difficulty: 'Sulit',
    standardFormula: 'a≡b (mod n) | φ(n)',
    example: '17 mod 5 = 2 karena 17 = 3*5 + 2',
    description: 'Sifat-sifat bilangan bulat dan aritmetika modular.',
    visualDiagram: 'square'
  },

  // 18. MATEMATIKA TERAPAN
  // Fixed: Added missing 'example' property
  {
    id: 'f18_1', title: 'Fourier & Optimisasi Lagrange', category: 'Matematika Terapan', grade: 'S2', difficulty: 'Olimpiade',
    standardFormula: 'F(f)=∫f(x)e⁻ⁱˣξdx | ∇f=λ∇g',
    example: 'Mencari nilai maksimum f(x,y) pada lingkaran x²+y²=1',
    description: 'Aplikasi matematika pada pengolahan sinyal dan optimisasi.',
    visualDiagram: 'graph'
  }
];

export const MOCK_LESSONS: Lesson[] = [
  {
    id: 'l_aritmetika_full',
    title: 'Mastering Aritmetika',
    category: 'Aritmetika',
    description: 'Dari penjumlahan dasar hingga pemahaman nilai mutlak dan rasio.',
    grade: 'SD',
    icon: '🔢',
    difficulty: 'Mudah',
    sections: [
      {
        title: 'Operasi Dasar (Mode Biasa)',
        type: 'text',
        mode: 'Biasa',
        content: 'Penjumlahan dan pengurangan adalah cara kita menggabungkan atau memisahkan kuantitas.'
      },
      {
        title: 'Analisis Rasio (Mode Pro)',
        type: 'steps',
        mode: 'Pro',
        content: [
          'Tentukan kuantitas pembanding.',
          'Sederhanakan ke bentuk terkecil.',
          'Gunakan untuk skala atau perbandingan nilai.'
        ]
      },
      {
        title: 'Ringkasan Cepat (Mode Flash)',
        type: 'formula-box',
        mode: 'Flash',
        content: 'a+b, a-b, a×b, a÷b. Ingat urutan PEMDAS!'
      }
    ]
  },
  {
    id: 'l_aljabar_full',
    title: 'Aljabar: Logika Simbol',
    category: 'Aljabar Elementer',
    description: 'Memahami identitas aljabar dan penyelesaian persamaan kuadrat.',
    grade: 'SMP',
    icon: '🧬',
    difficulty: 'Sedang',
    sections: [
      {
        title: 'Identitas Kuadrat',
        type: 'formula-box',
        mode: 'Biasa',
        content: '(a+b)² = a² + 2ab + b²'
      },
      {
        title: 'The King: Cara Cepat Kuadrat (Mode Flash)',
        type: 'steps',
        mode: 'Flash',
        content: [
          'Jika selisih angka adalah 2 (misal 19x21), jawabannya adalah (angka tengah)² - 1.',
          '20² - 1 = 399.'
        ]
      }
    ]
  }
];
