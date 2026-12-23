export type ToolStream =
  | "Science (JEE/NEET)"
  | "Engineering & CS"
  | "Commerce & Finance"
  | "Govt & Board Exams"
  | "Hostel & College";

export const TOOL_STREAMS: ("All Streams" | ToolStream)[] = [
  "All Streams",
  "Science (JEE/NEET)",
  "Engineering & CS",
  "Commerce & Finance",
  "Govt & Board Exams",
  "Hostel & College",
];

export interface ToolMeta {
  id: string;
  href: string;
  title: string;
  gujaratiHint: string;
  description: string;
  badge: string;
  category: "Image & Photo" | "PDF & Docs" | "Calculators";
  stream?: ToolStream;
}

export function getToolStream(tool: ToolMeta): ToolStream {
  if (tool.stream) return tool.stream;
  const b = tool.badge.toLowerCase();
  if (b === "physics" || b === "chemistry" || b === "science" || b === "biology") {
    return "Science (JEE/NEET)";
  }
  if (b === "coding" || b === "electronics" || b === "lab") {
    return "Engineering & CS";
  }
  if (b === "commerce" || b === "finance" || b === "intern") {
    return "Commerce & Finance";
  }
  if (b === "hostel" || b === "study" || b === "viva" || b === "college" || b === "notes" || b === "career" || b === "writing") {
    return "Hostel & College";
  }
  if (tool.category === "Image & Photo" || tool.category === "PDF & Docs" || b === "exam" || b === "security") {
    return "Govt & Board Exams";
  }
  return "Hostel & College";
}

export const TOOLS: ToolMeta[] = [
  {
    id: "photo-resizer",
    href: "/tools/photo-resizer",
    title: "Exam Photo & Signature Resizer",
    gujaratiHint: "OJAS, SSC, UPSC, NEET, PAN mate 1-click size",
    description:
      "Resize photo or signature to exact pixel dimensions and target KB (15KB, 20-50KB, 100KB) using official exam presets.",
    badge: "Most Popular",
    category: "Image & Photo",
  },
  {
    id: "kb-compressor",
    href: "/tools/kb-compressor",
    title: "Exact KB Image Compressor",
    gujaratiHint: "Photo/Document ni size exact KB ma ghatado",
    description:
      "Compress any JPG, PNG, or WebP image to an exact target size (15KB, 20KB, 50KB, 100KB, 200KB) without losing clarity.",
    badge: "Fast",
    category: "Image & Photo",
  },
  {
    id: "date-on-photo",
    href: "/tools/date-on-photo",
    title: "Name & Date on Photo (DOP)",
    gujaratiHint: "Photo par Name ane Date of Photo (DOP) lakho",
    description:
      "Add a clean white strip with your Name and Date of Photo (DOP) as required in SSC, Railway, and state govt exams.",
    badge: "Exam Special",
    category: "Image & Photo",
  },
  {
    id: "pdf-merger",
    href: "/tools/pdf-merger",
    title: "PDF Merger & Page Reorder",
    gujaratiHint: "Marksheet, Caste Certi badhu 1 PDF ma jodo",
    description:
      "Combine multiple PDF documents into a single clean PDF file, reorder pages, and download instantly.",
    badge: "100% Private",
    category: "PDF & Docs",
  },
  {
    id: "jpg-to-pdf",
    href: "/tools/jpg-to-pdf",
    title: "JPG / PNG to PDF Converter",
    gujaratiHint: "Photo/Scan documents mathi A4 PDF banavo",
    description:
      "Convert one or multiple scanned document photos into a crisp A4 or auto-fit PDF ready for portal upload.",
    badge: "Essential",
    category: "PDF & Docs",
  },
  {
    id: "age-calculator",
    href: "/tools/age-calculator",
    title: "Exam Age & Eligibility Calculator",
    gujaratiHint: "Cut-off date pramane exact umar gano",
    description:
      "Calculate your exact age in Years, Months, and Days as of any exam cut-off date, plus check category age relaxation.",
    badge: "Accurate",
    category: "Calculators",
  },
  {
    id: "percentage-cgpa",
    href: "/tools/percentage-cgpa",
    title: "Percentage & CGPA Calculator",
    gujaratiHint: "CGPA mathi % ane Subject Total gano",
    description:
      "Convert CGPA/SPI to Percentage (9.5 or 10x scale) and calculate total obtained marks & percentage for form entry.",
    badge: "Student Tool",
    category: "Calculators",
  },
  {
    id: "biodata-maker",
    href: "/tools/biodata-maker",
    title: "Instant Biodata / Resume PDF",
    gujaratiHint: "1 minute ma clean Job/Sarkari Biodata PDF",
    description:
      "Fill a simple form to generate and print/save a clean, professional 1-page Biodata or Resume PDF.",
    badge: "New",
    category: "PDF & Docs",
  },
  {
    id: "signature-cleaner",
    href: "/tools/signature-cleaner",
    title: "Signature Whitener & Cleaner",
    gujaratiHint: "Paper sign no gray shadow hatavi pure white BG karo",
    description:
      "Remove grey shadow from phone-clicked signature photos, make the background pure white, and compress to 15KB or 20KB.",
    badge: "New",
    category: "Image & Photo",
  },
  {
    id: "photo-sheet",
    href: "/tools/photo-sheet",
    title: "Passport Photo Sheet (4×6 / A4)",
    gujaratiHint: "1 photo mathi 8 ke 20 passport photo print sheet",
    description:
      "Create a 300 DPI printable 4×6 (8 photos) or A4 (20 photos) passport photo sheet with cut lines in 1 click.",
    badge: "Studio Saver",
    category: "Image & Photo",
  },
  {
    id: "pdf-compressor",
    href: "/tools/pdf-compressor",
    title: "Exact KB PDF Compressor",
    gujaratiHint: "Marksheet PDF ni size 100KB / 200KB / 500KB karo",
    description:
      "Reduce large scanned marksheet and certificate PDFs under 100KB, 200KB, or 500KB right inside your browser.",
    badge: "High Demand",
    category: "PDF & Docs",
  },
  {
    id: "typing-test",
    href: "/tools/typing-test",
    title: "English & Gujarati Typing Test",
    gujaratiHint: "GSSSB & Clerk exam mate WPM typing practice",
    description:
      "Practice 1-min, 2-min, or 5-min English & Gujarati typing speed tests with live WPM and accuracy percentage.",
    badge: "Practice",
    category: "Calculators",
  },
  {
    id: "dv-checklist",
    href: "/tools/dv-checklist",
    title: "Document Verification Checklist",
    gujaratiHint: "Exam DV mate badha documents ni saveable list",
    description:
      "Interactive Document Verification checklist for 10th, 12th, LC, Caste, NCL, EWS, and Aadhar with print support.",
    badge: "Helpful",
    category: "PDF & Docs",
  },
  {
    id: "pdf-splitter",
    href: "/tools/pdf-splitter",
    title: "PDF Page Splitter & Remover",
    gujaratiHint: "PDF mathi jaruri pages j rakho ke extra page remove karo",
    description:
      "Extract specific pages or delete unwanted pages from any PDF file right in your browser with zero watermarks.",
    badge: "Fast",
    category: "PDF & Docs",
  },
  {
    id: "exam-score",
    href: "/tools/exam-score",
    title: "Negative Marking & Score Calc",
    gujaratiHint: "Answer key mathi -0.25 / -0.33 sathe net score gano",
    description:
      "Calculate your exact net exam score, negative marking deduction, percentage, and accuracy for GPSC, SSC, UPSC & NEET.",
    badge: "Student Tool",
    category: "Calculators",
  },
  {
    id: "photo-bg-changer",
    href: "/tools/photo-bg-changer",
    title: "Photo Background Changer",
    gujaratiHint: "Passport photo pachhal Pure White ke Light Blue BG karo",
    description:
      "Replace plain backgrounds around your portrait photo with Pure White or Studio Light Blue for exam & passport forms.",
    badge: "Studio",
    category: "Image & Photo",
  },
  {
    id: "pdf-unlocker",
    href: "/tools/pdf-unlocker",
    title: "e-Aadhaar & PDF Password Remover",
    gujaratiHint: "e-Aadhaar ke locked PDF no password remove karo",
    description:
      "Remove password protection from e-Aadhaar, Digilocker marksheets, and PDFs locally in your browser.",
    badge: "Popular",
    category: "PDF & Docs",
  },
  {
    id: "salary-calculator",
    href: "/tools/salary-calculator",
    title: "Govt Job Salary Calculator",
    gujaratiHint: "7th Pay (DA, HRA, NPS) sathe in-hand salary gano",
    description:
      "Estimate monthly Gross & In-Hand salary for GPSC, SSC, UPSC, Clerk, PSI, and Constable posts.",
    badge: "7th Pay",
    category: "Calculators",
  },
  {
    id: "word-counter",
    href: "/tools/word-counter",
    title: "Word, Character & Case Counter",
    gujaratiHint: "Form character limit check & UPPER/lowercase convert",
    description:
      "Count words, characters, and lines live, check form limits, and convert text to UPPERCASE, lowercase, or Title Case.",
    badge: "Utility",
    category: "Calculators",
  },
  {
    id: "image-converter",
    href: "/tools/image-converter",
    title: "Image Format Converter",
    gujaratiHint: "PNG / WebP photo ne 1 click ma JPG ma convert karo",
    description:
      "Convert PNG, WebP, or JPG images into exact JPG, PNG, or WebP format locally in your browser.",
    badge: "Essential",
    category: "Image & Photo",
  },
  {
    id: "digital-signature",
    href: "/tools/digital-signature",
    title: "Digital Signature Maker",
    gujaratiHint: "Screen par sign draw kari PNG ke 15KB JPG download karo",
    description:
      "Draw your digital signature using finger or mouse and download as Transparent PNG or 15KB/20KB White-BG JPG.",
    badge: "New",
    category: "Image & Photo",
  },
  {
    id: "pdf-signer",
    href: "/tools/pdf-signer",
    title: "PDF Signer (Sign PDF)",
    gujaratiHint: "Print kadhya vagar PDF par digital signature lagavo",
    description:
      "Place your digital signature onto any page of a PDF document locally in your browser without printing.",
    badge: "Pro",
    category: "PDF & Docs",
  },
  {
    id: "thumb-declaration",
    href: "/tools/thumb-declaration",
    title: "Thumb & Declaration Resizer",
    gujaratiHint: "IBPS, SBI, NEET mate 240x240 Thumb & 800x400 Declaration",
    description:
      "1-click resizer for Left Thumb Impression (20-50KB) and Hand-Written Declaration (50-100KB) with paper whitening.",
    badge: "Bank/NEET",
    category: "Image & Photo",
  },
  {
    id: "qr-generator",
    href: "/tools/qr-generator",
    title: "QR Code Generator (Link / UPI)",
    gujaratiHint: "Resume link, Drive folder, ke UPI payment QR banavo",
    description:
      "Generate high-resolution static QR codes for website links, Drive documents, text, or UPI payments.",
    badge: "Free",
    category: "Calculators",
  },
  {
    id: "camera-photo",
    href: "/tools/camera-photo",
    title: "Live Camera Passport Photo",
    gujaratiHint: "Phone/Webcam kholi sidho passport photo pado & 15KB/50KB karo",
    description:
      "Capture a live photo using your camera, crop it to OJAS/SSC/UPSC ratio, and download exact-KB JPG.",
    badge: "Live Cam",
    category: "Image & Photo",
  },
  {
    id: "rent-receipt",
    href: "/tools/rent-receipt",
    title: "HRA Rent Receipt PDF",
    gujaratiHint: "Tax HRA claim mate 1 minute ma printable Rent Receipt PDF",
    description:
      "Fill tenant, landlord, and monthly rent details to print or save a clean HRA Rent Receipt PDF.",
    badge: "Tax/HRA",
    category: "PDF & Docs",
  },
  {
    id: "study-timer",
    href: "/tools/study-timer",
    title: "Exam Countdown & Study Timer",
    gujaratiHint: "Exam ma ketla divas baki & 25-min Pomodoro Focus Timer",
    description:
      "Track days left until your exam and stay focused with a 25/50-minute Pomodoro study timer.",
    badge: "Students",
    category: "Calculators",
  },
  {
    id: "sgpa-calculator",
    href: "/tools/sgpa-calculator",
    title: "Semester SGPA to CGPA Calc",
    gujaratiHint: "Sem 1–8 SPI/SGPA mathi GTU CPI, CGPA & % gano",
    description:
      "Calculate credit-weighted Overall CGPA/CPI and university percentage from Sem 1 to Sem 8 SGPAs.",
    badge: "College",
    category: "Calculators",
  },
  {
    id: "attendance-calculator",
    href: "/tools/attendance-calculator",
    title: "75% Attendance Calculator",
    gujaratiHint: "75% attendance rakhva ketla lecture bharva ke bunk thay",
    description:
      "Check how many classes you must attend to reach 75% attendance or how many lectures you can safely bunk.",
    badge: "Students",
    category: "Calculators",
  },
  {
    id: "target-cgpa-calculator",
    href: "/tools/target-cgpa-calculator",
    title: "Target CGPA Predictor",
    gujaratiHint: "7.5 ya 8.0 CGPA mate next sem ma ketli SGPA joie",
    description:
      "Find the exact SGPA/SPI required in your remaining semesters or credits to hit your target CGPA.",
    badge: "College",
    category: "Calculators",
  },
  {
    id: "front-page-maker",
    href: "/tools/front-page-maker",
    title: "Assignment Front Page PDF",
    gujaratiHint: "College assignment & practical file mate A4 front page PDF",
    description:
      "Generate a clean, bordered A4 Assignment, Practical Lab File, or Project Front Page PDF in 1 minute.",
    badge: "College",
    category: "PDF & Docs",
  },
  {
    id: "self-attest-pdf",
    href: "/tools/self-attest-pdf",
    title: "Self-Attested & Watermark",
    gujaratiHint: "Marksheet/Aadhar par Self-Attested stamp & watermark mukvo",
    description:
      "Add a Self-Attested + Date stamp and privacy watermark onto your PDF, Aadhar, or marksheet locally.",
    badge: "Privacy",
    category: "PDF & Docs",
  },
  {
    id: "internal-marks-calculator",
    href: "/tools/internal-marks-calculator",
    title: "Passing & External Marks Calc",
    gujaratiHint: "Internal marks parthi External exam ma pass thava ketla marks joie",
    description:
      "Calculate minimum External exam marks needed to pass or achieve AA/AB/BB grades from your Internal score.",
    badge: "College",
    category: "Calculators",
  },
  {
    id: "notes-scanner-pdf",
    href: "/tools/notes-scanner-pdf",
    title: "Notes Scanner to Clean PDF",
    gujaratiHint: "Notebook ke board na photo ne sharp Black & White A4 PDF banavo",
    description:
      "Convert photos of handwritten notes or whiteboards into crisp B&W or Magic Color A4 PDFs locally.",
    badge: "Students",
    category: "PDF & Docs",
  },
  {
    id: "timetable-maker",
    href: "/tools/timetable-maker",
    title: "Weekly Timetable PDF Maker",
    gujaratiHint: "Mon-Sat college lectures ke exam study timetable PDF banavo",
    description:
      "Create a clean, editable Monday-to-Saturday class or exam study timetable and save as printable PDF.",
    badge: "Students",
    category: "PDF & Docs",
  },
  {
    id: "citation-generator",
    href: "/tools/citation-generator",
    title: "APA / MLA / IEEE Citation",
    gujaratiHint: "Project report & seminar mate 1-click APA, MLA, IEEE reference",
    description:
      "Generate accurate APA, MLA, and IEEE citations for websites, books, and research papers in 1 click.",
    badge: "Projects",
    category: "Calculators",
  },
  {
    id: "pdf-page-numbers",
    href: "/tools/pdf-page-numbers",
    title: "PDF Page Numbers & Rotate",
    gujaratiHint: "Project report PDF ma Page 1, 2, 3 mukvo & pages rotate karo",
    description:
      "Add clean page numbers (Page 1 of N) to PDFs and rotate sideways or upside-down pages locally.",
    badge: "PDF",
    category: "PDF & Docs",
  },
  {
    id: "education-loan-emi",
    href: "/tools/education-loan-emi",
    title: "Education Loan EMI Calc",
    gujaratiHint: "B.Tech, MBBS, MBA ke Abroad study loan no monthly EMI gano",
    description:
      "Calculate monthly EMI, total interest, and repayment amount for Indian & abroad education loans.",
    badge: "Students",
    category: "Calculators",
  },
  {
    id: "flashcards",
    href: "/tools/flashcards",
    title: "Study Flashcards Deck",
    gujaratiHint: "GPSC, UPSC, NEET & viva revision mate flip flashcards banavo",
    description:
      "Create and revise interactive Question & Answer flashcards saved locally in your browser.",
    badge: "Revision",
    category: "Calculators",
  },
  {
    id: "hostel-budget",
    href: "/tools/hostel-budget",
    title: "Hostel / PG Budget Tracker",
    gujaratiHint: "Mess, rent & daily kharch track kari baki budget gano",
    description:
      "Track monthly student allowance, mess bills, rent, and books to see your safe daily spend limit.",
    badge: "Hostel",
    category: "Calculators",
  },
  {
    id: "omr-grader",
    href: "/tools/omr-grader",
    title: "MCQ OMR Sheet Checker",
    gujaratiHint: "NEET, JEE, SSC, GPSC mock test OMR + Negative Marking checker",
    description:
      "Mark A/B/C/D OMR bubbles, enter Answer Key, and calculate exact score with negative marking.",
    badge: "Mock Test",
    category: "Calculators",
  },
  {
    id: "merit-calculator",
    href: "/tools/merit-calculator",
    title: "Board + Entrance Merit Calc",
    gujaratiHint: "12th Board + GUJCET / CET 50-50 ya 60-40 merit score gano",
    description:
      "Calculate your combined admission merit percentage from 12th Board and Entrance Exam marks.",
    badge: "Admission",
    category: "Calculators",
  },
  {
    id: "pdf-to-text",
    href: "/tools/pdf-to-text",
    title: "PDF to Text Extractor",
    gujaratiHint: "Syllabus ke notes PDF mathi badho text 1-click ma copy karo",
    description:
      "Extract selectable text from PDF notes, syllabus, or e-books and download as .TXT locally.",
    badge: "PDF",
    category: "PDF & Docs",
  },
  {
    id: "unit-converter",
    href: "/tools/unit-converter",
    title: "Science Unit Converter",
    gujaratiHint: "Length, Mass, Temp, KB/MB/GB, Area & Speed unit badlo",
    description:
      "Instant unit converter for Length, Mass, Temperature, Data Storage, Area, and Speed.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "base-converter",
    href: "/tools/base-converter",
    title: "Binary / Decimal / Hex Calc",
    gujaratiHint: "BCA, MCA, CE/IT mate Binary, Octal, Decimal & Hex converter",
    description:
      "Convert numbers live between Binary (Base 2), Octal (Base 8), Decimal (Base 10), and Hex (Base 16).",
    badge: "CS / IT",
    category: "Calculators",
  },
  {
    id: "number-to-words",
    href: "/tools/number-to-words",
    title: "Number to Words (Rupees)",
    gujaratiHint: "Fee challan, DD ke cheque mate rakam ne English shabdo ma lakho",
    description:
      "Convert any number into Indian Rupees (Lakhs/Crores) or International English words in 1 click.",
    badge: "Challan",
    category: "Calculators",
  },
  {
    id: "text-formatter",
    href: "/tools/text-formatter",
    title: "PDF Text Cleaner & Case",
    gujaratiHint: "PDF mathi copy karelo text clean karo & Title/UPPERCASE badlo",
    description:
      "Fix broken PDF line breaks, remove extra spaces, and convert text to Title, Sentence, or Upper/Lower case.",
    badge: "Notes",
    category: "PDF & Docs",
  },
  {
    id: "equation-solver",
    href: "/tools/equation-solver",
    title: "Quadratic & Linear Solver",
    gujaratiHint: "ax² + bx + c = 0 roots ane (x, y) linear equations solve karo",
    description:
      "Solve quadratic equations and 2-variable linear equations with discriminant and exact roots.",
    badge: "Maths",
    category: "Calculators",
  },
  {
    id: "resume-builder",
    href: "/tools/resume-builder",
    title: "Student Resume / CV Builder",
    gujaratiHint: "Campus placement & internship mate 1-page ATS Resume PDF banavo",
    description:
      "Build a clean, single-column ATS-friendly fresher resume PDF for placements and internships.",
    badge: "Placement",
    category: "PDF & Docs",
  },
  {
    id: "subject-sgpa-calculator",
    href: "/tools/subject-sgpa-calculator",
    title: "Subject-Wise SGPA / SPI",
    gujaratiHint: "Subject credits & grade (AA/AB/BB) parthi semester SGPA gano",
    description:
      "Calculate your exact semester SGPA/SPI from subject credits and letter grades.",
    badge: "College",
    category: "Calculators",
  },
  {
    id: "study-planner",
    href: "/tools/study-planner",
    title: "Syllabus & Revision Tracker",
    gujaratiHint: "Exam chapters Pending / Revised / Mastered track karo",
    description:
      "Track exam syllabus chapters and revision progress locally in your browser with zero login.",
    badge: "Exam Prep",
    category: "Calculators",
  },
  {
    id: "mock-stopwatch",
    href: "/tools/mock-stopwatch",
    title: "Mock Test Lap Stopwatch",
    gujaratiHint: "Darek question ke section ma ketli seconds lagi te check karo",
    description:
      "Measure per-question solving speed and average time with a clean Lap Stopwatch.",
    badge: "Speed",
    category: "Calculators",
  },
  {
    id: "best-of-five",
    href: "/tools/best-of-five",
    title: "Best of 5 & PCM/PCB Calc",
    gujaratiHint: "10th / 12th Board na Best of 5 & PCM/PCB % instant gano",
    description:
      "Calculate Overall %, Best of 5 Subjects %, and Core PCM/PCB % from 10th or 12th Board marks.",
    badge: "Board",
    category: "Calculators",
  },
  {
    id: "application-tracker",
    href: "/tools/application-tracker",
    title: "Form & Scholarship Tracker",
    gujaratiHint: "Exam, Scholarship & Internship Application ID & Date save rakho",
    description:
      "Track your Exam Forms, Scholarship IDs, and Internship deadlines locally in your browser.",
    badge: "Tracker",
    category: "PDF & Docs",
  },
  {
    id: "date-difference",
    href: "/tools/date-difference",
    title: "Days Between Two Dates",
    gujaratiHint: "2 exam dates vacche ketla divas no gap che te gano",
    description:
      "Find exact Days, Weeks, Months, and Years between any two dates for exam prep or internships.",
    badge: "Dates",
    category: "Calculators",
  },
  {
    id: "sip-calculator",
    href: "/tools/sip-calculator",
    title: "Student SIP & Savings Calc",
    gujaratiHint: "Pocket money ya stipend mathi monthly ₹500–₹2000 saving gano",
    description:
      "Calculate how monthly student savings grow over time with compound returns.",
    badge: "Savings",
    category: "Calculators",
  },
  {
    id: "rank-estimator",
    href: "/tools/rank-estimator",
    title: "Percentile to Rank Calc",
    gujaratiHint: "JEE, GUJCET, CAT percentile parthi expected rank check karo",
    description:
      "Estimate your expected All-India or State Rank from your exam percentile and total candidates.",
    badge: "Rank",
    category: "Calculators",
  },
  {
    id: "statistics-calculator",
    href: "/tools/statistics-calculator",
    title: "Mean, Median & Std Dev",
    gujaratiHint: "Stats & Lab readings mate Mean, Median, Mode & Std Dev gano",
    description:
      "Calculate Mean, Median, Mode, Variance, and Standard Deviation from any list of numbers.",
    badge: "Stats",
    category: "Calculators",
  },
  {
    id: "leave-letter-maker",
    href: "/tools/leave-letter-maker",
    title: "Leave & Bonafide Letter",
    gujaratiHint: "Medical leave, exam leave & bonafide request letter 1-click ma",
    description:
      "Generate formal college/school leave applications and bonafide request letters to copy or print.",
    badge: "Letter",
    category: "PDF & Docs",
  },
  {
    id: "scientific-calculator",
    href: "/tools/scientific-calculator",
    title: "Scientific Calculator",
    gujaratiHint: "Sin, Cos, Tan, Log, Ln, √, xʸ & History sathe scientific calc",
    description:
      "Online Scientific Calculator with trig, log, powers, factorials, DEG/RAD, and history.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "aptitude-calculator",
    href: "/tools/aptitude-calculator",
    title: "Aptitude Helper (SI/CI/P&L)",
    gujaratiHint: "Placement & SSC mate Profit/Loss, SI/CI & Speed-Time solve karo",
    description:
      "Solve Profit & Loss %, Simple vs Compound Interest, and Speed-Distance-Time problems.",
    badge: "Aptitude",
    category: "Calculators",
  },
  {
    id: "lcm-hcf-calculator",
    href: "/tools/lcm-hcf-calculator",
    title: "LCM, HCF & Prime Factors",
    gujaratiHint: "2+ numbers na LCM, HCF/GCD & Prime Factors 1-click ma gano",
    description:
      "Find LCM, HCF (GCD), and Prime Factorization of multiple integers instantly.",
    badge: "Maths",
    category: "Calculators",
  },
  {
    id: "matrix-calculator",
    href: "/tools/matrix-calculator",
    title: "2×2 & 3×3 Matrix Solver",
    gujaratiHint: "Matrix no Determinant |A|, Transpose Aᵀ & Inverse A⁻¹ gano",
    description:
      "Compute Determinant, Transpose, and Inverse of 2×2 and 3×3 matrices instantly.",
    badge: "Maths",
    category: "Calculators",
  },
  {
    id: "resistor-ohms-calculator",
    href: "/tools/resistor-ohms-calculator",
    title: "Resistor & Ohm's Law Calc",
    gujaratiHint: "4-Band Resistor Color Code & V=IR Power Physics lab helper",
    description:
      "Decode 4-band resistor color codes and solve Ohm's Law (V, I, R, P) for labs.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "permutation-combination",
    href: "/tools/permutation-combination",
    title: "Permutation & Combination",
    gujaratiHint: "JEE, CAT & Aptitude mate nPr, nCr & Factorial (n!) gano",
    description:
      "Calculate exact Permutation (nPr), Combination (nCr), and Factorial (n!) up to n=100.",
    badge: "Maths",
    category: "Calculators",
  },
  {
    id: "geometry-calculator",
    href: "/tools/geometry-calculator",
    title: "2D & 3D Geometry Calc",
    gujaratiHint: "Circle, Triangle, Cylinder, Cone & Sphere Area/Volume gano",
    description:
      "Calculate Area, Perimeter, Surface Area, and Volume for 2D and 3D geometric shapes.",
    badge: "Maths",
    category: "Calculators",
  },
  {
    id: "password-generator",
    href: "/tools/password-generator",
    title: "Exam Portal Password Gen",
    gujaratiHint: "OJAS, SSC, UPSC & NTA portal mate strong password 1-click ma",
    description:
      "Generate strong exam-portal compliant passwords locally using browser crypto randomness.",
    badge: "Security",
    category: "Calculators",
  },
  {
    id: "roman-numerals",
    href: "/tools/roman-numerals",
    title: "Roman Numerals Converter",
    gujaratiHint: "1–3999 sankhya ane Roman Numerals (2026 ↔ MMXXVI) badlo",
    description:
      "Convert whole numbers (1–3999) to Roman Numerals and back to numbers live.",
    badge: "Maths",
    category: "Calculators",
  },
  {
    id: "truth-table",
    href: "/tools/truth-table",
    title: "Boolean Truth Table Gen",
    gujaratiHint: "CS/IT & Digital Logic mate AND, OR, XOR, NOT truth table",
    description:
      "Generate 2-variable and 3-variable Boolean truth tables instantly in your browser.",
    badge: "CS / IT",
    category: "Calculators",
  },
  {
    id: "ascii-converter",
    href: "/tools/ascii-converter",
    title: "Text ↔ ASCII & Binary",
    gujaratiHint: "Text ne ASCII Decimal, Hex & 8-bit Binary ma convert karo",
    description:
      "Encode any text string into ASCII Decimal, Hex, and 8-bit Binary bytes locally.",
    badge: "CS / IT",
    category: "Calculators",
  },
  {
    id: "chemistry-calculator",
    href: "/tools/chemistry-calculator",
    title: "Chemistry Molarity & pH",
    gujaratiHint: "Chemistry lab mate Molarity, Dilution (M₁V₁=M₂V₂) & pH gano",
    description:
      "Calculate Molarity, Solution Dilution (M1V1 = M2V2), and pH/pOH for Science labs.",
    badge: "Chemistry",
    category: "Calculators",
  },
  {
    id: "readability-checker",
    href: "/tools/readability-checker",
    title: "Essay Readability Checker",
    gujaratiHint: "Essay & SOP ma Readability Score & Repeated Words check karo",
    description:
      "Check Flesch Reading Ease score, average sentence length, and repeated words locally.",
    badge: "Writing",
    category: "PDF & Docs",
  },
  {
    id: "physical-eligibility",
    href: "/tools/physical-eligibility",
    title: "Police / Army PST & BMI",
    gujaratiHint: "Gujarat Police, PSI, SSC GD & Agniveer Height/Weight/Chest & BMI",
    description:
      "Check BMI, Height, Weight, and Chest against Police, SSC GD, and Army physical norms.",
    badge: "Defence",
    category: "Calculators",
  },
  {
    id: "subnet-calculator",
    href: "/tools/subnet-calculator",
    title: "IPv4 Subnet & CIDR Calc",
    gujaratiHint: "IP + /CIDR parthi Network, Broadcast, Mask & Host Range gano",
    description:
      "Compute IPv4 Network Address, Broadcast IP, Subnet Mask, and Usable Hosts from CIDR.",
    badge: "CS / IT",
    category: "Calculators",
  },
  {
    id: "json-formatter",
    href: "/tools/json-formatter",
    title: "JSON Formatter & Validator",
    gujaratiHint: "Coding project mate JSON Beautify, Minify & Syntax check karo",
    description:
      "Format, minify, and validate JSON syntax locally in your browser with zero server.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "expense-splitter",
    href: "/tools/expense-splitter",
    title: "Hostel & Group Split Calc",
    gujaratiHint: "Roommates ke trip kharch divide kari Who Pays Whom gano",
    description:
      "Split hostel, trip, or project expenses equally and calculate exact settlements.",
    badge: "Hostel",
    category: "Calculators",
  },
  {
    id: "regex-tester",
    href: "/tools/regex-tester",
    title: "Regex Pattern Tester",
    gujaratiHint: "CS & Placement coding mate Regex patterns live test karo",
    description:
      "Test Regular Expressions with live matches and Email/Mobile/Date presets.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "markdown-notes",
    href: "/tools/markdown-notes",
    title: "Markdown to PDF & HTML",
    gujaratiHint: "Markdown study notes ke README.md ne PDF & HTML ma badlo",
    description:
      "Write Markdown notes with live preview, copy HTML, or save cleanly as A4 PDF.",
    badge: "Notes",
    category: "PDF & Docs",
  },
  {
    id: "complex-calculator",
    href: "/tools/complex-calculator",
    title: "Complex Number (a + bi)",
    gujaratiHint: "12th & Engg Maths mate (a + bi) +, -, ×, ÷ & Polar form gano",
    description:
      "Solve complex number arithmetic, Magnitude |z|, and Angle θ in degrees.",
    badge: "Maths",
    category: "Calculators",
  },
  {
    id: "timezone-converter",
    href: "/tools/timezone-converter",
    title: "Abroad Timezone Converter",
    gujaratiHint: "IELTS, GRE & Foreign Univ deadline mate IST ↔ EST/UTC/UK",
    description:
      "Convert India (IST) time to UTC, US EST/PST, UK GMT/BST, and Australia AEST.",
    badge: "Abroad",
    category: "Calculators",
  },
  {
    id: "coordinate-geometry",
    href: "/tools/coordinate-geometry",
    title: "Coordinate Geometry Calc",
    gujaratiHint: "2 points (x₁,y₁) (x₂,y₂) parthi Distance, Midpoint & Slope gano",
    description:
      "Calculate Distance, Midpoint, Slope (m), and Line Equation from two 2D points.",
    badge: "Maths",
    category: "Calculators",
  },
  {
    id: "sql-formatter",
    href: "/tools/sql-formatter",
    title: "SQL Query Formatter",
    gujaratiHint: "DBMS lab & viva mate SQL query beautify & uppercase karo",
    description:
      "Format messy SQL queries with clean uppercase keywords and clause indentation.",
    badge: "DBMS",
    category: "Calculators",
  },
  {
    id: "team-randomizer",
    href: "/tools/team-randomizer",
    title: "Random Team & Viva Picker",
    gujaratiHint: "Project groups banavo ke random student viva order select karo",
    description:
      "Split student names into random teams or pick a random student fairly in 1 click.",
    badge: "Class",
    category: "Calculators",
  },
  {
    id: "morse-code",
    href: "/tools/morse-code",
    title: "Morse Code & Audio Beep",
    gujaratiHint: "NCC & Electronics mate Text ↔ Morse Code + audio beep play",
    description:
      "Translate Text ↔ Morse Code and play dot-dash audio tones in your browser.",
    badge: "Audio",
    category: "Calculators",
  },
  {
    id: "csv-table-converter",
    href: "/tools/csv-table-converter",
    title: "CSV to Markdown & JSON",
    gujaratiHint: "Excel/CSV data ne Markdown Table (README) ke JSON ma badlo",
    description:
      "Convert CSV or Excel tab-separated data into Markdown Tables or JSON arrays locally.",
    badge: "Docs",
    category: "PDF & Docs",
  },
  {
    id: "color-converter",
    href: "/tools/color-converter",
    title: "Color Picker (HEX/RGB/HSL)",
    gujaratiHint: "Web Design lab & PPT mate Color Picker + HEX, RGB, HSL copy",
    description:
      "Pick colors visually and convert between HEX, RGB, and HSL CSS values in 1 click.",
    badge: "Design",
    category: "Image & Photo",
  },
  {
    id: "aspect-ratio-calculator",
    href: "/tools/aspect-ratio-calculator",
    title: "Aspect Ratio & Resize Calc",
    gujaratiHint: "Poster, Photo & Slide mate 16:9, 4:5 ratio & proportional height",
    description:
      "Calculate simplified Aspect Ratio and proportional resize dimensions without distortion.",
    badge: "Photo",
    category: "Image & Photo",
  },
  {
    id: "url-encoder",
    href: "/tools/url-encoder",
    title: "URL Encoder & Slug Maker",
    gujaratiHint: "Web & API lab mate URL Encode/Decode & SEO Slug generator",
    description:
      "Encode/decode URL strings and convert titles into clean URL slugs locally.",
    badge: "Web Lab",
    category: "Calculators",
  },
  {
    id: "gpa-scale-converter",
    href: "/tools/gpa-scale-converter",
    title: "10-Pt CGPA to 4.0 US GPA",
    gujaratiHint: "USA, Canada & Germany admission mate CGPA ↔ 4.0 GPA convert karo",
    description:
      "Estimate 4.0 US GPA and German Bavarian Grade from Indian 10-Point CGPA or %.",
    badge: "Abroad",
    category: "Calculators",
  },
  {
    id: "vector-calculator",
    href: "/tools/vector-calculator",
    title: "3D Vector (Dot & Cross)",
    gujaratiHint: "Physics & Mechanics mate A·B, A×B, Magnitude & Angle θ gano",
    description:
      "Compute Dot Product, Cross Product, Magnitudes, and Angle between two 3D vectors.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "text-diff",
    href: "/tools/text-diff",
    title: "Text & Code Diff Checker",
    gujaratiHint: "Essay ke coding na 2 versions compare kari changes check karo",
    description:
      "Compare two texts or code snippets line-by-line and highlight added/removed lines.",
    badge: "Compare",
    category: "PDF & Docs",
  },
  {
    id: "base64-encoder",
    href: "/tools/base64-encoder",
    title: "Base64 Encoder & Decoder",
    gujaratiHint: "CS & Web lab mate UTF-8 Text ↔ Base64 encode/decode karo",
    description:
      "Encode UTF-8 text to Base64 or decode Base64 strings back to text locally.",
    badge: "CS / IT",
    category: "Calculators",
  },
  {
    id: "exif-privacy-remover",
    href: "/tools/exif-privacy-remover",
    title: "Photo EXIF & GPS Remover",
    gujaratiHint: "Upload pehla photo mathi GPS Location & Camera EXIF data kadho",
    description:
      "Strip hidden EXIF metadata, GPS coordinates, and device info from photos locally.",
    badge: "Privacy",
    category: "Image & Photo",
  },
  {
    id: "weighted-grade-calculator",
    href: "/tools/weighted-grade-calculator",
    title: "Weighted Course Grade Calc",
    gujaratiHint: "Assignment, Lab, Mid-Sem & Final weightage mujab grade gano",
    description:
      "Calculate weighted course percentage from Assignments, Labs, Mid-Sem, and Finals.",
    badge: "College",
    category: "Calculators",
  },
  {
    id: "study-hours-allocator",
    href: "/tools/study-hours-allocator",
    title: "Study Hours Allocator",
    gujaratiHint: "Easy/Medium/Hard subject mujab daily study kalak divide karo",
    description:
      "Automatically split daily study hours across subjects based on difficulty.",
    badge: "Exam Prep",
    category: "Calculators",
  },
  {
    id: "number-properties",
    href: "/tools/number-properties",
    title: "Prime & Number Properties",
    gujaratiHint: "Prime, Armstrong, Palindrome, Square & Divisors 1-click ma",
    description:
      "Check Prime, Perfect Square, Armstrong, Palindrome, Digit Sum, and Divisors.",
    badge: "Maths",
    category: "Calculators",
  },
  {
    id: "running-pace-calculator",
    href: "/tools/running-pace-calculator",
    title: "PET Running Pace & Laps",
    gujaratiHint: "Police, SSC GD & Army 1600m/5km 400m round lap time gano",
    description:
      "Calculate 400m track lap splits, pace per km, and speed for Police & Army PET.",
    badge: "Defence",
    category: "Calculators",
  },
  {
    id: "formula-cheatsheet",
    href: "/tools/formula-cheatsheet",
    title: "Exam Formula Cheat Sheet",
    gujaratiHint: "Maths, Physics, SQL, Git & Office Shortcuts quick revision PDF",
    description:
      "Searchable & printable cheat sheet of Maths formulas, Physics constants, and SQL/Git commands.",
    badge: "Revision",
    category: "PDF & Docs",
  },
  {
    id: "scientific-notation",
    href: "/tools/scientific-notation",
    title: "Scientific Notation Conv",
    gujaratiHint: "Physics & Chem mate Decimal ↔ a×10ⁿ & E-Notation converter",
    description:
      "Convert decimals and large numbers to Scientific Notation (a × 10ⁿ) and E-Notation.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "html-escape",
    href: "/tools/html-escape",
    title: "HTML Escape / Unescape",
    gujaratiHint: "Web Dev lab mate HTML < > & tags safely Escape/Unescape karo",
    description:
      "Escape or unescape HTML entities (<, >, &, quotes) locally in your browser.",
    badge: "Web Lab",
    category: "Calculators",
  },
  {
    id: "mental-maths-drill",
    href: "/tools/mental-maths-drill",
    title: "60s Mental Maths Drill",
    gujaratiHint: "SSC, Bank & CAT speed vadhava 60-second fast Maths Quiz",
    description:
      "Practice fast addition, subtraction, multiplication, and squares in 60 seconds.",
    badge: "Speed",
    category: "Calculators",
  },
  {
    id: "multi-exam-age-checker",
    href: "/tools/multi-exam-age-checker",
    title: "All-Exam Age Eligibility",
    gujaratiHint: "1 DOB parthi UPSC, GPSC, SSC, IBPS & Police age limit check",
    description:
      "Check age eligibility across GPSC, UPSC, SSC, IBPS, Police, and NEET in 1 click.",
    badge: "Sarkari",
    category: "Calculators",
  },
  {
    id: "trig-calculator",
    href: "/tools/trig-calculator",
    title: "Trigonometry & Table (0–360°)",
    gujaratiHint: "Sin, Cos, Tan, Cosec, Sec, Cot & 0°–180° standard values table",
    description:
      "Calculate all 6 trig ratios in Degrees/Radians plus a quick standard angles table.",
    badge: "Maths",
    category: "Calculators",
  },
  {
    id: "scholarship-eligibility",
    href: "/tools/scholarship-eligibility",
    title: "Scholarship Eligibility Check",
    gujaratiHint: "MYSY, Digital Gujarat & NSP scholarship eligibility check karo",
    description:
      "Check MYSY, Digital Gujarat, and NSP scholarship eligibility by income, category, and %.",
    badge: "Scholarship",
    category: "Calculators",
  },
  {
    id: "qr-scanner",
    href: "/tools/qr-scanner",
    title: "QR Code Image Scanner",
    gujaratiHint: "Marksheet ke admit card na QR photo mathi link/text scan karo",
    description:
      "Scan and decode QR codes from uploaded images or screenshots locally in your browser.",
    badge: "QR",
    category: "Image & Photo",
  },
  {
    id: "percentage-change",
    href: "/tools/percentage-change",
    title: "Marks Improvement (% Change)",
    gujaratiHint: "Old vs New mock test score ma ketla % vadharo/ghatado thayo te gano",
    description:
      "Calculate exact percentage increase or decrease between two test scores or values.",
    badge: "Maths",
    category: "Calculators",
  },
  {
    id: "bitwise-calculator",
    href: "/tools/bitwise-calculator",
    title: "Bitwise Operator Calc",
    gujaratiHint: "C/C++/Java mate AND (&), OR (|), XOR (^), << & >> Binary/Decimal",
    description:
      "Compute Bitwise AND, OR, XOR, Left Shift, and Right Shift in Binary & Decimal.",
    badge: "CS / IT",
    category: "Calculators",
  },
  {
    id: "speech-timer-calculator",
    href: "/tools/speech-timer-calculator",
    title: "Seminar & Speech Timer",
    gujaratiHint: "Seminar ke viva script paste kari speaking minutes & slides gano",
    description:
      "Estimate exact speaking duration (Slow/Normal/Fast) and slide count from your script.",
    badge: "Seminar",
    category: "PDF & Docs",
  },
  {
    id: "stipend-calculator",
    href: "/tools/stipend-calculator",
    title: "Internship Stipend Calc",
    gujaratiHint: "Monthly stipend parthi daily, hourly & 6-month total earning gano",
    description:
      "Calculate daily rate, hourly pay, and total 3/6/12-month earnings from your stipend.",
    badge: "Intern",
    category: "Calculators",
  },
  {
    id: "password-strength",
    href: "/tools/password-strength",
    title: "Password Strength Checker",
    gujaratiHint: "Exam portal password strong che ke nahi te 100% offline check karo",
    description:
      "Verify password strength against OJAS, SSC, UPSC & NTA security rules offline.",
    badge: "Security",
    category: "Calculators",
  },
  {
    id: "periodic-lookup",
    href: "/tools/periodic-lookup",
    title: "Periodic Table Lookup (1–36)",
    gujaratiHint: "JEE & NEET Chemistry mate 1–36 Elements Atomic No & Mass search",
    description:
      "Search Hydrogen (1) to Krypton (36) for Atomic Number, Symbol, Mass & Category.",
    badge: "Chemistry",
    category: "Calculators",
  },
  {
    id: "electricity-bill-calculator",
    href: "/tools/electricity-bill-calculator",
    title: "Hostel Light Bill Splitter",
    gujaratiHint: "Sub-meter units parthi PG/Hostel bijli bill & roommate split gano",
    description:
      "Calculate room electricity bill from kWh meter readings and split by roommates.",
    badge: "Hostel",
    category: "Calculators",
  },
  {
    id: "college-fee-planner",
    href: "/tools/college-fee-planner",
    title: "College Fee Inflation Planner",
    gujaratiHint: "2–5 varsh pachi B.Tech/MBBS/MBA fees & monthly saving target gano",
    description:
      "Estimate future college degree cost with education inflation and monthly savings.",
    badge: "Finance",
    category: "Calculators",
  },
  {
    id: "download-time-calculator",
    href: "/tools/download-time-calculator",
    title: "Download Time Calculator",
    gujaratiHint: "MB/GB lecture video ke PDF download thava ketlo time lagse te gano",
    description:
      "Estimate download duration and MB/s speed from file size (MB/GB) and Mbps.",
    badge: "Utility",
    category: "Calculators",
  },
  {
    id: "exam-countdown",
    href: "/tools/exam-countdown",
    title: "Exam Countdown & Syllabus",
    gujaratiHint: "Exam na baki divaso ane chapter-wise syllabus % progress track karo",
    description:
      "Track live days left for upcoming exams along with chapter completion & pace.",
    badge: "Exam",
    category: "Calculators",
  },
  {
    id: "physics-motion-calculator",
    href: "/tools/physics-motion-calculator",
    title: "Physics Motion & Projectile",
    gujaratiHint: "JEE/NEET Physics mate Projectile Range, Height & SUVAT equations solve karo",
    description:
      "Calculate Projectile Range, Max Height, Time of Flight, and 1D SUVAT equations.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "lab-error-calculator",
    href: "/tools/lab-error-calculator",
    title: "Lab Error & Sig-Fig Calc",
    gujaratiHint: "Practical journal mate % Error, Mean Uncertainty & Significant Figures gano",
    description:
      "Compute experimental % error, mean lab uncertainty, and significant figures.",
    badge: "Lab",
    category: "Calculators",
  },
  {
    id: "revision-sheet-maker",
    href: "/tools/revision-sheet-maker",
    title: "Cornell Notes & Sheet Maker",
    gujaratiHint: "Exam mate A4 Cornell Notes ke 2-Column Formula Sheet PDF print karo",
    description:
      "Create printable A4 Cornell Notes or 2-column formula cheat-sheets as PDF.",
    badge: "Notes",
    category: "PDF & Docs",
  },
  {
    id: "reading-time-calculator",
    href: "/tools/reading-time-calculator",
    title: "Reading Time Estimator",
    gujaratiHint: "Textbook pages ke words parthi syllabus vanchvano exact time & days gano",
    description:
      "Estimate study hours and days needed to finish books or PDFs from your speed.",
    badge: "Study",
    category: "Calculators",
  },
  {
    id: "cover-letter-maker",
    href: "/tools/cover-letter-maker",
    title: "Internship Cover Letter",
    gujaratiHint: "Internship, fresher job ke scholarship mate 1-page Cover Letter PDF banavo",
    description:
      "Generate a clean 1-page Internship or Scholarship Cover Letter as PDF or text.",
    badge: "Career",
    category: "PDF & Docs",
  },
  {
    id: "organic-reactions-guide",
    href: "/tools/organic-reactions-guide",
    title: "Organic Reactions & IUPAC",
    gujaratiHint: "JEE/NEET Organic Name Reactions (Aldol, Wurtz) & IUPAC Priority search",
    description:
      "Search JEE/NEET Organic Name Reactions, reagents, products & IUPAC priority.",
    badge: "Chemistry",
    category: "Calculators",
  },
  {
    id: "dsa-complexity-guide",
    href: "/tools/dsa-complexity-guide",
    title: "DSA Big-O Complexity",
    gujaratiHint: "Sorting, Searching, Trees & Graphs ni Time/Space Big-O Complexity table",
    description:
      "Quick Big-O Time & Space Complexity cheatsheet for CS/IT exams & interviews.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "bonafide-letter-maker",
    href: "/tools/bonafide-letter-maker",
    title: "Bonafide & TC Letter Maker",
    gujaratiHint: "Scholarship, Bus Pass ke Loan mate Bonafide/TC arji PDF banavo",
    description:
      "Generate a ready-to-print college application for Bonafide, Fee Structure, or TC.",
    badge: "College",
    category: "PDF & Docs",
  },
  {
    id: "room-duty-roster",
    href: "/tools/room-duty-roster",
    title: "Hostel Duty Roster Maker",
    gujaratiHint: "Hostel/PG roommates mate weekly cleaning & water duty chart banavo",
    description:
      "Rotate weekly hostel/PG chores fairly among roommates and print or copy.",
    badge: "Hostel",
    category: "PDF & Docs",
  },
  {
    id: "optics-lens-calculator",
    href: "/tools/optics-lens-calculator",
    title: "Optics Lens & Mirror Calc",
    gujaratiHint: "JEE/NEET Physics mate Lens/Mirror formula, Magnification & Power gano",
    description:
      "Solve Thin Lens & Mirror formulas, Magnification, Diopter Power & Image nature.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "ideal-gas-calculator",
    href: "/tools/ideal-gas-calculator",
    title: "Ideal Gas Law (PV = nRT)",
    gujaratiHint: "Chemistry & Physics numericals mate Pressure, Volume, Moles & Temp gano",
    description:
      "Solve Ideal Gas Law (PV = nRT) for P, V, n, or T with automatic unit conversions.",
    badge: "Chemistry",
    category: "Calculators",
  },
  {
    id: "negative-marking-calculator",
    href: "/tools/negative-marking-calculator",
    title: "Negative Marking Calc",
    gujaratiHint: "JEE/NEET/GPSC/SSC mate Right, Wrong & -Negative score & accuracy % gano",
    description:
      "Calculate net exam score, negative deduction & accuracy % with exam presets.",
    badge: "Exam",
    category: "Calculators",
  },
  {
    id: "capacitor-coulomb-calculator",
    href: "/tools/capacitor-coulomb-calculator",
    title: "Capacitor & Coulomb's Law",
    gujaratiHint: "Class 12/JEE/NEET mate Coulomb Force, Series/Parallel Capacitor & Energy",
    description:
      "Solve Coulomb Force (kq1q2/r²), Series/Parallel Capacitors & Stored Energy.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "thermodynamics-calculator",
    href: "/tools/thermodynamics-calculator",
    title: "Thermodynamics & Carnot",
    gujaratiHint: "Heat Energy (Q = mcΔT) ane Carnot Engine Efficiency (1 - Tc/Th) gano",
    description:
      "Calculate Specific Heat Energy (Q = mcΔT) and Carnot Engine Efficiency & COP.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "lab-observation-table",
    href: "/tools/lab-observation-table",
    title: "Lab Observation & Slope",
    gujaratiHint: "Practical journal mate X-Y readings nakhi Best-Fit Slope (dy/dx) & CSV kadho",
    description:
      "Record X-Y lab readings, compute Best-Fit Linear Slope (dy/dx) & export CSV/PDF.",
    badge: "Lab",
    category: "Calculators",
  },
  {
    id: "half-life-calculator",
    href: "/tools/half-life-calculator",
    title: "Half-Life & Decay Calc",
    gujaratiHint: "JEE/NEET mate Half-life t½, Decay Constant λ & Remaining Amount N gano",
    description:
      "Solve radioactive decay and 1st-order chemical kinetics (N = N₀(½)^(t/t½)).",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "wave-frequency-calculator",
    href: "/tools/wave-frequency-calculator",
    title: "Wave & Photon Energy",
    gujaratiHint: "Wavelength λ parthi Frequency f, Period T & Photon Energy (eV/J) gano",
    description:
      "Calculate Wave Frequency (f = v/λ), Time Period, and Photon Energy in eV & J.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "group-project-tracker",
    href: "/tools/group-project-tracker",
    title: "Group Project Tracker",
    gujaratiHint: "Semester team project na modules, member names & deadline track karo",
    description:
      "Assign project modules to teammates, track deadlines & copy status offline.",
    badge: "College",
    category: "Calculators",
  },
  {
    id: "essay-outline-builder",
    href: "/tools/essay-outline-builder",
    title: "Essay & Seminar Outline",
    gujaratiHint: "Exam essay ke seminar mate Hook, 3 Body Points & Conclusion outline banavo",
    description:
      "Structure exam essays and seminars into Intro, Body Points & Conclusion PDF.",
    badge: "Writing",
    category: "PDF & Docs",
  },
  {
    id: "electrochemistry-calculator",
    href: "/tools/electrochemistry-calculator",
    title: "Nernst & Cell EMF Calc",
    gujaratiHint: "JEE/NEET Chemistry mate Standard EMF, Nernst Equation & ΔG° gano",
    description:
      "Compute Standard Cell EMF, Nernst Potential at 298K, and Gibbs Energy ΔG°.",
    badge: "Chemistry",
    category: "Calculators",
  },
  {
    id: "ac-circuit-calculator",
    href: "/tools/ac-circuit-calculator",
    title: "AC Circuit & RLC Resonance",
    gujaratiHint: "Series RLC Impedance Z, XL, XC, Resonant Freq f₀ & Power Factor gano",
    description:
      "Solve Series RLC Impedance, Resonant Frequency f₀, Power Factor & RMS Current.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "library-fine-calculator",
    href: "/tools/library-fine-calculator",
    title: "Library Book & Fine Tracker",
    gujaratiHint: "College library books ni return due date & ₹/day late fine track karo",
    description:
      "Track issued library books, return due dates & overdue fines locally offline.",
    badge: "College",
    category: "Calculators",
  },
  {
    id: "study-habit-tracker",
    href: "/tools/study-habit-tracker",
    title: "Study Habit Consistency",
    gujaratiHint: "Mon–Sun daily study habits tick kari weekly consistency % track karo",
    description:
      "Track daily study routines across Mon–Sun and measure weekly consistency %.",
    badge: "Study",
    category: "Calculators",
  },
  {
    id: "snells-law-calculator",
    href: "/tools/snells-law-calculator",
    title: "Snell's Law & TIR Calc",
    gujaratiHint: "Optics mate n1 sinθ1 = n2 sinθ2, Critical Angle & TIR check karo",
    description:
      "Solve Snell's Law refraction angle, Critical Angle & Total Internal Reflection.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "bohr-atom-calculator",
    href: "/tools/bohr-atom-calculator",
    title: "Bohr Atom & Spectrum",
    gujaratiHint: "JEE/NEET mate Bohr Orbit Energy, Radius & Hydrogen Spectrum λ gano",
    description:
      "Calculate Bohr Orbit Energy, Radius & Rydberg Hydrogen Spectrum wavelength.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "mess-bill-calculator",
    href: "/tools/mess-bill-calculator",
    title: "Hostel Mess Bill & Rebate",
    gujaratiHint: "Vacation ma mess skip karya pachhi rebate & net mess bill gano",
    description:
      "Calculate monthly hostel mess bill after deducting skipped days & guest meals.",
    badge: "Hostel",
    category: "Calculators",
  },
  {
    id: "viva-prep-spinner",
    href: "/tools/viva-prep-spinner",
    title: "Lab Viva Question Picker",
    gujaratiHint: "Viva questions paste kari 30s timer sathe random oral mock practice karo",
    description:
      "Pick random practical viva questions with a 30-second countdown timer offline.",
    badge: "Viva",
    category: "Calculators",
  },
  {
    id: "shm-pendulum-calculator",
    href: "/tools/shm-pendulum-calculator",
    title: "SHM & Pendulum Calc",
    gujaratiHint: "Simple Pendulum T = 2π√(L/g), Spring-Mass & Max Velocity/Accel gano",
    description:
      "Calculate Simple Pendulum, Spring-Mass oscillation period, v_max & a_max.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "magnetic-force-calculator",
    href: "/tools/magnetic-force-calculator",
    title: "Magnetic Force & Cyclotron",
    gujaratiHint: "JEE/NEET mate Lorentz Force F = qvB sinθ, Cyclotron Radius & Freq gano",
    description:
      "Solve Lorentz Magnetic Force, Cyclotron Radius (mv/qB) & Frequency offline.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "atkt-credit-calculator",
    href: "/tools/atkt-credit-calculator",
    title: "Semester Credit & ATKT",
    gujaratiHint: "Earned vs Backlog/ATKT credits & promotion eligibility % check karo",
    description:
      "Check earned credits, active backlogs & semester promotion eligibility.",
    badge: "College",
    category: "Calculators",
  },
  {
    id: "lab-report-maker",
    href: "/tools/lab-report-maker",
    title: "Lab Practical Report PDF",
    gujaratiHint: "Journal mate Aim, Apparatus, Formula & Result A4 PDF format banavo",
    description:
      "Create printable A4 Lab Practical Reports with Aim, Apparatus, Formula & Result.",
    badge: "Lab",
    category: "PDF & Docs",
  },
  {
    id: "fluid-mechanics-calculator",
    href: "/tools/fluid-mechanics-calculator",
    title: "Fluid Pressure & Continuity",
    gujaratiHint: "JEE/NEET mate P = P0 + ρgh, Efflux √2gh & Pipe Continuity A1v1 = A2v2 gano",
    description:
      "Solve Hydrostatic Pressure, Torricelli Efflux Speed & Pipe Continuity Equation.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "gravitation-orbit-calculator",
    href: "/tools/gravitation-orbit-calculator",
    title: "Gravitation & Escape Speed",
    gujaratiHint: "Planet gravity g, Altitude g_h, Orbital & Escape Velocity (km/s) gano",
    description:
      "Calculate Surface/Altitude Gravity, Orbital Speed & Escape Velocity for planets.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "exam-pacing-calculator",
    href: "/tools/exam-pacing-calculator",
    title: "Exam Hall Pacing Planner",
    gujaratiHint: "NEET/JEE/GPSC/Board exam ma prashna dith exact seconds & OMR buffer gano",
    description:
      "Plan exact time per question, 30-min checkpoints & OMR buffer for exam day.",
    badge: "Exam",
    category: "Calculators",
  },
  {
    id: "resume-bullet-builder",
    href: "/tools/resume-bullet-builder",
    title: "Resume Bullet Builder",
    gujaratiHint: "Placement resume mate Action Verb + Tech + Impact ATS bullet point banavo",
    description:
      "Craft ATS-friendly student resume bullets with Action Verb + Task + Impact.",
    badge: "Career",
    category: "PDF & Docs",
  },
  {
    id: "work-energy-calculator",
    href: "/tools/work-energy-calculator",
    title: "Work, Power & Energy Calc",
    gujaratiHint: "JEE/NEET mate Work (Fd cosθ), Kinetic Energy ½mv², PE mgh & Power gano",
    description:
      "Solve Work Done, Average Power (W/hp), Kinetic Energy & Potential Energy.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "torque-inertia-calculator",
    href: "/tools/torque-inertia-calculator",
    title: "Torque & Moment of Inertia",
    gujaratiHint: "Sphere/Disc/Rod Moment of Inertia, Angular Momentum & Torque rF sinθ gano",
    description:
      "Calculate Moment of Inertia, Angular Momentum, Rotational KE & Torque.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "buffer-ph-calculator",
    href: "/tools/buffer-ph-calculator",
    title: "Buffer Solution pH Calc",
    gujaratiHint: "Chemistry & Pharmacy mate Henderson-Hasselbalch Buffer pH & pKa/Ka gano",
    description:
      "Compute Acidic & Basic Buffer pH, pOH & Ka/Kb using Henderson-Hasselbalch.",
    badge: "Chemistry",
    category: "Calculators",
  },
  {
    id: "student-email-maker",
    href: "/tools/student-email-maker",
    title: "Student Email Templates",
    gujaratiHint: "Professor ke HR ne Internship, LOR, Extension ke Fee Receipt email banavo",
    description:
      "Generate ready-to-send formal emails for Internship, LOR & Faculty requests.",
    badge: "Career",
    category: "PDF & Docs",
  },
  {
    id: "colligative-calculator",
    href: "/tools/colligative-calculator",
    title: "Colligative Properties",
    gujaratiHint: "JEE/NEET Solutions mate ΔTb, ΔTf & Osmotic Pressure (π = iMRT) gano",
    description:
      "Solve Boiling Elevation (ΔTb), Freezing Depression (ΔTf) & Osmotic Pressure.",
    badge: "Chemistry",
    category: "Calculators",
  },
  {
    id: "elasticity-modulus-calculator",
    href: "/tools/elasticity-modulus-calculator",
    title: "Stress, Strain & Young's",
    gujaratiHint: "Physics & Mech/Civil mate Tensile Stress, Strain & Young's Modulus gano",
    description:
      "Calculate Tensile Stress, Longitudinal Strain, Young's Modulus & Energy Density.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "doppler-effect-calculator",
    href: "/tools/doppler-effect-calculator",
    title: "Doppler Effect Calc",
    gujaratiHint: "Moving source & observer mate Apparent Sound Frequency f' gano",
    description:
      "Compute Observed Sound Frequency f' & Shift for moving source and observer.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "exam-bag-checklist",
    href: "/tools/exam-bag-checklist",
    title: "Exam & Hostel Checklist",
    gujaratiHint: "Exam hall (Admit Card/ID/Pen) ane Hostel shifting mate interactive list",
    description:
      "Interactive Exam Day Bag & Hostel Shifting packing checklist saved offline.",
    badge: "Exam",
    category: "Calculators",
  },
  {
    id: "wheatstone-bridge-calculator",
    href: "/tools/wheatstone-bridge-calculator",
    title: "Wheatstone & Meter Bridge",
    gujaratiHint: "Class 12 Physics Lab mate Balanced Bridge R4 & Meter Bridge X gano",
    description:
      "Solve Balanced Wheatstone Bridge & Meter Bridge unknown resistance offline.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "photoelectric-calculator",
    href: "/tools/photoelectric-calculator",
    title: "Photoelectric & de Broglie",
    gujaratiHint: "JEE/NEET Modern Physics mate K_max, Stopping Potential V0 & λ = h/mv gano",
    description:
      "Solve Einstein Photoelectric Equation, Stopping Potential & de Broglie λ.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "rubric-score-calculator",
    href: "/tools/rubric-score-calculator",
    title: "Viva & Project Rubric Calc",
    gujaratiHint: "College practicals, journal, viva & attendance internal marks total gano",
    description:
      "Estimate internal practical, viva & project marks across weighted components.",
    badge: "College",
    category: "Calculators",
  },
  {
    id: "event-duty-leave-maker",
    href: "/tools/event-duty-leave-maker",
    title: "On-Duty (OD) Leave Letter",
    gujaratiHint: "Hackathon, NCC, NSS ke Sports mate HOD ne On-Duty attendance arji PDF",
    description:
      "Generate a formal On-Duty (OD) attendance exemption letter for college events.",
    badge: "College",
    category: "PDF & Docs",
  },
  {
    id: "voltage-divider-calculator",
    href: "/tools/voltage-divider-calculator",
    title: "Voltage & Current Divider",
    gujaratiHint: "Electronics & Physics mate V_out = V_in·R2/(R1+R2) & Branch Current gano",
    description:
      "Solve Series Voltage Divider & Parallel Current Divider circuits offline.",
    badge: "Electronics",
    category: "Calculators",
  },
  {
    id: "binding-energy-calculator",
    href: "/tools/binding-energy-calculator",
    title: "Nuclear Binding Energy",
    gujaratiHint: "JEE/NEET Nuclei chapter mate Mass Defect Δm, Binding Energy & BE/A gano",
    description:
      "Calculate Mass Defect (Δm), Total Binding Energy (MeV) & BE per Nucleon.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "lab-equipment-log",
    href: "/tools/lab-equipment-log",
    title: "Lab Equipment Tracker",
    gujaratiHint: "Lab mathi lidhela Arduino, Multimeter ke Glassware return status track karo",
    description:
      "Track issued college lab components, kits & glassware return status offline.",
    badge: "Lab",
    category: "Calculators",
  },
  {
    id: "paper-pattern-planner",
    href: "/tools/paper-pattern-planner",
    title: "Paper Pattern & Target",
    gujaratiHint: "GTU 70-mark ke Board exam ma Q1–Q5 section-wise target marks plan karo",
    description:
      "Plan section-wise target marks (Q1–Q5) for GTU, Board & University exams.",
    badge: "Exam",
    category: "Calculators",
  },
  {
    id: "faraday-electrolysis-calculator",
    href: "/tools/faraday-electrolysis-calculator",
    title: "Faraday's Electrolysis",
    gujaratiHint: "w = (E·I·t)/96500 parthi deposited mass, Faradays & STP volume gano",
    description:
      "Calculate deposited mass, charge in Faradays & STP gas volume for Chemistry.",
    badge: "Chemistry",
    category: "Calculators",
  },
  {
    id: "beer-lambert-calculator",
    href: "/tools/beer-lambert-calculator",
    title: "Beer-Lambert & Absorbance",
    gujaratiHint: "Chemistry & Pharmacy lab mate A = ε·c·l ane % Transmittance gano",
    description:
      "Solve Beer-Lambert Law (A = ε·c·l) and convert Absorbance to % Transmittance.",
    badge: "Chemistry",
    category: "Calculators",
  },
  {
    id: "transformer-calculator",
    href: "/tools/transformer-calculator",
    title: "Transformer Turns & Eff.",
    gujaratiHint: "Step-Up/Down Transformer V2, I2, Turns Ratio & Efficiency % gano",
    description:
      "Calculate Transformer Secondary Voltage V2, Current I2 & Efficiency %.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "circular-motion-calculator",
    href: "/tools/circular-motion-calculator",
    title: "Circular Motion & Banking",
    gujaratiHint: "Centripetal Force mv²/r, Safe Speed √μrg & Road Banking Angle θ gano",
    description:
      "Solve Centripetal Force, Safe Turning Speed & Ideal Road Banking Angle.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "blackbody-radiation-calculator",
    href: "/tools/blackbody-radiation-calculator",
    title: "Stefan & Wien's Radiation",
    gujaratiHint: "Wien Peak Wavelength λ_m & Stefan-Boltzmann Radiated Power eσAT⁴ gano",
    description:
      "Compute Wien Peak Wavelength (λ_m·T = b) & Stefan-Boltzmann Power (eσAT⁴).",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "arrhenius-kinetics-calculator",
    href: "/tools/arrhenius-kinetics-calculator",
    title: "Arrhenius Activation Ea",
    gujaratiHint: "Chemical Kinetics mate ln(k2/k1) = (Ea/R)(1/T1 - 1/T2) solve karo",
    description:
      "Calculate Activation Energy Ea (kJ/mol) from two-temperature rate constants.",
    badge: "Chemistry",
    category: "Calculators",
  },
  {
    id: "timer-555-calculator",
    href: "/tools/timer-555-calculator",
    title: "555 Timer IC Calculator",
    gujaratiHint: "Electronics lab mate Astable Frequency, Duty Cycle % & Monostable Pulse",
    description:
      "Calculate 555 Timer Astable Frequency, Duty Cycle % & Monostable Pulse Width.",
    badge: "Electronics",
    category: "Calculators",
  },
  {
    id: "opamp-gain-calculator",
    href: "/tools/opamp-gain-calculator",
    title: "Op-Amp Gain Calculator",
    gujaratiHint: "Inverting (-Rf/Rin) & Non-Inverting (1+Rf/R1) Op-Amp Gain & Vout gano",
    description:
      "Compute Inverting & Non-Inverting Op-Amp Voltage Gain Av, Vout & dB.",
    badge: "Electronics",
    category: "Calculators",
  },
  {
    id: "minterm-helper",
    href: "/tools/minterm-helper",
    title: "DLD Minterm (Σm) Helper",
    gujaratiHint: "2/3/4-variable Minterms mathi Binary & SOP Boolean expression banavo",
    description:
      "Convert Digital Logic Minterms (Σm) into binary rows & Canonical SOP terms.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "ieee754-converter",
    href: "/tools/ieee754-converter",
    title: "IEEE-754 Float Converter",
    gujaratiHint: "COA exam mate Decimal mathi 32-bit Sign, Exponent, Mantissa & Hex",
    description:
      "Convert any decimal into 32-bit IEEE-754 Sign, Exponent, Mantissa & Hex.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "breakeven-calculator",
    href: "/tools/breakeven-calculator",
    title: "Break-Even & Profit Calc",
    gujaratiHint: "B.Com/BBA/MBA mate Break-Even Units, Revenue & Contribution Margin",
    description:
      "Calculate Break-Even Units, Sales Revenue, Contribution Margin & Net Profit.",
    badge: "Commerce",
    category: "Calculators",
  },
  {
    id: "depreciation-calculator",
    href: "/tools/depreciation-calculator",
    title: "Depreciation (SLM & WDV)",
    gujaratiHint: "Accountancy mate Straight-Line (SLM) & WDV year-by-year table banavo",
    description:
      "Build year-by-year Asset Depreciation Schedules using SLM or WDV methods.",
    badge: "Commerce",
    category: "Calculators",
  },
  {
    id: "gst-calculator",
    href: "/tools/gst-calculator",
    title: "GST & CGST/SGST Splitter",
    gujaratiHint: "5%, 12%, 18%, 28% Exclusive/Inclusive GST & CGST+SGST split gano",
    description:
      "Calculate Exclusive or Inclusive GST with 50/50 CGST + SGST & IGST split.",
    badge: "Commerce",
    category: "Calculators",
  },
  {
    id: "reimbursement-log",
    href: "/tools/reimbursement-log",
    title: "Event Expense Claim Log",
    gujaratiHint: "Hackathon, NCC ke Industrial Visit bills save kari claim CSV/PDF kadho",
    description:
      "Log college event travel & prototype bills and export a Claim CSV or PDF.",
    badge: "College",
    category: "PDF & Docs",
  },
  {
    id: "reading-bookmarks",
    href: "/tools/reading-bookmarks",
    title: "Thesis & Book Bookmarks",
    gujaratiHint: "Assignment & Thesis mate book page numbers ane key quotes save karo",
    description:
      "Save textbook page numbers, quotes & paper references locally and copy all.",
    badge: "Study",
    category: "PDF & Docs",
  },
  {
    id: "interference-diffraction-calculator",
    href: "/tools/interference-diffraction-calculator",
    title: "YDSE & Diffraction Grating",
    gujaratiHint: "Wave Optics mate Fringe Width β = λD/d & Grating Angle θ gano",
    description:
      "Solve Young's Double Slit fringe width & Diffraction Grating maxima offline.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "rc-rl-time-constant",
    href: "/tools/rc-rl-time-constant",
    title: "RC & RL Time Constant (τ)",
    gujaratiHint: "Capacitor charging V(t), τ = RC & RL time constant L/R gano",
    description:
      "Calculate RC/RL Time Constants and Capacitor Charging/Discharging Voltage.",
    badge: "Electronics",
    category: "Calculators",
  },
  {
    id: "thermal-expansion-calculator",
    href: "/tools/thermal-expansion-calculator",
    title: "Thermal Expansion Calc",
    gujaratiHint: "Linear ΔL = αLΔT, Area & Volume thermal expansion % gano",
    description:
      "Compute Linear, Area & Volumetric thermal expansion for solids and metals.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "stokes-reynolds-calculator",
    href: "/tools/stokes-reynolds-calculator",
    title: "Stokes & Reynolds Flow",
    gujaratiHint: "Fluid Flow Laminar vs Turbulent Re = ρvD/η & Stokes Drag 6πηrv gano",
    description:
      "Calculate Reynolds Number, Flow Regime & Stokes Viscous Drag Force.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "channel-capacity-calculator",
    href: "/tools/channel-capacity-calculator",
    title: "Shannon & Nyquist Bitrate",
    gujaratiHint: "Networking mate Shannon Capacity B log2(1+SNR) & Nyquist Bitrate gano",
    description:
      "Compute Shannon Channel Capacity, Nyquist Bitrate & Linear SNR from dB.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "hardy-weinberg-calculator",
    href: "/tools/hardy-weinberg-calculator",
    title: "Hardy-Weinberg (NEET Bio)",
    gujaratiHint: "Evolution chapter mate p+q=1 & p² + 2pq + q² = 1 allele counts gano",
    description:
      "Calculate allele (p, q) & genotype (AA, Aa, aa) frequencies for Biology.",
    badge: "Biology",
    category: "Calculators",
  },
  {
    id: "serial-dilution-calculator",
    href: "/tools/serial-dilution-calculator",
    title: "Serial Dilution (C1V1=C2V2)",
    gujaratiHint: "Biology & Pharmacy lab mate Stock Volume V1 & 5-tube dilution table",
    description:
      "Compute Stock Volume with C1V1 = C2V2 and view a 5-step Serial Dilution table.",
    badge: "Chemistry",
    category: "Calculators",
  },
  {
    id: "raoults-law-calculator",
    href: "/tools/raoults-law-calculator",
    title: "Raoult's Law & Vapor Press.",
    gujaratiHint: "Binary solution P_total = P°A·XA + P°B·XB & Vapor Mole Fraction gano",
    description:
      "Solve Raoult's Law Partial Pressures, Total Pressure & Vapor Mole Fraction.",
    badge: "Chemistry",
    category: "Calculators",
  },
  {
    id: "set-theory-calculator",
    href: "/tools/set-theory-calculator",
    title: "Set Operations (A ∪ B, A ∩ B)",
    gujaratiHint: "Discrete Maths mate Union, Intersection, Difference & Power Set gano",
    description:
      "Compute Set Union, Intersection, Symmetric Difference & Power Set size 2^n.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "zscore-calculator",
    href: "/tools/zscore-calculator",
    title: "Z-Score & Normal Percentile",
    gujaratiHint: "Statistics mate z = (x - μ)/σ ane Normal Distribution Percentile % gano",
    description:
      "Calculate Z-Score and Cumulative Normal Distribution Percentile % offline.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "elasticity-demand-calculator",
    href: "/tools/elasticity-demand-calculator",
    title: "Price Elasticity of Demand",
    gujaratiHint: "Economics mate Midpoint Elasticity %ΔQ/%ΔP & Revenue change gano",
    description:
      "Calculate Midpoint Price Elasticity of Demand & Elastic/Inelastic status.",
    badge: "Commerce",
    category: "Calculators",
  },
  {
    id: "cagr-roi-calculator",
    href: "/tools/cagr-roi-calculator",
    title: "CAGR, ROI & Rule of 72",
    gujaratiHint: "Finance & MBA mate Annualized CAGR %, ROI % ane Doubling Years gano",
    description:
      "Calculate CAGR %, Absolute ROI % & Rule-of-72 Doubling Time for Finance.",
    badge: "Finance",
    category: "Calculators",
  },
  {
    id: "sleep-cycle-calculator",
    href: "/tools/sleep-cycle-calculator",
    title: "Student Sleep Cycle Planner",
    gujaratiHint: "Exam mate fresh uthva 90-min REM sleep cycles (6h/7.5h) bedtime gano",
    description:
      "Find optimal student bedtimes aligned with 90-minute REM sleep cycles.",
    badge: "Hostel",
    category: "Calculators",
  },
  {
    id: "offer-compare-calculator",
    href: "/tools/offer-compare-calculator",
    title: "Job Offer A vs B Compare",
    gujaratiHint: "Placement ma 2 offers (Base, Bonus, Rent/Commute) net savings compare",
    description:
      "Compare two job offers side-by-side after city rent & commute expenses.",
    badge: "Career",
    category: "Calculators",
  },
  {
    id: "kepler-orbit-calculator",
    href: "/tools/kepler-orbit-calculator",
    title: "Kepler's Third Law & Orbit",
    gujaratiHint: "Planet ke Satellite no Orbital Period T² = 4π²r³/GM & Speed gano",
    description:
      "Calculate Planetary/Satellite Orbital Period & Speed using Kepler's 3rd Law.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "ktg-speed-calculator",
    href: "/tools/ktg-speed-calculator",
    title: "Gas Speeds (v_rms, v_avg)",
    gujaratiHint: "JEE/NEET KTG mate Gas v_rms, v_avg, v_mp & Average Kinetic Energy gano",
    description:
      "Compute Gas RMS, Average & Most Probable Speeds and Molar Kinetic Energy.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "solenoid-field-calculator",
    href: "/tools/solenoid-field-calculator",
    title: "Solenoid & Loop B-Field",
    gujaratiHint: "Solenoid μ0nI, Straight Wire μ0I/2πr & Circular Loop Magnetic Field gano",
    description:
      "Calculate Magnetic Field B for Solenoid, Straight Wire & Circular Loop.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "electric-flux-calculator",
    href: "/tools/electric-flux-calculator",
    title: "Gauss's Law & Flux Calc",
    gujaratiHint: "Electrostatics mate Electric Flux Φ = q/ε0 & Electric Field kq/r² gano",
    description:
      "Compute Total Electric Flux (Φ = q/ε0) & Radial Electric Field |E|.",
    badge: "Physics",
    category: "Calculators",
  },
  {
    id: "titration-calculator",
    href: "/tools/titration-calculator",
    title: "Titration (N1V1 = N2V2)",
    gujaratiHint: "Chemistry & Pharmacy lab mate Burette V1 parthi Normality N2 & Molarity M2",
    description:
      "Solve Acid-Base Titration equivalence N1V1 = N2V2 & Molarity/Normality.",
    badge: "Chemistry",
    category: "Calculators",
  },
  {
    id: "empirical-formula-calculator",
    href: "/tools/empirical-formula-calculator",
    title: "Empirical & Molecular Formula",
    gujaratiHint: "% C, H, N, O & Molar Mass parthi Empirical & Molecular Formula gano",
    description:
      "Find Empirical & Molecular Formulas from % mass composition and molar mass.",
    badge: "Chemistry",
    category: "Calculators",
  },
  {
    id: "led-zener-calculator",
    href: "/tools/led-zener-calculator",
    title: "LED Series Resistor Calc",
    gujaratiHint: "Arduino/Electronics mate LED resistor R = (Vs-Vf)/If & Wattage gano",
    description:
      "Calculate LED current-limiting series resistor & wattage for circuits.",
    badge: "Electronics",
    category: "Calculators",
  },
  {
    id: "bjt-transistor-calculator",
    href: "/tools/bjt-transistor-calculator",
    title: "BJT Transistor Gain (β, α)",
    gujaratiHint: "Analog Electronics mate Gain β, α = β/(β+1), Collector Ic & Ie gano",
    description:
      "Compute BJT Collector/Emitter currents & Common-Base Gain α from β.",
    badge: "Electronics",
    category: "Calculators",
  },
  {
    id: "twos-complement-calculator",
    href: "/tools/twos-complement-calculator",
    title: "2's Complement (8/16-bit)",
    gujaratiHint: "COA & DLD mate Signed Integer mathi 1's & 2's Complement Binary/Hex",
    description:
      "Convert signed integers to 8-bit/16-bit 1's & 2's Complement Binary & Hex.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "parity-checksum-calculator",
    href: "/tools/parity-checksum-calculator",
    title: "Parity & Hamming Distance",
    gujaratiHint: "Networking lab mate Even/Odd Parity bit & Binary Hamming Distance gano",
    description:
      "Compute Even/Odd Parity bits & Hamming Distance between binary strings.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "ap-gp-calculator",
    href: "/tools/ap-gp-calculator",
    title: "AP & GP Sequence Sum",
    gujaratiHint: "Class 11 Maths/JEE mate AP/GP n-th term, Sum Sn & Infinite GP gano",
    description:
      "Calculate n-th term, Sum of n terms & Infinite GP sum for AP and GP.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "npv-pv-calculator",
    href: "/tools/npv-pv-calculator",
    title: "NPV & Present Value Calc",
    gujaratiHint: "BBA/MBA Finance mate Net Present Value (NPV) & Profitability Index gano",
    description:
      "Compute Net Present Value (NPV), Discounted Cash Flows & PI for Finance.",
    badge: "Finance",
    category: "Calculators",
  },
  {
    id: "financial-ratios-calculator",
    href: "/tools/financial-ratios-calculator",
    title: "Accounting Ratios (ROE/CR)",
    gujaratiHint: "B.Com/CA Accountancy mate Current, Quick, Debt-Equity & ROE % gano",
    description:
      "Calculate Current Ratio, Quick Ratio, Debt-to-Equity & ROE % offline.",
    badge: "Commerce",
    category: "Calculators",
  },
  {
    id: "exam-scratchpad",
    href: "/tools/exam-scratchpad",
    title: "Offline Study Scratchpad",
    gujaratiHint: "Numericals & rough work mate auto-save offline rough notepad",
    description:
      "Distraction-free offline scratchpad for rough work & formulas saved locally.",
    badge: "Study",
    category: "PDF & Docs",
  },
  {
    id: "vernier-screw-calculator",
    href: "/tools/vernier-screw-calculator",
    title: "Vernier Calipers & Screw Gauge",
    gujaratiHint: "Physics practical mate Vernier Least Count, Zero Error & Reading gano",
    description:
      "Calculate Least Count, Zero Error correction, and final Vernier or Screw Gauge readings.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "collision-momentum-calculator",
    href: "/tools/collision-momentum-calculator",
    title: "Momentum & 1D Collision Calc",
    gujaratiHint: "JEE/NEET Physics mate Elastic/Inelastic Collision velocities & KE loss gano",
    description:
      "Compute final velocities, impulse, and kinetic energy loss in 1D collisions using restitution e.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "gas-work-calculator",
    href: "/tools/gas-work-calculator",
    title: "Thermodynamic Gas Work Calc",
    gujaratiHint: "Physics/Chem mate Isobaric & Isothermal Work W, ΔU & Heat Q gano",
    description:
      "Calculate Thermodynamic Work (W), Internal Energy change (ΔU), and Heat (Q) for ideal gases.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "ksp-solubility-calculator",
    href: "/tools/ksp-solubility-calculator",
    title: "Solubility Product (Ksp) Calc",
    gujaratiHint: "Ionic Equilibrium mate AB, AB2, A2B3 salt ni Molar Solubility & Ksp gano",
    description:
      "Convert between Solubility Product (Ksp) and Molar Solubility (s) for common salt types.",
    badge: "Chemistry",
    category: "Calculators",
  },
  {
    id: "bond-order-calculator",
    href: "/tools/bond-order-calculator",
    title: "MOT Bond Order & Formal Charge",
    gujaratiHint: "Chemical Bonding mate MOT Bond Order (Nb-Na)/2 & Formal Charge gano",
    description:
      "Calculate Molecular Orbital Bond Order and Lewis Formal Charge (V - N - B/2) instantly.",
    badge: "Chemistry",
    category: "Calculators",
  },
  {
    id: "inductor-coupling-calculator",
    href: "/tools/inductor-coupling-calculator",
    title: "Inductor Coupling & ½LI² Calc",
    gujaratiHint: "Electrical Engineering mate Mutual Inductance M, Series/Parallel & Energy gano",
    description:
      "Compute Mutual Inductance M = k√(L1·L2), Series/Parallel coupled inductance, and stored energy.",
    badge: "Engineering",
    category: "Calculators",
  },
  {
    id: "cpu-scheduling-calculator",
    href: "/tools/cpu-scheduling-calculator",
    title: "OS CPU Scheduling (FCFS/SJF)",
    gujaratiHint: "Operating Systems mate Gantt Chart, TAT & Waiting Time gano",
    description:
      "Generate Gantt charts and calculate Completion, Turnaround, and Waiting Times for FCFS & SJF.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "page-replacement-calculator",
    href: "/tools/page-replacement-calculator",
    title: "OS Page Replacement (FIFO/LRU)",
    gujaratiHint: "OS Memory Management mate Page Faults, Hits & Hit Ratio gano",
    description:
      "Simulate FIFO and LRU Page Replacement step-by-step to count Page Faults and Hit Ratio.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "network-delay-calculator",
    href: "/tools/network-delay-calculator",
    title: "Network Delay & BDP Calc",
    gujaratiHint: "CN/GATE mate Transmission Delay (L/R), Propagation (d/s) & BDP gano",
    description:
      "Calculate Packet Transmission Delay, Propagation Delay, and Bandwidth-Delay Product.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "binomial-probability-calculator",
    href: "/tools/binomial-probability-calculator",
    title: "Binomial Probability P(X = k)",
    gujaratiHint: "Class 12/JEE Maths mate Binomial P(X=k), Cumulative P(X≤k), Mean & SD gano",
    description:
      "Compute exact & cumulative Binomial probabilities along with Mean (np) and Variance.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "numerical-integration-calculator",
    href: "/tools/numerical-integration-calculator",
    title: "Trapezoidal & Simpson's 1/3",
    gujaratiHint: "Engineering Maths mate Numerical Integration Trapezoidal & Simpson 1/3 rule gano",
    description:
      "Approximate definite integrals from tabulated ordinates using Trapezoidal & Simpson's 1/3 rules.",
    badge: "Engineering",
    category: "Calculators",
  },
  {
    id: "working-capital-calculator",
    href: "/tools/working-capital-calculator",
    title: "Working Capital & CCC Calc",
    gujaratiHint: "B.Com/BBA/CA mate Net Working Capital, Current Ratio & Cash Conversion Cycle",
    description:
      "Calculate Net Working Capital, Current & Quick Ratios, and Cash Conversion Cycle (DIO+DSO-DPO).",
    badge: "Finance",
    category: "Calculators",
  },
  {
    id: "income-tax-estimator",
    href: "/tools/income-tax-estimator",
    title: "New-Regime Income Tax Estimator",
    gujaratiHint: "Commerce/CA students mate FY 2025-26 New Regime slab tax, 87A & 4% Cess",
    description:
      "Estimate Indian New-Regime Income Tax with ₹75,000 Standard Deduction, 87A Rebate & 4% Cess.",
    badge: "Finance",
    category: "Calculators",
  },
  {
    id: "topic-confidence-tracker",
    href: "/tools/topic-confidence-tracker",
    title: "Topic Confidence Matrix",
    gujaratiHint: "Syllabus chapters ne Weak / Medium / Strong tag kari revision priority nakki karo",
    description:
      "Track chapter-wise syllabus confidence (Weak, Medium, Strong) offline in your browser.",
    badge: "Study",
    category: "PDF & Docs",
  },
  {
    id: "disk-scheduling-calculator",
    href: "/tools/disk-scheduling-calculator",
    title: "OS Disk Scheduling (FCFS/SSTF/SCAN)",
    gujaratiHint: "Operating Systems mate Disk Head Movement ane Seek Sequence gano",
    description:
      "Calculate Total Head Movement and Seek Sequence for FCFS, SSTF, and SCAN Disk Scheduling.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "bankers-algorithm-checker",
    href: "/tools/bankers-algorithm-checker",
    title: "Banker's Algorithm Safety Checker",
    gujaratiHint: "OS Deadlock Avoidance mate Need Matrix ane Safe Sequence check karo",
    description:
      "Compute Need Matrix and find a Safe Sequence using Banker's Algorithm for Deadlock Safety.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "gray-bcd-converter",
    href: "/tools/gray-bcd-converter",
    title: "Gray Code, BCD & Excess-3",
    gujaratiHint: "DLD & COA mate Binary, Gray Code, 8421 BCD & Excess-3 conversion",
    description:
      "Convert decimal integers to Binary, Reflected Gray Code, 8421 BCD, and Excess-3.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "chmod-cron-helper",
    href: "/tools/chmod-cron-helper",
    title: "Unix Chmod & Cron Helper",
    gujaratiHint: "Linux lab mate chmod 755 / rwxr-xr-x permissions & Cron expression banavo",
    description:
      "Calculate Linux chmod octal/symbolic permissions and build 5-field Cron schedules.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "projectile-motion-calculator",
    href: "/tools/projectile-motion-calculator",
    title: "Projectile Motion Calculator",
    gujaratiHint: "JEE/NEET Kinematics mate Range R, Max Height H & Time of Flight T gano",
    description:
      "Compute Horizontal Range, Maximum Height, and Time of Flight from speed u and angle θ.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "calorimetry-conduction-calculator",
    href: "/tools/calorimetry-conduction-calculator",
    title: "Calorimetry & Conduction Calc",
    gujaratiHint: "Heat & Thermodynamics mate Mixing Temp (Q=mcΔT) & Conduction kAΔT/L gano",
    description:
      "Calculate Calorimetry equilibrium temperature and steady-state thermal conduction rate.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "punnett-square-simulator",
    href: "/tools/punnett-square-simulator",
    title: "Punnett Square Simulator",
    gujaratiHint: "NEET Biology Genetics mate Monohybrid Cross (1:2:1 & 3:1 ratios) gano",
    description:
      "Generate monohybrid Punnett Square grids along with genotype and phenotype ratios.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "dna-primer-tm-calculator",
    href: "/tools/dna-primer-tm-calculator",
    title: "DNA Primer Tm & GC% Calc",
    gujaratiHint: "Biotech/Biology mate DNA sequence parthi GC% ane Annealing Temp Tm gano",
    description:
      "Compute oligonucleotide length, GC%, and Melting Temperature (Tm) from a DNA sequence.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "linear-regression-calculator",
    href: "/tools/linear-regression-calculator",
    title: "Linear Regression & Pearson r",
    gujaratiHint: "Statistics & Lab practicals mate Best-Fit Line y=mx+c, r & R² gano",
    description:
      "Compute Least-Squares regression line y = mx + c, Pearson correlation r, and R².",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "poisson-distribution-calculator",
    href: "/tools/poisson-distribution-calculator",
    title: "Poisson Distribution P(X = k)",
    gujaratiHint: "Probability & Stats mate Poisson P(X=k), Cumulative & Std Dev gano",
    description:
      "Calculate exact and cumulative Poisson probabilities along with Mean and SD.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "normal-distribution-calculator",
    href: "/tools/normal-distribution-calculator",
    title: "Normal Distribution & Z-Area",
    gujaratiHint: "Z-Table vagar Normal Curve Area P(Z ≤ z) ane Two-Tailed probability gano",
    description:
      "Compute Z-score, Standard Normal CDF Area P(Z ≤ z), and Upper/Two-Tail probabilities.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "root-finding-calculator",
    href: "/tools/root-finding-calculator",
    title: "Bisection & Newton-Raphson",
    gujaratiHint: "Engineering Maths mate Numerical Root Finding step-by-step iterations",
    description:
      "Solve cubic/quadratic equations step-by-step using Bisection and Newton-Raphson methods.",
    badge: "Engineering",
    category: "Calculators",
  },
  {
    id: "eoq-inventory-calculator",
    href: "/tools/eoq-inventory-calculator",
    title: "EOQ & Reorder Level Calc",
    gujaratiHint: "Cost Accounting/CA mate Economic Order Quantity √(2DS/H) & ROL gano",
    description:
      "Calculate Economic Order Quantity (EOQ), Ordering/Holding Costs, and Reorder Level.",
    badge: "Finance",
    category: "Calculators",
  },
  {
    id: "ear-compound-calculator",
    href: "/tools/ear-compound-calculator",
    title: "Nominal vs Effective Rate (EAR)",
    gujaratiHint: "Finance mate Monthly, Quarterly & Continuous Compounding EAR compare karo",
    description:
      "Compare Nominal Interest Rate vs Effective Annual Rate (EAR) across compounding frequencies.",
    badge: "Finance",
    category: "Calculators",
  },
  {
    id: "bond-ytm-calculator",
    href: "/tools/bond-ytm-calculator",
    title: "Bond Yield (Approx YTM) Calc",
    gujaratiHint: "BBA/MBA Finance mate Bond Current Yield & Yield to Maturity (YTM) gano",
    description:
      "Compute Annual Coupon, Current Yield, and Approximate Yield to Maturity (YTM) for bonds.",
    badge: "Finance",
    category: "Calculators",
  },
  {
    id: "mock-mistake-analyzer",
    href: "/tools/mock-mistake-analyzer",
    title: "Mock Test Mistake Analyzer",
    gujaratiHint: "Mock test ma Silly, Conceptual ke Formula mistakes thi kapayela marks track karo",
    description:
      "Categorize lost mock-test marks into Silly, Conceptual, Formula, or Time errors locally.",
    badge: "Study",
    category: "PDF & Docs",
  },
  {
    id: "multi-sem-gpa-forecaster",
    href: "/tools/multi-sem-gpa-forecaster",
    title: "Multi-Sem GPA & Credit Planner",
    gujaratiHint: "Baki rahela credits ma ketlo SGPA laavo to Target CGPA pohnchay te gano",
    description:
      "Calculate the credit-weighted average SGPA needed in remaining semesters to hit your goal.",
    badge: "Study",
    category: "Calculators",
  },
  {
    id: "si-prefix-dimension-checker",
    href: "/tools/si-prefix-dimension-checker",
    title: "SI Prefix & Dimension Checker",
    gujaratiHint: "Micro, Nano, Pico conversion ane Physics SI Dimensional Formulas check karo",
    description:
      "Convert between SI metric prefixes (Tera to Femto) and verify Physics SI dimensions.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "dbms-closure-finder",
    href: "/tools/dbms-closure-finder",
    title: "DBMS Attribute Closure (X⁺)",
    gujaratiHint: "DBMS & GATE mate Functional Dependencies parthi Attribute Closure & Superkey gano",
    description:
      "Compute Attribute Closure X⁺ from Functional Dependencies and check Superkey status.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "cache-mapping-calculator",
    href: "/tools/cache-mapping-calculator",
    title: "Cache Memory Mapping Bits",
    gujaratiHint: "COA/GATE mate Direct & Set-Associative Cache na Tag, Index & Offset bits gano",
    description:
      "Calculate Tag, Index, and Block Offset bits for Direct-Mapped and Set-Associative caches.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "crc-frame-calculator",
    href: "/tools/crc-frame-calculator",
    title: "CRC Frame & Remainder Calc",
    gujaratiHint: "Computer Networks lab mate Modulo-2 division thi CRC Remainder & Frame gano",
    description:
      "Compute CRC Remainder and Transmitted Binary Frame using Modulo-2 polynomial division.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "bigo-tle-estimator",
    href: "/tools/bigo-tle-estimator",
    title: "CP Big-O TLE Estimator",
    gujaratiHint: "DSA/CP mate input N parthi 1-sec TLE (10^8 ops) pass thase ke nahi te check karo",
    description:
      "Estimate operation counts across Big-O complexities against a 1-second TLE limit.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "x86-address-calculator",
    href: "/tools/x86-address-calculator",
    title: "8086 Physical Address Calc",
    gujaratiHint: "Microprocessor lab mate 16-bit Segment:Offset mathi 20-bit Physical Address gano",
    description:
      "Calculate 20-bit Physical Memory Address (Segment × 10H + Offset) for 8086.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "rlc-resonance-calculator",
    href: "/tools/rlc-resonance-calculator",
    title: "RLC Resonance & Q-Factor",
    gujaratiHint: "Electrical Engineering mate Resonant Frequency f0, Bandwidth & Q-Factor gano",
    description:
      "Compute Resonant Frequency, Quality Factor, Bandwidth, and Half-Power Frequencies for RLC.",
    badge: "Engineering",
    category: "Calculators",
  },
  {
    id: "three-phase-power-calculator",
    href: "/tools/three-phase-power-calculator",
    title: "3-Phase Power & Star-Delta",
    gujaratiHint: "EEE mate 3-Phase kW/kVA/kVAR ane Balanced Star-Delta resistor conversion",
    description:
      "Calculate Three-Phase Active, Reactive & Apparent Power plus Star-Delta conversion.",
    badge: "Engineering",
    category: "Calculators",
  },
  {
    id: "beam-bending-calculator",
    href: "/tools/beam-bending-calculator",
    title: "Beam Bending & Shear Force",
    gujaratiHint: "Civil/Mech SOM mate Simply Supported & Cantilever Beam Reactions, Vmax & Mmax",
    description:
      "Compute Support Reactions, Max Shear Force, and Max Bending Moment for standard beams.",
    badge: "Engineering",
    category: "Calculators",
  },
  {
    id: "rydberg-spectrum-calculator",
    href: "/tools/rydberg-spectrum-calculator",
    title: "Hydrogen Spectrum (Rydberg)",
    gujaratiHint: "Atomic Structure mate Lyman/Balmer Wavelength (nm) ane Photon Energy (eV) gano",
    description:
      "Calculate spectral wavelength, wavenumber, and transition energy using the Rydberg formula.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "nernst-equation-calculator",
    href: "/tools/nernst-equation-calculator",
    title: "Nernst Equation (E_cell) Calc",
    gujaratiHint: "Electrochemistry mate 298K par Non-Standard Cell Potential E_cell & ΔG gano",
    description:
      "Compute Non-Standard Cell Potential E_cell and Gibbs Free Energy ΔG at 298 K.",
    badge: "Chemistry",
    category: "Calculators",
  },
  {
    id: "lens-maker-calculator",
    href: "/tools/lens-maker-calculator",
    title: "Lens Maker's Formula & Power",
    gujaratiHint: "Ray Optics mate Focal Length f ane Dioptre Power P = 100/f gano",
    description:
      "Calculate Focal Length and Optical Power in Dioptres using Lens Maker's Formula.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "enzyme-kinetics-calculator",
    href: "/tools/enzyme-kinetics-calculator",
    title: "Enzyme Kinetics (Vmax / Km)",
    gujaratiHint: "Biochemistry/Biotech mate Michaelis-Menten velocity & Lineweaver-Burk intercepts",
    description:
      "Compute Michaelis-Menten reaction velocity and Lineweaver-Burk intercepts.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "eigenvalue-matrix-calculator",
    href: "/tools/eigenvalue-matrix-calculator",
    title: "2×2 Matrix Eigenvalues Calc",
    gujaratiHint: "Linear Algebra mate Trace, Determinant, Characteristic Eq & Eigenvalues λ1, λ2",
    description:
      "Compute Trace, Determinant, Characteristic Equation, and Eigenvalues of a 2×2 matrix.",
    badge: "Engineering",
    category: "Calculators",
  },
  {
    id: "de-moivre-roots-calculator",
    href: "/tools/de-moivre-roots-calculator",
    title: "De Moivre's Complex Roots",
    gujaratiHint: "Engineering Maths mate Polar Form (r∠θ), z^n ane badha n-th complex roots gano",
    description:
      "Convert complex numbers to Polar Form, compute zⁿ, and list all n-th complex roots.",
    badge: "Engineering",
    category: "Calculators",
  },
  {
    id: "taylor-series-calculator",
    href: "/tools/taylor-series-calculator",
    title: "Taylor & Maclaurin Error Calc",
    gujaratiHint: "Calculus mate e^x, sin(x), cos(x), ln(1+x) nu N-term approximation & error gano",
    description:
      "Compare N-term Maclaurin polynomial approximations against exact function values.",
    badge: "Engineering",
    category: "Calculators",
  },
  {
    id: "annuity-pv-fv-calculator",
    href: "/tools/annuity-pv-fv-calculator",
    title: "Annuity PV & FV Calculator",
    gujaratiHint: "Finance/BBA mate Ordinary Annuity vs Annuity Due Present & Future Value gano",
    description:
      "Calculate Present Value and Future Value for Ordinary Annuities and Annuities Due.",
    badge: "Finance",
    category: "Calculators",
  },
  {
    id: "cost-sheet-builder",
    href: "/tools/cost-sheet-builder",
    title: "Cost Sheet & COGS Builder",
    gujaratiHint: "B.Com/CA Costing mate Prime Cost, Works Cost, COGS & Selling Price gano",
    description:
      "Build a Cost Accounting statement from Prime Cost to Works Cost, COGS, and Sales.",
    badge: "Finance",
    category: "Calculators",
  },
  {
    id: "market-surplus-calculator",
    href: "/tools/market-surplus-calculator",
    title: "Equilibrium & Surplus Calc",
    gujaratiHint: "Microeconomics mate Demand/Supply Equilibrium (P*, Q*) & Consumer Surplus gano",
    description:
      "Find Market Equilibrium, Consumer Surplus, and Producer Surplus from linear curves.",
    badge: "Finance",
    category: "Calculators",
  },
  {
    id: "weekly-study-goal-tracker",
    href: "/tools/weekly-study-goal-tracker",
    title: "Weekly Study Goal Tracker",
    gujaratiHint: "Subject-wise weekly study hours target set kari offline progress track karo",
    description:
      "Set weekly study hour targets per subject and log completed hours offline.",
    badge: "Study",
    category: "PDF & Docs",
  },
  {
    id: "attempt-accuracy-simulator",
    href: "/tools/attempt-accuracy-simulator",
    title: "Attempt vs Accuracy Simulator",
    gujaratiHint: "Negative marking exam ma Attempt % ane Accuracy % parthi expected score gano",
    description:
      "Simulate expected exam scores under negative marking across Attempt and Accuracy rates.",
    badge: "Study",
    category: "Calculators",
  },
  {
    id: "confusion-matrix-calculator",
    href: "/tools/confusion-matrix-calculator",
    title: "ML Confusion Matrix & F1-Score",
    gujaratiHint: "AI/ML mate TP, FP, FN, TN parthi Accuracy, Precision, Recall & F1-Score gano",
    description:
      "Compute Accuracy, Precision, Recall, Specificity, and F1-Score from a confusion matrix.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "shannon-entropy-calculator",
    href: "/tools/shannon-entropy-calculator",
    title: "Shannon Entropy H(X) Calc",
    gujaratiHint: "Information Theory/CN mate Entropy H(X) bits/symbol & Source Efficiency gano",
    description:
      "Calculate Information Theory Shannon Entropy H(X) = -Σ p_i log2(p_i) and efficiency.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "ipv4-class-checker",
    href: "/tools/ipv4-class-checker",
    title: "IPv4 Class & Binary Checker",
    gujaratiHint: "Networking mate IPv4 Class (A-E), Private RFC1918 & 32-bit Binary format check karo",
    description:
      "Identify IPv4 Address Class, Private vs Public scope, default mask, and 32-bit binary.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "postfix-stack-evaluator",
    href: "/tools/postfix-stack-evaluator",
    title: "DSA Postfix Stack Evaluator",
    gujaratiHint: "DSA Stack exam mate Postfix (RPN) expression step-by-step trace sathe solve karo",
    description:
      "Evaluate Reverse Polish Notation (Postfix) expressions step-by-step with a Stack log.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "control-system-damping",
    href: "/tools/control-system-damping",
    title: "Control Systems Damping & %Mp",
    gujaratiHint: "Control Systems mate ζ & ωn parthi % Overshoot, Peak Time Tp & Settling Time Ts",
    description:
      "Calculate 2nd-order % Overshoot, Peak Time, Settling Time, and damping regime.",
    badge: "Engineering",
    category: "Calculators",
  },
  {
    id: "concrete-mix-estimator",
    href: "/tools/concrete-mix-estimator",
    title: "Concrete Mix (M15/M20/M25)",
    gujaratiHint: "Civil Engineering mate Wet volume parthi Cement bags, Sand & Aggregate quantity",
    description:
      "Estimate Dry Volume (1.54×), Cement Bags, Sand, and Aggregate for M15/M20/M25 mixes.",
    badge: "Engineering",
    category: "Calculators",
  },
  {
    id: "dew-point-calculator",
    href: "/tools/dew-point-calculator",
    title: "Dew Point & Vapor Pressure",
    gujaratiHint: "HVAC/Thermo mate Temp & Humidity % parthi Dew Point °C & Vapor Pressure gano",
    description:
      "Calculate Dew Point Temperature and Saturation/Actual Vapor Pressure via Magnus formula.",
    badge: "Engineering",
    category: "Calculators",
  },
  {
    id: "pump-power-calculator",
    href: "/tools/pump-power-calculator",
    title: "Hydraulic Pump Power & Head",
    gujaratiHint: "Fluid Mechanics mate Flow Q, Head H & η parthi Hydraulic & Shaft Power (kW/HP)",
    description:
      "Compute Hydraulic Power (ρgQH) and Shaft Power in kW and HP from flow rate and head.",
    badge: "Engineering",
    category: "Calculators",
  },
  {
    id: "molarity-molality-converter",
    href: "/tools/molarity-molality-converter",
    title: "Molarity, Molality & Normality",
    gujaratiHint: "Chemistry Solutions mate Mass % w/w & Density parthi M, m & N convert karo",
    description:
      "Convert Mass Percentage (% w/w) and Density into Molarity, Molality, and Normality.",
    badge: "Chemistry",
    category: "Calculators",
  },
  {
    id: "vant-hoff-osmotic-calculator",
    href: "/tools/vant-hoff-osmotic-calculator",
    title: "Van 't Hoff & Osmotic Pressure",
    gujaratiHint: "Solutions Chemistry mate Van 't Hoff factor i & Osmotic Pressure π = iMRT gano",
    description:
      "Calculate Van 't Hoff factor i and Osmotic Pressure π = iMRT for electrolytes.",
    badge: "Chemistry",
    category: "Calculators",
  },
  {
    id: "braggs-law-calculator",
    href: "/tools/braggs-law-calculator",
    title: "Bragg's Law (2d sinθ = nλ)",
    gujaratiHint: "Solid State Physics mate X-ray Diffraction Angle θ, 2θ & Max Order n_max gano",
    description:
      "Calculate Bragg Diffraction Angle θ and maximum observable diffraction order.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "student-bmr-protein-calculator",
    href: "/tools/student-bmr-protein-calculator",
    title: "Student BMR, Calorie & Protein",
    gujaratiHint: "Hostel/College students mate BMI, Daily Calories (TDEE) & Protein intake target",
    description:
      "Calculate BMI, Mifflin-St Jeor BMR, maintenance calories, and daily protein range.",
    badge: "Study",
    category: "Calculators",
  },
  {
    id: "matrix-3x3-determinant",
    href: "/tools/matrix-3x3-determinant",
    title: "3×3 Matrix Determinant & Trace",
    gujaratiHint: "Linear Algebra/JEE mate 3×3 Matrix no Determinant |A|, Trace & Invertibility",
    description:
      "Compute Determinant, Trace, and Invertibility status for any 3×3 matrix.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "vector-cross-area-calculator",
    href: "/tools/vector-cross-area-calculator",
    title: "Vector Cross Product & Area",
    gujaratiHint: "3D Vectors mate a × b, Triangle Area (½|a×b|) & Parallelogram Area gano",
    description:
      "Compute 3D Vector Cross Product, Triangle & Parallelogram Area, and Dot Product.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "partial-fractions-calculator",
    href: "/tools/partial-fractions-calculator",
    title: "Partial Fractions Decomposer",
    gujaratiHint: "Integration/Laplace mate (px+q)/[(x-a)(x-b)] nu A/(x-a) + B/(x-b) ma split karo",
    description:
      "Decompose 2-linear-factor rational functions into A/(x−a) + B/(x−b) instantly.",
    badge: "Engineering",
    category: "Calculators",
  },
  {
    id: "payback-arr-calculator",
    href: "/tools/payback-arr-calculator",
    title: "Payback Period & ARR Calc",
    gujaratiHint: "Capital Budgeting/BBA/CA mate Project Payback Period (yrs) ane ARR % gano",
    description:
      "Calculate fractional Payback Period and Accounting Rate of Return (ARR %) from cash flows.",
    badge: "Finance",
    category: "Calculators",
  },
  {
    id: "markup-margin-discount-calc",
    href: "/tools/markup-margin-discount-calc",
    title: "Markup vs Margin & Discount",
    gujaratiHint: "Business Maths mate Successive Trade Discount (10%+5%) & Markup vs Margin % gano",
    description:
      "Compute net price after chained discounts and convert between Cost Markup % and Margin %.",
    badge: "Finance",
    category: "Calculators",
  },
  {
    id: "step-up-sip-calculator",
    href: "/tools/step-up-sip-calculator",
    title: "Step-Up SIP Wealth Projector",
    gujaratiHint: "Annual % increment sathe Step-Up SIP Final Corpus & Wealth Gain project karo",
    description:
      "Project long-term mutual fund corpus with an Annual SIP Step-Up (%).",
    badge: "Finance",
    category: "Calculators",
  },
  {
    id: "playback-speed-calculator",
    href: "/tools/playback-speed-calculator",
    title: "Lecture Playback Speed Saver",
    gujaratiHint: "Recorded lecture 1.25×, 1.5×, 1.75×, 2× speed par ketla time ma puro thase te gano",
    description:
      "Calculate exact watch duration and minutes saved at 1.25× to 2× playback speeds.",
    badge: "Study",
    category: "Calculators",
  },
  {
    id: "assignment-deadline-tracker",
    href: "/tools/assignment-deadline-tracker",
    title: "Assignment Deadline Tracker",
    gujaratiHint: "College assignments ane lab submissions na Days-Left / Overdue countdown offline",
    description:
      "Track college assignments and practical submissions offline with live countdown badges.",
    badge: "Study",
    category: "PDF & Docs",
  },
  {
    id: "sql-join-visualizer",
    href: "/tools/sql-join-visualizer",
    title: "SQL Join Visualizer",
    gujaratiHint: "DBMS mate INNER, LEFT, RIGHT ane FULL OUTER Join nu live table output dekho",
    description:
      "Interactive SQL JOIN visualizer showing matching rows, NULL padding, and SQL queries.",
    badge: "Coding",
    category: "PDF & Docs",
  },
  {
    id: "jwt-decoder-checker",
    href: "/tools/jwt-decoder-checker",
    title: "Offline JWT Token Decoder",
    gujaratiHint: "Web Dev projects mate browser ma j JWT Header, Payload & expiry check karo",
    description:
      "Decode JWT Header and Payload locally in your browser and verify exp timestamps.",
    badge: "Coding",
    category: "PDF & Docs",
  },
  {
    id: "hamming-code-calculator",
    href: "/tools/hamming-code-calculator",
    title: "Hamming (7,4) Error-Corrector",
    gujaratiHint: "DLD & CN mate 4-bit data parthi 7-bit Hamming Code & single-bit error locator",
    description:
      "Encode 4 data bits into a 7-bit Hamming (7,4) codeword and locate single-bit errors.",
    badge: "Coding",
    category: "Calculators",
  },
  {
    id: "uuid-dummy-json-generator",
    href: "/tools/uuid-dummy-json-generator",
    title: "UUID v4 & Dummy JSON Gen",
    gujaratiHint: "Coding/API projects mate bulk UUID v4 ane placeholder JSON mock data banavo",
    description:
      "Generate bulk RFC 4122 UUID v4 identifiers and clean placeholder JSON mock arrays.",
    badge: "Coding",
    category: "PDF & Docs",
  },
  {
    id: "decibel-cutoff-calculator",
    href: "/tools/decibel-cutoff-calculator",
    title: "Decibel (dB) & RC Cutoff Calc",
    gujaratiHint: "ECE/Bode Plot mate Voltage/Power dB Gain ane RC Cutoff Frequency fc gano",
    description:
      "Convert Voltage/Power ratios to dB and compute RC filter −3 dB cutoff frequency.",
    badge: "Engineering",
    category: "Calculators",
  },
  {
    id: "gear-ratio-torque-calculator",
    href: "/tools/gear-ratio-torque-calculator",
    title: "Gear Ratio, RPM & Torque",
    gujaratiHint: "Mechanical/Robotics mate Z2/Z1 Gear Ratio, Output RPM & Torque gano",
    description:
      "Calculate Gear Ratio, Output Speed (RPM), and Output Torque from gear teeth & efficiency.",
    badge: "Engineering",
    category: "Calculators",
  },
  {
    id: "surveying-rl-level-calculator",
    href: "/tools/surveying-rl-level-calculator",
    title: "Surveying HI & RL Level Calc",
    gujaratiHint: "Civil Surveying lab mate Height of Instrument (HI) & Reduced Levels (RL) gano",
    description:
      "Compute Height of Instrument (HI = BM + BS) and Reduced Levels (RL) with arithmetic check.",
    badge: "Engineering",
    category: "Calculators",
  },
  {
    id: "compton-scattering-calculator",
    href: "/tools/compton-scattering-calculator",
    title: "Compton Scattering (Δλ) Calc",
    gujaratiHint: "Modern Physics mate Photon Scattering Wavelength Shift Δλ & Recoil KE gano",
    description:
      "Calculate Compton Wavelength Shift Δλ, scattered wavelength λ', and recoil electron energy.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "isoelectric-point-calculator",
    href: "/tools/isoelectric-point-calculator",
    title: "Amino Acid Isoelectric Point (pI)",
    gujaratiHint: "Biochemistry/NEET mate pKa1 & pKa2 parthi pI ane solution pH par charge jano",
    description:
      "Calculate Isoelectric Point pI and predict net ionic charge at any solution pH.",
    badge: "Chemistry",
    category: "Calculators",
  },
  {
    id: "faraday-emf-calculator",
    href: "/tools/faraday-emf-calculator",
    title: "Faraday Induction (EMF) Calc",
    gujaratiHint: "EMI Physics mate Turns N, Flux ΔΦ parthi Induced EMF, Current & Charge Flown",
    description:
      "Compute Induced EMF (N·ΔΦ/Δt), Induced Current, and Total Charge Flown (N·ΔΦ/R).",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "geometry-3d-direction-cosines",
    href: "/tools/geometry-3d-direction-cosines",
    title: "3D Distance & Direction Cosines",
    gujaratiHint: "Class 12/JEE 3D Geometry mate Distance, Section Formula & Direction Cosines (l,m,n)",
    description:
      "Compute 3D Euclidean Distance, Midpoint, Section Point, and Direction Cosines (l, m, n).",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "word-anagram-circular-perm",
    href: "/tools/word-anagram-circular-perm",
    title: "Word Anagram & Circular Perm",
    gujaratiHint: "Combinatorics mate repeat letters (MISSISSIPPI) & circular (n-1)! arrangements",
    description:
      "Count distinct permutations with repeated letters and circular table/necklace arrangements.",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "prime-totient-calculator",
    href: "/tools/prime-totient-calculator",
    title: "Prime Factors & Totient φ(n)",
    gujaratiHint: "Discrete Maths mate Prime Factorization, Divisors τ(n) & Euler Totient φ(n) gano",
    description:
      "Factorize integers into prime powers and compute Divisor Count τ(n) and Euler Totient φ(n).",
    badge: "Science",
    category: "Calculators",
  },
  {
    id: "inflation-real-return-calculator",
    href: "/tools/inflation-real-return-calculator",
    title: "Real Return & Inflation Calc",
    gujaratiHint: "Economics/Finance mate Fisher Equation Real Return % & Purchasing Power gano",
    description:
      "Calculate inflation-adjusted Real Return using Fisher's Equation and future purchasing power.",
    badge: "Finance",
    category: "Calculators",
  },
  {
    id: "si-ci-rule72-calculator",
    href: "/tools/si-ci-rule72-calculator",
    title: "SI vs CI & Rule of 72 Calc",
    gujaratiHint: "Aptitude/Commerce mate Simple vs Compound Interest & Doubling Time (Rule of 72)",
    description:
      "Compare Simple vs Compound Interest gains and compute exact vs Rule of 72 doubling years.",
    badge: "Finance",
    category: "Calculators",
  },
  {
    id: "composite-breakeven-calculator",
    href: "/tools/composite-breakeven-calculator",
    title: "Composite Multi-Product BEP",
    gujaratiHint: "Costing/MBA mate 2-product Sales Mix parthi Weighted Contribution & Composite BEP",
    description:
      "Compute Weighted Contribution Margin and Composite Break-Even Units for a 2-product mix.",
    badge: "Finance",
    category: "Calculators",
  },
  {
    id: "essay-word-budget-planner",
    href: "/tools/essay-word-budget-planner",
    title: "Essay Word-Budget Planner",
    gujaratiHint: "UPSC/University essays mate Intro, Body Paragraphs & Conclusion word split",
    description:
      "Split target essay word counts cleanly across Introduction, Body Paragraphs, and Conclusion.",
    badge: "Study",
    category: "PDF & Docs",
  },
  {
    id: "presentation-time-splitter",
    href: "/tools/presentation-time-splitter",
    title: "Group Presentation Time-Split",
    gujaratiHint: "College seminar/viva mate per-member speaking time ane Q&A buffer set karo",
    description:
      "Divide presentation slot minutes fairly among team members with a built-in Q&A buffer.",
    badge: "Study",
    category: "Calculators",
  },
  {
    id: "gold-jewellery-bill-calculator",
    href: "/tools/gold-jewellery-bill-calculator",
    title: "Gold Jewellery Bill Calculator",
    gujaratiHint: "22K/24K aajno gold rate, making charge, 3% GST ane old gold exchange sathe bill andaj",
    description:
      "Estimate gold jewellery bills with 22K/24K/18K rates, making charges (% or ₹), 3% GST, and old gold exchange.",
    badge: "Finance",
    category: "Calculators",
  },
];
