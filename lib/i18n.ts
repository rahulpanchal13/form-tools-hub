export type Lang = "en" | "gu" | "hi";

export const LANG_LABELS: Record<Lang, string> = {
  en: "EN",
  gu: "ગુજ",
  hi: "हिं",
};

export interface Translations {
  brandSub: string;
  privacyBadge: string;
  navAllTools: string;
  navPhotoSign: string;
  navKbCompressor: string;
  navPdfMerger: string;
  navAgeCalc: string;
  navPresets: string;
  heroBadge: string;
  heroTitle: string;
  heroDesc: string;
  quickPresets: string;
  viewAllPresets: string;
  allToolsTitle: string;
  allToolsSub: string;
  openTool: string;
  trust1Title: string;
  trust1Desc: string;
  trust2Title: string;
  trust2Desc: string;
  trust3Title: string;
  trust3Desc: string;
  sizeChartTitle: string;
  sizeChartSub: string;
  resizeNow: string;
  footerDesc: string;
  footerPopular: string;
  footerPresets: string;
  step1Title: string;
  step2Title: string;
  step3Title: string;
  uploadLabel: string;
  processBtn: string;
  processingBtn: string;
  downloadJpg: string;
  faqHeading: string;
  relatedHeading: string;
  shareWhatsApp: string;
  pinnedToolsTitle: string;
  homeGuideTitle: string;
  homeGuideSteps: string[];
  homeFaqs: { question: string; answer: string }[];
  tools: Record<string, { title: string; hint: string; desc: string }>;
}

export const TRANSLATIONS: Record<Lang, Translations> = {
  en: {
    brandSub: "Student, Exam & Utility Tools",
    privacyBadge: "100% Private (No Upload)",
    navAllTools: "All Tools",
    navPhotoSign: "Photo & Sign",
    navKbCompressor: "KB Compressor",
    navPdfMerger: "PDF Merger",
    navAgeCalc: "Age Calc",
    navPresets: "Exam Presets",
    heroBadge: "100% Free • Zero Login • Files Never Leave Your Device",
    heroTitle: "AbhyasTools — Student, College & Exam Tools in One Click",
    heroDesc:
      "All-in-one browser tools for College Students, Engineering, JEE/NEET, Commerce & Sarkari Exams (OJAS, SSC, UPSC). Resize Photo/Sign, merge PDFs, compute SGPA, Physics/Maths, Tax & Gold Jewellery Bills.",
    quickPresets: "Quick Exam Presets:",
    viewAllPresets: "View All Presets →",
    allToolsTitle: "All Student & Exam Tools",
    allToolsSub: "Fast, mobile-friendly calculators, PDF utilities & form tools running 100% privately in your browser.",
    openTool: "Open Tool",
    trust1Title: "100% Document Privacy",
    trust1Desc:
      "All image & PDF processing runs inside your own browser. We never upload or store your Aadhar, marksheets, or photos.",
    trust2Title: "Exact KB Precision",
    trust2Desc:
      "Smart compression hits strict portal limits like OJAS 15KB or SSC 20–50KB in seconds without blurry output.",
    trust3Title: "Works on Mobile & PC",
    trust3Desc:
      "Installable as an Android/Desktop PWA app. Fill forms smoothly from your phone anytime.",
    sizeChartTitle: "Official Exam Photo & Signature Size Chart (2026)",
    sizeChartSub:
      "Quick reference for pixel dimensions and KB limits required on major Indian exam portals. Click any exam to resize in 1 click.",
    resizeNow: "Resize Now →",
    footerDesc:
      "Free, fast, and 100% browser-based tools for College Students, Engineering, JEE/NEET, Commerce, and Sarkari Exam aspirants (OJAS, SSC, UPSC). Your files never leave your device.",
    footerPopular: "Popular Tools",
    footerPresets: "Exam Presets",
    step1Title: "1. Select Exam Preset (1-Click Auto Size)",
    step2Title: "2. Upload & Adjust Settings",
    step3Title: "3. Output Preview & Download",
    uploadLabel: "Click to upload Photo or Signature",
    processBtn: "Resize & Compress Now",
    processingBtn: "Processing...",
    downloadJpg: "Download JPG",
    faqHeading: "Frequently Asked Questions (FAQ)",
    relatedHeading: "Related Form Tools",
    shareWhatsApp: "Share Tool on WhatsApp",
    pinnedToolsTitle: "Pinned Tools",
    homeGuideTitle: "How to Prepare Documents for Sarkari & Competitive Exam Forms",
    homeGuideSteps: [
      "Choose the required tool above (Photo & Signature Resizer, Exact KB Compressor, Date on Photo, or PDF Merger).",
      "Select your exam preset (e.g. OJAS 15KB, SSC 20-50KB, UPSC, NEET, or PAN) or enter custom dimensions.",
      "Upload your photo, signature, or PDF directly from your phone or PC — nothing is uploaded to any server.",
      "Click Process / Compress and download the ready-to-upload JPG or PDF file instantly.",
    ],
    homeFaqs: [
      {
        question: "How do I resize a photo under 15 KB for Gujarat OJAS & GPSC?",
        answer:
          "Open our OJAS / GPSC Photo Resizer, upload your passport photo, and click Resize & Compress Now. It automatically sets 120×150 px and compresses the JPG under 15 KB.",
      },
      {
        question: "Are my Aadhar card, marksheets, and photos safe on FormSeva Hub?",
        answer:
          "Yes, 100% safe. All image resizing, KB compression, and PDF merging happens locally inside your own browser using HTML5 Canvas and pdf-lib. Your files never leave your device.",
      },
      {
        question: "How do I add Name and Date of Photo (DOP) for SSC forms?",
        answer:
          "Use our Name & Date on Photo (DOP) Maker, upload your photo, type your name and photo date, and download the JPG with a clean white bottom strip.",
      },
      {
        question: "Can I merge multiple marksheet PDFs into one PDF for free?",
        answer:
          "Yes, open the PDF Merger tool, select 2 or more PDF files, arrange their order using the up/down arrows, and click Merge PDFs Now.",
      },
    ],
    tools: {
      "photo-resizer": {
        title: "Exam Photo & Signature Resizer",
        hint: "1-click size for OJAS, SSC, UPSC, NEET, PAN",
        desc: "Resize photo or signature to exact pixel dimensions and target KB (15KB, 20-50KB, 100KB) using official exam presets.",
      },
      "kb-compressor": {
        title: "Exact KB Image Compressor",
        hint: "Reduce photo/document size in exact KB",
        desc: "Compress any JPG, PNG, or WebP image to an exact target size (15KB, 20KB, 50KB, 100KB, 200KB) without losing clarity.",
      },
      "date-on-photo": {
        title: "Name & Date on Photo (DOP)",
        hint: "Add Name & Date of Photo (DOP) strip",
        desc: "Add a clean white strip with your Name and Date of Photo (DOP) as required in SSC, Railway, and state govt exams.",
      },
      "pdf-merger": {
        title: "PDF Merger & Page Reorder",
        hint: "Combine marksheets & certificates into 1 PDF",
        desc: "Combine multiple PDF documents into a single clean PDF file, reorder pages, and download instantly.",
      },
      "jpg-to-pdf": {
        title: "JPG / PNG to PDF Converter",
        hint: "Convert scanned photos into A4 PDF",
        desc: "Convert one or multiple scanned document photos into a crisp A4 or auto-fit PDF ready for portal upload.",
      },
      "age-calculator": {
        title: "Exam Age & Eligibility Calculator",
        hint: "Calculate exact age on cut-off date",
        desc: "Calculate your exact age in Years, Months, and Days as of any exam cut-off date, plus check category age relaxation.",
      },
      "percentage-cgpa": {
        title: "Percentage & CGPA Calculator",
        hint: "Convert CGPA to % & calculate subject total",
        desc: "Convert CGPA/SPI to Percentage (9.5 or 10x scale) and calculate total obtained marks & percentage for form entry.",
      },
      "biodata-maker": {
        title: "Instant Biodata / Resume PDF",
        hint: "Create clean 1-page Job/Sarkari Biodata PDF",
        desc: "Fill a simple form to generate and print/save a clean, professional 1-page Biodata or Resume PDF.",
      },
      "signature-cleaner": {
        title: "Signature Whitener & Cleaner",
        hint: "Make paper signature background pure white (15KB)",
        desc: "Remove grey shadow from phone-clicked signature photos, sharpen ink, and compress to 15KB or 20KB.",
      },
      "photo-sheet": {
        title: "Passport Photo Sheet (4×6 / A4)",
        hint: "Create printable 8 or 20 passport photos sheet",
        desc: "Generate a 300 DPI printable 4×6 (8 photos) or A4 (20 photos) passport photo sheet with cut lines.",
      },
      "pdf-compressor": {
        title: "Exact KB PDF Compressor",
        hint: "Compress PDF marksheets under 100KB / 200KB / 500KB",
        desc: "Reduce large scanned marksheet and certificate PDFs under 100KB, 200KB, or 500KB locally in your browser.",
      },
      "typing-test": {
        title: "English & Gujarati Typing Test",
        hint: "Practice WPM & accuracy for GSSSB & Clerk exams",
        desc: "Take 1-min, 2-min, or 5-min English and Gujarati typing speed tests with live WPM and accuracy tracking.",
      },
      "dv-checklist": {
        title: "Document Verification Checklist",
        hint: "Interactive DV checklist with auto-save & print",
        desc: "Check off 10th, 12th, LC, Caste, NCL, EWS, and Aadhar documents before exam verification.",
      },
      "pdf-splitter": {
        title: "PDF Page Splitter & Remover",
        hint: "Extract specific pages or delete extra pages from PDF",
        desc: "Select only the pages you need or remove unwanted pages from any PDF locally in your browser.",
      },
      "exam-score": {
        title: "Negative Marking & Score Calc",
        hint: "Calculate net score with -0.25 / -0.33 negative marking",
        desc: "Check your net exam score, negative marking deduction, percentage, and accuracy from your answer key.",
      },
      "photo-bg-changer": {
        title: "Photo Background Changer",
        hint: "Change passport photo background to White or Light Blue",
        desc: "Replace plain backgrounds around your portrait photo with Pure White or Studio Light Blue.",
      },
      "pdf-unlocker": {
        title: "e-Aadhaar & PDF Password Remover",
        hint: "Unlock password-protected e-Aadhaar & Digilocker PDFs",
        desc: "Remove password protection from e-Aadhaar and marksheet PDFs locally in your browser.",
      },
      "salary-calculator": {
        title: "Govt Job Salary Calculator",
        hint: "Calculate 7th Pay in-hand salary (DA, HRA, TA, NPS)",
        desc: "Estimate monthly Gross and In-Hand salary for GPSC, SSC, UPSC, Clerk, PSI, and Police posts.",
      },
      "word-counter": {
        title: "Word, Character & Case Counter",
        hint: "Check form character limit & convert text case",
        desc: "Count words, characters, and lines live, check form limits, and convert UPPERCASE / lowercase.",
      },
      "image-converter": {
        title: "Image Format Converter",
        hint: "Convert PNG / WebP images to JPG in 1 click",
        desc: "Convert PNG, WebP, or JPG images into exact JPG, PNG, or WebP format locally in your browser.",
      },
      "digital-signature": {
        title: "Digital Signature Maker",
        hint: "Draw signature on screen & save PNG or 15KB JPG",
        desc: "Draw your digital signature with finger or mouse and download as Transparent PNG or White-BG JPG.",
      },
      "pdf-signer": {
        title: "PDF Signer (Sign PDF)",
        hint: "Place digital signature on any PDF page without printing",
        desc: "Add your signature image onto any PDF page locally in your browser and download the signed PDF.",
      },
      "thumb-declaration": {
        title: "Thumb & Declaration Resizer",
        hint: "IBPS, SBI, NEET Left Thumb (240×240) & Declaration (800×400)",
        desc: "Resize Left Thumb Impression and Hand-Written Declaration to exact exam portal pixels and KB.",
      },
      "qr-generator": {
        title: "QR Code Generator (Link / UPI)",
        hint: "Create static QR codes for Resume, Drive, or UPI",
        desc: "Generate high-resolution QR codes for website links, Drive documents, text, or UPI payments.",
      },
      "camera-photo": {
        title: "Live Camera Passport Photo",
        hint: "Take live photo from camera, crop & resize to 15KB/50KB",
        desc: "Capture a passport photo directly with your camera, crop it, and download exact-KB JPG.",
      },
      "rent-receipt": {
        title: "HRA Rent Receipt PDF",
        hint: "Generate printable HRA Rent Receipt PDF in 1 minute",
        desc: "Fill tenant, landlord, and monthly rent details to print or save a clean HRA Rent Receipt PDF.",
      },
      "study-timer": {
        title: "Exam Countdown & Study Timer",
        hint: "Track exam days left & 25/50-min Pomodoro focus timer",
        desc: "Keep track of upcoming exam dates and boost study focus with a Pomodoro timer.",
      },
      "sgpa-calculator": {
        title: "Semester SGPA to CGPA Calc",
        hint: "Calculate GTU CPI, CGPA & % from Sem 1–8 SGPAs",
        desc: "Calculate credit-weighted Overall CGPA/CPI and university percentage from Sem 1 to Sem 8 SGPAs.",
      },
      "attendance-calculator": {
        title: "75% Attendance Calculator",
        hint: "Find classes needed for 75% or safe bunks left",
        desc: "Check how many classes you must attend to reach 75% attendance or how many lectures you can safely bunk.",
      },
      "target-cgpa-calculator": {
        title: "Target CGPA Predictor",
        hint: "Find SGPA needed in next semesters for your target CGPA",
        desc: "Find the exact SGPA/SPI required in your remaining semesters or credits to hit your target CGPA.",
      },
      "front-page-maker": {
        title: "Assignment Front Page PDF",
        hint: "Clean A4 cover page for assignments & lab practicals",
        desc: "Generate a clean, bordered A4 Assignment, Practical Lab File, or Project Front Page PDF in 1 minute.",
      },
      "self-attest-pdf": {
        title: "Self-Attested & Watermark",
        hint: "Add Self-Attested stamp + date & privacy watermark",
        desc: "Add a Self-Attested + Date stamp and privacy watermark onto your PDF, Aadhar, or marksheet locally.",
      },
      "internal-marks-calculator": {
        title: "Passing & External Marks Calc",
        hint: "Find min External marks needed to pass or get A/B grades",
        desc: "Calculate minimum External exam marks needed to pass or achieve AA/AB/BB grades from your Internal score.",
      },
      "notes-scanner-pdf": {
        title: "Notes Scanner to Clean PDF",
        hint: "Convert notebook/board photos to crisp B&W A4 PDF",
        desc: "Convert photos of handwritten notes or whiteboards into crisp B&W or Magic Color A4 PDFs locally.",
      },
      "timetable-maker": {
        title: "Weekly Timetable PDF Maker",
        hint: "Create & print Mon-Sat college or exam study timetable",
        desc: "Create a clean, editable Monday-to-Saturday class or exam study timetable and save as printable PDF.",
      },
      "citation-generator": {
        title: "APA / MLA / IEEE Citation",
        hint: "1-click APA, MLA & IEEE references for project reports",
        desc: "Generate accurate APA, MLA, and IEEE citations for websites, books, and research papers in 1 click.",
      },
      "pdf-page-numbers": {
        title: "PDF Page Numbers & Rotate",
        hint: "Add Page 1 of N numbers & rotate sideways PDF pages",
        desc: "Add clean page numbers (Page 1 of N) to PDFs and rotate sideways or upside-down pages locally.",
      },
      "education-loan-emi": {
        title: "Education Loan EMI Calc",
        hint: "Estimate monthly EMI & interest for higher study loans",
        desc: "Calculate monthly EMI, total interest, and repayment amount for Indian & abroad education loans.",
      },
      "flashcards": {
        title: "Study Flashcards Deck",
        hint: "Interactive flip Q&A cards for fast exam revision",
        desc: "Create and revise interactive Question & Answer flashcards saved locally in your browser.",
      },
      "hostel-budget": {
        title: "Hostel / PG Budget Tracker",
        hint: "Track mess, rent & daily expenses from pocket money",
        desc: "Track monthly student allowance, mess bills, rent, and books to see your safe daily spend limit.",
      },
      "omr-grader": {
        title: "MCQ OMR Sheet Checker",
        hint: "Practice A/B/C/D OMR bubbles & check negative marking score",
        desc: "Mark A/B/C/D OMR bubbles, enter Answer Key, and calculate exact score with negative marking.",
      },
      "merit-calculator": {
        title: "Board + Entrance Merit Calc",
        hint: "50-50 or 60-40 Board + GUJCET/CET admission merit score",
        desc: "Calculate your combined admission merit percentage from 12th Board and Entrance Exam marks.",
      },
      "pdf-to-text": {
        title: "PDF to Text Extractor",
        hint: "Extract & copy clean text from PDF notes locally",
        desc: "Extract selectable text from PDF notes, syllabus, or e-books and download as .TXT locally.",
      },
      "unit-converter": {
        title: "Science Unit Converter",
        hint: "Convert Length, Mass, Temp, KB/MB/GB, Area & Speed",
        desc: "Instant unit converter for Length, Mass, Temperature, Data Storage, Area, and Speed.",
      },
      "base-converter": {
        title: "Binary / Decimal / Hex Calc",
        hint: "Convert Binary, Octal, Decimal & Hexadecimal live",
        desc: "Convert numbers live between Binary (Base 2), Octal (Base 8), Decimal (Base 10), and Hex (Base 16).",
      },
      "number-to-words": {
        title: "Number to Words (Rupees)",
        hint: "Convert fee challan & cheque amounts to English words",
        desc: "Convert any number into Indian Rupees (Lakhs/Crores) or International English words in 1 click.",
      },
      "text-formatter": {
        title: "PDF Text Cleaner & Case",
        hint: "Fix PDF line breaks & convert Title/UPPER/lower case",
        desc: "Fix broken PDF line breaks, remove extra spaces, and convert text to Title, Sentence, or Upper/Lower case.",
      },
      "equation-solver": {
        title: "Quadratic & Linear Solver",
        hint: "Solve ax²+bx+c=0 roots & (x, y) simultaneous equations",
        desc: "Solve quadratic equations and 2-variable linear equations with discriminant and exact roots.",
      },
      "resume-builder": {
        title: "Student Resume / CV Builder",
        hint: "1-page ATS-friendly fresher resume PDF for placements",
        desc: "Build a clean, single-column ATS-friendly fresher resume PDF for placements and internships.",
      },
      "subject-sgpa-calculator": {
        title: "Subject-Wise SGPA / SPI",
        hint: "Calculate semester SGPA from subject credits & grades",
        desc: "Calculate your exact semester SGPA/SPI from subject credits and letter grades.",
      },
      "study-planner": {
        title: "Syllabus & Revision Tracker",
        hint: "Track Pending, Revised & Mastered exam chapters",
        desc: "Track exam syllabus chapters and revision progress locally in your browser with zero login.",
      },
      "mock-stopwatch": {
        title: "Mock Test Lap Stopwatch",
        hint: "Track seconds per question & average solving speed",
        desc: "Measure per-question solving speed and average time with a clean Lap Stopwatch.",
      },
      "best-of-five": {
        title: "Best of 5 & PCM/PCB Calc",
        hint: "Calculate 10th/12th Best of 5 %, Overall % & PCM/PCB %",
        desc: "Calculate Overall %, Best of 5 Subjects %, and Core PCM/PCB % from 10th or 12th Board marks.",
      },
      "application-tracker": {
        title: "Form & Scholarship Tracker",
        hint: "Save Exam, Scholarship & Internship Application IDs",
        desc: "Track your Exam Forms, Scholarship IDs, and Internship deadlines locally in your browser.",
      },
      "date-difference": {
        title: "Days Between Two Dates",
        hint: "Count exact days, weeks & months between two dates",
        desc: "Find exact Days, Weeks, Months, and Years between any two dates for exam prep or internships.",
      },
      "sip-calculator": {
        title: "Student SIP & Savings Calc",
        hint: "See how monthly pocket-money savings grow over time",
        desc: "Calculate how monthly student savings grow over time with compound returns.",
      },
      "rank-estimator": {
        title: "Percentile to Rank Calc",
        hint: "Estimate expected rank from JEE, GUJCET or CAT percentile",
        desc: "Estimate your expected All-India or State Rank from your exam percentile and total candidates.",
      },
      "statistics-calculator": {
        title: "Mean, Median & Std Dev",
        hint: "Instant Mean, Median, Mode, Variance & Std. Deviation",
        desc: "Calculate Mean, Median, Mode, Variance, and Standard Deviation from any list of numbers.",
      },
      "leave-letter-maker": {
        title: "Leave & Bonafide Letter",
        hint: "Generate Medical Leave, Event Leave & Bonafide letters",
        desc: "Generate formal college/school leave applications and bonafide request letters to copy or print.",
      },
      "scientific-calculator": {
        title: "Scientific Calculator",
        hint: "Sin, Cos, Tan, Log, Ln, √, xʸ with DEG/RAD & History",
        desc: "Online Scientific Calculator with trig, log, powers, factorials, DEG/RAD, and history.",
      },
      "aptitude-calculator": {
        title: "Aptitude Helper (SI/CI/P&L)",
        hint: "Profit/Loss %, SI vs CI & Speed-Distance-Time solver",
        desc: "Solve Profit & Loss %, Simple vs Compound Interest, and Speed-Distance-Time problems.",
      },
      "lcm-hcf-calculator": {
        title: "LCM, HCF & Prime Factors",
        hint: "Instant LCM, HCF/GCD & Prime Factorization for 2+ numbers",
        desc: "Find LCM, HCF (GCD), and Prime Factorization of multiple integers instantly.",
      },
      "matrix-calculator": {
        title: "2×2 & 3×3 Matrix Solver",
        hint: "Calculate Determinant |A|, Transpose Aᵀ & Inverse A⁻¹",
        desc: "Compute Determinant, Transpose, and Inverse of 2×2 and 3×3 matrices instantly.",
      },
      "resistor-ohms-calculator": {
        title: "Resistor & Ohm's Law Calc",
        hint: "4-Band Resistor Color Code & V=I×R Power calculator",
        desc: "Decode 4-band resistor color codes and solve Ohm's Law (V, I, R, P) for labs.",
      },
      "permutation-combination": {
        title: "Permutation & Combination",
        hint: "Calculate nPr, nCr & Factorial (n!) up to n=100",
        desc: "Calculate exact Permutation (nPr), Combination (nCr), and Factorial (n!) up to n=100.",
      },
      "geometry-calculator": {
        title: "2D & 3D Geometry Calc",
        hint: "Area, Perimeter & Volume for Circle, Cylinder, Cone & Sphere",
        desc: "Calculate Area, Perimeter, Surface Area, and Volume for 2D and 3D geometric shapes.",
      },
      "password-generator": {
        title: "Exam Portal Password Gen",
        hint: "Strong passwords for OJAS, SSC, UPSC & NTA portals",
        desc: "Generate strong exam-portal compliant passwords locally using browser crypto randomness.",
      },
      "roman-numerals": {
        title: "Roman Numerals Converter",
        hint: "Convert 1–3999 numbers ↔ Roman Numerals live",
        desc: "Convert whole numbers (1–3999) to Roman Numerals and back to numbers live.",
      },
      "truth-table": {
        title: "Boolean Truth Table Gen",
        hint: "Generate AND, OR, XOR & NOT truth tables for 2–3 vars",
        desc: "Generate 2-variable and 3-variable Boolean truth tables instantly in your browser.",
      },
      "ascii-converter": {
        title: "Text ↔ ASCII & Binary",
        hint: "Convert plain text to ASCII Decimal, Hex & 8-bit Binary",
        desc: "Encode any text string into ASCII Decimal, Hex, and 8-bit Binary bytes locally.",
      },
      "chemistry-calculator": {
        title: "Chemistry Molarity & pH",
        hint: "Solve Molarity, Dilution (M₁V₁=M₂V₂) & pH / pOH",
        desc: "Calculate Molarity, Solution Dilution (M1V1 = M2V2), and pH/pOH for Science labs.",
      },
      "readability-checker": {
        title: "Essay Readability Checker",
        hint: "Check Flesch readability score & repeated words",
        desc: "Check Flesch Reading Ease score, average sentence length, and repeated words locally.",
      },
      "physical-eligibility": {
        title: "Police / Army PST & BMI",
        hint: "Check Height, Weight, Chest & BMI for Police, SSC GD & Army",
        desc: "Check BMI, Height, Weight, and Chest against Police, SSC GD, and Army physical norms.",
      },
      "subnet-calculator": {
        title: "IPv4 Subnet & CIDR Calc",
        hint: "Find Network IP, Broadcast IP, Mask & Usable Host Range",
        desc: "Compute IPv4 Network Address, Broadcast IP, Subnet Mask, and Usable Hosts from CIDR.",
      },
      "json-formatter": {
        title: "JSON Formatter & Validator",
        hint: "Beautify, minify & check JSON syntax locally",
        desc: "Format, minify, and validate JSON syntax locally in your browser with zero server.",
      },
      "expense-splitter": {
        title: "Hostel & Group Split Calc",
        hint: "Split hostel & trip bills with Who Pays Whom settlements",
        desc: "Split hostel, trip, or project expenses equally and calculate exact settlements.",
      },
      "regex-tester": {
        title: "Regex Pattern Tester",
        hint: "Test Regular Expressions live with Email & Phone presets",
        desc: "Test Regular Expressions with live matches and Email/Mobile/Date presets.",
      },
      "markdown-notes": {
        title: "Markdown to PDF & HTML",
        hint: "Live Markdown notes previewer with Print/PDF & Copy HTML",
        desc: "Write Markdown notes with live preview, copy HTML, or save cleanly as A4 PDF.",
      },
      "complex-calculator": {
        title: "Complex Number (a + bi)",
        hint: "Add, multiply, divide (a+bi) & compute Polar Form |z| ∠ θ",
        desc: "Solve complex number arithmetic, Magnitude |z|, and Angle θ in degrees.",
      },
      "timezone-converter": {
        title: "Abroad Timezone Converter",
        hint: "Convert IST to UTC, US EST/PST, UK & Australia time",
        desc: "Convert India (IST) time to UTC, US EST/PST, UK GMT/BST, and Australia AEST.",
      },
      "coordinate-geometry": {
        title: "Coordinate Geometry Calc",
        hint: "Distance, Midpoint, Slope & Line Equation from 2 points",
        desc: "Calculate Distance, Midpoint, Slope (m), and Line Equation from two 2D points.",
      },
      "sql-formatter": {
        title: "SQL Query Formatter",
        hint: "Beautify SQL queries with uppercase keywords for DBMS",
        desc: "Format messy SQL queries with clean uppercase keywords and clause indentation.",
      },
      "team-randomizer": {
        title: "Random Team & Viva Picker",
        hint: "Split class list into random project teams or pick 1 student",
        desc: "Split student names into random teams or pick a random student fairly in 1 click.",
      },
      "morse-code": {
        title: "Morse Code & Audio Beep",
        hint: "Translate Text ↔ Morse Code & play dot-dash audio",
        desc: "Translate Text ↔ Morse Code and play dot-dash audio tones in your browser.",
      },
      "csv-table-converter": {
        title: "CSV to Markdown & JSON",
        hint: "Convert Excel / CSV rows into Markdown Tables or JSON",
        desc: "Convert CSV or Excel tab-separated data into Markdown Tables or JSON arrays locally.",
      },
      "color-converter": {
        title: "Color Picker (HEX/RGB/HSL)",
        hint: "Visual color picker & HEX ↔ RGB ↔ HSL CSS converter",
        desc: "Pick colors visually and convert between HEX, RGB, and HSL CSS values in 1 click.",
      },
      "aspect-ratio-calculator": {
        title: "Aspect Ratio & Resize Calc",
        hint: "Find 16:9, 4:5 ratios & proportional photo dimensions",
        desc: "Calculate simplified Aspect Ratio and proportional resize dimensions without distortion.",
      },
      "url-encoder": {
        title: "URL Encoder & Slug Maker",
        hint: "Encode/decode URL strings & generate clean URL slugs",
        desc: "Encode/decode URL strings and convert titles into clean URL slugs locally.",
      },
      "gpa-scale-converter": {
        title: "10-Pt CGPA to 4.0 US GPA",
        hint: "Convert 10-point CGPA or % to 4.0 US & German GPA",
        desc: "Estimate 4.0 US GPA and German Bavarian Grade from Indian 10-Point CGPA or %.",
      },
      "vector-calculator": {
        title: "3D Vector (Dot & Cross)",
        hint: "Compute Dot Product, Cross Product, |A|, |B| & Angle θ",
        desc: "Compute Dot Product, Cross Product, Magnitudes, and Angle between two 3D vectors.",
      },
      "text-diff": {
        title: "Text & Code Diff Checker",
        hint: "Compare 2 versions of text or code line-by-line",
        desc: "Compare two texts or code snippets line-by-line and highlight added/removed lines.",
      },
      "base64-encoder": {
        title: "Base64 Encoder & Decoder",
        hint: "Encode UTF-8 text to Base64 & decode Base64 locally",
        desc: "Encode UTF-8 text to Base64 or decode Base64 strings back to text locally.",
      },
      "exif-privacy-remover": {
        title: "Photo EXIF & GPS Remover",
        hint: "Strip hidden GPS location & camera EXIF data from photos",
        desc: "Strip hidden EXIF metadata, GPS coordinates, and device info from photos locally.",
      },
      "weighted-grade-calculator": {
        title: "Weighted Course Grade Calc",
        hint: "Calculate weighted course % from Assignments, Midsem & Finals",
        desc: "Calculate weighted course percentage from Assignments, Labs, Mid-Sem, and Finals.",
      },
      "study-hours-allocator": {
        title: "Study Hours Allocator",
        hint: "Split daily study hours by Easy, Medium & Hard subjects",
        desc: "Automatically split daily study hours across subjects based on difficulty.",
      },
      "number-properties": {
        title: "Prime & Number Properties",
        hint: "Check Prime, Armstrong, Palindrome, Square & Divisors",
        desc: "Check Prime, Perfect Square, Armstrong, Palindrome, Digit Sum, and Divisors.",
      },
      "running-pace-calculator": {
        title: "PET Running Pace & Laps",
        hint: "400m track lap splits & speed for Police & Army PET",
        desc: "Calculate 400m track lap splits, pace per km, and speed for Police & Army PET.",
      },
      "formula-cheatsheet": {
        title: "Exam Formula Cheat Sheet",
        hint: "Searchable Maths, Physics, SQL & Shortcut cheat sheet",
        desc: "Searchable & printable cheat sheet of Maths formulas, Physics constants, and SQL/Git commands.",
      },
      "scientific-notation": {
        title: "Scientific Notation Conv",
        hint: "Convert decimals ↔ a × 10ⁿ & E-Notation instantly",
        desc: "Convert decimals and large numbers to Scientific Notation (a × 10ⁿ) and E-Notation.",
      },
      "html-escape": {
        title: "HTML Escape / Unescape",
        hint: "Escape & unescape HTML < > & entities safely locally",
        desc: "Escape or unescape HTML entities (<, >, &, quotes) locally in your browser.",
      },
      "mental-maths-drill": {
        title: "60s Mental Maths Drill",
        hint: "Boost arithmetic calculation speed in 60 seconds",
        desc: "Practice fast addition, subtraction, multiplication, and squares in 60 seconds.",
      },
      "multi-exam-age-checker": {
        title: "All-Exam Age Eligibility",
        hint: "Check UPSC, GPSC, SSC, IBPS & Police age limit in 1 click",
        desc: "Check age eligibility across GPSC, UPSC, SSC, IBPS, Police, and NEET in 1 click.",
      },
      "trig-calculator": {
        title: "Trigonometry & Table (0–360°)",
        hint: "Sin, Cos, Tan, Cosec, Sec, Cot & standard angles table",
        desc: "Calculate all 6 trig ratios in Degrees/Radians plus a quick standard angles table.",
      },
      "scholarship-eligibility": {
        title: "Scholarship Eligibility Check",
        hint: "Check MYSY, Digital Gujarat & NSP scholarship criteria",
        desc: "Check MYSY, Digital Gujarat, and NSP scholarship eligibility by income, category, and %.",
      },
      "qr-scanner": {
        title: "QR Code Image Scanner",
        hint: "Scan & decode QR codes from uploaded images locally",
        desc: "Scan and decode QR codes from uploaded images or screenshots locally in your browser.",
      },
      "percentage-change": {
        title: "Marks Improvement (% Change)",
        hint: "Compare old vs new scores for % increase or decrease",
        desc: "Calculate exact percentage increase or decrease between two test scores or values.",
      },
      "bitwise-calculator": {
        title: "Bitwise Operator Calc",
        hint: "Compute AND (&), OR (|), XOR (^) & bit shifts in Binary",
        desc: "Compute Bitwise AND, OR, XOR, Left Shift, and Right Shift in Binary & Decimal.",
      },
      "speech-timer-calculator": {
        title: "Seminar & Speech Timer",
        hint: "Calculate speaking minutes & slides from your script",
        desc: "Estimate exact speaking duration (Slow/Normal/Fast) and slide count from your script.",
      },
      "stipend-calculator": {
        title: "Internship Stipend Calc",
        hint: "Daily, hourly & 6-month total earnings from stipend",
        desc: "Calculate daily rate, hourly pay, and total 3/6/12-month earnings from your stipend.",
      },
      "password-strength": {
        title: "Password Strength Checker",
        hint: "Check exam portal password rules 100% offline",
        desc: "Verify password strength against OJAS, SSC, UPSC & NTA security rules offline.",
      },
      "periodic-lookup": {
        title: "Periodic Table Lookup (1–36)",
        hint: "Search Atomic No, Symbol & Mass for Elements 1–36",
        desc: "Search Hydrogen (1) to Krypton (36) for Atomic Number, Symbol, Mass & Category.",
      },
      "electricity-bill-calculator": {
        title: "Hostel Light Bill Splitter",
        hint: "Calculate kWh meter bill & split equally by roommates",
        desc: "Calculate room electricity bill from kWh meter readings and split by roommates.",
      },
      "college-fee-planner": {
        title: "College Fee Inflation Planner",
        hint: "Estimate future degree cost & required monthly saving",
        desc: "Estimate future college degree cost with education inflation and monthly savings.",
      },
      "download-time-calculator": {
        title: "Download Time Calculator",
        hint: "Find time to download MB/GB files at your Mbps speed",
        desc: "Estimate download duration and MB/s speed from file size (MB/GB) and Mbps.",
      },
      "exam-countdown": {
        title: "Exam Countdown & Syllabus",
        hint: "Track days left & chapter-wise syllabus completion",
        desc: "Track live days left for upcoming exams along with chapter completion & pace.",
      },
      "physics-motion-calculator": {
        title: "Physics Motion & Projectile",
        hint: "Solve Projectile Range, Height, Time & SUVAT equations",
        desc: "Calculate Projectile Range, Max Height, Time of Flight, and 1D SUVAT equations.",
      },
      "lab-error-calculator": {
        title: "Lab Error & Sig-Fig Calc",
        hint: "Find % Error, Mean Uncertainty & Significant Figures",
        desc: "Compute experimental % error, mean lab uncertainty, and significant figures.",
      },
      "revision-sheet-maker": {
        title: "Cornell Notes & Sheet Maker",
        hint: "Print A4 Cornell Notes or 2-Column Formula Cheat-Sheets",
        desc: "Create printable A4 Cornell Notes or 2-column formula cheat-sheets as PDF.",
      },
      "reading-time-calculator": {
        title: "Reading Time Estimator",
        hint: "Estimate hours & days to finish textbooks or PDFs",
        desc: "Estimate study hours and days needed to finish books or PDFs from your speed.",
      },
      "cover-letter-maker": {
        title: "Internship Cover Letter",
        hint: "Create a 1-page Internship or Scholarship Cover Letter PDF",
        desc: "Generate a clean 1-page Internship or Scholarship Cover Letter as PDF or text.",
      },
      "organic-reactions-guide": {
        title: "Organic Reactions & IUPAC",
        hint: "Search JEE/NEET Name Reactions & IUPAC Functional Priority",
        desc: "Search JEE/NEET Organic Name Reactions, reagents, products & IUPAC priority.",
      },
      "dsa-complexity-guide": {
        title: "DSA Big-O Complexity",
        hint: "Time & Space Big-O Complexity for Sorting, Trees & Graphs",
        desc: "Quick Big-O Time & Space Complexity cheatsheet for CS/IT exams & interviews.",
      },
      "bonafide-letter-maker": {
        title: "Bonafide & TC Letter Maker",
        hint: "Create Bonafide, Fee Structure, or TC application PDF",
        desc: "Generate a ready-to-print college application for Bonafide, Fee Structure, or TC.",
      },
      "room-duty-roster": {
        title: "Hostel Duty Roster Maker",
        hint: "Weekly roommate chores rotation chart for Hostel & PG",
        desc: "Rotate weekly hostel/PG chores fairly among roommates and print or copy.",
      },
      "optics-lens-calculator": {
        title: "Optics Lens & Mirror Calc",
        hint: "Solve Lens/Mirror formula, Magnification & Diopter Power",
        desc: "Solve Thin Lens & Mirror formulas, Magnification, Diopter Power & Image nature.",
      },
      "ideal-gas-calculator": {
        title: "Ideal Gas Law (PV = nRT)",
        hint: "Solve P, V, n, or T with automatic atm/kPa/K conversions",
        desc: "Solve Ideal Gas Law (PV = nRT) for P, V, n, or T with automatic unit conversions.",
      },
      "negative-marking-calculator": {
        title: "Negative Marking Calc",
        hint: "Calculate JEE/NEET/GPSC/SSC net score & accuracy %",
        desc: "Calculate net exam score, negative deduction & accuracy % with exam presets.",
      },
      "capacitor-coulomb-calculator": {
        title: "Capacitor & Coulomb's Law",
        hint: "Solve Coulomb Force, Series/Parallel Capacitors & Energy",
        desc: "Solve Coulomb Force (kq1q2/r²), Series/Parallel Capacitors & Stored Energy.",
      },
      "thermodynamics-calculator": {
        title: "Thermodynamics & Carnot",
        hint: "Solve Specific Heat (Q = mcΔT) & Carnot Engine Efficiency",
        desc: "Calculate Specific Heat Energy (Q = mcΔT) and Carnot Engine Efficiency & COP.",
      },
      "lab-observation-table": {
        title: "Lab Observation & Slope",
        hint: "Compute Best-Fit Slope (dy/dx) from X-Y lab readings",
        desc: "Record X-Y lab readings, compute Best-Fit Linear Slope (dy/dx) & export CSV/PDF.",
      },
      "half-life-calculator": {
        title: "Half-Life & Decay Calc",
        hint: "Solve Half-life t½, Decay Constant λ & Remaining N",
        desc: "Solve radioactive decay and 1st-order chemical kinetics (N = N₀(½)^(t/t½)).",
      },
      "wave-frequency-calculator": {
        title: "Wave & Photon Energy",
        hint: "Find Frequency f, Period T & Photon Energy (eV/J)",
        desc: "Calculate Wave Frequency (f = v/λ), Time Period, and Photon Energy in eV & J.",
      },
      "group-project-tracker": {
        title: "Group Project Tracker",
        hint: "Assign modules, due dates & track team progress",
        desc: "Assign project modules to teammates, track deadlines & copy status offline.",
      },
      "essay-outline-builder": {
        title: "Essay & Seminar Outline",
        hint: "Structure essays & talks into Intro, Body & Conclusion",
        desc: "Structure exam essays and seminars into Intro, Body Points & Conclusion PDF.",
      },
      "electrochemistry-calculator": {
        title: "Nernst & Cell EMF Calc",
        hint: "Solve Standard EMF, Nernst Equation & Gibbs Energy ΔG°",
        desc: "Compute Standard Cell EMF, Nernst Potential at 298K, and Gibbs Energy ΔG°.",
      },
      "ac-circuit-calculator": {
        title: "AC Circuit & RLC Resonance",
        hint: "Calculate XL, XC, Impedance Z, f₀ & Power Factor",
        desc: "Solve Series RLC Impedance, Resonant Frequency f₀, Power Factor & RMS Current.",
      },
      "library-fine-calculator": {
        title: "Library Book & Fine Tracker",
        hint: "Track college library return due dates & late fines",
        desc: "Track issued library books, return due dates & overdue fines locally offline.",
      },
      "study-habit-tracker": {
        title: "Study Habit Consistency",
        hint: "Check off Mon–Sun study habits & track weekly %",
        desc: "Track daily study routines across Mon–Sun and measure weekly consistency %.",
      },
      "snells-law-calculator": {
        title: "Snell's Law & TIR Calc",
        hint: "Solve Refraction Angle, Critical Angle & TIR",
        desc: "Solve Snell's Law refraction angle, Critical Angle & Total Internal Reflection.",
      },
      "bohr-atom-calculator": {
        title: "Bohr Atom & Spectrum",
        hint: "Compute Orbit Energy, Radius & Hydrogen Spectrum λ",
        desc: "Calculate Bohr Orbit Energy, Radius & Rydberg Hydrogen Spectrum wavelength.",
      },
      "mess-bill-calculator": {
        title: "Hostel Mess Bill & Rebate",
        hint: "Deduct skipped mess days & calculate net payable bill",
        desc: "Calculate monthly hostel mess bill after deducting skipped days & guest meals.",
      },
      "viva-prep-spinner": {
        title: "Lab Viva Question Picker",
        hint: "Practice random viva questions with a 30s timer",
        desc: "Pick random practical viva questions with a 30-second countdown timer offline.",
      },
      "shm-pendulum-calculator": {
        title: "SHM & Pendulum Calc",
        hint: "Solve Pendulum, Spring-Mass Period, v_max & a_max",
        desc: "Calculate Simple Pendulum, Spring-Mass oscillation period, v_max & a_max.",
      },
      "magnetic-force-calculator": {
        title: "Magnetic Force & Cyclotron",
        hint: "Calculate Lorentz Force (qvB sinθ) & Cyclotron Radius",
        desc: "Solve Lorentz Magnetic Force, Cyclotron Radius (mv/qB) & Frequency offline.",
      },
      "atkt-credit-calculator": {
        title: "Semester Credit & ATKT",
        hint: "Check earned credits, backlogs & promotion eligibility",
        desc: "Check earned credits, active backlogs & semester promotion eligibility.",
      },
      "lab-report-maker": {
        title: "Lab Practical Report PDF",
        hint: "Create A4 Aim, Apparatus, Formula & Result Lab PDF",
        desc: "Create printable A4 Lab Practical Reports with Aim, Apparatus, Formula & Result.",
      },
      "fluid-mechanics-calculator": {
        title: "Fluid Pressure & Continuity",
        hint: "Solve P = P0 + ρgh, Efflux √2gh & A1v1 = A2v2",
        desc: "Solve Hydrostatic Pressure, Torricelli Efflux Speed & Pipe Continuity Equation.",
      },
      "gravitation-orbit-calculator": {
        title: "Gravitation & Escape Speed",
        hint: "Compute g, Altitude g_h, Orbital & Escape Velocity",
        desc: "Calculate Surface/Altitude Gravity, Orbital Speed & Escape Velocity for planets.",
      },
      "exam-pacing-calculator": {
        title: "Exam Hall Pacing Planner",
        hint: "Calculate seconds per question & OMR revision buffer",
        desc: "Plan exact time per question, 30-min checkpoints & OMR buffer for exam day.",
      },
      "resume-bullet-builder": {
        title: "Resume Bullet Builder",
        hint: "Build ATS Action Verb + Task + Impact resume points",
        desc: "Craft ATS-friendly student resume bullets with Action Verb + Task + Impact.",
      },
      "work-energy-calculator": {
        title: "Work, Power & Energy Calc",
        hint: "Solve Work Done, Power (W/hp), KE ½mv² & PE mgh",
        desc: "Solve Work Done, Average Power (W/hp), Kinetic Energy & Potential Energy.",
      },
      "torque-inertia-calculator": {
        title: "Torque & Moment of Inertia",
        hint: "Compute Inertia (Sphere/Disc/Rod), Torque & L = Iω",
        desc: "Calculate Moment of Inertia, Angular Momentum, Rotational KE & Torque.",
      },
      "buffer-ph-calculator": {
        title: "Buffer Solution pH Calc",
        hint: "Solve Henderson-Hasselbalch Buffer pH, pOH & Ka",
        desc: "Compute Acidic & Basic Buffer pH, pOH & Ka/Kb using Henderson-Hasselbalch.",
      },
      "student-email-maker": {
        title: "Student Email Templates",
        hint: "Formal emails for Internship, LOR & Extension",
        desc: "Generate ready-to-send formal emails for Internship, LOR & Faculty requests.",
      },
      "colligative-calculator": {
        title: "Colligative Properties",
        hint: "Solve ΔTb, ΔTf & Osmotic Pressure (π = iMRT)",
        desc: "Solve Boiling Elevation (ΔTb), Freezing Depression (ΔTf) & Osmotic Pressure.",
      },
      "elasticity-modulus-calculator": {
        title: "Stress, Strain & Young's",
        hint: "Calculate Stress, Strain, Young's Modulus & Energy",
        desc: "Calculate Tensile Stress, Longitudinal Strain, Young's Modulus & Energy Density.",
      },
      "doppler-effect-calculator": {
        title: "Doppler Effect Calc",
        hint: "Find Observed Sound Frequency f' & Shift",
        desc: "Compute Observed Sound Frequency f' & Shift for moving source and observer.",
      },
      "exam-bag-checklist": {
        title: "Exam & Hostel Checklist",
        hint: "Interactive checklist for Exam Day & Hostel Packing",
        desc: "Interactive Exam Day Bag & Hostel Shifting packing checklist saved offline.",
      },
      "wheatstone-bridge-calculator": {
        title: "Wheatstone & Meter Bridge",
        hint: "Solve Balanced Bridge R4 & Meter Bridge Unknown X",
        desc: "Solve Balanced Wheatstone Bridge & Meter Bridge unknown resistance offline.",
      },
      "photoelectric-calculator": {
        title: "Photoelectric & de Broglie",
        hint: "Compute K_max, Stopping Potential V0 & λ = h/mv",
        desc: "Solve Einstein Photoelectric Equation, Stopping Potential & de Broglie λ.",
      },
      "rubric-score-calculator": {
        title: "Viva & Project Rubric Calc",
        hint: "Estimate internal Journal, Viva & Attendance marks",
        desc: "Estimate internal practical, viva & project marks across weighted components.",
      },
      "event-duty-leave-maker": {
        title: "On-Duty (OD) Leave Letter",
        hint: "Generate OD attendance letter for Hackathons & Sports",
        desc: "Generate a formal On-Duty (OD) attendance exemption letter for college events.",
      },
      "voltage-divider-calculator": {
        title: "Voltage & Current Divider",
        hint: "Solve V_out = V_in·R2/(R1+R2) & Parallel Currents",
        desc: "Solve Series Voltage Divider & Parallel Current Divider circuits offline.",
      },
      "binding-energy-calculator": {
        title: "Nuclear Binding Energy",
        hint: "Compute Mass Defect Δm, Total BE (MeV) & BE/A",
        desc: "Calculate Mass Defect (Δm), Total Binding Energy (MeV) & BE per Nucleon.",
      },
      "lab-equipment-log": {
        title: "Lab Equipment Tracker",
        hint: "Track issued Arduino, Multimeter & Glassware returns",
        desc: "Track issued college lab components, kits & glassware return status offline.",
      },
      "paper-pattern-planner": {
        title: "Paper Pattern & Target",
        hint: "Plan Q1–Q5 section-wise target marks for exams",
        desc: "Plan section-wise target marks (Q1–Q5) for GTU, Board & University exams.",
      },
      "faraday-electrolysis-calculator": {
        title: "Faraday's Electrolysis",
        hint: "Calculate deposited mass, Faradays & STP volume",
        desc: "Calculate deposited mass, charge in Faradays & STP gas volume for Chemistry.",
      },
      "beer-lambert-calculator": {
        title: "Beer-Lambert & Absorbance",
        hint: "Solve A = ε·c·l & convert to % Transmittance",
        desc: "Solve Beer-Lambert Law (A = ε·c·l) and convert Absorbance to % Transmittance.",
      },
      "transformer-calculator": {
        title: "Transformer Turns & Eff.",
        hint: "Solve Secondary V2, I2, Turns Ratio & Efficiency",
        desc: "Calculate Transformer Secondary Voltage V2, Current I2 & Efficiency %.",
      },
      "circular-motion-calculator": {
        title: "Circular Motion & Banking",
        hint: "Compute Centripetal Force, Safe Speed & Banking θ",
        desc: "Solve Centripetal Force, Safe Turning Speed & Ideal Road Banking Angle.",
      },
      "blackbody-radiation-calculator": {
        title: "Stefan & Wien's Radiation",
        hint: "Find Wien Peak λ_m & Stefan-Boltzmann Power",
        desc: "Compute Wien Peak Wavelength (λ_m·T = b) & Stefan-Boltzmann Power (eσAT⁴).",
      },
      "arrhenius-kinetics-calculator": {
        title: "Arrhenius Activation Ea",
        hint: "Solve Activation Energy Ea (kJ/mol) from k1, k2",
        desc: "Calculate Activation Energy Ea (kJ/mol) from two-temperature rate constants.",
      },
      "timer-555-calculator": {
        title: "555 Timer IC Calculator",
        hint: "Compute Astable Frequency, Duty Cycle & Pulse Width",
        desc: "Calculate 555 Timer Astable Frequency, Duty Cycle % & Monostable Pulse Width.",
      },
      "opamp-gain-calculator": {
        title: "Op-Amp Gain Calculator",
        hint: "Solve Inverting & Non-Inverting Av, Vout & dB",
        desc: "Compute Inverting & Non-Inverting Op-Amp Voltage Gain Av, Vout & dB.",
      },
      "minterm-helper": {
        title: "DLD Minterm (Σm) Helper",
        hint: "Convert Minterms (Σm) to Binary & Canonical SOP",
        desc: "Convert Digital Logic Minterms (Σm) into binary rows & Canonical SOP terms.",
      },
      "ieee754-converter": {
        title: "IEEE-754 Float Converter",
        hint: "Inspect 32-bit Sign, Exponent, Mantissa & Hex",
        desc: "Convert any decimal into 32-bit IEEE-754 Sign, Exponent, Mantissa & Hex.",
      },
      "breakeven-calculator": {
        title: "Break-Even & Profit Calc",
        hint: "Compute Break-Even Units, Revenue & Profit",
        desc: "Calculate Break-Even Units, Sales Revenue, Contribution Margin & Net Profit.",
      },
      "depreciation-calculator": {
        title: "Depreciation (SLM & WDV)",
        hint: "Generate year-by-year SLM & WDV schedules",
        desc: "Build year-by-year Asset Depreciation Schedules using SLM or WDV methods.",
      },
      "gst-calculator": {
        title: "GST & CGST/SGST Splitter",
        hint: "Calculate Exclusive/Inclusive GST & CGST+SGST",
        desc: "Calculate Exclusive or Inclusive GST with 50/50 CGST + SGST & IGST split.",
      },
      "reimbursement-log": {
        title: "Event Expense Claim Log",
        hint: "Log Hackathon/IV bills & export Claim CSV/PDF",
        desc: "Log college event travel & prototype bills and export a Claim CSV or PDF.",
      },
      "reading-bookmarks": {
        title: "Thesis & Book Bookmarks",
        hint: "Save book page numbers & key quotes locally",
        desc: "Save textbook page numbers, quotes & paper references locally and copy all.",
      },
      "interference-diffraction-calculator": {
        title: "YDSE & Diffraction Grating",
        hint: "Solve Fringe Width β = λD/d & Grating Angle θ",
        desc: "Solve Young's Double Slit fringe width & Diffraction Grating maxima offline.",
      },
      "rc-rl-time-constant": {
        title: "RC & RL Time Constant (τ)",
        hint: "Calculate τ = RC, L/R & Charging Voltage V(t)",
        desc: "Calculate RC/RL Time Constants and Capacitor Charging/Discharging Voltage.",
      },
      "thermal-expansion-calculator": {
        title: "Thermal Expansion Calc",
        hint: "Compute Linear ΔL, Area & Volume Expansion %",
        desc: "Compute Linear, Area & Volumetric thermal expansion for solids and metals.",
      },
      "stokes-reynolds-calculator": {
        title: "Stokes & Reynolds Flow",
        hint: "Check Laminar/Turbulent Re & Stokes Drag 6πηrv",
        desc: "Calculate Reynolds Number, Flow Regime & Stokes Viscous Drag Force.",
      },
      "channel-capacity-calculator": {
        title: "Shannon & Nyquist Bitrate",
        hint: "Calculate Channel Capacity B log2(1+SNR) & Nyquist",
        desc: "Compute Shannon Channel Capacity, Nyquist Bitrate & Linear SNR from dB.",
      },
      "hardy-weinberg-calculator": {
        title: "Hardy-Weinberg (NEET Bio)",
        hint: "Solve p + q = 1 & p² + 2pq + q² = 1 genotypes",
        desc: "Calculate allele (p, q) & genotype (AA, Aa, aa) frequencies for Biology.",
      },
      "serial-dilution-calculator": {
        title: "Serial Dilution (C1V1=C2V2)",
        hint: "Find Stock Volume V1 & 5-tube dilution table",
        desc: "Compute Stock Volume with C1V1 = C2V2 and view a 5-step Serial Dilution table.",
      },
      "raoults-law-calculator": {
        title: "Raoult's Law & Vapor Press.",
        hint: "Solve P_total = P°A·XA + P°B·XB & Vapor Y_A",
        desc: "Solve Raoult's Law Partial Pressures, Total Pressure & Vapor Mole Fraction.",
      },
      "set-theory-calculator": {
        title: "Set Operations (A ∪ B, A ∩ B)",
        hint: "Compute Union, Intersection, Difference & Power Set",
        desc: "Compute Set Union, Intersection, Symmetric Difference & Power Set size 2^n.",
      },
      "zscore-calculator": {
        title: "Z-Score & Normal Percentile",
        hint: "Calculate Z-Score & Normal Percentile % offline",
        desc: "Calculate Z-Score and Cumulative Normal Distribution Percentile % offline.",
      },
      "elasticity-demand-calculator": {
        title: "Price Elasticity of Demand",
        hint: "Solve Arc Elasticity %ΔQ/%ΔP & Revenue change",
        desc: "Calculate Midpoint Price Elasticity of Demand & Elastic/Inelastic status.",
      },
      "cagr-roi-calculator": {
        title: "CAGR, ROI & Rule of 72",
        hint: "Calculate Annualized CAGR %, ROI % & Doubling Time",
        desc: "Calculate CAGR %, Absolute ROI % & Rule-of-72 Doubling Time for Finance.",
      },
      "sleep-cycle-calculator": {
        title: "Student Sleep Cycle Planner",
        hint: "Plan 90-minute REM sleep bedtimes for exam prep",
        desc: "Find optimal student bedtimes aligned with 90-minute REM sleep cycles.",
      },
      "offer-compare-calculator": {
        title: "Job Offer A vs B Compare",
        hint: "Compare 2 job offers after rent & commute costs",
        desc: "Compare two job offers side-by-side after city rent & commute expenses.",
      },
      "kepler-orbit-calculator": {
        title: "Kepler's Third Law & Orbit",
        hint: "Solve Orbital Period T² = 4π²r³/GM & Speed",
        desc: "Calculate Planetary/Satellite Orbital Period & Speed using Kepler's 3rd Law.",
      },
      "ktg-speed-calculator": {
        title: "Gas Speeds (v_rms, v_avg)",
        hint: "Compute RMS, Average & Most Probable Gas Speeds",
        desc: "Compute Gas RMS, Average & Most Probable Speeds and Molar Kinetic Energy.",
      },
      "solenoid-field-calculator": {
        title: "Solenoid & Loop B-Field",
        hint: "Solve Solenoid μ0nI, Wire & Loop Magnetic Field",
        desc: "Calculate Magnetic Field B for Solenoid, Straight Wire & Circular Loop.",
      },
      "electric-flux-calculator": {
        title: "Gauss's Law & Flux Calc",
        hint: "Compute Electric Flux Φ = q/ε0 & Field |E|",
        desc: "Compute Total Electric Flux (Φ = q/ε0) & Radial Electric Field |E|.",
      },
      "titration-calculator": {
        title: "Titration (N1V1 = N2V2)",
        hint: "Find Unknown Normality N2 & Molarity M2",
        desc: "Solve Acid-Base Titration equivalence N1V1 = N2V2 & Molarity/Normality.",
      },
      "empirical-formula-calculator": {
        title: "Empirical & Molecular Formula",
        hint: "Find Formulas from % C, H, N, O & Molar Mass",
        desc: "Find Empirical & Molecular Formulas from % mass composition and molar mass.",
      },
      "led-zener-calculator": {
        title: "LED Series Resistor Calc",
        hint: "Calculate LED Resistor R = (Vs-Vf)/If & Wattage",
        desc: "Calculate LED current-limiting series resistor & wattage for circuits.",
      },
      "bjt-transistor-calculator": {
        title: "BJT Transistor Gain (β, α)",
        hint: "Compute Ic, Ie & Common-Base Gain α from β",
        desc: "Compute BJT Collector/Emitter currents & Common-Base Gain α from β.",
      },
      "twos-complement-calculator": {
        title: "2's Complement (8/16-bit)",
        hint: "Convert Signed Integers to 1's/2's Binary & Hex",
        desc: "Convert signed integers to 8-bit/16-bit 1's & 2's Complement Binary & Hex.",
      },
      "parity-checksum-calculator": {
        title: "Parity & Hamming Distance",
        hint: "Find Even/Odd Parity Bit & Hamming Distance",
        desc: "Compute Even/Odd Parity bits & Hamming Distance between binary strings.",
      },
      "ap-gp-calculator": {
        title: "AP & GP Sequence Sum",
        hint: "Solve n-th Term, Sum Sn & Infinite GP Sum",
        desc: "Calculate n-th term, Sum of n terms & Infinite GP sum for AP and GP.",
      },
      "npv-pv-calculator": {
        title: "NPV & Present Value Calc",
        hint: "Compute Net Present Value & Profitability Index",
        desc: "Compute Net Present Value (NPV), Discounted Cash Flows & PI for Finance.",
      },
      "financial-ratios-calculator": {
        title: "Accounting Ratios (ROE/CR)",
        hint: "Calculate Current, Quick, Debt-Equity & ROE %",
        desc: "Calculate Current Ratio, Quick Ratio, Debt-to-Equity & ROE % offline.",
      },
      "exam-scratchpad": {
        title: "Offline Study Scratchpad",
        hint: "Auto-saving offline rough work & formula pad",
        desc: "Distraction-free offline scratchpad for rough work & formulas saved locally.",
      },
      "vernier-screw-calculator": {
        title: "Vernier Calipers & Screw Gauge",
        hint: "Least count, zero error & corrected reading",
        desc: "Calculate Least Count, Zero Error correction, and final Vernier or Screw Gauge readings.",
      },
      "collision-momentum-calculator": {
        title: "Momentum & 1D Collision Calc",
        hint: "Final velocities, impulse & KE loss via restitution e",
        desc: "Compute final velocities, impulse, and kinetic energy loss in 1D collisions.",
      },
      "gas-work-calculator": {
        title: "Thermodynamic Gas Work Calc",
        hint: "Isobaric & Isothermal W, ΔU & Heat Q",
        desc: "Calculate Thermodynamic Work (W), Internal Energy change (ΔU), and Heat (Q) for ideal gases.",
      },
      "ksp-solubility-calculator": {
        title: "Solubility Product (Ksp) Calc",
        hint: "Ksp & molar solubility for AB, AB2, A2B3 salts",
        desc: "Convert between Solubility Product (Ksp) and Molar Solubility (s) for common salt types.",
      },
      "bond-order-calculator": {
        title: "MOT Bond Order & Formal Charge",
        hint: "Bond Order (Nb-Na)/2 & Lewis Formal Charge",
        desc: "Calculate Molecular Orbital Bond Order and Lewis Formal Charge instantly.",
      },
      "inductor-coupling-calculator": {
        title: "Inductor Coupling & ½LI² Calc",
        hint: "Mutual inductance M, series/parallel & energy",
        desc: "Compute Mutual Inductance, coupled series/parallel inductance, and stored magnetic energy.",
      },
      "cpu-scheduling-calculator": {
        title: "OS CPU Scheduling (FCFS/SJF)",
        hint: "Gantt chart, TAT & Waiting Time calculator",
        desc: "Generate Gantt charts and compute Completion, Turnaround, and Waiting Times for FCFS & SJF.",
      },
      "page-replacement-calculator": {
        title: "OS Page Replacement (FIFO/LRU)",
        hint: "Step-by-step page faults, hits & hit ratio",
        desc: "Simulate FIFO and LRU Page Replacement step-by-step to count Page Faults and Hit Ratio.",
      },
      "network-delay-calculator": {
        title: "Network Delay & BDP Calc",
        hint: "Transmission (L/R), Propagation (d/s) & BDP",
        desc: "Calculate Packet Transmission Delay, Propagation Delay, and Bandwidth-Delay Product.",
      },
      "binomial-probability-calculator": {
        title: "Binomial Probability P(X = k)",
        hint: "Exact & cumulative P(X=k), Mean & Variance",
        desc: "Compute exact & cumulative Binomial probabilities along with Mean and Variance.",
      },
      "numerical-integration-calculator": {
        title: "Trapezoidal & Simpson's 1/3",
        hint: "Approximate integrals from tabulated y-values",
        desc: "Approximate definite integrals from tabulated ordinates using Trapezoidal & Simpson's 1/3 rules.",
      },
      "working-capital-calculator": {
        title: "Working Capital & CCC Calc",
        hint: "Net Working Capital, ratios & Cash Conversion Cycle",
        desc: "Calculate Net Working Capital, Current & Quick Ratios, and Cash Conversion Cycle.",
      },
      "income-tax-estimator": {
        title: "New-Regime Income Tax Estimator",
        hint: "FY 2025-26 slabs, ₹75k Std Ded, 87A & 4% Cess",
        desc: "Estimate Indian New-Regime Income Tax with Standard Deduction, 87A Rebate & 4% Cess.",
      },
      "topic-confidence-tracker": {
        title: "Topic Confidence Matrix",
        hint: "Tag chapters Weak, Medium, or Strong offline",
        desc: "Track chapter-wise syllabus confidence (Weak, Medium, Strong) offline in your browser.",
      },
      "disk-scheduling-calculator": {
        title: "OS Disk Scheduling (FCFS/SSTF/SCAN)",
        hint: "Disk head movement & seek sequence calculator",
        desc: "Calculate Total Head Movement and Seek Sequence for FCFS, SSTF, and SCAN Disk Scheduling.",
      },
      "bankers-algorithm-checker": {
        title: "Banker's Algorithm Safety Checker",
        hint: "Need matrix & deadlock-safe sequence finder",
        desc: "Compute Need Matrix and find a Safe Sequence using Banker's Algorithm for Deadlock Safety.",
      },
      "gray-bcd-converter": {
        title: "Gray Code, BCD & Excess-3",
        hint: "Binary, Reflected Gray, 8421 BCD & XS-3 converter",
        desc: "Convert decimal integers to Binary, Reflected Gray Code, 8421 BCD, and Excess-3.",
      },
      "chmod-cron-helper": {
        title: "Unix Chmod & Cron Helper",
        hint: "Linux chmod 755 permissions & 5-field Cron builder",
        desc: "Calculate Linux chmod octal/symbolic permissions and build 5-field Cron schedules.",
      },
      "projectile-motion-calculator": {
        title: "Projectile Motion Calculator",
        hint: "Range R, Max Height H & Flight Time T",
        desc: "Compute Horizontal Range, Maximum Height, and Time of Flight from speed u and angle θ.",
      },
      "calorimetry-conduction-calculator": {
        title: "Calorimetry & Conduction Calc",
        hint: "Mixing equilibrium temp & thermal conduction rate",
        desc: "Calculate Calorimetry equilibrium temperature and steady-state thermal conduction rate.",
      },
      "punnett-square-simulator": {
        title: "Punnett Square Simulator",
        hint: "Monohybrid Mendelian cross genotype/phenotype ratios",
        desc: "Generate monohybrid Punnett Square grids along with genotype and phenotype ratios.",
      },
      "dna-primer-tm-calculator": {
        title: "DNA Primer Tm & GC% Calc",
        hint: "GC content % & Wallace melting temp Tm",
        desc: "Compute oligonucleotide length, GC%, and Melting Temperature (Tm) from a DNA sequence.",
      },
      "linear-regression-calculator": {
        title: "Linear Regression & Pearson r",
        hint: "Best-fit line y = mx + c, r & R²",
        desc: "Compute Least-Squares regression line y = mx + c, Pearson correlation r, and R².",
      },
      "poisson-distribution-calculator": {
        title: "Poisson Distribution P(X = k)",
        hint: "Exact & cumulative Poisson probability from λ",
        desc: "Calculate exact and cumulative Poisson probabilities along with Mean and SD.",
      },
      "normal-distribution-calculator": {
        title: "Normal Distribution & Z-Area",
        hint: "Z-score & Gaussian CDF area P(Z ≤ z)",
        desc: "Compute Z-score, Standard Normal CDF Area P(Z ≤ z), and Upper/Two-Tail probabilities.",
      },
      "root-finding-calculator": {
        title: "Bisection & Newton-Raphson",
        hint: "Step-by-step numerical root-finding iterations",
        desc: "Solve cubic/quadratic equations step-by-step using Bisection and Newton-Raphson methods.",
      },
      "eoq-inventory-calculator": {
        title: "EOQ & Reorder Level Calc",
        hint: "Economic Order Quantity √(2DS/H) & ROL",
        desc: "Calculate Economic Order Quantity (EOQ), Ordering/Holding Costs, and Reorder Level.",
      },
      "ear-compound-calculator": {
        title: "Nominal vs Effective Rate (EAR)",
        hint: "Compare compounding frequencies & continuous EAR",
        desc: "Compare Nominal Interest Rate vs Effective Annual Rate (EAR) across compounding frequencies.",
      },
      "bond-ytm-calculator": {
        title: "Bond Yield (Approx YTM) Calc",
        hint: "Current Yield & Yield to Maturity (YTM)",
        desc: "Compute Annual Coupon, Current Yield, and Approximate Yield to Maturity (YTM) for bonds.",
      },
      "mock-mistake-analyzer": {
        title: "Mock Test Mistake Analyzer",
        hint: "Track Silly, Conceptual, Formula & Time mark loss",
        desc: "Categorize lost mock-test marks into Silly, Conceptual, Formula, or Time errors locally.",
      },
      "multi-sem-gpa-forecaster": {
        title: "Multi-Sem GPA & Credit Planner",
        hint: "Credit-weighted SGPA needed for target CGPA",
        desc: "Calculate the credit-weighted average SGPA needed in remaining semesters to hit your goal.",
      },
      "si-prefix-dimension-checker": {
        title: "SI Prefix & Dimension Checker",
        hint: "Tera-to-Femto unit prefixes & SI dimensions",
        desc: "Convert between SI metric prefixes (Tera to Femto) and verify Physics SI dimensions.",
      },
      "dbms-closure-finder": {
        title: "DBMS Attribute Closure (X⁺)",
        hint: "Functional dependencies closure & superkey check",
        desc: "Compute Attribute Closure X⁺ from Functional Dependencies and check Superkey status.",
      },
      "cache-mapping-calculator": {
        title: "Cache Memory Mapping Bits",
        hint: "Tag, Index & Block Offset bits for COA/GATE",
        desc: "Calculate Tag, Index, and Block Offset bits for Direct-Mapped and Set-Associative caches.",
      },
      "crc-frame-calculator": {
        title: "CRC Frame & Remainder Calc",
        hint: "Modulo-2 polynomial division CRC generator",
        desc: "Compute CRC Remainder and Transmitted Binary Frame using Modulo-2 polynomial division.",
      },
      "bigo-tle-estimator": {
        title: "CP Big-O TLE Estimator",
        hint: "Estimate operations vs 1-second 10⁸ ops limit",
        desc: "Estimate operation counts across Big-O complexities against a 1-second TLE limit.",
      },
      "x86-address-calculator": {
        title: "8086 Physical Address Calc",
        hint: "20-bit Segment × 10H + Offset hex address",
        desc: "Calculate 20-bit Physical Memory Address (Segment × 10H + Offset) for 8086.",
      },
      "rlc-resonance-calculator": {
        title: "RLC Resonance & Q-Factor",
        hint: "Resonant frequency f₀, Bandwidth & Q-Factor",
        desc: "Compute Resonant Frequency, Quality Factor, Bandwidth, and Half-Power Frequencies for RLC.",
      },
      "three-phase-power-calculator": {
        title: "3-Phase Power & Star-Delta",
        hint: "kW, kVAR, kVA & Star-Delta resistance",
        desc: "Calculate Three-Phase Active, Reactive & Apparent Power plus Star-Delta conversion.",
      },
      "beam-bending-calculator": {
        title: "Beam Bending & Shear Force",
        hint: "SOM Reactions, Max Shear Vmax & Moment Mmax",
        desc: "Compute Support Reactions, Max Shear Force, and Max Bending Moment for standard beams.",
      },
      "rydberg-spectrum-calculator": {
        title: "Hydrogen Spectrum (Rydberg)",
        hint: "Lyman/Balmer wavelength (nm) & energy (eV)",
        desc: "Calculate spectral wavelength, wavenumber, and transition energy using the Rydberg formula.",
      },
      "nernst-equation-calculator": {
        title: "Nernst Equation (E_cell) Calc",
        hint: "Non-standard cell potential E_cell & ΔG",
        desc: "Compute Non-Standard Cell Potential E_cell and Gibbs Free Energy ΔG at 298 K.",
      },
      "lens-maker-calculator": {
        title: "Lens Maker's Formula & Power",
        hint: "Focal length f & Dioptre power P = 100/f",
        desc: "Calculate Focal Length and Optical Power in Dioptres using Lens Maker's Formula.",
      },
      "enzyme-kinetics-calculator": {
        title: "Enzyme Kinetics (Vmax / Km)",
        hint: "Michaelis-Menten velocity & Lineweaver-Burk",
        desc: "Compute Michaelis-Menten reaction velocity and Lineweaver-Burk intercepts.",
      },
      "eigenvalue-matrix-calculator": {
        title: "2×2 Matrix Eigenvalues Calc",
        hint: "Trace, Determinant & Characteristic Equation",
        desc: "Compute Trace, Determinant, Characteristic Equation, and Eigenvalues of a 2×2 matrix.",
      },
      "de-moivre-roots-calculator": {
        title: "De Moivre's Complex Roots",
        hint: "Polar Form r∠θ, zⁿ & all n-th roots",
        desc: "Convert complex numbers to Polar Form, compute zⁿ, and list all n-th complex roots.",
      },
      "taylor-series-calculator": {
        title: "Taylor & Maclaurin Error Calc",
        hint: "N-term Maclaurin polynomial vs exact value",
        desc: "Compare N-term Maclaurin polynomial approximations against exact function values.",
      },
      "annuity-pv-fv-calculator": {
        title: "Annuity PV & FV Calculator",
        hint: "Ordinary Annuity vs Annuity Due PV & FV",
        desc: "Calculate Present Value and Future Value for Ordinary Annuities and Annuities Due.",
      },
      "cost-sheet-builder": {
        title: "Cost Sheet & COGS Builder",
        hint: "Prime Cost, Works Cost, COGS & Selling Price",
        desc: "Build a Cost Accounting statement from Prime Cost to Works Cost, COGS, and Sales.",
      },
      "market-surplus-calculator": {
        title: "Equilibrium & Surplus Calc",
        hint: "Market (P*, Q*), Consumer & Producer Surplus",
        desc: "Find Market Equilibrium, Consumer Surplus, and Producer Surplus from linear curves.",
      },
      "weekly-study-goal-tracker": {
        title: "Weekly Study Goal Tracker",
        hint: "Subject-wise weekly study hours offline tracker",
        desc: "Set weekly study hour targets per subject and log completed hours offline.",
      },
      "attempt-accuracy-simulator": {
        title: "Attempt vs Accuracy Simulator",
        hint: "Simulate negative-marked exam score scenarios",
        desc: "Simulate expected exam scores under negative marking across Attempt and Accuracy rates.",
      },
      "confusion-matrix-calculator": {
        title: "ML Confusion Matrix & F1-Score",
        hint: "Accuracy, Precision, Recall & F1 from TP/FP/FN/TN",
        desc: "Compute Accuracy, Precision, Recall, Specificity, and F1-Score from a confusion matrix.",
      },
      "shannon-entropy-calculator": {
        title: "Shannon Entropy H(X) Calc",
        hint: "Information entropy bits/symbol & efficiency",
        desc: "Calculate Information Theory Shannon Entropy H(X) = -Σ p_i log2(p_i) and efficiency.",
      },
      "ipv4-class-checker": {
        title: "IPv4 Class & Binary Checker",
        hint: "Class A-E, RFC1918 private & 32-bit binary",
        desc: "Identify IPv4 Address Class, Private vs Public scope, default mask, and 32-bit binary.",
      },
      "postfix-stack-evaluator": {
        title: "DSA Postfix Stack Evaluator",
        hint: "Step-by-step RPN stack trace & evaluation",
        desc: "Evaluate Reverse Polish Notation (Postfix) expressions step-by-step with a Stack log.",
      },
      "control-system-damping": {
        title: "Control Systems Damping & %Mp",
        hint: "% Overshoot, Peak Time & Settling Time",
        desc: "Calculate 2nd-order % Overshoot, Peak Time, Settling Time, and damping regime.",
      },
      "concrete-mix-estimator": {
        title: "Concrete Mix (M15/M20/M25)",
        hint: "Cement bags, sand & aggregate from wet volume",
        desc: "Estimate Dry Volume (1.54×), Cement Bags, Sand, and Aggregate for M15/M20/M25 mixes.",
      },
      "dew-point-calculator": {
        title: "Dew Point & Vapor Pressure",
        hint: "Dew point °C & Magnus vapor pressure",
        desc: "Calculate Dew Point Temperature and Saturation/Actual Vapor Pressure via Magnus formula.",
      },
      "pump-power-calculator": {
        title: "Hydraulic Pump Power & Head",
        hint: "Hydraulic ρgQH & shaft power (kW / HP)",
        desc: "Compute Hydraulic Power (ρgQH) and Shaft Power in kW and HP from flow rate and head.",
      },
      "molarity-molality-converter": {
        title: "Molarity, Molality & Normality",
        hint: "Convert % w/w & density into M, m & N",
        desc: "Convert Mass Percentage (% w/w) and Density into Molarity, Molality, and Normality.",
      },
      "vant-hoff-osmotic-calculator": {
        title: "Van 't Hoff & Osmotic Pressure",
        hint: "Dissociation factor i & π = iMRT",
        desc: "Calculate Van 't Hoff factor i and Osmotic Pressure π = iMRT for electrolytes.",
      },
      "braggs-law-calculator": {
        title: "Bragg's Law (2d sinθ = nλ)",
        hint: "Crystal diffraction angle θ & max order",
        desc: "Calculate Bragg Diffraction Angle θ and maximum observable diffraction order.",
      },
      "student-bmr-protein-calculator": {
        title: "Student BMR, Calorie & Protein",
        hint: "BMI, TDEE calories & daily protein target",
        desc: "Calculate BMI, Mifflin-St Jeor BMR, maintenance calories, and daily protein range.",
      },
      "matrix-3x3-determinant": {
        title: "3×3 Matrix Determinant & Trace",
        hint: "Determinant |A|, Trace & invertibility check",
        desc: "Compute Determinant, Trace, and Invertibility status for any 3×3 matrix.",
      },
      "vector-cross-area-calculator": {
        title: "Vector Cross Product & Area",
        hint: "3D cross product a×b & triangle area",
        desc: "Compute 3D Vector Cross Product, Triangle & Parallelogram Area, and Dot Product.",
      },
      "partial-fractions-calculator": {
        title: "Partial Fractions Decomposer",
        hint: "Split (px+q)/[(x-a)(x-b)] into A & B",
        desc: "Decompose 2-linear-factor rational functions into A/(x−a) + B/(x−b) instantly.",
      },
      "payback-arr-calculator": {
        title: "Payback Period & ARR Calc",
        hint: "Project payback years & ARR %",
        desc: "Calculate fractional Payback Period and Accounting Rate of Return (ARR %) from cash flows.",
      },
      "markup-margin-discount-calc": {
        title: "Markup vs Margin & Discount",
        hint: "Chained trade discounts & markup vs margin %",
        desc: "Compute net price after chained discounts and convert between Cost Markup % and Margin %.",
      },
      "step-up-sip-calculator": {
        title: "Step-Up SIP Wealth Projector",
        hint: "Annual % step-up mutual fund corpus",
        desc: "Project long-term mutual fund corpus with an Annual SIP Step-Up (%).",
      },
      "playback-speed-calculator": {
        title: "Lecture Playback Speed Saver",
        hint: "Watch time & saved mins at 1.25× to 2×",
        desc: "Calculate exact watch duration and minutes saved at 1.25× to 2× playback speeds.",
      },
      "assignment-deadline-tracker": {
        title: "Assignment Deadline Tracker",
        hint: "Offline assignment & lab submission countdown",
        desc: "Track college assignments and practical submissions offline with live countdown badges.",
      },
      "sql-join-visualizer": {
        title: "SQL Join Visualizer",
        hint: "INNER, LEFT, RIGHT & FULL JOIN live table output",
        desc: "Interactive SQL JOIN visualizer showing matching rows, NULL padding, and SQL queries.",
      },
      "jwt-decoder-checker": {
        title: "Offline JWT Token Decoder",
        hint: "Decode JWT Header, Payload & expiry locally",
        desc: "Decode JWT Header and Payload locally in your browser and verify exp timestamps.",
      },
      "hamming-code-calculator": {
        title: "Hamming (7,4) Error-Corrector",
        hint: "7-bit Hamming codeword & single-bit error locator",
        desc: "Encode 4 data bits into a 7-bit Hamming (7,4) codeword and locate single-bit errors.",
      },
      "uuid-dummy-json-generator": {
        title: "UUID v4 & Dummy JSON Gen",
        hint: "Bulk UUID v4 & placeholder JSON mock arrays",
        desc: "Generate bulk RFC 4122 UUID v4 identifiers and clean placeholder JSON mock arrays.",
      },
      "decibel-cutoff-calculator": {
        title: "Decibel (dB) & RC Cutoff Calc",
        hint: "Voltage/Power dB gain & −3 dB cutoff frequency",
        desc: "Convert Voltage/Power ratios to dB and compute RC filter −3 dB cutoff frequency.",
      },
      "gear-ratio-torque-calculator": {
        title: "Gear Ratio, RPM & Torque",
        hint: "Z₂/Z₁ gear ratio, output RPM & torque",
        desc: "Calculate Gear Ratio, Output Speed (RPM), and Output Torque from gear teeth & efficiency.",
      },
      "surveying-rl-level-calculator": {
        title: "Surveying HI & RL Level Calc",
        hint: "Height of Instrument & Reduced Level check",
        desc: "Compute Height of Instrument (HI = BM + BS) and Reduced Levels (RL) with arithmetic check.",
      },
      "compton-scattering-calculator": {
        title: "Compton Scattering (Δλ) Calc",
        hint: "Photon wavelength shift Δλ & recoil KE",
        desc: "Calculate Compton Wavelength Shift Δλ, scattered wavelength λ', and recoil electron energy.",
      },
      "isoelectric-point-calculator": {
        title: "Amino Acid Isoelectric Point (pI)",
        hint: "Compute pI & net ionic charge at given pH",
        desc: "Calculate Isoelectric Point pI and predict net ionic charge at any solution pH.",
      },
      "faraday-emf-calculator": {
        title: "Faraday Induction (EMF) Calc",
        hint: "Induced EMF (N·ΔΦ/Δt), current & charge",
        desc: "Compute Induced EMF (N·ΔΦ/Δt), Induced Current, and Total Charge Flown (N·ΔΦ/R).",
      },
      "geometry-3d-direction-cosines": {
        title: "3D Distance & Direction Cosines",
        hint: "Distance, section point & (l, m, n) cosines",
        desc: "Compute 3D Euclidean Distance, Midpoint, Section Point, and Direction Cosines (l, m, n).",
      },
      "word-anagram-circular-perm": {
        title: "Word Anagram & Circular Perm",
        hint: "Repeated-letter permutations & circular (n−1)!",
        desc: "Count distinct permutations with repeated letters and circular table/necklace arrangements.",
      },
      "prime-totient-calculator": {
        title: "Prime Factors & Totient φ(n)",
        hint: "Prime powers, divisors τ(n) & Euler φ(n)",
        desc: "Factorize integers into prime powers and compute Divisor Count τ(n) and Euler Totient φ(n).",
      },
      "inflation-real-return-calculator": {
        title: "Real Return & Inflation Calc",
        hint: "Fisher equation real return & purchasing power",
        desc: "Calculate inflation-adjusted Real Return using Fisher's Equation and future purchasing power.",
      },
      "si-ci-rule72-calculator": {
        title: "SI vs CI & Rule of 72 Calc",
        hint: "Compare SI vs CI & doubling time (Rule 72)",
        desc: "Compare Simple vs Compound Interest gains and compute exact vs Rule of 72 doubling years.",
      },
      "composite-breakeven-calculator": {
        title: "Composite Multi-Product BEP",
        hint: "Weighted contribution & 2-product break-even",
        desc: "Compute Weighted Contribution Margin and Composite Break-Even Units for a 2-product mix.",
      },
      "essay-word-budget-planner": {
        title: "Essay Word-Budget Planner",
        hint: "Allocate Intro, Body & Conclusion word counts",
        desc: "Split target essay word counts cleanly across Introduction, Body Paragraphs, and Conclusion.",
      },
      "presentation-time-splitter": {
        title: "Group Presentation Time-Split",
        hint: "Fair per-speaker minutes & Q&A buffer",
        desc: "Divide presentation slot minutes fairly among team members with a built-in Q&A buffer.",
      },
      "gold-jewellery-bill-calculator": {
        title: "Gold Jewellery Bill Calculator",
        hint: "22K/24K rate, making charge, 3% GST & old gold exchange",
        desc: "Estimate gold jewellery bills with 22K/24K/18K rates, making charges (% or ₹), 3% GST, and old gold exchange.",
      },
    },
  },
  gu: {
    brandSub: "સ્ટુડન્ટ, પરીક્ષા અને ડેઇલી ટૂલ્સ",
    privacyBadge: "100% સુરક્ષિત (નો અપલોડ)",
    navAllTools: "બધા ટૂલ્સ",
    navPhotoSign: "ફોટો અને સહી",
    navKbCompressor: "KB કોમ્પ્રેસર",
    navPdfMerger: "PDF મર્જર",
    navAgeCalc: "ઉંમર કેલ્ક્યુલેટર",
    navPresets: "પરીક્ષા પ્રીસેટ્સ",
    heroBadge: "100% ફ્રી • લોગિન વગર • ફાઇલ ફોનમાં જ રહેશે",
    heroTitle: "AbhyasTools — સ્ટુડન્ટ, કોલેજ અને પરીક્ષા ટૂલ્સ એક ક્લિકમાં",
    heroDesc:
      "કોલેજ સ્ટુડન્ટ્સ, એન્જિનિયરિંગ, JEE/NEET, કોમર્સ અને સરકારી પરીક્ષાઓ (OJAS, SSC, UPSC) માટે ફોટો/સહી સાઇઝ, PDF મર્જ, SGPA, સાયન્સ કેલ્ક્યુલેટર અને ગોલ્ડ બિલ કેલ્ક્યુલેટર.",
    quickPresets: "ઝડપી પરીક્ષા પ્રીસેટ્સ:",
    viewAllPresets: "બધા પ્રીસેટ્સ જુઓ →",
    allToolsTitle: "બધા સ્ટુડન્ટ અને ફોર્મ ટૂલ્સ",
    allToolsSub: "વિદ્યાર્થીઓ, કોલેજ લેબ્સ અને ભારતીય પરીક્ષાઓ માટે ઝડપી અને મોબાઇલ-ફ્રેન્ડલી ટૂલ્સ.",
    openTool: "ટૂલ ખોલો",
    trust1Title: "100% ડોક્યુમેન્ટ પ્રાઇવસી",
    trust1Desc:
      "બધું પ્રોસેસિંગ તમારા બ્રાઉઝરમાં જ થાય છે. તમારું આધાર, માર્કશીટ કે ફોટો ક્યારેય સર્વર પર અપલોડ થતા નથી.",
    trust2Title: "ચોક્કસ KB સાઇઝ",
    trust2Desc:
      "OJAS 15KB કે SSC 20–50KB જેવી ચુસ્ત પોર્ટલ લિમિટમાં ક્વોલિટી બગડ્યા વગર સેકન્ડોમાં સેટ થાય છે.",
    trust3Title: "મોબાઇલ અને PC બંનેમાં ચાલે",
    trust3Desc:
      "ફોનમાં જ સરળતાથી વાપરી શકાય અને PWA એપ તરીકે ઇન્સ્ટોલ પણ કરી શકાય છે.",
    sizeChartTitle: "ઓફિશિયલ પરીક્ષા ફોટો અને સહી સાઇઝ ચાર્ટ (2026)",
    sizeChartSub:
      "મુખ્ય પરીક્ષાઓ માટે જરૂરી પિક્સેલ અને KB સાઇઝની યાદી. 1 ક્લિકમાં રિસાઇઝ કરવા પરીક્ષા પર ક્લિક કરો.",
    resizeNow: "રિસાઇઝ કરો →",
    footerDesc:
      "કોલેજ સ્ટુડન્ટ્સ, એન્જિનિયરિંગ, JEE/NEET, કોમર્સ અને સરકારી પરીક્ષા (OJAS, SSC, UPSC) માટે ફ્રી અને 100% બ્રાઉઝર-આધારિત ટૂલ્સ. તમારા ડોક્યુમેન્ટ્સ તમારા ડિવાઇસની બહાર જતા નથી.",
    footerPopular: "લોકપ્રિય ટૂલ્સ",
    footerPresets: "પરીક્ષા પ્રીસેટ્સ",
    step1Title: "1. પરીક્ષા પ્રીસેટ પસંદ કરો (1-ક્લિક ઓટો સાઇઝ)",
    step2Title: "2. અપલોડ કરો અને સેટિંગ્સ બદલો",
    step3Title: "3. આઉટપુટ પ્રિવ્યુ અને ડાઉનલોડ",
    uploadLabel: "ફોટો અથવા સહી અપલોડ કરવા ક્લિક કરો",
    processBtn: "રિસાઇઝ અને કોમ્પ્રેસ કરો",
    processingBtn: "પ્રોસેસ થઈ રહ્યું છે...",
    downloadJpg: "JPG ડાઉનલોડ કરો",
    faqHeading: "વારંવાર પૂછાતા પ્રશ્નો (FAQ)",
    relatedHeading: "સંબંધિત ફોર્મ ટૂલ્સ",
    shareWhatsApp: "WhatsApp પર શેર કરો",
    pinnedToolsTitle: "પિન કરેલા ટૂલ્સ (Favorites)",
    homeGuideTitle: "સરકારી અને સ્પર્ધાત્મક પરીક્ષાના ફોર્મ માટે ડોક્યુમેન્ટ કેવી રીતે તૈયાર કરવા",
    homeGuideSteps: [
      "ઉપરથી જરૂરી ટૂલ પસંદ કરો (ફોટો અને સહી રિસાઇઝર, KB કોમ્પ્રેસર, ફોટો પર તારીખ, કે PDF મર્જર).",
      "તમારી પરીક્ષાનો પ્રીસેટ પસંદ કરો (દા.ત. OJAS 15KB, SSC 20-50KB, UPSC, NEET, કે PAN) અથવા કસ્ટમ સાઇઝ નાખો.",
      "તમારા ફોન કે PC માંથી ફોટો, સહી કે PDF અપલોડ કરો — કોઈ પણ ફાઇલ સર્વર પર અપલોડ થતી નથી.",
      "પ્રોસેસ / કોમ્પ્રેસ બટન દબાવીને તરત જ તૈયાર JPG કે PDF ફાઇલ ડાઉનલોડ કરો.",
    ],
    homeFaqs: [
      {
        question: "ગુજરાત OJAS અને GPSC માટે ફોટો 15 KB થી ઓછો કેવી રીતે કરવો?",
        answer:
          "અમારું OJAS / GPSC Photo Resizer ખોલો, તમારો પાસપોર્ટ ફોટો અપલોડ કરો અને ક્રોપ સેટ કરીને Resize & Compress Now પર ક્લિક કરો. તે આપમેળે 120×150 px અને 15 KB થી ઓછી JPG સાઇઝ બનાવી દેશે.",
      },
      {
        question: "શું મારું આધાર કાર્ડ, માર્કશીટ અને ફોટો FormSeva Hub પર સુરક્ષિત છે?",
        answer:
          "હા, 100% સુરક્ષિત. ફોટો રિસાઇઝ, KB કોમ્પ્રેસ અને PDF મર્જ બધું તમારા જ બ્રાઉઝરમાં થાય છે. તમારી ફાઇલો તમારા ડિવાઇસની બહાર જતી નથી.",
      },
      {
        question: "SSC ફોર્મ માટે ફોટો પર નામ અને તારીખ (DOP) કેવી રીતે લખવી?",
        answer:
          "અમારું Name & Date on Photo (DOP) ટૂલ ખોલો, ફોટો અપલોડ કરો, તમારું નામ અને તારીખ નાખો અને સફેદ પટ્ટી સાથે JPG ડાઉનલોડ કરો.",
      },
      {
        question: "શું હું એકથી વધુ માર્કશીટ PDF ને ફ્રીમાં 1 PDF માં જોડી શકું?",
        answer:
          "હા, PDF Merger ટૂલ ખોલો, 2 કે વધુ PDF ફાઇલો પસંદ કરો, ઉપર-નીચે ક્રમ ગોઠવો અને Merge PDFs Now પર ક્લિક કરો.",
      },
    ],
    tools: {
      "photo-resizer": {
        title: "પરીક્ષા ફોટો અને સહી રિસાઇઝર",
        hint: "OJAS, SSC, UPSC, NEET, PAN માટે 1-ક્લિક સાઇઝ",
        desc: "ઓફિશિયલ પ્રીસેટ્સથી ફોટો કે સહીને ચોક્કસ પિક્સેલ અને KB (15KB, 20-50KB, 100KB) માં સેટ કરો.",
      },
      "kb-compressor": {
        title: "ચોક્કસ KB ઇમેજ કોમ્પ્રેસર",
        hint: "ફોટો કે ડોક્યુમેન્ટની સાઇઝ ચોક્કસ KB માં ઘટાડો",
        desc: "કોઈપણ JPG, PNG કે WebP ઇમેજને સ્પષ્ટતા જાળવીને 15KB, 20KB, 50KB, 100KB માં કોમ્પ્રેસ કરો.",
      },
      "date-on-photo": {
        title: "ફોટો પર નામ અને તારીખ (DOP)",
        hint: "ફોટો નીચે નામ અને Date of Photo (DOP) લખો",
        desc: "SSC, રેલવે અને સરકારી પરીક્ષાઓ માટે ફોટો નીચે સફેદ પટ્ટીમાં નામ અને તારીખ ઉમેરો.",
      },
      "pdf-merger": {
        title: "PDF મર્જર અને પેજ ઓર્ડર",
        hint: "માર્કશીટ અને સર્ટિફિકેટ 1 PDF માં જોડો",
        desc: "એકથી વધુ PDF ફાઇલોને એક PDF માં જોડો, પેજ ઉપર-નીચે ગોઠવો અને તરત ડાઉનલોડ કરો.",
      },
      "jpg-to-pdf": {
        title: "JPG / PNG થી A4 PDF કન્વર્ટર",
        hint: "સ્કેન કરેલા ફોટામાંથી A4 PDF બનાવો",
        desc: "મોબાઇલથી પાડેલા ડોક્યુમેન્ટના ફોટાને પોર્ટલ અપલોડ માટે ચોખ્ખી A4 PDF માં ફેરવો.",
      },
      "age-calculator": {
        title: "પરીક્ષા ઉંમર અને પાત્રતા કેલ્ક્યુલેટર",
        hint: "કટ-ઓફ તારીખ મુજબ ચોક્કસ ઉંમર ગણો",
        desc: "કોઈપણ કટ-ઓફ તારીખ મુજબ વર્ષ, મહિના અને દિવસમાં ઉંમર ગણો અને કેટેગરી છૂટછાટ તપાસો.",
      },
      "percentage-cgpa": {
        title: "ટકાવારી અને CGPA કેલ્ક્યુલેટર",
        hint: "CGPA માંથી % અને વિષયોના કુલ ગુણ ગણો",
        desc: "CGPA/SPI ને ટકાવારીમાં (9.5x કે 10x) ફેરવો અને વિષય મુજબ કુલ ગુણ તથા ટકા ગણો.",
      },
      "biodata-maker": {
        title: "ઇન્સ્ટન્ટ બાયોડેટા / રિઝ્યુમ PDF",
        hint: "1 મિનિટમાં ક્લીન જોબ/સરકારી બાયોડેટા PDF",
        desc: "સરળ ફોર્મ ભરીને 1-પેજનો પ્રોફેશનલ બાયોડેટા અથવા રિઝ્યુમ PDF પ્રિન્ટ/સેવ કરો.",
      },
      "signature-cleaner": {
        title: "સહી વ્હાઇટનર અને ક્લીનર",
        hint: "કાગળ પરની સહીનો ગ્રે શેડો હટાવી પ્યોર વ્હાઇટ BG કરો",
        desc: "ફોનથી પાડેલા સહીના ફોટામાંથી ગ્રે શેડો દૂર કરી સફેદ બેકગ્રાઉન્ડ અને 15KB/20KB સાઇઝ બનાવો.",
      },
      "photo-sheet": {
        title: "પાસપોર્ટ ફોટો શીટ (4×6 / A4)",
        hint: "1 ફોટામાંથી 8 કે 20 પાસપોર્ટ ફોટાની પ્રિન્ટ શીટ",
        desc: "કટ લાઇન સાથે 300 DPI પ્રિન્ટેબલ 4×6 (8 ફોટા) અથવા A4 (20 ફોટા) શીટ 1 ક્લિકમાં બનાવો.",
      },
      "pdf-compressor": {
        title: "ચોક્કસ KB PDF કોમ્પ્રેસર",
        hint: "માર્કશીટ PDF ની સાઇઝ 100KB / 200KB / 500KB કરો",
        desc: "મોટી સ્કેન કરેલી માર્કશીટ અને સર્ટિફિકેટ PDF ને તમારા જ બ્રાઉઝરમાં 100KB, 200KB કે 500KB થી ઓછી કરો.",
      },
      "typing-test": {
        title: "અંગ્રેજી અને ગુજરાતી ટાઇપિંગ ટેસ્ટ",
        hint: "GSSSB અને ક્લાર્ક પરીક્ષા માટે WPM પ્રેક્ટિસ",
        desc: "1, 2 કે 5 મિનિટની અંગ્રેજી અને ગુજરાતી ટાઇપિંગ સ્પીડ ટેસ્ટ લાઇવ WPM અને ચોકસાઈ સાથે આપો.",
      },
      "dv-checklist": {
        title: "ડોક્યુમેન્ટ વેરિફિકેશન (DV) ચેકલિસ્ટ",
        hint: "પરીક્ષા DV માટે બધા ડોક્યુમેન્ટની સેવેબલ યાદી",
        desc: "10th, 12th, LC, જાતિ, નોન-ક્રિમી લેયર, EWS અને આધારની પ્રિન્ટેબલ ચેકલિસ્ટ.",
      },
      "pdf-splitter": {
        title: "PDF પેજ સ્પ્લિટર અને રિમૂવર",
        hint: "PDF માંથી જરૂરી પેજ અલગ કાઢો કે વધારાનું પેજ હટાવો",
        desc: "કોઈપણ PDF માંથી ફક્ત જરૂરી પેજ પસંદ કરો અથવા નકામા પેજ હટાવી નવી PDF ડાઉનલોડ કરો.",
      },
      "exam-score": {
        title: "નેગેટિવ માર્કિંગ અને સ્કોર કેલ્ક્યુલેટર",
        hint: "આન્સર કી પરથી -0.25 / -0.33 સાથે ચોક્કસ સ્કોર ગણો",
        desc: "GPSC, SSC, UPSC અને NEET માટે નેગેટિવ માર્કિંગ બાદ નેટ સ્કોર, ટકા અને ચોકસાઈ તપાસો.",
      },
      "photo-bg-changer": {
        title: "ફોટો બેકગ્રાઉન્ડ ચેન્જર",
        hint: "પાસપોર્ટ ફોટાનું બેકગ્રાઉન્ડ સફેદ કે લાઇટ બ્લુ કરો",
        desc: "પરીક્ષા અને પાસપોર્ટ ફોર્મ માટે તમારા ફોટા પાછળ Pure White અથવા Studio Light Blue બેકગ્રાઉન્ડ સેટ કરો.",
      },
      "pdf-unlocker": {
        title: "e-આધાર અને PDF પાસવર્ડ રિમૂવર",
        hint: "e-આધાર કે લોક્ડ PDF માંથી પાસવર્ડ હટાવો",
        desc: "e-આધાર અને ડિજીલોકર માર્કશીટ PDF માંથી પાસવર્ડ તમારા જ બ્રાઉઝરમાં ફ્રીમાં દૂર કરો.",
      },
      "salary-calculator": {
        title: "સરકારી નોકરી પગાર કેલ્ક્યુલેટર",
        hint: "7મા પગાર પંચ (DA, HRA, NPS) મુજબ પગાર ગણો",
        desc: "GPSC, SSC, UPSC, ક્લાર્ક અને PSI માટે માસિક ગ્રોસ અને ઇન-હેન્ડ પગાર ગણો.",
      },
      "word-counter": {
        title: "શબ્દ, અક્ષર અને કેસ કાઉન્ટર",
        hint: "ફોર્મની અક્ષર લિમિટ તપાસો અને UPPER/lowercase કરો",
        desc: "શબ્દો, અક્ષરો અને લાઇન ગણો તથા ટેક્સ્ટને UPPERCASE, lowercase કે Title Case માં ફેરવો.",
      },
      "image-converter": {
        title: "ઇમેજ ફોર્મેટ કન્વર્ટર (JPG / PNG / WebP)",
        hint: "PNG / WebP ફોટાને 1 ક્લિકમાં JPG માં બદલો",
        desc: "કોઈપણ PNG, WebP કે JPG ફોટાને તમારા જ બ્રાઉઝરમાં JPG, PNG કે WebP માં કન્વર્ટ કરો.",
      },
      "digital-signature": {
        title: "ડિજિટલ સિગ્નેચર મેકર (Draw Sign)",
        hint: "સ્ક્રીન પર સહી દોરીને PNG કે 15KB JPG ડાઉનલોડ કરો",
        desc: "આંગળી કે માઉસથી ડિજિટલ સહી બનાવો અને ટ્રાન્સપરન્ટ PNG અથવા સફેદ BG JPG માં સેવ કરો.",
      },
      "pdf-signer": {
        title: "PDF સાઇનર (PDF પર સહી કરો)",
        hint: "પ્રિન્ટ કાઢ્યા વગર કોઈપણ PDF પર સહી લગાવો",
        desc: "તમારા બ્રાઉઝરમાં જ કોઈપણ PDF પેજ પર ડિજિટલ સહી લગાવીને Signed PDF ડાઉનલોડ કરો.",
      },
      "thumb-declaration": {
        title: "થમ્બ અને ડિક્લેરેશન રિસાઇઝર",
        hint: "IBPS, SBI, NEET માટે 240×240 થમ્બ અને 800×400 ડિક્લેરેશન",
        desc: "લેફ્ટ થમ્બ ઇમ્પ્રેશન અને હેન્ડ-રિટન ડિક્લેરેશનને સફેદ બેકગ્રાઉન્ડ સાથે ચોક્કસ KB માં સેટ કરો.",
      },
      "qr-generator": {
        title: "QR કોડ જનરેટર (Link / UPI)",
        hint: "વેબસાઇટ, રિઝ્યુમ લિંક કે UPI પેમેન્ટ QR બનાવો",
        desc: "કોઈપણ લિંક, ટેક્સ્ટ કે UPI ID માટે હાઇ-રિઝોલ્યુશન QR કોડ ફ્રીમાં બનાવો.",
      },
      "camera-photo": {
        title: "લાઇવ કેમેરા પાસપોર્ટ ફોટો",
        hint: "કેમેરાથી સીધો ફોટો પાડી ક્રોપ અને 15KB/50KB કરો",
        desc: "ફોન કે વેબકેમથી પાસપોર્ટ ફોટો પાડો, ક્રોપ કરો અને OJAS/SSC માટે JPG ડાઉનલોડ કરો.",
      },
      "rent-receipt": {
        title: "HRA રેન્ટ રિસીપ્ટ PDF",
        hint: "ટેક્સ HRA ક્લેમ માટે 1 મિનિટમાં પ્રિન્ટેબલ ભાડાની રસીદ PDF",
        desc: "ભાડૂઆત, મકાનમાલિક અને માસિક ભાડાની વિગત ભરીને ક્લીન Rent Receipt PDF સેવ કરો.",
      },
      "study-timer": {
        title: "પરીક્ષા કાઉન્ટડાઉન અને સ્ટડી ટાઇમર",
        hint: "પરીક્ષામાં કેટલા દિવસ બાકી અને 25/50-મિનિટ ફોકસ ટાઇમર",
        desc: "આવનારી પરીક્ષાની તારીખો ટ્રેક કરો અને Pomodoro સ્ટડી ટાઇમરથી ધ્યાન કેન્દ્રિત કરો.",
      },
      "sgpa-calculator": {
        title: "સેમેસ્ટર SGPA થી CGPA કેલ્ક્યુલેટર",
        hint: "Sem 1–8 SPI/SGPA માંથી GTU CPI, CGPA અને % ગણો",
        desc: "સેમેસ્ટર 1 થી 8 ના SGPA અને ક્રેડિટ પરથી કુલ CGPA/CPI અને યુનિવર્સિટી ટકાવારી ગણો.",
      },
      "attendance-calculator": {
        title: "75% એટેન્ડન્સ કેલ્ક્યુલેટર",
        hint: "75% હાજરી માટે કેટલા લેક્ચર ભરવા કે બંક થાય તે ગણો",
        desc: "કોલેજમાં 75% હાજરી જાળવવા વધુ કેટલા ક્લાસ ભરવા પડશે કે કેટલા બંક કરી શકાય તે તરત જાણો.",
      },
      "target-cgpa-calculator": {
        title: "ટાર્ગેટ CGPA પ્રિડિક્ટર",
        hint: "7.5 કે 8.0 CGPA માટે આવતા સેમેસ્ટરમાં કેટલી SGPA જોઈએ",
        desc: "તમારા ટાર્ગેટ CGPA સુધી પહોંચવા બાકીના સેમેસ્ટર કે ક્રેડિટમાં કેટલી SGPA લાવવી પડશે તે ગણો.",
      },
      "front-page-maker": {
        title: "અસાઇનમેન્ટ ફ્રન્ટ પેજ PDF",
        hint: "કોલેજ અસાઇનમેન્ટ અને પ્રેક્ટિકલ ફાઇલ માટે A4 કવર પેજ",
        desc: "1 મિનિટમાં કોલેજ અસાઇનમેન્ટ, લેબ પ્રેક્ટિકલ કે પ્રોજેક્ટ માટે સ્વચ્છ A4 ફ્રન્ટ પેજ PDF બનાવો.",
      },
      "self-attest-pdf": {
        title: "સેલ્ફ-અટેસ્ટેડ અને વોટરમાર્ક",
        hint: "માર્કશીટ/આધાર પર Self-Attested સ્ટેમ્પ અને વોટરમાર્ક",
        desc: "એડમિશન કે સ્કોલરશિપ ફોર્મ માટે PDF કે ફોટા પર Self-Attested + Date સ્ટેમ્પ અને વોટરમાર્ક લગાવો.",
      },
      "internal-marks-calculator": {
        title: "પાસિંગ અને એક્સટર્નલ માર્ક્સ કેલ્ક્યુલેટર",
        hint: "ઇન્ટરનલ માર્ક્સ પરથી એક્સટર્નલ પરીક્ષામાં પાસ થવા કેટલા માર્ક્સ જોઈએ",
        desc: "તમારા ઇન્ટરનલ / મિડ-સેમ માર્ક્સ પરથી ફાઇનલ પરીક્ષામાં પાસ થવા કે A/B ગ્રેડ માટે જરૂરી માર્ક્સ ગણો.",
      },
      "notes-scanner-pdf": {
        title: "નોટ્સ સ્કેનર (ક્લીન B&W PDF)",
        hint: "નોટબુક કે બોર્ડના ફોટાને શાર્પ Black & White A4 PDF બનાવો",
        desc: "હાથે લખેલી નોટ્સ કે વ્હાઇટબોર્ડના ફોટાને B&W અથવા Magic Color A4 PDF માં બદલો — વોટરમાર્ક વગર.",
      },
      "timetable-maker": {
        title: "વીકલી ટાઇમટેબલ PDF મેકર",
        hint: "સોમ-શનિ કોલેજ લેક્ચર કે પરીક્ષા સ્ટડી ટાઇમટેબલ PDF બનાવો",
        desc: "સોમવાર થી શનિવારનું કોલેજ કે પરીક્ષાનું ટાઇમટેબલ બનાવી 1 ક્લિકમાં પ્રિન્ટેબલ A4 PDF સેવ કરો.",
      },
      "citation-generator": {
        title: "APA / MLA / IEEE સાઇટેશન મેકર",
        hint: "પ્રોજેક્ટ રિપોર્ટ માટે 1-ક્લિક APA, MLA, IEEE રેફરન્સ",
        desc: "કોલેજ પ્રોજેક્ટ રિપોર્ટ કે રિસર્ચ પેપર માટે વેબસાઇટ, બુક અને જર્નલના APA, MLA, IEEE રેફરન્સ બનાવો.",
      },
      "pdf-page-numbers": {
        title: "PDF પેજ નંબર અને રોટેટ",
        hint: "પ્રોજેક્ટ PDF માં Page 1 of N નંબર અને પેજ રોટેટ કરો",
        desc: "PDF ફાઇલમાં સ્વચ્છ પેજ નંબર લગાવો અને આડા-ઊંધા પેજ 90°/180° રોટેટ કરો — 100% પ્રાઇવેટ.",
      },
      "education-loan-emi": {
        title: "એજ્યુકેશન લોન EMI કેલ્ક્યુલેટર",
        hint: "ઉચ્ચ અભ્યાસ લોનનો માસિક EMI અને વ્યાજ ગણો",
        desc: "B.Tech, MBBS, MBA કે વિદેશ અભ્યાસ માટે એજ્યુકેશન લોનનો માસિક EMI અને કુલ વ્યાજ ગણો.",
      },
      "flashcards": {
        title: "સ્ટડી ફ્લેશકાર્ડ્સ (રિવિઝન)",
        hint: "GPSC, UPSC, NEET માટે ફ્લિપ Q&A ફ્લેશકાર્ડ્સ બનાવો",
        desc: "પરીક્ષાના ઝડપી રિવિઝન માટે Question અને Answer ફ્લેશકાર્ડ્સ બનાવો અને બ્રાઉઝરમાં સેવ રાખો.",
      },
      "hostel-budget": {
        title: "હોસ્ટેલ / PG બજેટ ટ્રેકર",
        hint: "મેસ, ભાડું અને રોજનો ખર્ચ ટ્રેક કરી બાકી બજેટ જુઓ",
        desc: "મહિનાની પોકેટ મનીમાંથી મેસ, ભાડું અને બુક્સનો ખર્ચ ટ્રેક કરી રોજની ખર્ચ મર્યાદા જાણો.",
      },
      "omr-grader": {
        title: "MCQ OMR શીટ ચેકર",
        hint: "NEET, JEE, SSC, GPSC મોક ટેસ્ટ OMR અને નેગેટિવ માર્કિંગ ચેકર",
        desc: "A/B/C/D OMR બબલ્સ માર્ક કરો, આન્સર કી નાખો અને નેગેટિવ માર્કિંગ સાથે ચોક્કસ સ્કોર જાણો.",
      },
      "merit-calculator": {
        title: "બોર્ડ + એન્ટ્રન્સ મેરિટ કેલ્ક્યુલેટર",
        hint: "ધો. 12 બોર્ડ + GUJCET / CET 50-50 કે 60-40 મેરિટ ગણો",
        desc: "ધોરણ 12 બોર્ડ અને એન્ટ્રન્સ પરીક્ષાના માર્ક્સ પરથી એડમિશન મેરિટ ટકાવારી ગણો.",
      },
      "pdf-to-text": {
        title: "PDF થી ટેક્સ્ટ એક્સટ્રેક્ટર",
        hint: "સિલેબસ કે નોટ્સ PDF માંથી બધો ટેક્સ્ટ 1-ક્લિકમાં કોપી કરો",
        desc: "કોઈ પણ PDF નોટ્સ કે ઈ-બુકમાંથી ટેક્સ્ટ કાઢીને કોપી કરો અથવા .TXT ડાઉનલોડ કરો.",
      },
      "unit-converter": {
        title: "સાયન્સ યુનિટ કન્વર્ટર",
        hint: "Length, Mass, Temp, KB/MB/GB, Area અને Speed કન્વર્ટ કરો",
        desc: "વિજ્ઞાન અને એન્જિનિયરિંગના વિદ્યાર્થીઓ માટે ઝડપી યુનિટ કન્વર્ટર.",
      },
      "base-converter": {
        title: "બાઇનરી / ડેસિમલ / હેક્સ કન્વર્ટર",
        hint: "BCA, MCA, CE/IT માટે Binary, Octal, Decimal અને Hex કન્વર્ટર",
        desc: "બાઇનરી (Base 2), ઓક્ટલ (Base 8), ડેસિમલ (Base 10) અને હેક્ઝાડેસિમલ (Base 16) વચ્ચે તરત કન્વર્ટ કરો.",
      },
      "number-to-words": {
        title: "નંબર થી શબ્દો (રૂપિયા કન્વર્ટર)",
        hint: "ફી ચલણ, DD કે ચેક માટે રકમને અંગ્રેજી શબ્દોમાં લખો",
        desc: "કોઈ પણ રકમને ભારતીય (લાખ/કરોડ) અને ઇન્ટરનેશનલ અંગ્રેજી શબ્દોમાં 1 ક્લિકમાં બદલો.",
      },
      "text-formatter": {
        title: "PDF ટેક્સ્ટ ક્લીનર અને કેસ ફોર્મેટર",
        hint: "PDF માંથી કોપી કરેલો ટેક્સ્ટ ક્લીન કરો અને Title/UPPERCASE બદલો",
        desc: "PDF ના તૂટેલા લાઇન બ્રેક્સ સુધારો, વધારાની સ્પેસ હટાવો અને ટેક્સ્ટ કેસ બદલો.",
      },
      "equation-solver": {
        title: "ક્વાડ્રેટિક અને લીનિયર ઇક્વેશન સોલ્વર",
        hint: "ax² + bx + c = 0 ના મૂળ અને (x, y) સમીકરણ ઉકેલો",
        desc: "દ્વિઘાત સમીકરણ અને 2-ચલ સુરેખ સમીકરણો તરત જ ઉકેલો.",
      },
      "resume-builder": {
        title: "સ્ટુડન્ટ રિઝ્યુમ / CV PDF મેકર",
        hint: "કેમ્પસ પ્લેસમેન્ટ અને ઇન્ટર્નશિપ માટે 1-પેજ ATS રિઝ્યુમ PDF",
        desc: "કોલેજ પ્લેસમેન્ટ અને ઇન્ટર્નશિપ માટે સ્વચ્છ, ATS-ફ્રેન્ડલી ફ્રેશર રિઝ્યુમ PDF બનાવો.",
      },
      "subject-sgpa-calculator": {
        title: "વિષય મુજબ SGPA / SPI કેલ્ક્યુલેટર",
        hint: "દરેક વિષયના ક્રેડિટ અને ગ્રેડ (AA/AB/BB) પરથી SGPA ગણો",
        desc: "એક સેમેસ્ટરના બધા વિષયોના ક્રેડિટ અને ગ્રેડ પરથી ચોક્કસ SGPA/SPI ગણો.",
      },
      "study-planner": {
        title: "સિલેબસ અને રિવિઝન ટ્રેકર",
        hint: "પરીક્ષાના ચેપ્ટર્સ Pending / Revised / Mastered ટ્રેક કરો",
        desc: "પરીક્ષાના સિલેબસના પ્રકરણો અને રિવિઝનની પ્રગતિ બ્રાઉઝરમાં સેવ રાખો.",
      },
      "mock-stopwatch": {
        title: "મોક ટેસ્ટ લેપ સ્ટોપવોચ",
        hint: "દરેક પ્રશ્નમાં કેટલી સેકન્ડ લાગી અને એવરેજ સ્પીડ તપાસો",
        desc: "ગણિત, રિઝનિંગ કે કોડિંગ પ્રશ્નો સોલ્વ કરવાની ઝડપ લેપ સ્ટોપવોચથી માપો.",
      },
      "best-of-five": {
        title: "બેસ્ટ ઓફ 5 અને PCM/PCB કેલ્ક્યુલેટર",
        hint: "ધો. 10 / 12 બોર્ડના Best of 5 અને PCM/PCB % તરત ગણો",
        desc: "ધોરણ 10 કે 12 બોર્ડના માર્ક્સ પરથી Overall %, Best of 5 %, અને Core PCM/PCB % ગણો.",
      },
      "application-tracker": {
        title: "ફોર્મ અને સ્કોલરશિપ ટ્રેકર",
        hint: "પરીક્ષા, સ્કોલરશિપ અને ઇન્ટર્નશિપ Application ID સેવ રાખો",
        desc: "તમારા પરીક્ષા ફોર્મ, સ્કોલરશિપ ID અને છેલ્લી તારીખ બ્રાઉઝરમાં લોકલી સેવ રાખો.",
      },
      "date-difference": {
        title: "બે તારીખ વચ્ચેના દિવસોનું કેલ્ક્યુલેટર",
        hint: "2 પરીક્ષા વચ્ચે કેટલા દિવસનો ગેપ છે તે ગણો",
        desc: "કોઈ પણ બે તારીખ વચ્ચેના ચોક્કસ દિવસો, અઠવાડિયા, મહિના અને વર્ષ ગણો.",
      },
      "sip-calculator": {
        title: "સ્ટુડન્ટ SIP અને બચત કેલ્ક્યુલેટર",
        hint: "પોકેટ મનીમાંથી મહિને ₹500–₹2000 બચતનું વળતર ગણો",
        desc: "મહિનાની નાની બચત કે સ્ટાઇપેન્ડ કમ્પાઉન્ડિંગથી કેટલી વધશે તે ગણો.",
      },
      "rank-estimator": {
        title: "પર્સન્ટાઇલ થી રેન્ક કેલ્ક્યુલેટર",
        hint: "JEE, GUJCET, CAT પર્સન્ટાઇલ પરથી અંદાજિત રેન્ક જાણો",
        desc: "તમારા પર્સન્ટાઇલ અને કુલ ઉમેદવારો પરથી અંદાજિત રેન્ક ગણો.",
      },
      "statistics-calculator": {
        title: "Mean, Median, Mode અને Std Dev",
        hint: "આંકડાશાસ્ત્ર અને લેબ રીડિંગ માટે Mean, Median, Mode ગણો",
        desc: "કોઈ પણ નંબર લિસ્ટમાંથી Mean, Median, Mode, Variance અને Standard Deviation ગણો.",
      },
      "leave-letter-maker": {
        title: "રજા અને બોનાફાઇડ લેટર મેકર",
        hint: "મેડિકલ રજા, પરીક્ષા રજા અને બોનાફાઇડ અરજી 1-ક્લિકમાં બનાવો",
        desc: "કોલેજ કે શાળા માટે ફોર્મલ રજા ચિઠ્ઠી અને બોનાફાઇડ અરજી કોપી કે પ્રિન્ટ કરો.",
      },
      "scientific-calculator": {
        title: "સાયન્ટિફિક કેલ્ક્યુલેટર",
        hint: "Sin, Cos, Tan, Log, Ln, √, xʸ અને History સાથે",
        desc: "DEG/RAD મોડ અને હિસ્ટ્રી સાથે ઓનલાઇન સાયન્ટિફિક કેલ્ક્યુલેટર.",
      },
      "aptitude-calculator": {
        title: "એપ્ટિટ્યુડ હેલ્પર (P&L / SI-CI)",
        hint: "નફો-ખોટ %, સાદું/ચક્રવૃદ્ધિ વ્યાજ અને ઝડપ-અંતર-સમય સોલ્વર",
        desc: "પ્લેસમેન્ટ અને SSC/GPSC પરીક્ષા માટે નફો-ખોટ, SI/CI અને સ્પીડના દાખલા તરત ગણો.",
      },
      "lcm-hcf-calculator": {
        title: "LCM, HCF અને અવિભાજ્ય અવયવો",
        hint: "2 કે વધુ સંખ્યાના LCM, HCF/GCD અને Prime Factors ગણો",
        desc: "ગણિત અને સ્પર્ધાત્મક પરીક્ષા માટે LCM, HCF અને અવિભાજ્ય અવયવો 1-ક્લિકમાં મેળવો.",
      },
      "matrix-calculator": {
        title: "2×2 અને 3×3 મેટ્રિક્સ સોલ્વર",
        hint: "Matrix નો Determinant |A|, Transpose અને Inverse ગણો",
        desc: "ધો. 12 સાયન્સ અને એન્જિનિયરિંગ ગણિત માટે 2×2 અને 3×3 મેટ્રિક્સ તરત ઉકેલો.",
      },
      "resistor-ohms-calculator": {
        title: "રેઝિસ્ટર અને ઓહ્મનો નિયમ",
        hint: "4-બેન્ડ રેઝિસ્ટર કલર કોડ અને V=I×R પાવર કેલ્ક્યુલેટર",
        desc: "ફિઝિક્સ અને EC/EE લેબ માટે 4-બેન્ડ રેઝિસ્ટર અને Ohm's Law તરત ગણો.",
      },
      "permutation-combination": {
        title: "પર્મ્યુટેશન અને કોમ્બિનેશન",
        hint: "JEE, CAT અને ગણિત માટે nPr, nCr અને Factorial (n!) ગણો",
        desc: "n=100 સુધી nPr, nCr અને Factorial (n!) તરત જ ગણો.",
      },
      "geometry-calculator": {
        title: "2D અને 3D ભૂમિતિ કેલ્ક્યુલેટર",
        hint: "વર્તુળ, ત્રિકોણ, નળાકાર, શંકુ અને ગોળાનું ક્ષેત્રફળ/ઘનફળ",
        desc: "2D અને 3D આકારોનું ક્ષેત્રફળ, પરિમિતિ, પૃષ્ઠફળ અને ઘનફળ 1-ક્લિકમાં ગણો.",
      },
      "password-generator": {
        title: "પરીક્ષા પોર્ટલ પાસવર્ડ જનરેટર",
        hint: "OJAS, SSC, UPSC અને NTA માટે મજબૂત પાસવર્ડ બનાવો",
        desc: "પરીક્ષા પોર્ટલના નિયમો મુજબ મજબૂત પાસવર્ડ બ્રાઉઝરમાં લોકલી બનાવો.",
      },
      "roman-numerals": {
        title: "રોમન અંક કન્વર્ટર",
        hint: "1 થી 3999 સંખ્યા અને રોમન અંકો (2026 ↔ MMXXVI) બદલો",
        desc: "કોઈ પણ પૂર્ણ સંખ્યા (1–3999) ને રોમન અંકોમાં અને પાછા સંખ્યામાં ફેરવો.",
      },
      "truth-table": {
        title: "બુલિયન ટ્રુથ ટેબલ જનરેટર",
        hint: "CS/IT માટે AND, OR, XOR, NOT ટ્રુથ ટેબલ બનાવો",
        desc: "2-વેરિએબલ અને 3-વેરિએબલ બુલિયન એક્સપ્રેશન માટે ટ્રુથ ટેબલ તરત બનાવો.",
      },
      "ascii-converter": {
        title: "ટેક્સ્ટ ↔ ASCII અને બાઇનરી",
        hint: "ટેક્સ્ટને ASCII Decimal, Hex અને 8-bit Binary માં બદલો",
        desc: "CS અને નેટવર્કિંગ લેબ માટે ટેક્સ્ટને ASCII અને બાઇનરીમાં કન્વર્ટ કરો.",
      },
      "chemistry-calculator": {
        title: "કેમિસ્ટ્રી મોલેરિટી અને pH",
        hint: "લેબ માટે Molarity, Dilution (M₁V₁=M₂V₂) અને pH ગણો",
        desc: "11–12 સાયન્સ અને B.Sc કેમિસ્ટ્રી લેબ માટે Molarity, Dilution અને pH ગણો.",
      },
      "readability-checker": {
        title: "એસે રીડેબિલિટી ચેકર",
        hint: "નિબંધ અને SOP માં Readability અને Repeated Words તપાસો",
        desc: "તમારા નિબંધ કે અસાઇનમેન્ટનો Flesch Readability સ્કોર અને વારંવાર આવતા શબ્દો જુઓ.",
      },
      "physical-eligibility": {
        title: "પોલીસ / આર્મી PST અને BMI",
        hint: "ગુજરાત પોલીસ, PSI, SSC GD માટે ઊંચાઈ, વજન, છાતી અને BMI",
        desc: "પોલીસ, SSC GD અને આર્મી ભરતી માટે BMI, ઊંચાઈ, વજન અને છાતીની લાયકાત તપાસો.",
      },
      "subnet-calculator": {
        title: "IPv4 સબનેટ અને CIDR કેલ્ક્યુલેટર",
        hint: "IP + /CIDR પરથી Network, Broadcast, Mask અને Hosts ગણો",
        desc: "CS/IT અને નેટવર્કિંગ લેબ માટે IPv4 સબનેટિંગ તરત ગણો.",
      },
      "json-formatter": {
        title: "JSON ફોર્મેટર અને વેલિડેટર",
        hint: "કોડિંગ પ્રોજેક્ટ માટે JSON Beautify, Minify અને Syntax ચેક કરો",
        desc: "તમારા બ્રાઉઝરમાં 100% પ્રાઇવેટ JSON ફોર્મેટિંગ અને સિન્ટેક્સ ચેકર.",
      },
      "expense-splitter": {
        title: "હોસ્ટેલ અને ગ્રુપ ખર્ચ સ્પ્લિટર",
        hint: "રૂમમેટ્સ કે ટ્રિપનો ખર્ચ વહેંચી Who Pays Whom ગણો",
        desc: "હોસ્ટેલ, ટ્રિપ કે પ્રોજેક્ટ ખર્ચ સરખે ભાગે વહેંચી હિસાબ સેટલ કરો.",
      },
      "regex-tester": {
        title: "રેજેક્સ પેટર્ન ટેસ્ટર (Regex)",
        hint: "CS અને કોડિંગ માટે Regex પેટર્ન્સ લાઇવ ટેસ્ટ કરો",
        desc: "Email, Mobile અને કસ્ટમ Regular Expressions લાઇવ મેચ સાથે ટેસ્ટ કરો.",
      },
      "markdown-notes": {
        title: "માર્કડાઉન નોટ્સ થી PDF / HTML",
        hint: "Markdown નોટ્સ અને README.md ને PDF કે HTML માં બદલો",
        desc: "લાઇવ પ્રિવ્યુ સાથે Markdown નોટ્સ લખી PDF સેવ કરો કે HTML કોપી કરો.",
      },
      "complex-calculator": {
        title: "કોમ્પ્લેક્સ નંબર (a + bi)",
        hint: "12 સાયન્સ અને એન્જિનિયરિંગ ગણિત માટે (a + bi) અને Polar Form",
        desc: "કોમ્પ્લેક્સ નંબરના સરવાળા, ગુણાકાર, ભાગાકાર અને |z| ∠ θ ગણો.",
      },
      "timezone-converter": {
        title: "વિદેશ ટાઇમઝોન કન્વર્ટર (IST)",
        hint: "IELTS, GRE અને વિદેશ યુનિવર્સિટી માટે IST ↔ EST/UTC/UK",
        desc: "ભારત (IST) સમયને USA, UK, UTC અને ઓસ્ટ્રેલિયાના સમયમાં તરત ફેરવો.",
      },
      "coordinate-geometry": {
        title: "કોઓર્ડિનેટ જીઓમેટ્રી કેલ્ક્યુલેટર",
        hint: "2 બિંદુઓ પરથી Distance, Midpoint, Slope અને Line Equation",
        desc: "(x₁, y₁) અને (x₂, y₂) પરથી અંતર, મધ્યબિંદુ, ઢાળ અને રેખાનું સમીકરણ ગણો.",
      },
      "sql-formatter": {
        title: "SQL ક્વેરી ફોર્મેટર (DBMS)",
        hint: "DBMS લેબ માટે SQL ક્વેરીને વ્યવસ્થિત ફોર્મેટ કરો",
        desc: "અસ્તવ્યસ્ત SQL ક્વેરીને સ્વચ્છ કેપિટલ કીવર્ડ્સ અને ઇન્ડેન્ટેશનમાં ફોર્મેટ કરો.",
      },
      "team-randomizer": {
        title: "રેન્ડમ ટીમ અને વાઇવા પિકર",
        hint: "પ્રોજેક્ટ ગ્રુપ્સ બનાવો કે રેન્ડમ સ્ટુડન્ટ પસંદ કરો",
        desc: "વિદ્યાર્થીઓના નામમાંથી રેન્ડમ ટીમ કે પ્રેઝન્ટેશન ક્રમ 1-ક્લિકમાં બનાવો.",
      },
      "morse-code": {
        title: "મોર્સ કોડ અને ઓડિયો બીપ",
        hint: "NCC અને ઇલેક્ટ્રોનિક્સ માટે Text ↔ Morse + ઓડિયો બીપ",
        desc: "ટેક્સ્ટને મોર્સ કોડમાં ફેરવો અને બ્રાઉઝરમાં જ ઓડિયો સિગ્નલ સાંભળો.",
      },
      "csv-table-converter": {
        title: "CSV થી માર્કડાઉન અને JSON",
        hint: "Excel / CSV ડેટાને Markdown Table કે JSON માં બદલો",
        desc: "CSV અથવા Excel કોપી કરેલા ડેટાને તરત જ Markdown Table કે JSON માં ફેરવો.",
      },
      "color-converter": {
        title: "કલર પિકર (HEX/RGB/HSL)",
        hint: "વેબ ડિઝાઇન અને PPT માટે HEX, RGB, HSL કલર કન્વર્ટર",
        desc: "કોઈ પણ કલર પસંદ કરી તેનો HEX, RGB અને HSL CSS કોડ 1-ક્લિકમાં કોપી કરો.",
      },
      "aspect-ratio-calculator": {
        title: "એસ્પેક્ટ રેશિયો અને રિસાઇઝ કેલ્ક્યુલેટર",
        hint: "ફોટો, પોસ્ટર અને સ્લાઇડ માટે 16:9, 4:5 રેશિયો ગણો",
        desc: "ફોટો કે પોસ્ટરને ખેંચાયા વગર રિસાઇઝ કરવા માટે ચોક્કસ Width અને Height ગણો.",
      },
      "url-encoder": {
        title: "URL એન્કોડર અને સ્લગ મેકર",
        hint: "વેબ લેબ માટે URL Encode/Decode અને SEO Slug બનાવો",
        desc: "URL ક્વેરી સ્ટ્રિંગ Encode/Decode કરો અને ટાઇટલમાંથી ક્લીન URL Slug બનાવો.",
      },
      "gpa-scale-converter": {
        title: "10-Pt CGPA થી 4.0 US GPA",
        hint: "USA, Canada અને Germany માટે CGPA ↔ 4.0 GPA કન્વર્ટ કરો",
        desc: "ભારતીય 10-પોઇન્ટ CGPA કે % માંથી 4.0 US GPA અને German Grade ગણો.",
      },
      "vector-calculator": {
        title: "3D વેક્ટર (Dot અને Cross)",
        hint: "ફિઝિક્સ અને મિકેનિક્સ માટે A·B, A×B અને Angle θ ગણો",
        desc: "બે 3D વેક્ટરના Dot Product, Cross Product અને ખૂણો θ તરત ગણો.",
      },
      "text-diff": {
        title: "ટેક્સ્ટ અને કોડ કમ્પેર (Diff)",
        hint: "નિબંધ કે કોડના 2 વર્ઝન સરખાવી ફેરફારો જુઓ",
        desc: "બે ટેક્સ્ટ કે કોડને લાઇન-બાય-લાઇન સરખાવી ઉમેરેલી કે હટાવેલી લાઇનો જુઓ.",
      },
      "base64-encoder": {
        title: "Base64 એન્કોડર અને ડિકોડર",
        hint: "CS અને વેબ લેબ માટે Text ↔ Base64 કન્વર્ટ કરો",
        desc: "UTF-8 ટેક્સ્ટને Base64 માં અને Base64 ને પાછું ટેક્સ્ટમાં બ્રાઉઝરમાં ફેરવો.",
      },
      "exif-privacy-remover": {
        title: "ફોટો EXIF અને GPS પ્રાઇવસી રિમૂવર",
        hint: "અપલોડ પહેલા ફોટામાંથી GPS લોકેશન અને EXIF ડેટા હટાવો",
        desc: "તમારા ફોટામાંથી છુપાયેલ GPS લોકેશન અને કેમેરાની વિગતો બ્રાઉઝરમાં લોકલી દૂર કરો.",
      },
      "weighted-grade-calculator": {
        title: "વેઇટેડ કોર્સ ગ્રેડ કેલ્ક્યુલેટર",
        hint: "અસાઇનમેન્ટ, લેબ, મિડ-સેમ અને ફાઇનલ મુજબ ગ્રેડ ગણો",
        desc: "અલગ-અલગ વેઇટેજ (%) ધરાવતા કોર્સના કુલ ટકા તરત જ ગણો.",
      },
      "study-hours-allocator": {
        title: "સ્ટડી અવર્સ એલોકેટર",
        hint: "Easy / Medium / Hard વિષય મુજબ રોજના કલાક વહેંચો",
        desc: "વિષયની મુશ્કેલી મુજબ તમારા રોજના અભ્યાસના કલાકો આપમેળે વહેંચો.",
      },
      "number-properties": {
        title: "પ્રાઇમ અને નંબર પ્રોપર્ટીઝ",
        hint: "Prime, Armstrong, Palindrome અને Divisors 1-ક્લિકમાં",
        desc: "કોઈ પણ પૂર્ણાંક માટે Prime, Perfect Square, Armstrong અને અવયવો તપાસો.",
      },
      "running-pace-calculator": {
        title: "PET રનિંગ પેસ અને લેપ ગણતરી",
        hint: "પોલીસ, SSC GD અને આર્મી 1600m/5km 400m રાઉન્ડ ટાઇમ",
        desc: "ફિઝિકલ દોડ માટે 400m ટ્રેક લેપ ટાઇમ અને km/h સ્પીડ ગણો.",
      },
      "formula-cheatsheet": {
        title: "પરીક્ષા ફોર્મ્યુલા ચીટ શીટ",
        hint: "ગણિત, ફિઝિક્સ, SQL, Git અને શોર્ટકટ્સ ક્વિક રિવિઝન",
        desc: "પરીક્ષા પહેલા ઝડપી રિવિઝન માટે સર્ચેબલ અને પ્રિન્ટેબલ ફોર્મ્યુલા શીટ.",
      },
      "scientific-notation": {
        title: "સાયન્ટિફિક નોટેશન કન્વર્ટર",
        hint: "ફિઝિક્સ અને કેમિસ્ટ્રી માટે Decimal ↔ a×10ⁿ કન્વર્ટર",
        desc: "ખૂબ મોટી કે નાની સંખ્યાઓને Scientific Notation અને E-Notation માં બદલો.",
      },
      "html-escape": {
        title: "HTML એસ્કેપ / અનએસ્કેપ",
        hint: "વેબ લેબ માટે HTML < > & કોડ સુરક્ષિત રીતે Escape કરો",
        desc: "તમારા બ્રાઉઝરમાં HTML એન્ટિટીઝ (<, >, &, quotes) Escape કે Unescape કરો.",
      },
      "mental-maths-drill": {
        title: "60-સેકન્ડ મેન્ટલ મેથ્સ ડ્રિલ",
        hint: "SSC, બેંક અને CAT માટે ગણતરીની ઝડપ વધારો",
        desc: "60 સેકન્ડમાં સરવાળા, બાદબાકી, ગુણાકાર અને વર્ગના પ્રશ્નો સોલ્વ કરો.",
      },
      "multi-exam-age-checker": {
        title: "બધી પરીક્ષા ઉંમર લાયકાત ચેકર",
        hint: "એક DOB પરથી UPSC, GPSC, SSC, IBPS અને પોલીસ વયમર્યાદા તપાસો",
        desc: "તમારી જન્મ તારીખથી બધી મુખ્ય સરકારી પરીક્ષાઓની વય લાયકાત 1-ક્લિકમાં જુઓ.",
      },
      "trig-calculator": {
        title: "ત્રિકોણમિતિ (Trigonometry) ટેબલ",
        hint: "Sin, Cos, Tan, Cosec, Sec, Cot અને 0°–180° ટેબલ",
        desc: "કોઈ પણ ખૂણા માટે 6 ત્રિકોણમિતિ મૂલ્યો અને સ્ટાન્ડર્ડ એંગલ ટેબલ જુઓ.",
      },
      "scholarship-eligibility": {
        title: "સ્કોલરશિપ લાયકાત ચેકર",
        hint: "MYSY, Digital Gujarat અને NSP સ્કોલરશિપ લાયકાત તપાસો",
        desc: "આવક, કેટેગરી અને ટકાવારી પરથી મુખ્ય સ્કોલરશિપની પાત્રતા તપાસો.",
      },
      "qr-scanner": {
        title: "QR કોડ ઇમેજ સ્કેનર",
        hint: "માર્કશીટ કે સ્ક્રીનશોટમાંથી QR કોડ 1-ક્લિકમાં સ્કેન કરો",
        desc: "અપલોડ કરેલા ફોટામાંથી QR કોડની લિંક કે ટેક્સ્ટ બ્રાઉઝરમાં જ વાંચો.",
      },
      "percentage-change": {
        title: "માર્ક્સ સુધારો (% ફેરફાર)",
        hint: "જૂના અને નવા સ્કોર વચ્ચે કેટલા % વધારો-ઘટાડો થયો તે ગણો",
        desc: "બે પરીક્ષા સ્કોર કે કિંમત વચ્ચેનો ચોક્કસ % વધારો કે ઘટાડો ગણો.",
      },
      "bitwise-calculator": {
        title: "બિટવાઇઝ ઓપરેટર કેલ્ક્યુલેટર",
        hint: "C/C++/Java માટે AND (&), OR (|), XOR (^), << અને >> ગણો",
        desc: "બે સંખ્યાના Bitwise AND, OR, XOR અને Shift Binary + Decimal માં જુઓ.",
      },
      "speech-timer-calculator": {
        title: "સેમિનાર અને સ્પીચ ટાઇમર",
        hint: "સ્પીચ સ્ક્રિપ્ટ પરથી બોલવાનો સમય અને PPT સ્લાઇડ ગણો",
        desc: "તમારી સેમિનાર કે વાઇવા સ્ક્રિપ્ટ પરથી Slow, Normal અને Fast સમય ગણો.",
      },
      "stipend-calculator": {
        title: "ઇન્ટર્નશિપ સ્ટાઇપેન્ડ કેલ્ક્યુલેટર",
        hint: "માસિક સ્ટાઇપેન્ડ પરથી રોજ, કલાક અને 6 મહિનાની આવક ગણો",
        desc: "ઇન્ટર્નશિપ કે પાર્ટ-ટાઇમ જોબનો Daily, Hourly અને કુલ પગાર ગણો.",
      },
      "password-strength": {
        title: "પાસવર્ડ સ્ટ્રેન્થ ચેકર",
        hint: "પરીક્ષા પોર્ટલ માટે પાસવર્ડ મજબૂત છે કે નહીં તે ઓફલાઇન તપાસો",
        desc: "OJAS, SSC, UPSC અને NTA નિયમો મુજબ પાસવર્ડ સુરક્ષા ઓફલાઇન તપાસો.",
      },
      "periodic-lookup": {
        title: "પિરિયોડિક ટેબલ લુકઅપ (1–36)",
        hint: "JEE અને NEET માટે 1–36 તત્વોના અણુ ક્રમાંક અને ભાર શોધો",
        desc: "હાઇડ્રોજન (1) થી ક્રિપ્ટોન (36) સુધીના તત્વોની વિગતો 1-ક્લિકમાં જુઓ.",
      },
      "electricity-bill-calculator": {
        title: "હોસ્ટેલ વીજળી બિલ સ્પ્લિટર",
        hint: "મીટર રીડિંગ પરથી PG/હોસ્ટેલનું લાઇટ બિલ અને ભાગ ગણો",
        desc: "સબ-મીટર યુનિટ્સ પરથી કુલ વીજળી બિલ અને રૂમમેટ દીઠ હિસ્સો ગણો.",
      },
      "college-fee-planner": {
        title: "કોલેજ ફી ઇન્ફ્લેશન પ્લાનર",
        hint: "ભવિષ્યની ડિગ્રી ફી અને માસિક બચતનો અંદાજ ગણો",
        desc: "શિક્ષણ મોંઘવારી મુજબ ભવિષ્યની કોલેજ ફી અને જરૂરી માસિક બચત ગણો.",
      },
      "download-time-calculator": {
        title: "ડાઉનલોડ ટાઇમ કેલ્ક્યુલેટર",
        hint: "MB/GB ફાઇલ Mbps સ્પીડ પર કેટલા સમયમાં ડાઉનલોડ થશે",
        desc: "ફાઇલ સાઇઝ અને ઇન્ટરનેટ સ્પીડ પરથી ચોક્કસ ડાઉનલોડ સમય ગણો.",
      },
      "exam-countdown": {
        title: "પરીક્ષા કાઉન્ટડાઉન અને સિલેબસ ટ્રેકર",
        hint: "પરીક્ષાના બાકી દિવસો અને ચેપ્ટર મુજબ સિલેબસ % ટ્રેક કરો",
        desc: "આગામી પરીક્ષા માટે બાકી દિવસો અને રોજની વાંચન ઝડપ ટ્રેક કરો.",
      },
      "physics-motion-calculator": {
        title: "ફિઝિક્સ મોશન અને પ્રોજેક્ટાઇલ",
        hint: "પ્રોજેક્ટાઇલ રેન્જ, મહત્તમ ઊંચાઈ અને SUVAT દાખલા ઉકેલો",
        desc: "JEE/NEET માટે Projectile Motion અને SUVAT સમીકરણો તરત ગણો.",
      },
      "lab-error-calculator": {
        title: "લેબ એરર અને સિગ-ફિગ કેલ્ક્યુલેટર",
        hint: "પ્રેક્ટિકલ જર્નલ માટે % Error અને Significant Figures ગણો",
        desc: "પ્રાયોગિક % ભૂલ, સરેરાશ અનિશ્ચિતતા અને સિગ્નિફિકન્ટ ફિગર્સ ગણો.",
      },
      "revision-sheet-maker": {
        title: "કોર્નેલ નોટ્સ અને રિવિઝન શીટ",
        hint: "પરીક્ષા માટે A4 કોર્નેલ નોટ્સ કે ફોર્મ્યુલા શીટ PDF પ્રિન્ટ કરો",
        desc: "પરીક્ષા પહેલાં રિવિઝન માટે સ્વચ્છ A4 કોર્નેલ નોટ્સ અને ફોર્મ્યુલા શીટ બનાવો.",
      },
      "reading-time-calculator": {
        title: "બુક રીડિંગ ટાઇમ એસ્ટિમેટર",
        hint: "પેજ કે શબ્દો પરથી સિલેબસ વાંચવાનો કુલ સમય અને દિવસો ગણો",
        desc: "તમારી વાંચન ઝડપ મુજબ ચોપડી કે PDF પૂરી કરવાનો અંદાજિત સમય ગણો.",
      },
      "cover-letter-maker": {
        title: "ઇન્ટર્નશિપ કવર લેટર મેકર",
        hint: "ઇન્ટર્નશિપ કે સ્કોલરશિપ માટે 1-પેજ કવર લેટર PDF બનાવો",
        desc: "કોલેજ ઇન્ટર્નશિપ, ફ્રેશર જોબ કે સ્કોલરશિપ માટે પ્રોફેશનલ કવર લેટર બનાવો.",
      },
      "organic-reactions-guide": {
        title: "ઓર્ગેનિક નેમ રિએક્શન્સ અને IUPAC",
        hint: "JEE/NEET માટે Name Reactions અને IUPAC પ્રાયોરિટી ટેબલ",
        desc: "Aldol, Cannizzaro, Wurtz જેવી ઓર્ગેનિક પ્રક્રિયાઓ અને IUPAC ક્રમ શોધો.",
      },
      "dsa-complexity-guide": {
        title: "DSA Big-O કોમ્પ્લેક્સિટી ગાઇડ",
        hint: "Sorting, Trees અને Graphs ની Time/Space Complexity ટેબલ",
        desc: "CS/IT વિદ્યાર્થીઓ અને કોડિંગ ઇન્ટરવ્યુ માટે Big-O કોમ્પ્લેક્સિટી ચીટશીટ.",
      },
      "bonafide-letter-maker": {
        title: "બોનાફાઇડ અને TC અરજી મેકર",
        hint: "સ્કોલરશિપ, બસ પાસ કે લોન માટે બોનાફાઇડ/TC અરજી PDF બનાવો",
        desc: "કોલેજ/શાળામાંથી Bonafide, Fee Structure કે TC માટે તૈયાર અરજી બનાવો.",
      },
      "room-duty-roster": {
        title: "હોસ્ટેલ ડ્યુટી રોસ્ટર મેકર",
        hint: "હોસ્ટેલ/PG રૂમમેટ્સ માટે સાપ્તાહિક સફાઈ અને પાણી ડ્યુટી ચાર્ટ",
        desc: "રૂમમેટ્સ વચ્ચે સાપ્તાહિક કામની સરખી વહેંચણી કરી પ્રિન્ટ કે કોપી કરો.",
      },
      "optics-lens-calculator": {
        title: "ઓપ્ટિક્સ લેન્સ અને મિરર કેલ્ક્યુલેટર",
        hint: "JEE/NEET માટે લેન્સ/મિરર સૂત્ર, મેગ્નિફિકેશન અને પાવર ગણો",
        desc: "પ્રતિબિંબનું અંતર, મેગ્નિફિકેશન, ડાયોપ્ટર પાવર અને પ્રકાર તરત જાણો.",
      },
      "ideal-gas-calculator": {
        title: "આદર્શ વાયુ સમીકરણ (PV = nRT)",
        hint: "Pressure, Volume, Moles અને Temperature ના દાખલા ઉકેલો",
        desc: "PV = nRT સૂત્ર પરથી P, V, n કે T અને તેના યુનિટ કન્વર્ઝન ગણો.",
      },
      "negative-marking-calculator": {
        title: "નેગેટિવ માર્કિંગ કેલ્ક્યુલેટર",
        hint: "JEE, NEET, GPSC અને SSC માટે ચોક્કસ સ્કોર અને એક્યુરસી % ગણો",
        desc: "સાચા-ખોટા જવાબ અને નેગેટિવ માર્કિંગ મુજબ નેટ સ્કોર ગણો.",
      },
      "capacitor-coulomb-calculator": {
        title: "કેપેસિટર અને કુલંબ નિયમ",
        hint: "કુલંબ બળ, સીરીઝ/પેરેલલ કેપેસિટર અને સ્ટોર્ડ એનર્જી ગણો",
        desc: "Class 12 અને JEE/NEET ઇલેક્ટ્રોસ્ટેટિક્સના દાખલા તરત ઉકેલો.",
      },
      "thermodynamics-calculator": {
        title: "થર્મોડાયનેમિક્સ અને કાર્નોટ",
        hint: "ઉષ્મા ઊર્જા (Q = mcΔT) અને કાર્નોટ એન્જિનની કાર્યક્ષમતા ગણો",
        desc: "વિશિષ્ટ ઉષ્મા (Joules/kcal) અને Carnot Efficiency ગણો.",
      },
      "lab-observation-table": {
        title: "લેબ ઓબ્ઝર્વેશન અને સ્લોપ",
        hint: "X-Y પ્રેક્ટિકલ રીડિંગ પરથી Best-Fit Slope અને CSV/PDF મેળવો",
        desc: "પ્રેક્ટિકલ જર્નલ માટે X-Y રીડિંગ, ઢાળ (dy/dx) અને CSV/PDF બનાવો.",
      },
      "half-life-calculator": {
        title: "હાફ-લાઇફ અને ડિકે કેલ્ક્યુલેટર",
        hint: "Half-life t½, Decay Constant λ અને બાકી જથ્થો N ગણો",
        desc: "રેડિયોએક્ટિવ ક્ષય અને 1st-order રસાયણ ગતિશાસ્ત્રના દાખલા ઉકેલો.",
      },
      "wave-frequency-calculator": {
        title: "તરંગ આવૃત્તિ અને ફોટોન ઊર્જા",
        hint: "તરંગલંબાઈ λ પરથી આવૃત્તિ f અને ફોટોન ઊર્જા (eV/J) ગણો",
        desc: "ફિઝિક્સ માટે Frequency (f = v/λ), આવર્તકાળ T અને Photon Energy ગણો.",
      },
      "group-project-tracker": {
        title: "ગ્રુપ પ્રોજેક્ટ ટાસ્ક ટ્રેકર",
        hint: "સેમેસ્ટર ટીમ પ્રોજેક્ટના મોડ્યુલ્સ અને ડેડલાઇન ટ્રેક કરો",
        desc: "ટીમ મેમ્બર્સને કામ સોંપો અને ઓફલાઇન પ્રોગ્રેસ સ્ટેટસ સેવ કરો.",
      },
      "essay-outline-builder": {
        title: "નિબંધ અને સેમિનાર આઉટલાઇન",
        hint: "પરીક્ષાના નિબંધ કે સેમિનાર માટે Intro, Body અને Conclusion બનાવો",
        desc: "વ્યવસ્થિત 5-ભાગમાં નિબંધ કે સ્પીચની રૂપરેખા બનાવી PDF પ્રિન્ટ કરો.",
      },
      "electrochemistry-calculator": {
        title: "નર્નસ્ટ અને સેલ EMF કેલ્ક્યુલેટર",
        hint: "JEE/NEET માટે Standard EMF, Nernst Equation અને ΔG° ગણો",
        desc: "298 K પર સેલ પોટેન્શિયલ E_cell અને ગિબ્સ ઊર્જા ΔG° તરત ગણો.",
      },
      "ac-circuit-calculator": {
        title: "AC સર્કિટ અને RLC રેઝોનન્સ",
        hint: "XL, XC, ઇમ્પીડન્સ Z, રેઝોનન્ટ ફ્રીક્વન્સી f₀ અને પાવર ફેક્ટર ગણો",
        desc: "Series RLC AC સર્કિટના બધા દાખલા અને RMS કરંટ તરત ઉકેલો.",
      },
      "library-fine-calculator": {
        title: "લાઇબ્રેરી બુક અને ફાઇન ટ્રેકર",
        hint: "કોલેજ લાઇબ્રેરીની બુક રિટર્ન તારીખ અને લેટ ફી ટ્રેક કરો",
        desc: "ઇશ્યૂ કરેલી બુક્સ, બાકી દિવસો અને ₹/day દંડ ઓફલાઇન ટ્રેક કરો.",
      },
      "study-habit-tracker": {
        title: "સ્ટડી હેબિટ અને કન્સિસ્ટન્સી",
        hint: "સોમ–રવિ દૈનિક અભ્યાસ આદતો ટિક કરી સાપ્તાહિક % ટ્રેક કરો",
        desc: "રોજની વાંચન અને પ્રેક્ટિસ આદતોનું સાપ્તાહિક પ્રોગ્રેસ ટેબલ.",
      },
      "snells-law-calculator": {
        title: "સ્નેલનો નિયમ અને TIR કેલ્ક્યુલેટર",
        hint: "વક્રીભવન ખૂણો θ₂, ક્રાંતિકોણ અને પૂર્ણ આંતરિક પરાવર્તન ગણો",
        desc: "n₁ sin(θ₁) = n₂ sin(θ₂) અને Critical Angle તરત ઉકેલો.",
      },
      "bohr-atom-calculator": {
        title: "બોહ્ર પરમાણુ અને સ્પેક્ટ્રમ",
        hint: "કક્ષા ઊર્જા Eₙ, ત્રિજ્યા rₙ અને હાઇડ્રોજન સ્પેક્ટ્રમ λ ગણો",
        desc: "JEE/NEET માટે Bohr Orbit Energy, Radius અને Rydberg તરંગલંબાઈ ગણો.",
      },
      "mess-bill-calculator": {
        title: "હોસ્ટેલ મેસ બિલ અને રિબેટ",
        hint: "રજામાં મેસ બંધ રાખ્યા પછીનું ચોખ્ખું મેસ બિલ ગણો",
        desc: "સ્કિપ કરેલા દિવસોનું રિબેટ અને ગેસ્ટ મીલ ઉમેરીને કુલ બિલ ગણો.",
      },
      "viva-prep-spinner": {
        title: "લેબ વાઇવા ક્વેશ્ચન પિકર",
        hint: "વાઇવા પ્રશ્નો નાખીને 30 સેકન્ડ ટાઇમર સાથે ઓરલ પ્રેક્ટિસ કરો",
        desc: "પ્રેક્ટિકલ વાઇવા અને ઇન્ટરવ્યુ માટે રેન્ડમ પ્રશ્નોની ઝડપી પ્રેક્ટિસ.",
      },
      "shm-pendulum-calculator": {
        title: "SHM અને લોલક કેલ્ક્યુલેટર",
        hint: "સાદું લોલક T = 2π√(L/g), સ્પ્રિંગ-માસ અને મહત્તમ વેગ ગણો",
        desc: "દોલન આવર્તકાળ T, આવૃત્તિ f, v_max અને a_max તરત ગણો.",
      },
      "magnetic-force-calculator": {
        title: "ચુંબકીય બળ અને સાયક્લોટ્રોન",
        hint: "લોરેન્ટ્ઝ બળ F = qvB sinθ અને સાયક્લોટ્રોન ત્રિજ્યા ગણો",
        desc: "Class 12 અને JEE/NEET ચુંબકત્વના દાખલા તરત ઉકેલો.",
      },
      "atkt-credit-calculator": {
        title: "સેમેસ્ટર ક્રેડિટ અને ATKT ચેકર",
        hint: "પાસ થયેલા ક્રેડિટ, બેકલોગ અને પ્રમોશન પાત્રતા % ચેક કરો",
        desc: "યુનિવર્સિટી નિયમો મુજબ ક્રેડિટ ટકાવારી અને ATKT ગણો.",
      },
      "lab-report-maker": {
        title: "લેબ પ્રેક્ટિકલ રિપોર્ટ PDF",
        hint: "જર્નલ માટે Aim, Apparatus, Formula અને Result A4 PDF બનાવો",
        desc: "કોલેજ પ્રેક્ટિકલ ફાઇલ માટે સ્વચ્છ A4 રિપોર્ટ પ્રિન્ટ કરો.",
      },
      "fluid-mechanics-calculator": {
        title: "ફ્લુઇડ પ્રેશર અને કન્ટિન્યૂઇટી",
        hint: "દબાણ P = P₀ + ρgh, એફ્લક્સ √2gh અને A₁v₁ = A₂v₂ ગણો",
        desc: "હાઇડ્રોસ્ટેટિક દબાણ અને પાઇપ ફ્લોના દાખલા તરત ઉકેલો.",
      },
      "gravitation-orbit-calculator": {
        title: "ગુરુત્વાકર્ષણ અને નિષ્ક્રમણ વેગ",
        hint: "ગ્રહ ગુરુત્વ g, ઊંચાઈ g_h, કક્ષીય અને નિષ્ક્રમણ વેગ ગણો",
        desc: "JEE/NEET માટે Escape Velocity અને Orbital Speed ગણો.",
      },
      "exam-pacing-calculator": {
        title: "પરીક્ષા હોલ ટાઇમ પેસિંગ",
        hint: "પ્રશ્ન દીઠ ચોક્કસ સેકન્ડ અને OMR રિવિઝન બફર પ્લાન કરો",
        desc: "પરીક્ષામાં સમય ખૂટે નહીં તે માટે 30-મિનિટ ચેકપોઇન્ટ ગણો.",
      },
      "resume-bullet-builder": {
        title: "રેઝ્યૂમે બુલેટ પોઇન્ટ બિલ્ડર",
        hint: "પ્લેસમેન્ટ રેઝ્યૂમે માટે Action Verb + Impact બુલેટ્સ બનાવો",
        desc: "પ્રોજેક્ટ અને ઇન્ટર્નશિપ માટે ATS-ફ્રેન્ડલી રેઝ્યૂમે લાઇન્સ બનાવો.",
      },
      "work-energy-calculator": {
        title: "કાર્ય, પાવર અને ઊર્જા કેલ્ક્યુલેટર",
        hint: "કાર્ય W = Fd cosθ, ગતિ ઊર્જા ½mv², સ્થિતિ ઊર્જા mgh ગણો",
        desc: "JEE/NEET માટે Work, Power (W/hp), KE અને PE તરત ગણો.",
      },
      "torque-inertia-calculator": {
        title: "ટોર્ક અને જડત્વની ચાકમાત્રા",
        hint: "ગોળો/તકતી/સળિયો Moment of Inertia, કોણીય વેગમાન અને ટોર્ક ગણો",
        desc: "રોટેશનલ મોશન માટે I, L = Iω, ½Iω² અને τ = rF sinθ ગણો.",
      },
      "buffer-ph-calculator": {
        title: "બફર સોલ્યુશન pH કેલ્ક્યુલેટર",
        hint: "એસિડિક/બેઝિક બફર pH, pOH અને Ka/Kb ગણો",
        desc: "હેન્ડરસન-હેસલબાલ્ચ સમીકરણથી બફર pH અને રેશિયો ગણો.",
      },
      "student-email-maker": {
        title: "સ્ટુડન્ટ ફોર્મલ ઈમેલ મેકર",
        hint: "પ્રોફેસર કે HR ને ઇન્ટર્નશિપ, LOR કે એક્સટેન્શન ઈમેલ બનાવો",
        desc: "કોલેજ અને પ્લેસમેન્ટ માટે તૈયાર સબ્જેક્ટ અને બોડી ઈમેલ કોપી કરો.",
      },
      "colligative-calculator": {
        title: "કોલિગેટિવ પ્રોપર્ટીઝ (ΔTb/ΔTf)",
        hint: "ઉત્કલનબિંદુ વધારો, ઠારબિંદુ ઘટાડો અને ઓસ્મોટિક દબાણ ગણો",
        desc: "JEE/NEET સોલ્યુશન્સ ચેપ્ટર માટે ΔTb, ΔTf અને π = iMRT ગણો.",
      },
      "elasticity-modulus-calculator": {
        title: "સ્ટ્રેસ, સ્ટ્રેન અને યંગ મોડ્યુલસ",
        hint: "ટેન્સાઇલ સ્ટ્રેસ, સ્ટ્રેન અને યંગનો સ્થિતિસ્થાપકતા અંક Y ગણો",
        desc: "ફિઝિક્સ અને એન્જિનિયરિંગ માટે Stress, Strain અને Y (GPa) ગણો.",
      },
      "doppler-effect-calculator": {
        title: "ડોપ્લર અસર કેલ્ક્યુલેટર",
        hint: "ગતિમાન સ્ત્રોત અને શ્રોતા માટે આભાસી આવૃત્તિ f' ગણો",
        desc: "અવાજના તરંગો માટે Doppler Effect આવૃત્તિ ફેરફાર ગણો.",
      },
      "exam-bag-checklist": {
        title: "પરીક્ષા બેગ અને હોસ્ટેલ ચેકલિસ્ટ",
        hint: "હોલ ટિકિટ, ID, પેન અને હોસ્ટેલ સામાનની ઇન્ટરેક્ટિવ યાદી",
        desc: "પરીક્ષાના દિવસે કોઈ વસ્તુ ભુલાય નહીં તે માટે ઓફલાઇન ચેકલિસ્ટ.",
      },
      "wheatstone-bridge-calculator": {
        title: "વ્હીટસ્ટોન અને મીટર બ્રિજ",
        hint: "સંતુલિત બ્રિજ અજ્ઞાત અવરોધ R₄ અને મીટર બ્રિજ X ગણો",
        desc: "Class 12 ફિઝિક્સ લેબ અને JEE/NEET માટે બ્રિજ અવરોધ ગણો.",
      },
      "photoelectric-calculator": {
        title: "ફોટોઇલેક્ટ્રિક અને ડી-બ્રોગ્લી",
        hint: "K_max, સ્ટોપિંગ પોટેન્શિયલ V₀ અને તરંગલંબાઈ λ = h/mv ગણો",
        desc: "આઇન્સ્ટાઇન ફોટોઇલેક્ટ્રિક સમીકરણ અને દ્રવ્ય તરંગ લંબાઈ ગણો.",
      },
      "rubric-score-calculator": {
        title: "વાઇવા અને પ્રોજેક્ટ રુબ્રિક",
        hint: "જર્નલ, વાઇવા, પરફોર્મન્સ અને હાજરીના ઇન્ટરનલ ગુણ ગણો",
        desc: "કોલેજ પ્રેક્ટિકલ અને પ્રોજેક્ટ ઇન્ટરનલ મૂલ્યાંકનના કુલ ગુણ ગણો.",
      },
      "event-duty-leave-maker": {
        title: "ઓન-ડ્યુટી (OD) રજા અરજી",
        hint: "હેકાથોન, NCC, NSS કે સ્પોર્ટ્સ માટે OD હાજરી અરજી PDF",
        desc: "કોલેજ ઇવેન્ટ્સ માટે HOD ને આપવા માટે તૈયાર OD લેટર બનાવો.",
      },
      "voltage-divider-calculator": {
        title: "વોલ્ટેજ અને કરંટ ડિવાઇડર",
        hint: "V_out = V_in·R₂/(R₁+R₂) અને બ્રાન્ચ કરંટ ગણો",
        desc: "ઇલેક્ટ્રોનિક્સ અને ફિઝિક્સ સર્કિટ માટે વોલ્ટેજ અને કરંટ ડિવાઇડર ગણો.",
      },
      "binding-energy-calculator": {
        title: "ન્યુક્લિયર બાઇન્ડિંગ એનર્જી",
        hint: "દળ ક્ષતિ Δm, કુલ બંધન ઊર્જા (MeV) અને BE/A ગણો",
        desc: "JEE/NEET ન્યુક્લિયસ ચેપ્ટર માટે Mass Defect અને Binding Energy ગણો.",
      },
      "lab-equipment-log": {
        title: "લેબ ઇક્વિપમેન્ટ ટ્રેકર",
        hint: "કોલેજ લેબના Arduino, મલ્ટીમીટર અને કિટ્સ રિટર્ન ટ્રેક કરો",
        desc: "લેબમાંથી ઇશ્યૂ કરેલા સાધનોનું રિટર્ન સ્ટેટસ ઓફલાઇન સેવ રાખો.",
      },
      "paper-pattern-planner": {
        title: "પેપર પેટર્ન અને ટાર્ગેટ માર્ક્સ",
        hint: "GTU 70-માર્ક કે બોર્ડ પેપરના Q1–Q5 ટાર્ગેટ માર્ક્સ પ્લાન કરો",
        desc: "પરીક્ષાના દરેક વિભાગ માટે અંદાજિત ટાર્ગેટ ગુણ અને % પ્લાન કરો.",
      },
      "faraday-electrolysis-calculator": {
        title: "ફેરાડે ઇલેક્ટ્રોલિસિસ કેલ્ક્યુલેટર",
        hint: "જમા થયેલ દળ w = (E·I·t)/96500 અને STP કદ ગણો",
        desc: "રસાયણશાસ્ત્ર માટે ઇલેક્ટ્રોલિસિસ દળ, ફેરાડે ચાર્જ અને ગેસ કદ ગણો.",
      },
      "beer-lambert-calculator": {
        title: "બીયર-લેમ્બર્ટ અને એબ્સોર્બન્સ",
        hint: "A = ε·c·l અને % ટ્રાન્સમિટન્સ તરત ગણો",
        desc: "કેમિસ્ટ્રી અને ફાર્મસી લેબ માટે સ્પેક્ટ્રોફોટોમીટર કેલ્ક્યુલેટર.",
      },
      "transformer-calculator": {
        title: "ટ્રાન્સફોર્મર ટર્ન્સ અને કાર્યક્ષમતા",
        hint: "સેકન્ડરી વોલ્ટેજ V₂, કરંટ I₂ અને એફિશિયન્સી % ગણો",
        desc: "Step-Up અને Step-Down ટ્રાન્સફોર્મરના દાખલા તરત ઉકેલો.",
      },
      "circular-motion-calculator": {
        title: "વર્તુળાકાર ગતિ અને રોડ બેન્કિંગ",
        hint: "કેન્દ્રગામી બળ mv²/r, સેફ સ્પીડ √μrg અને બેન્કિંગ ખૂણો θ ગણો",
        desc: "ફિઝિક્સ મિકેનિક્સ માટે Circular Motion અને Road Banking ગણો.",
      },
      "blackbody-radiation-calculator": {
        title: "સ્ટીફન અને વિન રેડિયેશન",
        hint: "પીક તરંગલંબાઈ λ_m અને રેડિયેટેડ પાવર eσAT⁴ ગણો",
        desc: "બ્લેકબોડી રેડિયેશનના થર્મલ ફિઝિક્સ દાખલા તરત ઉકેલો.",
      },
      "arrhenius-kinetics-calculator": {
        title: "આર્હેનિયસ એક્ટિવેશન એનર્જી",
        hint: "k₁, k₂ અને T₁, T₂ પરથી સક્રિયકરણ ઊર્જા Eₐ (kJ/mol) ગણો",
        desc: "કેમિકલ કાઇનેટિક્સ માટે Arrhenius સમીકરણ તરત ઉકેલો.",
      },
      "timer-555-calculator": {
        title: "555 ટાઇમર IC કેલ્ક્યુલેટર",
        hint: "Astable ફ્રીક્વન્સી, ડ્યુટી સાયકલ % અને Monostable પલ્સ ગણો",
        desc: "ઇલેક્ટ્રોનિક્સ લેબ માટે 555 IC ના બધા પેરામીટર્સ ગણો.",
      },
      "opamp-gain-calculator": {
        title: "ઓપ-એમ્પ ગેઇન કેલ્ક્યુલેટર",
        hint: "Inverting (−Rf/Rin) અને Non-Inverting (1+Rf/R1) ગેઇન ગણો",
        desc: "એનાલોગ ઇલેક્ટ્રોનિક્સ માટે Op-Amp A_v, V_out અને dB ગણો.",
      },
      "minterm-helper": {
        title: "DLD મિનટર્મ (Σm) હેલ્પર",
        hint: "2/3/4-વેરિયેબલ મિનટર્મ પરથી બાયનરી અને SOP પદ બનાવો",
        desc: "ડિજિટલ લોજિક ડિઝાઇન માટે Minterm થી SOP કન્વર્ટર.",
      },
      "ieee754-converter": {
        title: "IEEE-754 ફ્લોટ કન્વર્ટર",
        hint: "દશાંશ સંખ્યાને 32-bit Sign, Exponent, Mantissa અને Hex માં ફેરવો",
        desc: "COA વિષય માટે 32-bit IEEE-754 ફ્લોટિંગ પોઇન્ટ બ્રેકડાઉન.",
      },
      "breakeven-calculator": {
        title: "બ્રેક-ઇવન અને નફો કેલ્ક્યુલેટર",
        hint: "ફિક્સ/વેરિયેબલ ખર્ચ પરથી Break-Even યુનિટ્સ અને નફો ગણો",
        desc: "B.Com, BBA અને MBA માટે કોસ્ટ એકાઉન્ટિંગ કેલ્ક્યુલેટર.",
      },
      "depreciation-calculator": {
        title: "ઘસારો (SLM & WDV) કેલ્ક્યુલેટર",
        hint: "એકાઉન્ટન્સી માટે SLM અને WDV મુજબ વર્ષવાર ઘસારાનું કોષ્ટક",
        desc: "મિલકત પરનો વાર્ષિક ઘસારો અને બંધ બાકીનું ટેબલ બનાવો.",
      },
      "gst-calculator": {
        title: "GST અને CGST/SGST સ્પ્લિટર",
        hint: "5%, 12%, 18%, 28% Inclusive/Exclusive GST અને ટેક્સ ભાગલા ગણો",
        desc: "કોમર્સ વિદ્યાર્થીઓ માટે ચોક્કસ GST અને CGST + SGST ગણતરી.",
      },
      "reimbursement-log": {
        title: "ઇવેન્ટ ખર્ચ ક્લેમ લોગ",
        hint: "હેકાથોન, NCC કે ટૂરના બિલ્સ નોંધીને CSV/PDF ક્લેમ બનાવો",
        desc: "કોલેજ ટ્રાવેલ અને પ્રોજેક્ટ ખર્ચનું ક્લેમ ટેબલ પ્રિન્ટ કરો.",
      },
      "reading-bookmarks": {
        title: "થીસિસ અને બુક બુકમાર્ક્સ",
        hint: "ચોપડીના પેજ નંબર અને મહત્વના ક્વોટ્સ ઓફલાઇન સેવ કરો",
        desc: "અસાઇનમેન્ટ અને રિસર્ચ માટે પેજ રેફરન્સ સેવ કરી કોપી કરો.",
      },
      "interference-diffraction-calculator": {
        title: "YDSE અને ડિફ્રેક્શન ગ્રેટિંગ",
        hint: "ફ્રિન્જ પહોળાઈ β = λD/d અને ડિફ્રેક્શન ખૂણો θ ગણો",
        desc: "Wave Optics માટે YDSE અને Grating ના દાખલા તરત ઉકેલો.",
      },
      "rc-rl-time-constant": {
        title: "RC અને RL ટાઇમ કોન્સ્ટન્ટ (τ)",
        hint: "કેપેસિટર ચાર્જિંગ V(t), τ = RC અને L/R ગણો",
        desc: "ઇલેક્ટ્રિકલ સર્કિટ માટે RC/RL ટાઇમ કોન્સ્ટન્ટ અને વોલ્ટેજ ગણો.",
      },
      "thermal-expansion-calculator": {
        title: "થર્મલ એક્સપાન્શન કેલ્ક્યુલેટર",
        hint: "રેખીય ΔL = αLΔT, ક્ષેત્રફળ અને કદ પ્રસરણ % ગણો",
        desc: "ઘન પદાર્થો અને ધાતુઓનું ઉષ્મીય પ્રસરણ તરત ગણો.",
      },
      "stokes-reynolds-calculator": {
        title: "સ્ટોક્સ અને રેનોલ્ડ્સ નંબર",
        hint: "Laminar/Turbulent Re અને સ્ટોક્સ બળ 6πηrv ગણો",
        desc: "પ્રવાહી વહનનો પ્રકાર અને સ્નિગ્ધતા બળ તરત ચકાસો.",
      },
      "channel-capacity-calculator": {
        title: "શેનોન અને નાઇક્વિસ્ટ બિટરેટ",
        hint: "નેટવર્કિંગ માટે Shannon Capacity અને Nyquist Bitrate ગણો",
        desc: "CS/EC માટે ચેનલ કેપેસિટી B log₂(1+SNR) તરત ગણો.",
      },
      "hardy-weinberg-calculator": {
        title: "હાર્ડી-વેઇનબર્ગ (NEET બાયો)",
        hint: "p + q = 1 અને p² + 2pq + q² = 1 જીનોટાઇપ ટકાવારી ગણો",
        desc: "ધોરણ 12 બાયોલોજી અને NEET ઇવોલ્યુશનના દાખલા ઉકેલો.",
      },
      "serial-dilution-calculator": {
        title: "સીરિયલ ડાયલ્યુશન (C₁V₁=C₂V₂)",
        hint: "સ્ટોક વોલ્યુમ V₁ અને 5-ટ્યુબ ડાયલ્યુશન ટેબલ મેળવો",
        desc: "બાયોલોજી અને ફાર્મસી લેબ માટે ચોક્કસ ડાયલ્યુશન કેલ્ક્યુલેટર.",
      },
      "raoults-law-calculator": {
        title: "રાઉલ્ટનો નિયમ અને બાષ્પદબાણ",
        hint: "P_total = P°A·XA + P°B·XB અને બાષ્પ મોલ અંશ ગણો",
        desc: "આદર્શ દ્રાવણના આંશિક અને કુલ બાષ્પદબાણના દાખલા ઉકેલો.",
      },
      "set-theory-calculator": {
        title: "ગણ ક્રિયાઓ (A ∪ B, A ∩ B)",
        hint: "યોગ, છેદ, તફાવત અને ઘાત ગણ (2^n) તરત ગણો",
        desc: "ડિસ્ક્રીટ મેથ્સ માટે Set Union, Intersection અને Difference.",
      },
      "zscore-calculator": {
        title: "Z-Score અને નોર્મલ પર્સેન્ટાઇલ",
        hint: "z = (x − μ)/σ અને નોર્મલ ડિસ્ટ્રિબ્યુશન % ગણો",
        desc: "આંકડાશાસ્ત્ર અને ડેટા સાયન્સ માટે Z-Score કેલ્ક્યુલેટર.",
      },
      "elasticity-demand-calculator": {
        title: "માંગની મૂલ્ય સાપેક્ષતા",
        hint: "ઇકોનોમિક્સ માટે Arc Elasticity %ΔQ/%ΔP અને રેવન્યુ ગણો",
        desc: "માંગ સ્થિતિસ્થાપક છે કે અસ્થિતિસ્થાપક તે તરત તપાસો.",
      },
      "cagr-roi-calculator": {
        title: "CAGR, ROI અને Rule of 72",
        hint: "વાર્ષિક વૃદ્ધિ દર CAGR %, ROI % અને પૈસા ડબલ થવાના વર્ષ ગણો",
        desc: "ફાઇનાન્સ, BBA અને MBA માટે CAGR અને ROI કેલ્ક્યુલેટર.",
      },
      "sleep-cycle-calculator": {
        title: "સ્ટુડન્ટ સ્લીપ સાયકલ પ્લાનર",
        hint: "પરીક્ષાના દિવસે તાજગીથી જાગવા 90-મિનિટ REM ઊંઘનો સમય ગણો",
        desc: "ઉઠવાના સમય મુજબ સૂવાનો શ્રેષ્ઠ સમય (6h / 7.5h) મેળવો.",
      },
      "offer-compare-calculator": {
        title: "જોબ ઓફર A vs B કમ્પેર",
        hint: "પ્લેસમેન્ટમાં 2 ઓફર (પગાર, બોનસ, ભાડું) ની નેટ બચત સરખાવો",
        desc: "મેટ્રો vs હોમટાઉન જોબ ઓફરની વાસ્તવિક બચત સરખાવો.",
      },
      "kepler-orbit-calculator": {
        title: "કેપ્લર ત્રીજો નિયમ અને ઓર્બિટ",
        hint: "ગ્રહ કે ઉપગ્રહનો આવર્તકાળ T² = 4π²r³/GM અને ઝડપ ગણો",
        desc: "ઓર્બિટલ ત્રિજ્યા પરથી આવર્તકાળ અને ઝડપ તરત ગણો.",
      },
      "ktg-speed-calculator": {
        title: "વાયુની ઝડપ (v_rms, v_avg)",
        hint: "KTG માટે v_rms, v_avg, v_mp અને સરેરાશ ગતિ ઊર્જા ગણો",
        desc: "તાપમાન અને મોલર દળ પરથી વાયુ અણુઓની ઝડપ ગણો.",
      },
      "solenoid-field-calculator": {
        title: "સોલેનોઇડ અને લૂપ ચુંબકીય ક્ષેત્ર",
        hint: "સોલેનોઇડ μ₀nI, સીધો તાર અને લૂપના કેન્દ્ર પરનું ક્ષેત્ર ગણો",
        desc: "Class 12 ફિઝિક્સ માટે ચુંબકીય ક્ષેત્ર B ના દાખલા ઉકેલો.",
      },
      "electric-flux-calculator": {
        title: "ગૌસનો નિયમ અને ફ્લક્સ",
        hint: "વિદ્યુત ફ્લક્સ Φ = q/ε₀ અને વિદ્યુત ક્ષેત્ર kq/r² ગણો",
        desc: "ઘેરાયેલા વિદ્યુતભાર પરથી કુલ ફ્લક્સ અને ક્ષેત્ર ગણો.",
      },
      "titration-calculator": {
        title: "ટાઇટ્રેશન (N₁V₁ = N₂V₂)",
        hint: "બ્યુરેટ રીડિંગ પરથી અજ્ઞાત નોર્માલિટી N₂ અને મોલારિટી M₂ ગણો",
        desc: "કેમિસ્ટ્રી અને ફાર્મસી પ્રેક્ટિકલ માટે ટાઇટ્રેશન ગણતરી.",
      },
      "empirical-formula-calculator": {
        title: "પ્રમાણસૂચક અને અણુસૂત્ર",
        hint: "C, H, N, O ના % અને મોલર દળ પરથી સૂત્ર શોધો",
        desc: "મોલ કોન્સેપ્ટ માટે Empirical અને Molecular Formula ગણો.",
      },
      "led-zener-calculator": {
        title: "LED સીરીઝ રઝિસ્ટર કેલ્ક્યુલેટર",
        hint: "Arduino/સર્કિટ માટે LED રઝિસ્ટર R = (Vs-Vf)/If અને વોટેજ ગણો",
        desc: "ઇલેક્ટ્રોનિક્સ પ્રોજેક્ટ માટે ચોક્કસ રઝિસ્ટર કિંમત મેળવો.",
      },
      "bjt-transistor-calculator": {
        title: "BJT ટ્રાન્ઝિસ્ટર ગેઇન (β, α)",
        hint: "કલેક્ટર કરંટ I_c, I_e અને કોમન-બેઝ ગેઇન α ગણો",
        desc: "એનાલોગ ઇલેક્ટ્રોનિક્સ માટે BJT ટ્રાન્ઝિસ્ટરના દાખલા ઉકેલો.",
      },
      "twos-complement-calculator": {
        title: "2's કોમ્પ્લિમેન્ટ (8/16-bit)",
        hint: "ધન/ઋણ સંખ્યાને 1's અને 2's કોમ્પ્લિમેન્ટ બાયનરી/Hex માં ફેરવો",
        desc: "COA અને DLD માટે સાઇન્ડ બાયનરી કન્વર્ટર.",
      },
      "parity-checksum-calculator": {
        title: "પેરિટી અને હેમિંગ ડિસ્ટન્સ",
        hint: "Even/Odd પેરિટી બિટ અને બે બાયનરી વચ્ચેનું હેમિંગ અંતર ગણો",
        desc: "કમ્પ્યુટર નેટવર્ક્સ માટે એરર ડિટેક્શન કેલ્ક્યુલેટર.",
      },
      "ap-gp-calculator": {
        title: "AP અને GP શ્રેણી સરવાળો",
        hint: "સમાંતર અને ગુણોત્તર શ્રેણીનું n-મું પદ, સરવાળો અને અનંત GP ગણો",
        desc: "ધોરણ 11 મેથ્સ, JEE અને એપ્ટિટ્યુડ માટે AP/GP કેલ્ક્યુલેટર.",
      },
      "npv-pv-calculator": {
        title: "NPV અને પ્રેઝન્ટ વેલ્યુ",
        hint: "ફાઇનાન્સ માટે નેટ પ્રેઝન્ટ વેલ્યુ (NPV) અને PI ગણો",
        desc: "BBA, MBA અને કોમર્સ માટે કેશ ફ્લો ડિસ્કાઉન્ટિંગ કેલ્ક્યુલેટર.",
      },
      "financial-ratios-calculator": {
        title: "એકાઉન્ટિંગ રેશિયો (ROE/CR)",
        hint: "Current Ratio, Quick Ratio, Debt-Equity અને ROE % ગણો",
        desc: "બેલેન્સ શીટ પરથી નાણાકીય ગુણોત્તર તરત ગણો.",
      },
      "exam-scratchpad": {
        title: "ઓફલાઇન સ્ટડી સ્ક્રેચપેડ",
        hint: "રફ ગણતરી અને ફોર્મ્યુલા નોંધવા ઓટો-સેવ નોટપેડ",
        desc: "બ્રાઉઝરમાં ઓફલાઇન સેવ રહેતું સરળ રફ-વર્ક પેડ.",
      },
      "vernier-screw-calculator": {
        title: "વર્નિયર કેલિપર્સ અને સ્ક્રૂ ગેજ",
        hint: "લીસ્ટ કાઉન્ટ, ઝીરો એરર અને સાચું રીડિંગ",
        desc: "ફિઝિક્સ પ્રેક્ટિકલ માટે વર્નિયર અને સ્ક્રૂ ગેજનું અંતિમ રીડિંગ ગણો.",
      },
      "collision-momentum-calculator": {
        title: "મોમેન્ટમ અને 1D કોલિઝન કેલ્ક",
        hint: "ટક્કર પછીનો વેગ અને ગતિ ઊર્જામાં ઘટાડો",
        desc: "રિસ્ટિટ્યુશન e પરથી 1D ટક્કરમાં અંતિમ વેગ, ઇમ્પલ્સ અને KE નુકસાન ગણો.",
      },
      "gas-work-calculator": {
        title: "થર્મોડાયનેમિક ગેસ વર્ક કેલ્ક",
        hint: "આઇસોબેરિક અને આઇસોથર્મલ કાર્ય W, ΔU અને Q",
        desc: "આદર્શ વાયુ માટે કાર્ય (W), આંતરિક ઊર્જા (ΔU) અને ઉષ્મા (Q) ગણો.",
      },
      "ksp-solubility-calculator": {
        title: "સોલ્યુબિલિટી પ્રોડક્ટ (Ksp) કેલ્ક",
        hint: "AB, AB2, A2B3 ક્ષાર માટે Ksp અને દ્રાવ્યતા",
        desc: "આયોનિક ઇક્વિલિબ્રિયમ માટે Ksp અને મોલર સોલ્યુબિલિટી (s) ની ગણતરી કરો.",
      },
      "bond-order-calculator": {
        title: "MOT બોન્ડ ઓર્ડર અને ફોર્મલ ચાર્જ",
        hint: "બોન્ડ ઓર્ડર (Nb-Na)/2 અને લુઇસ ફોર્મલ ચાર્જ",
        desc: "મોલેક્યુલર ઓર્બિટલ બોન્ડ ઓર્ડર અને એટમ ફોર્મલ ચાર્જ ગણો.",
      },
      "inductor-coupling-calculator": {
        title: "ઇન્ડક્ટર કપલિંગ અને ½LI² કેલ્ક",
        hint: "મ્યુચ્યુઅલ ઇન્ડક્ટન્સ M અને મેગ્નેટિક એનર્જી",
        desc: "કોઇલ કપલિંગ M, સિરીઝ/પેરેલલ ઇન્ડક્ટન્સ અને સંગ્રહિત ઊર્જા ગણો.",
      },
      "cpu-scheduling-calculator": {
        title: "OS CPU શેડ્યુલિંગ (FCFS/SJF)",
        hint: "ગેન્ટ ચાર્ટ, TAT અને વેઇટિંગ ટાઇમ કેલ્ક",
        desc: "FCFS અને SJF માટે ગેન્ટ ચાર્ટ, ટર્નઅરાઉન્ડ અને વેઇટિંગ ટાઇમ ગણો.",
      },
      "page-replacement-calculator": {
        title: "OS પેજ રિપ્લેસમેન્ટ (FIFO/LRU)",
        hint: "પેજ ફોલ્ટ્સ, હિટ્સ અને હિટ રેશિયો કેલ્ક",
        desc: "FIFO અને LRU અલ્ગોરિધમથી દરેક સ્ટેપમાં પેજ ફોલ્ટ્સ અને હિટ રેશિયો જુઓ.",
      },
      "network-delay-calculator": {
        title: "નેટવર્ક ડિલે અને BDP કેલ્ક",
        hint: "ટ્રાન્સમિશન (L/R), પ્રોપેગેશન (d/s) અને BDP",
        desc: "પેકેટ ટ્રાન્સમિશન ડિલે, પ્રોપેગેશન ડિલે અને બેન્ડવિડ્થ-ડિલે પ્રોડક્ટ ગણો.",
      },
      "binomial-probability-calculator": {
        title: "બાયનોમિયલ પ્રોબેબિલિટી P(X = k)",
        hint: "સંભાવના P(X=k), ક્યુમ્યુલેટિવ અને મીન",
        desc: "બાયનોમિયલ વિતરણ માટે ચોક્કસ અને સંચિત સંભાવના તથા મધ્યક ગણો.",
      },
      "numerical-integration-calculator": {
        title: "ટ્રેપેઝોઇડલ અને સિમ્પસન 1/3",
        hint: "ટેબલ વેલ્યુ પરથી ન્યુમેરિકલ ઇન્ટિગ્રેશન",
        desc: "ટ્રેપેઝોઇડલ અને સિમ્પસન 1/3 નિયમથી નિશ્ચિત સંકલનનું મૂલ્ય મેળવો.",
      },
      "working-capital-calculator": {
        title: "વર્કિંગ કેપિટલ અને CCC કેલ્ક",
        hint: "નેટ વર્કિંગ કેપિટલ, રેશિયો અને CCC દિવસ",
        desc: "નેટ વર્કિંગ કેપિટલ, કરંટ/ક્વિક રેશિયો અને કેશ કન્વર્ઝન સાયકલ ગણો.",
      },
      "income-tax-estimator": {
        title: "ન્યુ-રિજીમ ઇન્કમ ટેક્સ અંદાજ",
        hint: "FY 2025-26 સ્લેબ, ₹75k ડિડક્શન, 87A અને સેસ",
        desc: "નવી ટેક્સ સિસ્ટમ મુજબ સ્લેબ ટેક્સ, 87A રિબેટ અને 4% સેસની ગણતરી કરો.",
      },
      "topic-confidence-tracker": {
        title: "ટોપિક કોન્ફિડન્સ મેટ્રિક્સ",
        hint: "ચેપ્ટરને Weak, Medium કે Strong ટેગ કરો",
        desc: "પરીક્ષાના રિવિઝન માટે બ્રાઉઝરમાં ઓફલાઇન ચેપ્ટર-વાઇઝ કોન્ફિડન્સ ટ્રેક કરો.",
      },
      "disk-scheduling-calculator": {
        title: "OS ડિસ્ક શેડ્યુલિંગ (FCFS/SSTF/SCAN)",
        hint: "ડિસ્ક હેડ મૂવમેન્ટ અને સીક સિક્વન્સ કેલ્ક",
        desc: "FCFS, SSTF અને SCAN ડિસ્ક શેડ્યુલિંગ માટે કુલ હેડ મૂવમેન્ટ ગણો.",
      },
      "bankers-algorithm-checker": {
        title: "બેન્કર્સ અલ્ગોરિધમ સેફ્ટી ચેકર",
        hint: "નીડ મેટ્રિક્સ અને ડેડલોક-સેફ સિક્વન્સ",
        desc: "ઓપરેટિંગ સિસ્ટમમાં ડેડલોક સેફ્ટી અને સેફ સિક્વન્સ ચકાસો.",
      },
      "gray-bcd-converter": {
        title: "ગ્રે કોડ, BCD અને એક્સેસ-3",
        hint: "બાયનરી, ગ્રે કોડ, 8421 BCD અને XS-3 કન્વર્ટર",
        desc: "ડેસિમલ નંબરને બાયનરી, ગ્રે કોડ, BCD અને એક્સેસ-3 માં બદલો.",
      },
      "chmod-cron-helper": {
        title: "યુનિક્સ Chmod અને Cron હેલ્પર",
        hint: "Linux chmod 755 પરમિશન અને Cron શેડ્યૂલ",
        desc: "લિનક્સ chmod નંબર/સિમ્બોલિક પરમિશન અને Cron એક્સપ્રેશન બનાવો.",
      },
      "projectile-motion-calculator": {
        title: "પ્રોજેક્ટાઇલ મોશન કેલ્ક્યુલેટર",
        hint: "રેન્જ R, મહત્તમ ઊંચાઈ H અને ઉડ્ડયન સમય T",
        desc: "વેગ u અને ખૂણા θ પરથી પ્રોજેક્ટાઇલ ગતિના સૂત્રો ગણો.",
      },
      "calorimetry-conduction-calculator": {
        title: "કેલોરીમેટ્રી અને થર્મલ કન્ડક્શન",
        hint: "મિશ્રણ તાપમાન (Q=mcΔT) અને હીટ ફ્લો",
        desc: "કેલોરીમેટ્રી સમતુલન તાપમાન અને ઉષ્મા વહન દર ગણો.",
      },
      "punnett-square-simulator": {
        title: "પનેટ સ્ક્વેર (મેન્ડેલિયન ક્રોસ)",
        hint: "જીનોટાઇપ અને ફીનોટાઇપ રેશિયો (3:1 / 1:2:1)",
        desc: "NEET બાયોલોજી માટે મોનોહાઇબ્રિડ પનેટ સ્ક્વેર અને રેશિયો મેળવો.",
      },
      "dna-primer-tm-calculator": {
        title: "DNA પ્રાઇમર Tm અને GC% કેલ્ક",
        hint: "GC કન્ટેન્ટ % અને વોલેસ મેલ્ટિંગ ટેમ્પ Tm",
        desc: "DNA સિક્વન્સ પરથી GC% અને PCR એનિલિંગ ટેમ્પરેચર ગણો.",
      },
      "linear-regression-calculator": {
        title: "લિનિયર રિગ્રેશન અને પિયર્સન r",
        hint: "બેસ્ટ-ફિટ લાઇન y = mx + c, r અને R²",
        desc: "(x, y) ડેટા પરથી લઘુતમ-વર્ગ રેખા અને સહસંબંધાંક r ગણો.",
      },
      "poisson-distribution-calculator": {
        title: "પોઇસોન વિતરણ P(X = k)",
        hint: "λ પરથી ચોક્કસ અને સંચિત સંભાવના",
        desc: "પોઇસોન વિતરણ માટે સંભાવના, મધ્યક અને પ્રમાણિત વિચલન ગણો.",
      },
      "normal-distribution-calculator": {
        title: "નોર્મલ ડિસ્ટ્રિબ્યુશન અને Z-એરિયા",
        hint: "Z-ટેબલ વગર નોર્મલ કર્વ એરિયા P(Z ≤ z)",
        desc: "મીન, SD અને x પરથી Z-સ્કોર અને કર્વ એરિયા મેળવો.",
      },
      "root-finding-calculator": {
        title: "બાઇસેક્શન અને ન્યુટન-રાફ્સન",
        hint: "સમીકરણના મૂળ શોધવા સ્ટેપ-બાય-સ્ટેપ ગણતરી",
        desc: "બાઇસેક્શન અને ન્યુટન-રાફ્સન પદ્ધતિથી ન્યુમેરિકલ રૂટ શોધો.",
      },
      "eoq-inventory-calculator": {
        title: "EOQ અને રિઓર્ડર લેવલ કેલ્ક",
        hint: "ઇકોનોમિક ઓર્ડર ક્વોન્ટિટી √(2DS/H) અને ROL",
        desc: "કોસ્ટ એકાઉન્ટિંગ માટે EOQ, ઓર્ડરિંગ ખર્ચ અને રિઓર્ડર લેવલ ગણો.",
      },
      "ear-compound-calculator": {
        title: "નોમિનલ vs ઇફેક્ટિવ રેટ (EAR)",
        hint: "માસિક, ત્રિમાસિક અને સતત ચક્રવૃદ્ધિ EAR",
        desc: "અલગ-અલગ કમ્પાઉન્ડિંગ ફ્રિક્વન્સી માટે વાસ્તવિક વ્યાજ દર (EAR) સરખાવો.",
      },
      "bond-ytm-calculator": {
        title: "બોન્ડ યીલ્ડ (Approx YTM) કેલ્ક",
        hint: "કરંટ યીલ્ડ અને યીલ્ડ ટુ મેચ્યોરિટી (YTM)",
        desc: "બોન્ડની ફેસ વેલ્યુ અને માર્કેટ પ્રાઇસ પરથી YTM ગણો.",
      },
      "mock-mistake-analyzer": {
        title: "મોક ટેસ્ટ મિસ્ટેક એનાલાઇઝર",
        hint: "Silly, Conceptual અને Formula ભૂલો ટ્રેક કરો",
        desc: "મોક ટેસ્ટમાં કઈ ભૂલોથી માર્ક્સ કપાયા તે બ્રાઉઝરમાં ઓફલાઇન નોંધો.",
      },
      "multi-sem-gpa-forecaster": {
        title: "મલ્ટી-સેમ GPA અને ક્રેડિટ પ્લાનર",
        hint: "ટાર્ગેટ CGPA માટે બાકી સેમમાં જરૂરી SGPA",
        desc: "બાકી રહેલી ક્રેડિટ મુજબ ડિગ્રી ટાર્ગેટ CGPA માટે જરૂરી SGPA ગણો.",
      },
      "si-prefix-dimension-checker": {
        title: "SI પ્રિફિક્સ અને ડાયમેન્શન ચેકર",
        hint: "Tera થી Femto યુનિટ અને SI પારિમાણિક સૂત્રો",
        desc: "SI મેટ્રિક પ્રિફિક્સ કન્વર્ટ કરો અને ફિઝિક્સ ડાયમેન્શન ચકાસો.",
      },
      "dbms-closure-finder": {
        title: "DBMS એટ્રિબ્યુટ ક્લોઝર (X⁺)",
        hint: "ફંક્શનલ ડિપેન્ડન્સી પરથી ક્લોઝર અને સુપરકી",
        desc: "DBMS માટે FD પરથી X⁺ ક્લોઝર અને સુપરકી સ્ટેટસ ગણો.",
      },
      "cache-mapping-calculator": {
        title: "કેશ મેમરી મેપિંગ બિટ્સ",
        hint: "ડાયરેક્ટ/સેટ-એસોસિયેટિવ Tag, Index, Offset",
        desc: "COA અને GATE માટે મેમરી એડ્રેસના Tag, Index અને Offset બિટ્સ ગણો.",
      },
      "crc-frame-calculator": {
        title: "CRC ફ્રેમ અને રિમેઇન્ડર કેલ્ક",
        hint: "મોડ્યુલો-2 ડિવિઝનથી CRC અને ટ્રાન્સમિટેડ ફ્રેમ",
        desc: "કમ્પ્યુટર નેટવર્ક્સ માટે CRC રિમેઇન્ડર અને કોડવર્ડ ગણો.",
      },
      "bigo-tle-estimator": {
        title: "CP Big-O TLE અંદાજ",
        hint: "ઇનપુટ N મુજબ 1-સેકન્ડ TLE (10⁸ ops) ચેક",
        desc: "કોમ્પિટિટિવ પ્રોગ્રામિંગ માટે Big-O ઓપરેશન્સ અને TLE ચેક કરો.",
      },
      "x86-address-calculator": {
        title: "8086 ફિઝિકલ એડ્રેસ કેલ્ક",
        hint: "Segment × 10H + Offset (20-bit હેક્સ એડ્રેસ)",
        desc: "8086 માઇક્રોપ્રોસેસર માટે Segment:Offset પરથી 20-બિટ એડ્રેસ ગણો.",
      },
      "rlc-resonance-calculator": {
        title: "RLC રેઝોનન્સ અને Q-ફેક્ટર",
        hint: "રેઝોનન્ટ ફ્રિક્વન્સી f₀, બેન્ડવિડ્થ અને Q",
        desc: "સિરીઝ RLC સર્કિટ માટે f₀, Q-ફેક્ટર અને હાફ-પાવર ફ્રિક્વન્સી ગણો.",
      },
      "three-phase-power-calculator": {
        title: "3-ફેઝ પાવર અને સ્ટાર-ડેલ્ટા",
        hint: "kW, kVAR, kVA અને સ્ટાર-ડેલ્ટા રેઝિસ્ટન્સ",
        desc: "થ્રી-ફેઝ એસી પાવર અને બેલેન્સ્ડ સ્ટાર-ડેલ્ટા રૂપાંતર ગણો.",
      },
      "beam-bending-calculator": {
        title: "બીમ બેન્ડિંગ અને શીયર ફોર્સ",
        hint: "SOM રિએક્શન્સ, Vmax અને Mmax કેલ્ક",
        desc: "સિમ્પલી સપોર્ટેડ અને કેન્ટીલીવર બીમ માટે શીયર ફોર્સ અને બેન્ડિંગ મોમેન્ટ ગણો.",
      },
      "rydberg-spectrum-calculator": {
        title: "હાઇડ્રોજન સ્પેક્ટ્રમ (રાઇડબર્ગ)",
        hint: "લાઇમન/બામર વેવલેન્થ (nm) અને એનર્જી (eV)",
        desc: "રાઇડબર્ગ સૂત્રથી સ્પેક્ટ્રલ તરંગલંબાઈ અને ફોટોન ઊર્જા ગણો.",
      },
      "nernst-equation-calculator": {
        title: "નેર્ન્સ્ટ સમીકરણ (E_cell) કેલ્ક",
        hint: "298K પર નોન-સ્ટાન્ડર્ડ સેલ પોટેન્શિયલ E_cell",
        desc: "ઇલેક્ટ્રોકેમિસ્ટ્રી માટે E_cell અને ગિબ્સ ફ્રી એનર્જી ΔG ગણો.",
      },
      "lens-maker-calculator": {
        title: "લેન્સ મેકર્સ ફોર્મ્યુલા અને પાવર",
        hint: "ફોકલ લેન્થ f અને ડાયોપ્ટર પાવર P",
        desc: "લેન્સ મેકર્સ સૂત્રથી કેન્દ્રલંબાઈ અને લેન્સનો પાવર ગણો.",
      },
      "enzyme-kinetics-calculator": {
        title: "એન્ઝાઇમ કાઇનેટિક્સ (Vmax / Km)",
        hint: "માઇકેલિસ-મેન્ટેન વેગ અને લાઇનવીવર-બર્ક",
        desc: "બાયોકેમિસ્ટ્રી માટે એન્ઝાઇમ પ્રક્રિયા વેગ અને ઇન્ટરસેપ્ટ્સ ગણો.",
      },
      "eigenvalue-matrix-calculator": {
        title: "2×2 મેટ્રિક્સ આઇગનવેલ્યુ કેલ્ક",
        hint: "ટ્રેસ, ડિટર્મિનન્ટ અને આઇગનવેલ્યુ λ₁, λ₂",
        desc: "2×2 મેટ્રિક્સનું કેરેક્ટરિસ્ટિક સમીકરણ અને આઇગનવેલ્યુ ગણો.",
      },
      "de-moivre-roots-calculator": {
        title: "ડી મોઇવર કોમ્પ્લેક્સ રૂટ્સ",
        hint: "પોલર ફોર્મ r∠θ, zⁿ અને n-th મૂળ",
        desc: "કોમ્પ્લેક્સ નંબરને પોલર ફોર્મમાં બદલો અને n-th મૂળ મેળવો.",
      },
      "taylor-series-calculator": {
        title: "ટેલર અને મેક્લોરિન સિરીઝ એરર",
        hint: "N ટર્મ્સ અંદાજ અને સાચી કિંમત વચ્ચેની એરર",
        desc: "e^x, sin(x), cos(x) માટે મેક્લોરિન બહુપદીની ચોકસાઈ તપાસો.",
      },
      "annuity-pv-fv-calculator": {
        title: "એન્યુઇટી PV અને FV કેલ્ક્યુલેટર",
        hint: "ઓર્ડિનરી એન્યુઇટી vs એન્યુઇટી ડ્યુ PV/FV",
        desc: "ફાઇનાન્સ માટે એન્યુઇટીનું પ્રેઝન્ટ અને ફ્યુચર વેલ્યુ ગણો.",
      },
      "cost-sheet-builder": {
        title: "કોસ્ટ શીટ અને COGS બિલ્ડર",
        hint: "પ્રાઇમ કોસ્ટ, વર્ક્સ કોસ્ટ અને વેચાણ કિંમત",
        desc: "મટીરિયલ, લેબર અને ઓવરહેડ્સ પરથી સંપૂર્ણ કોસ્ટ શીટ બનાવો.",
      },
      "market-surplus-calculator": {
        title: "માર્કેટ ઇક્વિલિબ્રિયમ અને સરપ્લસ",
        hint: "માંગ/પુરવઠા સંતુલન (P*, Q*) અને કન્ઝ્યુમર સરપ્લસ",
        desc: "માર્કેટ સંતુલન કિંમત, કન્ઝ્યુમર અને પ્રોડ્યુસર સરપ્લસ ગણો.",
      },
      "weekly-study-goal-tracker": {
        title: "વીકલી સ્ટડી ગોલ ટ્રેકર",
        hint: "વિષય-વાઇઝ અઠવાડિયાના અભ્યાસ કલાકો ટ્રેક કરો",
        desc: "દરેક વિષયના સાપ્તાહિક કલાકો નક્કી કરી ઓફલાઇન પ્રગતિ નોંધો.",
      },
      "attempt-accuracy-simulator": {
        title: "એટેમ્પ્ટ vs એક્યુરસી સિમ્યુલેટર",
        hint: "નેગેટિવ માર્કિંગમાં અંદાજિત સ્કોર સિમ્યુલેટ કરો",
        desc: "અલગ-અલગ એટેમ્પ્ટ % અને એક્યુરસી % પરથી પરીક્ષાનો સ્કોર તપાસો.",
      },
      "confusion-matrix-calculator": {
        title: "ML કન્ફ્યુઝન મેટ્રિક્સ અને F1",
        hint: "TP, FP, FN, TN પરથી Precision, Recall & F1",
        desc: "મશીન લર્નિંગ માટે કન્ફ્યુઝન મેટ્રિક્સ પરથી Accuracy અને F1-Score ગણો.",
      },
      "shannon-entropy-calculator": {
        title: "શેનોન એન્ટ્રોપી H(X) કેલ્ક",
        hint: "ઇન્ફોર્મેશન એન્ટ્રોપી (bits/symbol)",
        desc: "સિમ્બોલ સંભાવનાઓ પરથી શેનોન એન્ટ્રોપી H(X) અને કાર્યક્ષમતા ગણો.",
      },
      "ipv4-class-checker": {
        title: "IPv4 ક્લાસ અને બાયનરી ચેકર",
        hint: "Class A-E, Private RFC1918 અને 32-બિટ બાયનરી",
        desc: "IPv4 એડ્રેસનો ક્લાસ, પબ્લિક/પ્રાઇવેટ સ્ટેટસ અને બાયનરી ફોર્મ જુઓ.",
      },
      "postfix-stack-evaluator": {
        title: "DSA પોસ્ટફિક્સ સ્ટેક ઇવેલ્યુએટર",
        hint: "સ્ટેપ-બાય-સ્ટેપ RPN સ્ટેક ટ્રેસ",
        desc: "DSA માટે પોસ્ટફિક્સ એક્સપ્રેશનને સ્ટેક ટ્રેસ સાથે ઉકેલો.",
      },
      "control-system-damping": {
        title: "કંટ્રોલ સિસ્ટમ્સ ડેમ્પિંગ અને %Mp",
        hint: "% ઓવરશૂટ, પીક ટાઇમ અને સેટલિંગ ટાઇમ",
        desc: "2nd-ઓર્ડર સિસ્ટમ માટે ζ અને ωₙ પરથી %Mp, Tₚ અને Tₛ ગણો.",
      },
      "concrete-mix-estimator": {
        title: "કોંક્રિટ મિક્સ (M15/M20/M25)",
        hint: "વેટ વોલ્યુમ પરથી સિમેન્ટ બેગ, રેતી અને કપચી",
        desc: "સિવિલ એન્જિનિયરિંગ માટે સિમેન્ટ બેગ્સ, રેતી અને એગ્રીગેટ જથ્થો ગણો.",
      },
      "dew-point-calculator": {
        title: "ડ્યુ પોઇન્ટ અને વેપર પ્રેશર",
        hint: "તાપમાન અને ભેજ પરથી ડ્યુ પોઇન્ટ °C",
        desc: "મેગ્નસ સૂત્રથી ડ્યુ પોઇન્ટ તાપમાન અને બાષ્પ દબાણ ગણો.",
      },
      "pump-power-calculator": {
        title: "હાઇડ્રોલિક પંપ પાવર અને હેડ",
        hint: "ફ્લો Q, હેડ H પરથી kW અને HP પાવર",
        desc: "ફ્લુઇડ મિકેનિક્સ માટે હાઇડ્રોલિક અને શાફ્ટ પાવર ગણો.",
      },
      "molarity-molality-converter": {
        title: "મોલારિટી, મોલાલિટી અને નોર્માલિટી",
        hint: "% w/w અને ઘનતા પરથી M, m, N કન્વર્ટર",
        desc: "દ્રાવણની ટકાવારી અને ઘનતા પરથી M, m અને N ગણો.",
      },
      "vant-hoff-osmotic-calculator": {
        title: "વાન ટ હોફ અને ઓસ્મોટિક પ્રેશર",
        hint: "અવયવ i અને ઓસ્મોટિક દબાણ π = iMRT",
        desc: "ઇલેક્ટ્રોલાઇટ્સ માટે વાન ટ હોફ અવયવ i અને π ગણો.",
      },
      "braggs-law-calculator": {
        title: "બ્રેગનો નિયમ (2d sinθ = nλ)",
        hint: "એક્સ-રે વિવર્તન ખૂણો θ અને મહત્તમ ક્રમ",
        desc: "ક્રિસ્ટલ અંતર d અને તરંગલંબાઈ λ પરથી બ્રેગ ખૂણો θ ગણો.",
      },
      "student-bmr-protein-calculator": {
        title: "સ્ટુડન્ટ BMR, કેલરી અને પ્રોટીન",
        hint: "BMI, દૈનિક કેલરી અને પ્રોટીન ટાર્ગેટ",
        desc: "કોલેજ વિદ્યાર્થીઓ માટે BMI, BMR, TDEE અને પ્રોટીન જરૂરિયાત ગણો.",
      },
      "matrix-3x3-determinant": {
        title: "3×3 મેટ્રિક્સ ડિટર્મિનન્ટ અને ટ્રેસ",
        hint: "નિશ્ચાયક |A|, ટ્રેસ અને ઇન્વર્ટિબિલિટી",
        desc: "કોઈપણ 3×3 મેટ્રિક્સનો નિશ્ચાયક અને ટ્રેસ ગણો.",
      },
      "vector-cross-area-calculator": {
        title: "વેક્ટર ક્રોસ પ્રોડક્ટ અને ક્ષેત્રફળ",
        hint: "3D ક્રોસ પ્રોડક્ટ a×b અને ત્રિકોણ ક્ષેત્રફળ",
        desc: "બે 3D સદિશોનો ક્રોસ ગુણાકાર, ડોટ ગુણાકાર અને ક્ષેત્રફળ ગણો.",
      },
      "partial-fractions-calculator": {
        title: "પાર્શિયલ ફ્રેક્શન્સ ડિકમ્પોઝર",
        hint: "(px+q)/[(x-a)(x-b)] ને A અને B માં વહેંચો",
        desc: "સંકલન અને લાપ્લાસ માટે આંશિક અપૂર્ણાંક A અને B ગણો.",
      },
      "payback-arr-calculator": {
        title: "પેબેક પીરિયડ અને ARR કેલ્ક",
        hint: "પ્રોજેક્ટ પેબેક વર્ષો અને ARR %",
        desc: "કેશ ઇનફ્લો પરથી પેબેક પીરિયડ અને ARR % ગણો.",
      },
      "markup-margin-discount-calc": {
        title: "માર્કઅપ vs માર્જિન અને ડિસ્કાઉન્ટ",
        hint: "સતત ડિસ્કાઉન્ટ અને માર્કઅપ vs માર્જિન %",
        desc: "ટ્રેડ ડિસ્કાઉન્ટ પછીની કિંમત અને માર્કઅપ-માર્જિન સરખાવો.",
      },
      "step-up-sip-calculator": {
        title: "સ્ટેપ-અપ SIP વેલ્થ પ્રોજેક્ટર",
        hint: "વાર્ષિક % વધારા સાથે SIP કોર્પસ",
        desc: "દર વર્ષે SIP રકમમાં % વધારા સાથે કુલ ફંડનો અંદાજ મેળવો.",
      },
      "playback-speed-calculator": {
        title: "લેક્ચર પ્લેબેક સ્પીડ સેવર",
        hint: "1.25× થી 2× સ્પીડ પર બચતો સમય",
        desc: "રેકોર્ડેડ લેક્ચર ઝડપી સ્પીડ પર જોવાથી કેટલો સમય બચે તે ગણો.",
      },
      "assignment-deadline-tracker": {
        title: "અસાઇનમેન્ટ ડેડલાઇન ટ્રેકર",
        hint: "ઓફલાઇન સબમિશન કાઉન્ટડાઉન ટ્રેકર",
        desc: "કોલેજ અસાઇનમેન્ટ અને લેબ ફાઇલની અંતિમ તારીખો બ્રાઉઝરમાં સાચવો.",
      },
      "sql-join-visualizer": {
        title: "SQL જોઇન વિઝ્યુલાઇઝર",
        hint: "INNER, LEFT, RIGHT, FULL JOIN લાઇવ ટેબલ",
        desc: "DBMS માટે અલગ-અલગ SQL JOIN પ્રકારો અને તેનું લાઇવ આઉટપુટ જુઓ.",
      },
      "jwt-decoder-checker": {
        title: "ઓફલાઇન JWT ટોકન ડિકોડર",
        hint: "બ્રાઉઝરમાં JWT Header, Payload અને એક્સપાયરી",
        desc: "સર્વર વગર બ્રાઉઝરમાં JWT ટોકન ડિકોડ કરી exp ટાઇમ તપાસો.",
      },
      "hamming-code-calculator": {
        title: "હેમિંગ (7,4) એરર-કરેક્ટર",
        hint: "7-બિટ હેમિંગ કોડ અને સિંગલ-બિટ એરર લોકેટર",
        desc: "4 ડેટા બિટ્સમાંથી 7-બિટ હેમિંગ કોડ બનાવો અને એરર પોઝિશન શોધો.",
      },
      "uuid-dummy-json-generator": {
        title: "UUID v4 અને ડમી JSON જનરેટર",
        hint: "પ્રોજેક્ટ માટે બલ્ક UUID અને ડમી JSON ડેટા",
        desc: "વેબ/API ટેસ્ટિંગ માટે UUID v4 અને પ્લેસહોલ્ડર JSON એરે બનાવો.",
      },
      "decibel-cutoff-calculator": {
        title: "ડેસિબલ (dB) અને RC કટઓફ કેલ્ક",
        hint: "વોલ્ટેજ/પાવર dB ગેઇન અને −3 dB કટઓફ f_c",
        desc: "વોલ્ટેજ/પાવર રેશિયોને dB માં ફેરવો અને RC ફિલ્ટર કટઓફ ફ્રિક્વન્સી ગણો.",
      },
      "gear-ratio-torque-calculator": {
        title: "ગિયર રેશિયો, RPM અને ટોર્ક",
        hint: "Z₂/Z₁ ગિયર રેશિયો, આઉટપુટ RPM અને ટોર્ક",
        desc: "મિકેનિકલ અને રોબોટિક્સ માટે ગિયર રેશિયો, સ્પીડ અને ટોર્ક ગણો.",
      },
      "surveying-rl-level-calculator": {
        title: "સર્વેઇંગ HI અને RL લેવલ કેલ્ક",
        hint: "હાઇટ ઓફ ઇન્સ્ટ્રુમેન્ટ અને રિડ્યુસ્ડ લેવલ",
        desc: "સિવિલ સર્વેઇંગ લેબ માટે HI, RL અને એરિથમેટિક ચેક ગણો.",
      },
      "compton-scattering-calculator": {
        title: "કોમ્પ્ટન સ્કેટરિંગ (Δλ) કેલ્ક",
        hint: "ફોટોન તરંગલંબાઈ ફેરફાર Δλ અને રિકોઇલ ઊર્જા",
        desc: "મોડર્ન ફિઝિક્સ માટે કોમ્પ્ટન શિફ્ટ Δλ અને λ' ની ગણતરી કરો.",
      },
      "isoelectric-point-calculator": {
        title: "એમિનો એસિડ આઇસોઇલેક્ટ્રિક પોઇન્ટ (pI)",
        hint: "pKa1, pKa2 પરથી pI અને pH મુજબ ચાર્જ",
        desc: "બાયોકેમિસ્ટ્રી માટે pI અને કોઈપણ pH પર એમિનો એસિડનો ચાર્જ જાણો.",
      },
      "faraday-emf-calculator": {
        title: "ફેરાડે ઇન્ડક્શન (EMF) કેલ્ક",
        hint: "ઇન્ડ્યુસ્ડ EMF, કરંટ અને વહેલો ચાર્જ ΔQ",
        desc: "ફ્લક્સ ફેરફાર પરથી EMF, કરંટ અને કુલ વિદ્યુતભાર ΔQ ગણો.",
      },
      "geometry-3d-direction-cosines": {
        title: "3D અંતર અને ડાયરેક્શન કોસાઇન",
        hint: "3D ડિસ્ટન્સ, સેક્શન પોઇન્ટ અને (l, m, n)",
        desc: "બે 3D બિંદુઓ વચ્ચેનું અંતર, મધ્યબિંદુ અને ડાયરેક્શન કોસાઇન ગણો.",
      },
      "word-anagram-circular-perm": {
        title: "વર્ડ એનાગ્રામ અને સર્ક્યુલર ક્રમચય",
        hint: "રિપીટ અક્ષરો (MISSISSIPPI) અને ગોળાકાર (n−1)!",
        desc: "પુનરાવર્તિત અક્ષરોના ક્રમચયો અને ગોળાકાર બેઠક વ્યવસ્થા ગણો.",
      },
      "prime-totient-calculator": {
        title: "પ્રાઇમ ફેક્ટર્સ અને ટોશન્ટ φ(n)",
        hint: "અવિભાજ્ય અવયવો, ભાજક τ(n) અને યુલર φ(n)",
        desc: "સંખ્યાના પ્રાઇમ પાવર અવયવો અને યુલર ટોશન્ટ φ(n) ગણો.",
      },
      "inflation-real-return-calculator": {
        title: "રિયલ રિટર્ન અને મોંઘવારી કેલ્ક",
        hint: "ફિશર સમીકરણથી રિયલ રિટર્ન % અને ખરીદશક્તિ",
        desc: "મોંઘવારી બાદ વાસ્તવિક વળતર દર અને ભવિષ્યની ખરીદશક્તિ ગણો.",
      },
      "si-ci-rule72-calculator": {
        title: "SI vs CI અને રૂલ ઓફ 72 કેલ્ક",
        hint: "સાદું vs ચક્રવૃદ્ધિ વ્યાજ અને ડબલિંગ સમય",
        desc: "સાદા અને ચક્રવૃદ્ધિ વ્યાજનો તફાવત તથા રૂલ ઓફ 72 મુજબ ડબલિંગ વર્ષો ગણો.",
      },
      "composite-breakeven-calculator": {
        title: "કમ્પોઝિટ મલ્ટી-પ્રોડક્ટ BEP",
        hint: "સેલ્સ મિક્સ પરથી વેઇટેડ કન્ટ્રિબ્યુશન અને BEP",
        desc: "બે પ્રોડક્ટના સેલ્સ મિક્સ માટે વેઇટેડ કન્ટ્રિબ્યુશન અને બ્રેક-ઇવન યુનિટ્સ ગણો.",
      },
      "essay-word-budget-planner": {
        title: "નિબંધ વર્ડ-બજેટ પ્લાનર",
        hint: "પ્રસ્તાવના, મુખ્ય ફકરા અને ઉપસંહારમાં શબ્દો વહેંચો",
        desc: "UPSC અને યુનિવર્સિટી નિબંધ માટે શબ્દ મર્યાદા મુજબ વિભાજન કરો.",
      },
      "presentation-time-splitter": {
        title: "ગ્રુપ પ્રેઝન્ટેશન ટાઇમ-સ્પ્લિટ",
        hint: "દરેક સભ્યનો બોલવાનો સમય અને Q&A બફર",
        desc: "કોલેજ સેમિનાર અને વાઇવા માટે ટીમના દરેક સભ્યનો સમય વહેંચો.",
      },
      "gold-jewellery-bill-calculator": {
        title: "ગોલ્ડ જ્વેલરી બિલ કેલ્ક્યુલેટર",
        hint: "22K/24K આજનો ભાવ, મેકિંગ ચાર્જ, 3% GST અને જૂના સોનાનું એક્સચેન્જ",
        desc: "સોનું ખરીદતા પહેલા 22K/24K ભાવ, મેકિંગ ચાર્જ, 3% GST અને જૂના સોનાના એક્સચેન્જ સાથે કુલ બિલનો અંદાજ મેળવો.",
      },
    },
  },
  hi: {
    brandSub: "स्टूडेंट, परीक्षा और डेली टूल्स",
    privacyBadge: "100% सुरक्षित (नो अपलोड)",
    navAllTools: "सभी टूल्स",
    navPhotoSign: "फोटो और साइन",
    navKbCompressor: "KB कंप्रेसर",
    navPdfMerger: "PDF मर्जर",
    navAgeCalc: "आयु कैलकुलेटर",
    navPresets: "परीक्षा प्रीसेट्स",
    heroBadge: "100% फ्री • बिना लॉगिन • फाइलें फोन में ही रहेंगी",
    heroTitle: "AbhyasTools — स्टूडेंट, कॉलेज और परीक्षा टूल्स एक क्लिक में",
    heroDesc:
      "कॉलेज छात्रों, इंजीनियरिंग, JEE/NEET, कॉमर्स और सरकारी परीक्षाओं (OJAS, SSC, UPSC) के लिए फोटो/साइन रिसाइज, PDF मर्ज, SGPA, साइंस कैलकुलेटर और गोल्ड बिल कैलकुलेटर।",
    quickPresets: "त्वरित परीक्षा प्रीसेट्स:",
    viewAllPresets: "सभी प्रीसेट्स देखें →",
    allToolsTitle: "सभी स्टूडेंट और फॉर्म टूल्स",
    allToolsSub: "कॉलेज छात्रों, प्रयोगशालाओं और भारतीय परीक्षाओं के लिए तेज़ व मोबाइल-फ्रेंडली टूल्स।",
    openTool: "टूल खोलें",
    trust1Title: "100% डॉक्यूमेंट प्राइवेसी",
    trust1Desc:
      "सारा काम आपके ब्राउज़र में ही होता है। आपका आधार, मार्कशीट या फोटो कभी सर्वर पर अपलोड नहीं होता।",
    trust2Title: "सटीक KB साइज",
    trust2Desc:
      "OJAS 15KB या SSC 20–50KB जैसी सख्त पोर्टल सीमा में बिना धुंधले हुए सेकंडों में सेट करें।",
    trust3Title: "मोबाइल और PC दोनों पर",
    trust3Desc:
      "अपने फोन से कभी भी आसानी से फॉर्म भरें और PWA ऐप के रूप में इंस्टॉल करें।",
    sizeChartTitle: "आधिकारिक परीक्षा फोटो और साइन साइज चार्ट (2026)",
    sizeChartSub:
      "प्रमुख भारतीय परीक्षाओं के लिए पिक्सेल और KB सीमा की सूची। 1 क्लिक में रिसाइज करने के लिए क्लिक करें।",
    resizeNow: "रिसाइज करें →",
    footerDesc:
      "कॉलेज छात्रों, इंजीनियरिंग, JEE/NEET, कॉमर्स और सरकारी परीक्षाओं (OJAS, SSC, UPSC) के लिए 100% फ्री ब्राउज़र-आधारित टूल्स। आपके दस्तावेज़ कभी आपके डिवाइस से बाहर नहीं जाते।",
    footerPopular: "लोकप्रिय टूल्स",
    footerPresets: "परीक्षा प्रीसेट्स",
    step1Title: "1. परीक्षा प्रीसेट चुनें (1-क्लिक ऑटो साइज)",
    step2Title: "2. अपलोड करें और सेटिंग्स बदलें",
    step3Title: "3. आउटपुट प्रीव्यू और डाउनलोड",
    uploadLabel: "फोटो या हस्ताक्षर अपलोड करने के लिए क्लिक करें",
    processBtn: "रिसाइज और कंप्रेस करें",
    processingBtn: "प्रोसेस हो रहा है...",
    downloadJpg: "JPG डाउनलोड करें",
    faqHeading: "अक्सर पूछे जाने वाले प्रश्न (FAQ)",
    relatedHeading: "संबंधित फॉर्म टूल्स",
    shareWhatsApp: "WhatsApp पर शेयर करें",
    pinnedToolsTitle: "पिन किए गए टूल्स (Favorites)",
    homeGuideTitle: "सरकारी और प्रतियोगी परीक्षा फॉर्म के लिए दस्तावेज़ कैसे तैयार करें",
    homeGuideSteps: [
      "ऊपर से आवश्यक टूल चुनें (फोटो व साइन रिसाइजर, KB कंप्रेसर, फोटो पर तारीख, या PDF मर्जर)।",
      "अपनी परीक्षा का प्रीसेट चुनें (जैसे OJAS 15KB, SSC 20-50KB, UPSC, NEET, या PAN) या कस्टम साइज दर्ज करें।",
      "अपने फोन या PC से फोटो, हस्ताक्षर या PDF अपलोड करें — कोई भी फाइल सर्वर पर अपलोड नहीं होती।",
      "प्रोसेस / कंप्रेस पर क्लिक करें और तुरंत तैयार JPG या PDF फाइल डाउनलोड करें।",
    ],
    homeFaqs: [
      {
        question: "गुजरात OJAS और GPSC के लिए फोटो 15 KB से कम कैसे करें?",
        answer:
          "हमारा OJAS / GPSC Photo Resizer खोलें, अपना पासपोर्ट फोटो अपलोड करें और Resize & Compress Now पर क्लिक करें। यह अपने आप 120×150 px और 15 KB से कम JPG बना देगा।",
      },
      {
        question: "क्या मेरा आधार कार्ड, मार्कशीट और फोटो FormSeva Hub पर सुरक्षित हैं?",
        answer:
          "हाँ, 100% सुरक्षित। फोटो रिसाइज, KB कंप्रेस और PDF मर्ज सब कुछ आपके ही ब्राउज़र में होता है। आपकी फाइलें कभी आपके डिवाइस से बाहर नहीं जातीं।",
      },
      {
        question: "SSC फॉर्म के लिए फोटो पर नाम और तारीख (DOP) कैसे जोड़ें?",
        answer:
          "हमारा Name & Date on Photo (DOP) टूल खोलें, फोटो अपलोड करें, अपना नाम और तारीख लिखें और नीचे सफेद पट्टी के साथ JPG डाउनलोड करें।",
      },
      {
        question: "क्या मैं कई मार्कशीट PDF को फ्री में एक PDF में जोड़ सकता हूँ?",
        answer:
          "हाँ, PDF Merger टूल खोलें, 2 या अधिक PDF चुनें, ऊपर/नीचे क्रम सेट करें और Merge PDFs Now पर क्लिक करें।",
      },
    ],
    tools: {
      "photo-resizer": {
        title: "परीक्षा फोटो और हस्ताक्षर रिसाइजर",
        hint: "OJAS, SSC, UPSC, NEET, PAN के लिए 1-क्लिक साइज",
        desc: "आधिकारिक प्रीसेट से फोटो या साइन को सटीक पिक्सेल और KB (15KB, 20-50KB, 100KB) में बदलें।",
      },
      "kb-compressor": {
        title: "सटीक KB इमेज कंप्रेसर",
        hint: "फोटो या डॉक्यूमेंट का साइज सटीक KB में कम करें",
        desc: "किसी भी JPG, PNG या WebP इमेज को स्पष्टता बनाए रखते हुए 15KB, 20KB, 50KB, 100KB में कंप्रेस करें।",
      },
      "date-on-photo": {
        title: "फोटो पर नाम और तारीख (DOP)",
        hint: "फोटो पर नाम और Date of Photo (DOP) लिखें",
        desc: "SSC, रेलवे और सरकारी परीक्षाओं के लिए फोटो के नीचे सफेद पट्टी पर नाम और तारीख जोड़ें।",
      },
      "pdf-merger": {
        title: "PDF मर्जर और पेज रीऑर्डर",
        hint: "मार्कशीट और सर्टिफिकेट 1 PDF में जोड़ें",
        desc: "एक से अधिक PDF फाइलों को एक साफ PDF में जोड़ें, पेज क्रम बदलें और तुरंत डाउनलोड करें।",
      },
      "jpg-to-pdf": {
        title: "JPG / PNG से A4 PDF कन्वर्टर",
        hint: "स्कैन किए गए फोटो से A4 PDF बनाएं",
        desc: "मोबाइल से खींचे गए डॉक्यूमेंट फोटो को पोर्टल अपलोड के लिए साफ A4 PDF में बदलें।",
      },
      "age-calculator": {
        title: "परीक्षा आयु और पात्रता कैलकुलेटर",
        hint: "कट-ऑफ तारीख के अनुसार सटीक उम्र निकालें",
        desc: "किसी भी कट-ऑफ तारीख पर वर्ष, माह और दिन में उम्र जानें और श्रेणी छूट जांचें।",
      },
      "percentage-cgpa": {
        title: "प्रतिशत और CGPA कैलकुलेटर",
        hint: "CGPA से % और विषयों के कुल अंक गिनें",
        desc: "CGPA/SPI को प्रतिशत (9.5x या 10x) में बदलें और विषयवार कुल अंक व प्रतिशत निकालें।",
      },
      "biodata-maker": {
        title: "इंस्टेंट बायोडाटा / रिज्यूमे PDF",
        hint: "1 मिनट में साफ जॉब/सरकारी बायोडाटा PDF",
        desc: "आसान फॉर्म भरकर 1-पेज का प्रोफेशनल बायोडाटा या रिज्यूमे PDF प्रिंट/सेव करें।",
      },
      "signature-cleaner": {
        title: "हस्ताक्षर व्हाइटनर और क्लीनर",
        hint: "कागज के साइन से ग्रे शैडो हटाकर शुद्ध सफेद BG बनाएं",
        desc: "फोन से लिए गए हस्ताक्षर फोटो से ग्रे शैडो हटाएं, स्याही साफ करें और 15KB/20KB में सेव करें।",
      },
      "photo-sheet": {
        title: "पासपोर्ट फोटो शीट (4×6 / A4)",
        hint: "1 फोटो से 8 या 20 पासपोर्ट फोटो की प्रिंट शीट",
        desc: "कट लाइन के साथ 300 DPI प्रिंटेबल 4×6 (8 फोटो) या A4 (20 फोटो) शीट 1 क्लिक में बनाएं।",
      },
      "pdf-compressor": {
        title: "सटीक KB PDF कंप्रेसर",
        hint: "मार्कशीट PDF का साइज 100KB / 200KB / 500KB करें",
        desc: "बड़ी स्कैन की गई मार्कशीट और सर्टिफिकेट PDF को अपने ही ब्राउज़र में 100KB, 200KB या 500KB से कम करें।",
      },
      "typing-test": {
        title: "अंग्रेजी और गुजराती टाइपिंग टेस्ट",
        hint: "GSSSB व क्लर्क परीक्षा के लिए WPM प्रैक्टिस",
        desc: "लाइव WPM और सटीकता के साथ 1, 2 या 5 मिनट का अंग्रेजी व गुजराती टाइपिंग स्पीड टेस्ट दें।",
      },
      "dv-checklist": {
        title: "डॉक्यूमेंट वेरिफिकेशन (DV) चेकलिस्ट",
        hint: "परीक्षा DV के लिए सभी दस्तावेजों की सेवेबल लिस्ट",
        desc: "10वीं, 12वीं, LC, जाति, NCL, EWS और आधार दस्तावेजों की प्रिंटेबल चेकलिस्ट।",
      },
      "pdf-splitter": {
        title: "PDF पेज स्प्लिटर और रिमूवर",
        hint: "PDF से जरूरी पेज निकालें या अतिरिक्त पेज हटाएं",
        desc: "किसी भी PDF से केवल जरूरी पेज चुनें या अनचाहे पेज हटाकर नई PDF डाउनलोड करें।",
      },
      "exam-score": {
        title: "नेगेटिव मार्किंग और स्कोर कैलकुलेटर",
        hint: "आंसर की से -0.25 / -0.33 के साथ नेट स्कोर गिनें",
        desc: "GPSC, SSC, UPSC और NEET के लिए नेगेटिव मार्किंग के बाद नेट स्कोर, प्रतिशत और सटीकता जानें।",
      },
      "photo-bg-changer": {
        title: "फोटो बैकग्राउंड चेंजर",
        hint: "पासपोर्ट फोटो का बैकग्राउंड सफेद या लाइट ब्लू करें",
        desc: "परीक्षा और पासपोर्ट फॉर्म के लिए अपने फोटो के पीछे शुद्ध सफेद या लाइट ब्लू बैकग्राउंड लगाएं।",
      },
      "pdf-unlocker": {
        title: "e-आधार और PDF पासवर्ड रिमूवर",
        hint: "e-आधार या लॉक्ड PDF से पासवर्ड हटाएं",
        desc: "e-आधार और डिजिलॉकर मार्कशीट PDF से पासवर्ड अपने ही ब्राउज़र में सुरक्षित रूप से हटाएं।",
      },
      "salary-calculator": {
        title: "सरकारी नौकरी वेतन कैलकुलेटर",
        hint: "7वें वेतन आयोग (DA, HRA, NPS) के अनुसार सैलरी गिनें",
        desc: "GPSC, SSC, UPSC, क्लर्क और PSI पदों के लिए मासिक ग्रॉस व इन-हैंड सैलरी जानें।",
      },
      "word-counter": {
        title: "वर्ड, कैरेक्टर और केस काउंटर",
        hint: "फॉर्म की अक्षर सीमा जांचें और UPPER/lowercase बदलें",
        desc: "शब्द, अक्षर और लाइनें गिनें तथा टेक्स्ट को UPPERCASE, lowercase या Title Case में बदलें।",
      },
      "image-converter": {
        title: "इमेज फॉर्मेट कन्वर्टर (JPG / PNG / WebP)",
        hint: "PNG / WebP फोटो को 1 क्लिक में JPG में बदलें",
        desc: "किसी भी PNG, WebP या JPG इमेज को अपने ही ब्राउज़र में JPG, PNG या WebP में बदलें।",
      },
      "digital-signature": {
        title: "डिजिटल सिग्नेचर मेकर (Draw Sign)",
        hint: "स्क्रीन पर हस्ताक्षर बनाकर PNG या 15KB JPG डाउनलोड करें",
        desc: "उंगली या माउस से डिजिटल हस्ताक्षर बनाएं और Transparent PNG या सफेद BG JPG में सेव करें।",
      },
      "pdf-signer": {
        title: "PDF साइनर (PDF पर हस्ताक्षर करें)",
        hint: "बिना प्रिंट निकाले किसी भी PDF पर हस्ताक्षर लगाएं",
        desc: "अपने ब्राउज़र में किसी भी PDF पेज पर डिजिटल हस्ताक्षर लगाकर Signed PDF डाउनलोड करें।",
      },
      "thumb-declaration": {
        title: "थंब और डिक्लेरेशन रिसाइजर",
        hint: "IBPS, SBI, NEET के लिए 240×240 थंब और 800×400 डिक्लेरेशन",
        desc: "बाएं अंगूठे के निशान और हस्तलिखित घोषणा को साफ सफेद बैकग्राउंड के साथ सटीक KB में बदलें।",
      },
      "qr-generator": {
        title: "QR कोड जनरेटर (Link / UPI)",
        hint: "वेबसाइट, रिज्यूमे लिंक या UPI पेमेंट QR बनाएं",
        desc: "वेबसाइट लिंक, ड्राइव डॉक्यूमेंट, टेक्स्ट या UPI पेमेंट के लिए हाई-रेज़ोल्यूशन QR कोड बनाएं।",
      },
      "camera-photo": {
        title: "लाइव कैमरा पासपोर्ट फोटो",
        hint: "कैमरे से फोटो खींचकर क्रॉप और 15KB/50KB करें",
        desc: "फोन या वेबकैम से पासपोर्ट फोटो लें, क्रॉप करें और OJAS/SSC के लिए JPG डाउनलोड करें।",
      },
      "rent-receipt": {
        title: "HRA रेंट रसीद PDF",
        hint: "टैक्स HRA क्लेम के लिए 1 मिनट में प्रिंटेबल रेंट रसीद PDF",
        desc: "किरायेदार, मकान मालिक और मासिक किराए का विवरण भरकर साफ Rent Receipt PDF सेव करें।",
      },
      "study-timer": {
        title: "परीक्षा काउंटडाउन और स्टडी टाइमर",
        hint: "परीक्षा में कितने दिन बाकी और 25/50-मिनट फोकस टाइमर",
        desc: "आगामी परीक्षा की तारीखें ट्रैक करें और Pomodoro स्टडी टाइमर से पढ़ाई पर फोकस करें।",
      },
      "sgpa-calculator": {
        title: "सेमेस्टर SGPA से CGPA कैलकुलेटर",
        hint: "Sem 1–8 SPI/SGPA से GTU CPI, CGPA और % गिनें",
        desc: "सेमेस्टर 1 से 8 के SGPA और क्रेडिट से कुल CGPA/CPI और विश्वविद्यालय प्रतिशत निकालें।",
      },
      "attendance-calculator": {
        title: "75% अटेंडेंस कैलकुलेटर",
        hint: "75% हाजिरी के लिए कितनी क्लास जरूरी या बंक संभव",
        desc: "कॉलेज में 75% अटेंडेंस रखने के लिए कितने लेक्चर अटेंड करने होंगे या कितने बंक कर सकते हैं, तुरंत जानें।",
      },
      "target-cgpa-calculator": {
        title: "टारगेट CGPA प्रिडिक्टर",
        hint: "7.5 या 8.0 CGPA के लिए अगले सेमेस्टर में कितनी SGPA चाहिए",
        desc: "अपने टारगेट CGPA तक पहुँचने के लिए बचे हुए सेमेस्टर या क्रेडिट में कितनी SGPA लानी होगी, यह गिनें।",
      },
      "front-page-maker": {
        title: "असाइनमेंट फ्रंट पेज PDF",
        hint: "कॉलेज असाइनमेंट और प्रैक्टिकल फाइल के लिए A4 कवर पेज",
        desc: "1 मिनट में कॉलेज असाइनमेंट, लैब प्रैक्टिकल या प्रोजेक्ट के लिए साफ A4 फ्रंट पेज PDF बनाएं।",
      },
      "self-attest-pdf": {
        title: "सेल्फ-अटेस्टेड और वॉटरमार्क",
        hint: "मार्कशीट/आधार पर Self-Attested स्टैम्प और वॉटरमार्क",
        desc: "एडमिशन या स्कॉलरशिप फॉर्म के लिए PDF या फोटो पर Self-Attested + Date स्टैम्प और वॉटरमार्क लगाएं।",
      },
      "internal-marks-calculator": {
        title: "पासिंग और एक्सटर्नल मार्क्स कैलकुलेटर",
        hint: "इंटरनल मार्क्स से एक्सटर्नल परीक्षा में पास होने के लिए कितने अंक चाहिए",
        desc: "अपने इंटरनल / मिड-सेम अंकों के आधार पर फाइनल परीक्षा में पास होने या A/B ग्रेड के लिए जरूरी अंक गिनें।",
      },
      "notes-scanner-pdf": {
        title: "नोट्स स्कैनर (क्लीन B&W PDF)",
        hint: "नोटबुक या बोर्ड की फोटो को शार्प Black & White A4 PDF बनाएं",
        desc: "हाथ से लिखे नोट्स या व्हाइटबोर्ड की फोटो को B&W या Magic Color A4 PDF में बदलें — बिना वॉटरमार्क।",
      },
      "timetable-maker": {
        title: "वीकली टाइमटेबल PDF मेकर",
        hint: "सोम-शनि कॉलेज लेक्चर या परीक्षा स्टडी टाइमटेबल PDF बनाएं",
        desc: "सोमवार से शनिवार का कॉलेज या पढ़ाई का टाइमटेबल बनाकर 1 क्लिक में प्रिंटेबल A4 PDF सेव करें।",
      },
      "citation-generator": {
        title: "APA / MLA / IEEE साइटेशन मेकर",
        hint: "प्रोजेक्ट रिपोर्ट के लिए 1-क्लिक APA, MLA, IEEE रेफरेंस",
        desc: "कॉलेज प्रोजेक्ट रिपोर्ट या रिसर्च पेपर के लिए वेबसाइट, किताब और जर्नल के APA, MLA, IEEE रेफरेंस बनाएं।",
      },
      "pdf-page-numbers": {
        title: "PDF पेज नंबर और रोटेट",
        hint: "प्रोजेक्ट PDF में Page 1 of N नंबर लगाएं और पेज घुमाएं",
        desc: "PDF में साफ पेज नंबर जोड़ें और टेढ़े या उलटे स्कैन किए गए पेज 90°/180° घुमाएं।",
      },
      "education-loan-emi": {
        title: "एजुकेशन लोन EMI कैलकुलेटर",
        hint: "उच्च शिक्षा लोन की मासिक EMI और कुल ब्याज गिनें",
        desc: "B.Tech, MBBS, MBA या विदेश पढ़ाई के लिए एजुकेशन लोन की मासिक EMI और कुल भुगतान गिनें।",
      },
      "flashcards": {
        title: "स्टडी फ्लैशकार्ड्स (रिवीजन)",
        hint: "GPSC, UPSC, NEET के लिए फ्लिप Q&A फ्लैशकार्ड्स",
        desc: "तेज परीक्षा रिवीजन के लिए प्रश्न-उत्तर फ्लैशकार्ड्स बनाएं और ब्राउज़र में सेव रखें।",
      },
      "hostel-budget": {
        title: "हॉस्टल / PG बजट ट्रैकर",
        hint: "मेस, किराया और रोजाना खर्च ट्रैक कर बचा बजट देखें",
        desc: "महीने के पॉकेट मनी से मेस, रेंट और किताबों का खर्च ट्रैक कर रोजाना सेफ लिमिट जानें।",
      },
      "omr-grader": {
        title: "MCQ OMR शीट चेकर",
        hint: "NEET, JEE, SSC, GPSC मॉक टेस्ट OMR और नेगेटिव मार्किंग चेकर",
        desc: "A/B/C/D OMR बबल्स मार्क करें, आंसर की डालें और नेगेटिव मार्किंग के साथ सटीक स्कोर देखें।",
      },
      "merit-calculator": {
        title: "बोर्ड + एंट्रेंस मेरिट कैलकुलेटर",
        hint: "12वीं बोर्ड + GUJCET / CET 50-50 या 60-40 मेरिट गिनें",
        desc: "12वीं बोर्ड और एंट्रेंस परीक्षा के अंकों से एडमिशन मेरिट प्रतिशत निकालें।",
      },
      "pdf-to-text": {
        title: "PDF से टेक्स्ट एक्सट्रैक्टर",
        hint: "सिलेबस या नोट्स PDF से पूरा टेक्स्ट 1-क्लिक में कॉपी करें",
        desc: "किसी भी PDF नोट्स या ई-बुक से टेक्स्ट निकालकर कॉपी करें या .TXT डाउनलोड करें।",
      },
      "unit-converter": {
        title: "साइंस यूनिट कन्वर्टर",
        hint: "Length, Mass, Temp, KB/MB/GB, Area और Speed बदलें",
        desc: "विज्ञान और इंजीनियरिंग छात्रों के लिए तेज और फ्री यूनिट कन्वर्टर।",
      },
      "base-converter": {
        title: "बाइनरी / डेसिमल / हेक्स कन्वर्टर",
        hint: "BCA, MCA, CE/IT के लिए Binary, Octal, Decimal और Hex कन्वर्टर",
        desc: "बाइनरी (Base 2), ऑक्टल (Base 8), डेसिमल (Base 10) और हेक्साडेसिमल (Base 16) के बीच तुरंत बदलें।",
      },
      "number-to-words": {
        title: "नंबर से शब्द (रुपये कन्वर्टर)",
        hint: "फीस चालान, DD या चेक के लिए रकम को अंग्रेजी शब्दों में लिखें",
        desc: "किसी भी संख्या को भारतीय (लाख/करोड़) और अंतर्राष्ट्रीय अंग्रेजी शब्दों में बदलें।",
      },
      "text-formatter": {
        title: "PDF टेक्स्ट क्लीनर और केस फॉर्मेटर",
        hint: "PDF से कॉपी किया टेक्स्ट साफ करें और Title/UPPERCASE बदलें",
        desc: "PDF के टूटे लाइन ब्रेक ठीक करें, अतिरिक्त स्पेस हटाएं और टेक्स्ट केस बदलें।",
      },
      "equation-solver": {
        title: "क्वाड्रेटिक और लीनियर इक्वेशन सॉल्वर",
        hint: "ax² + bx + c = 0 के मूल और (x, y) समीकरण हल करें",
        desc: "द्विघात समीकरण और 2-चर रैखिक समीकरण तुरंत हल करें।",
      },
      "resume-builder": {
        title: "स्टूडेंट रिज्यूमे / CV PDF मेकर",
        hint: "कैंपस प्लेसमेंट और इंटर्नशिप के लिए 1-पेज ATS रिज्यूमे PDF",
        desc: "कॉलेज प्लेसमेंट और इंटर्नशिप के लिए साफ, ATS-फ्रेंडली फ्रेशर रिज्यूमे PDF बनाएं।",
      },
      "subject-sgpa-calculator": {
        title: "विषय-वार SGPA / SPI कैलकुलेटर",
        hint: "हर विषय के क्रेडिट और ग्रेड (AA/AB/BB) से SGPA गिनें",
        desc: "एक सेमेस्टर के सभी विषयों के क्रेडिट और ग्रेड से सटीक SGPA/SPI निकालें।",
      },
      "study-planner": {
        title: "सिलेबस और रिवीजन ट्रैकर",
        hint: "परीक्षा के चैप्टर Pending / Revised / Mastered ट्रैक करें",
        desc: "परीक्षा सिलेबस के अध्याय और रिवीजन प्रगति ब्राउज़र में सुरक्षित ट्रैक करें।",
      },
      "mock-stopwatch": {
        title: "मॉक टेस्ट लैप स्टॉपवॉच",
        hint: "हर प्रश्न में लगे सेकंड और औसत स्पीड मापें",
        desc: "गणित, रीजनिंग या कोडिंग प्रश्नों को हल करने की रफ्तार लैप स्टॉपवॉच से मापें।",
      },
      "best-of-five": {
        title: "बेस्ट ऑफ 5 और PCM/PCB कैलकुलेटर",
        hint: "10वीं / 12वीं बोर्ड के Best of 5 और PCM/PCB % गिनें",
        desc: "10वीं या 12वीं बोर्ड के अंकों से Overall %, Best of 5 %, और Core PCM/PCB % निकालें।",
      },
      "application-tracker": {
        title: "फॉर्म और स्कॉलरशिप ट्रैकर",
        hint: "परीक्षा, स्कॉलरशिप और इंटर्नशिप Application ID सेव रखें",
        desc: "अपने परीक्षा फॉर्म, स्कॉलरशिप ID और अंतिम तिथि ब्राउज़र में लोकली सेव रखें।",
      },
      "date-difference": {
        title: "दो तारीखों के बीच के दिन कैलकुलेटर",
        hint: "2 परीक्षाओं के बीच कितने दिन का गैप है, तुरंत गिनें",
        desc: "किन्हीं दो तारीखों के बीच के सटीक दिन, सप्ताह, महीने और वर्ष निकालें।",
      },
      "sip-calculator": {
        title: "स्टूडेंट SIP और बचत कैलकुलेटर",
        hint: "पॉकेट मनी से मासिक ₹500–₹2000 बचत की ग्रोथ गिनें",
        desc: "मासिक छात्र बचत या स्टाइपेंड कंपाउंडिंग के साथ कितना बढ़ेगा, यह देखें।",
      },
      "rank-estimator": {
        title: "परसेंटाइल से रैंक कैलकुलेटर",
        hint: "JEE, GUJCET, CAT परसेंटाइल से अनुमानित रैंक निकालें",
        desc: "अपने परसेंटाइल और कुल छात्रों की संख्या से अनुमानित रैंक गिनें।",
      },
      "statistics-calculator": {
        title: "Mean, Median, Mode और Std Dev",
        hint: "सांख्यिकी और लैब डेटा के लिए Mean, Median, Mode गिनें",
        desc: "किसी भी संख्या सूची से Mean, Median, Mode, Variance और Standard Deviation निकालें।",
      },
      "leave-letter-maker": {
        title: "छुट्टी और बोनाफाइड लेटर मेकर",
        hint: "मेडिकल लीव, परीक्षा छुट्टी और बोनाफाइड आवेदन 1-क्लिक में",
        desc: "स्कूल या कॉलेज के लिए औपचारिक छुट्टी आवेदन और बोनाफाइड पत्र बनाएं।",
      },
      "scientific-calculator": {
        title: "साइंटिफिक कैलकुलेटर",
        hint: "Sin, Cos, Tan, Log, Ln, √, xʸ और History के साथ",
        desc: "DEG/RAD मोड और कैलकुलेशन हिस्ट्री के साथ ऑनलाइन साइंटिफिक कैलकुलेटर।",
      },
      "aptitude-calculator": {
        title: "एप्टीट्यूड हेल्पर (P&L / SI-CI)",
        hint: "लाभ-हानि %, साधारण/चक्रवृद्धि ब्याज और चाल-दूरी-समय सॉल्वर",
        desc: "प्लेसमेंट और SSC/बैंक परीक्षा के लिए लाभ-हानि, ब्याज और चाल-दूरी तुरंत हल करें।",
      },
      "lcm-hcf-calculator": {
        title: "LCM, HCF और अभाज्य गुणनखंड",
        hint: "2+ संख्याओं का LCM, HCF/GCD और Prime Factors गिनें",
        desc: "गणित और प्रतियोगी परीक्षाओं के लिए LCM, HCF और गुणनखंड 1-क्लिक में निकालें।",
      },
      "matrix-calculator": {
        title: "2×2 और 3×3 मैट्रिक्स सॉल्वर",
        hint: "Matrix का Determinant |A|, Transpose और Inverse निकालें",
        desc: "12वीं विज्ञान और इंजीनियरिंग गणित के लिए 2×2 और 3×3 मैट्रिक्स तुरंत हल करें।",
      },
      "resistor-ohms-calculator": {
        title: "रेजिस्टर और ओम का नियम",
        hint: "4-बैंड रेजिस्टर कलर कोड और V=I×R पावर कैलकुलेटर",
        desc: "फिजिक्स और इंजीनियरिंग लैब के लिए रेजिस्टर कलर कोड और ओम का नियम हल करें।",
      },
      "permutation-combination": {
        title: "परम्यूटेशन और कॉम्बिनेशन",
        hint: "JEE, CAT और गणित के लिए nPr, nCr और Factorial (n!) गिनें",
        desc: "n=100 तक सटीक nPr, nCr और Factorial (n!) तुरंत निकालें।",
      },
      "geometry-calculator": {
        title: "2D और 3D ज्यामिति कैलकुलेटर",
        hint: "वृत्त, त्रिभुज, बेलन, शंकु और गोले का क्षेत्रफल व आयतन",
        desc: "2D और 3D आकृतियों का क्षेत्रफल, परिमाप, पृष्ठीय क्षेत्रफल और आयतन गिनें।",
      },
      "password-generator": {
        title: "परीक्षा पोर्टल पासवर्ड जनरेटर",
        hint: "OJAS, SSC, UPSC और NTA के लिए मजबूत पासवर्ड बनाएं",
        desc: "परीक्षा पोर्टल के नियमों के अनुसार मजबूत पासवर्ड ब्राउज़र में लोकली बनाएं।",
      },
      "roman-numerals": {
        title: "रोमन अंक कन्वर्टर",
        hint: "1 से 3999 संख्या और रोमन अंक (2026 ↔ MMXXVI) बदलें",
        desc: "किसी भी पूर्ण संख्या (1–3999) को रोमन अंकों में और वापस संख्या में बदलें।",
      },
      "truth-table": {
        title: "बूलियन ट्रुथ टेबल जनरेटर",
        hint: "CS/IT के लिए AND, OR, XOR, NOT ट्रुथ टेबल बनाएं",
        desc: "2-चर और 3-चर बूलियन एक्सप्रेशन के लिए ट्रुथ टेबल तुरंत जनरेट करें।",
      },
      "ascii-converter": {
        title: "टेक्स्ट ↔ ASCII और बाइनरी",
        hint: "टेक्स्ट को ASCII Decimal, Hex और 8-bit Binary में बदलें",
        desc: "CS और नेटवर्किंग लैब के लिए किसी भी टेक्स्ट को ASCII और बाइनरी में बदलें।",
      },
      "chemistry-calculator": {
        title: "केमिस्ट्री मोलैरिटी और pH",
        hint: "लैब के लिए Molarity, Dilution (M₁V₁=M₂V₂) और pH गिनें",
        desc: "11–12 विज्ञान और B.Sc केमिस्ट्री लैब के लिए मोलैरिटी, डाइल्यूशन और pH निकालें।",
      },
      "readability-checker": {
        title: "निबंध रीडेबिलिटी चेकर",
        hint: "निबंध और SOP में Readability स्कोर व Repeated Words जांचें",
        desc: "अपने निबंध या असाइनमेंट का Flesch Readability स्कोर और दोहराए गए शब्द देखें।",
      },
      "physical-eligibility": {
        title: "पुलिस / आर्मी PST और BMI",
        hint: "पुलिस, PSI, SSC GD व अग्निवीर के लिए लंबाई, वजन, सीना और BMI",
        desc: "पुलिस, SSC GD और आर्मी भर्ती के लिए BMI, ऊंचाई, वजन और सीने की पात्रता जांचें।",
      },
      "subnet-calculator": {
        title: "IPv4 सबनेट और CIDR कैलकुलेटर",
        hint: "IP + /CIDR से Network, Broadcast, Mask और Hosts गिनें",
        desc: "CS/IT और नेटवर्किंग लैब के लिए IPv4 सबनेटिंग तुरंत हल करें।",
      },
      "json-formatter": {
        title: "JSON फॉर्मेटर और वैलिडेटर",
        hint: "कोडिंग प्रोजेक्ट के लिए JSON Beautify, Minify और Syntax जांचें",
        desc: "अपने ब्राउज़र में लोकली JSON फॉर्मेट, मिनिफाई और वैलिडेट करें।",
      },
      "expense-splitter": {
        title: "हॉस्टल और ग्रुप खर्च स्प्लिटर",
        hint: "रूममेट्स या ट्रिप का खर्च बांटकर Who Pays Whom निकालें",
        desc: "हॉस्टल, ट्रिप या प्रोजेक्ट खर्च बराबर बांटकर सटीक हिसाब निकालें।",
      },
      "regex-tester": {
        title: "रेजेक्स पैटर्न टेस्टर (Regex)",
        hint: "CS और कोडिंग के लिए Regex पैटर्न लाइव टेस्ट करें",
        desc: "Email, Mobile और कस्टम Regular Expressions को लाइव मैच के साथ टेस्ट करें।",
      },
      "markdown-notes": {
        title: "मार्कडाउन नोट्स से PDF / HTML",
        hint: "Markdown नोट्स और README.md को PDF या HTML में बदलें",
        desc: "लाइव प्रीव्यू के साथ Markdown नोट्स लिखें और PDF या HTML प्राप्त करें।",
      },
      "complex-calculator": {
        title: "कॉम्प्लेक्स नंबर (a + bi)",
        hint: "12वीं विज्ञान और इंजीनियरिंग गणित के लिए (a + bi) व Polar Form",
        desc: "कॉम्प्लेक्स नंबर का जोड़, गुणा, भाग, परिमाण |z| और कोण θ निकालें।",
      },
      "timezone-converter": {
        title: "विदेश टाइमजोन कन्वर्टर (IST)",
        hint: "IELTS, GRE और विदेशी यूनिवर्सिटी के लिए IST ↔ EST/UTC/UK",
        desc: "भारत (IST) समय को USA, UK, UTC और ऑस्ट्रेलिया के समय में तुरंत बदलें।",
      },
      "coordinate-geometry": {
        title: "कोऑर्डिनेट ज्योमेट्री कैलकुलेटर",
        hint: "2 बिंदुओं से Distance, Midpoint, Slope और Line Equation",
        desc: "(x₁, y₁) और (x₂, y₂) से दूरी, मध्यबिंदु, ढाल और रेखा का समीकरण निकालें।",
      },
      "sql-formatter": {
        title: "SQL क्वेरी फॉर्मेटर (DBMS)",
        hint: "DBMS लैब के लिए SQL क्वेरी को साफ फॉर्मेट करें",
        desc: "अव्यवस्थित SQL क्वेरी को साफ अपरकेस कीवर्ड और इंडेंटेशन में बदलें।",
      },
      "team-randomizer": {
        title: "रैंडम टीम और वाइवा पिकर",
        hint: "प्रोजेक्ट ग्रुप बनाएं या रैंडम छात्र चुनें",
        desc: "छात्रों के नामों से रैंडम प्रोजेक्ट टीम या प्रेजेंटेशन क्रम 1-क्लिक में बनाएं।",
      },
      "morse-code": {
        title: "मोर्स कोड और ऑडियो बीप",
        hint: "NCC व इलेक्ट्रॉनिक्स के लिए Text ↔ Morse + ऑडियो बीप",
        desc: "टेक्स्ट को मोर्स कोड में बदलें और ब्राउज़र में ही ऑडियो टोन सुनें।",
      },
      "csv-table-converter": {
        title: "CSV से मार्कडाउन और JSON",
        hint: "Excel / CSV डेटा को Markdown Table या JSON में बदलें",
        desc: "CSV या Excel से कॉपी किए गए डेटा को तुरंत Markdown Table या JSON में बदलें।",
      },
      "color-converter": {
        title: "कलर पिकर (HEX/RGB/HSL)",
        hint: "वेब डिज़ाइन और PPT के लिए HEX, RGB, HSL कलर कन्वर्टर",
        desc: "किसी भी रंग को चुनकर उसका HEX, RGB और HSL CSS कोड 1-क्लिक में कॉपी करें।",
      },
      "aspect-ratio-calculator": {
        title: "एस्पेक्ट रेशियो और रीसाइज़ कैलकुलेटर",
        hint: "फोटो, पोस्टर और स्लाइड के लिए 16:9, 4:5 रेशियो निकालें",
        desc: "फोटो को बिना खिंचे रीसाइज़ करने के लिए सटीक Width और Height गिनें।",
      },
      "url-encoder": {
        title: "URL एनकोडर और स्लग मेकर",
        hint: "वेब लैब के लिए URL Encode/Decode और SEO Slug बनाएं",
        desc: "URL क्वेरी स्ट्रिंग Encode/Decode करें और टाइटल से साफ URL Slug बनाएं।",
      },
      "gpa-scale-converter": {
        title: "10-Pt CGPA से 4.0 US GPA",
        hint: "USA, Canada और Germany के लिए CGPA ↔ 4.0 GPA बदलें",
        desc: "भारतीय 10-पॉइंट CGPA या % से 4.0 US GPA और German Grade निकालें।",
      },
      "vector-calculator": {
        title: "3D वेक्टर (Dot और Cross)",
        hint: "फिजिक्स और मैकेनिक्स के लिए A·B, A×B और Angle θ गिनें",
        desc: "दो 3D वेक्टर का Dot Product, Cross Product और कोण θ तुरंत निकालें।",
      },
      "text-diff": {
        title: "टेक्स्ट और कोड कम्पेयर (Diff)",
        hint: "निबंध या कोड के 2 वर्जन तुलना कर बदलाव देखें",
        desc: "दो टेक्स्ट या कोड की लाइन-दर-लाइन तुलना करके जुड़े/हटे हिस्से देखें।",
      },
      "base64-encoder": {
        title: "Base64 एनकोडर और डिकोडर",
        hint: "CS और वेब लैब के लिए Text ↔ Base64 बदलें",
        desc: "UTF-8 टेक्स्ट को Base64 में और Base64 को वापस टेक्स्ट में बदलें।",
      },
      "exif-privacy-remover": {
        title: "फोटो EXIF और GPS प्राइवेसी रिमूवर",
        hint: "अपलोड से पहले फोटो से GPS लोकेशन और EXIF डेटा हटाएं",
        desc: "अपनी फोटो से छिपी GPS लोकेशन और डिवाइस जानकारी ब्राउज़र में लोकली हटाएं।",
      },
      "weighted-grade-calculator": {
        title: "वेटेड कोर्स ग्रेड कैलकुलेटर",
        hint: "असाइनमेंट, लैब, मिड-सेम और फाइनल वेटेज से ग्रेड गिनें",
        desc: "अलग-अलग वेटेज (%) वाले कोर्स का कुल प्रतिशत तुरंत निकालें।",
      },
      "study-hours-allocator": {
        title: "स्टडी आवर्स एलोकेटर",
        hint: "Easy / Medium / Hard विषय के अनुसार रोजाना घंटे बांटें",
        desc: "विषय की कठिनाई के आधार पर अपने रोजाना पढ़ाई के घंटे अपने आप बांटें।",
      },
      "number-properties": {
        title: "प्राइम और नंबर प्रॉपर्टीज",
        hint: "Prime, Armstrong, Palindrome और Divisors 1-क्लिक में",
        desc: "किसी भी संख्या के लिए Prime, Perfect Square, Armstrong और भाजक जांचें।",
      },
      "running-pace-calculator": {
        title: "PET रनिंग पेस और लैप कैलकुलेटर",
        hint: "पुलिस, SSC GD व आर्मी 1600m/5km 400m राउंड टाइम गिनें",
        desc: "फिजिकल दौड़ के लिए 400m ट्रैक लैप टाइम और km/h स्पीड निकालें।",
      },
      "formula-cheatsheet": {
        title: "परीक्षा फॉर्मूला चीट शीट",
        hint: "गणित, फिजिक्स, SQL, Git और शॉर्टकट्स क्विक रिवीजन",
        desc: "परीक्षा से पहले तेज रिवीजन के लिए सर्चेबल और प्रिंटेबल फॉर्मूला शीट।",
      },
      "scientific-notation": {
        title: "साइंटिफिक नोटेशन कन्वर्टर",
        hint: "फिजिक्स और केमिस्ट्री के लिए Decimal ↔ a×10ⁿ कन्वर्टर",
        desc: "बड़ी और छोटी संख्याओं को Scientific Notation और E-Notation में बदलें।",
      },
      "html-escape": {
        title: "HTML एस्केप / अनएस्केप",
        hint: "वेब लैब के लिए HTML < > & टैग्स सुरक्षित Escape करें",
        desc: "अपने ब्राउज़र में HTML एंटिटीज़ (<, >, &, quotes) Escape या Unescape करें।",
      },
      "mental-maths-drill": {
        title: "60-सेकंड मेंटल मैथ्स ड्रिल",
        hint: "SSC, बैंक और CAT के लिए गणना की रफ्तार बढ़ाएं",
        desc: "60 सेकंड में जोड़, घटाव, गुणा और वर्ग के तेज प्रश्न हल करें।",
      },
      "multi-exam-age-checker": {
        title: "सभी परीक्षा आयु पात्रता चेकर",
        hint: "एक DOB से UPSC, GPSC, SSC, IBPS और पुलिस आयु सीमा जांचें",
        desc: "अपनी जन्मतिथि से सभी प्रमुख सरकारी परीक्षाओं की आयु पात्रता 1-क्लिक में देखें।",
      },
      "trig-calculator": {
        title: "त्रिकोणमिति (Trigonometry) टेबल",
        hint: "Sin, Cos, Tan, Cosec, Sec, Cot व मानक कोण तालिका",
        desc: "किसी भी कोण के लिए 6 त्रिकोणमिति अनुपात और मानक कोण टेबल देखें।",
      },
      "scholarship-eligibility": {
        title: "स्कॉलरशिप पात्रता चेकर",
        hint: "MYSY, Digital Gujarat और NSP स्कॉलरशिप पात्रता जांचें",
        desc: "पारिवारिक आय, श्रेणी और प्रतिशत से प्रमुख छात्रवृत्ति की पात्रता जांचें।",
      },
      "qr-scanner": {
        title: "QR कोड इमेज स्कैनर",
        hint: "मार्कशीट या स्क्रीनशॉट से QR कोड 1-क्लिक में स्कैन करें",
        desc: "अपलोड की गई इमेज से QR कोड का लिंक या टेक्स्ट ब्राउज़र में लोकली पढ़ें।",
      },
      "percentage-change": {
        title: "अंक सुधार (% बदलाव) कैलकुलेटर",
        hint: "पुराने बनाम नए स्कोर में कितने % बढ़त/गिरावट हुई, गिनें",
        desc: "दो परीक्षा स्कोर या मानों के बीच सटीक % वृद्धि या कमी निकालें।",
      },
      "bitwise-calculator": {
        title: "बिटवाइज ऑपरेटर कैलकुलेटर",
        hint: "C/C++/Java के लिए AND (&), OR (|), XOR (^), << व >> गिनें",
        desc: "दो संख्याओं का Bitwise AND, OR, XOR और Shift बाइनरी व डेसिमल में देखें।",
      },
      "speech-timer-calculator": {
        title: "सेमिनार और स्पीच टाइमर",
        hint: "स्पीच स्क्रिप्ट से बोलने का समय और स्लाइड्स गिनें",
        desc: "अपनी सेमिनार या वाइवा स्क्रिप्ट से Slow, Normal और Fast बोलने का समय निकालें।",
      },
      "stipend-calculator": {
        title: "इंटर्नशिप स्टाइपेंड कैलकुलेटर",
        hint: "मासिक स्टाइपेंड से दैनिक, प्रति घंटा व 6 माह की कमाई गिनें",
        desc: "इंटर्नशिप या पार्ट-टाइम काम से Daily, Hourly और कुल कमाई निकालें।",
      },
      "password-strength": {
        title: "पासवर्ड स्ट्रेंथ चेकर",
        hint: "परीक्षा पोर्टल पासवर्ड कितना मजबूत है, ऑफलाइन जांचें",
        desc: "OJAS, SSC, UPSC और NTA नियमों के अनुसार पासवर्ड सुरक्षा ऑफलाइन जांचें।",
      },
      "periodic-lookup": {
        title: "पीरियोडिक टेबल लुकअप (1–36)",
        hint: "JEE व NEET के लिए 1–36 तत्वों का परमाणु क्रमांक और भार खोजें",
        desc: "हाइड्रोजन (1) से क्रिप्टोन (36) तक के तत्वों की जानकारी तुरंत देखें।",
      },
      "electricity-bill-calculator": {
        title: "हॉस्टल बिजली बिल स्प्लिटर",
        hint: "मीटर रीडिंग से PG/हॉस्टल का लाइट बिल और प्रति व्यक्ति हिस्सा गिनें",
        desc: "सब-मीटर यूनिट से कुल बिजली बिल और रूममेट्स का हिस्सा निकालें।",
      },
      "college-fee-planner": {
        title: "कॉलेज फीस इन्फ्लेशन प्लानर",
        hint: "भविष्य की डिग्री फीस और मासिक बचत का अनुमान गिनें",
        desc: "शिक्षा महंगाई के साथ भविष्य की कॉलेज फीस और जरूरी मासिक बचत जानें।",
      },
      "download-time-calculator": {
        title: "डाउनलोड टाइम कैलकुलेटर",
        hint: "MB/GB फाइल Mbps स्पीड पर कितने समय में डाउनलोड होगी",
        desc: "फाइल साइज और इंटरनेट स्पीड से सटीक डाउनलोड समय और MB/s गिनें।",
      },
      "exam-countdown": {
        title: "परीक्षा काउंटडाउन और सिलेबस ट्रैकर",
        hint: "परीक्षा के बचे दिन और चैप्टर-वार सिलेबस % ट्रैक करें",
        desc: "आगामी परीक्षा के बचे दिन, सिलेबस प्रतिशत और रोज की गति ट्रैक करें।",
      },
      "physics-motion-calculator": {
        title: "फिजिक्स मोशन और प्रोजेक्टाइल",
        hint: "प्रोजेक्टाइल रेंज, अधिकतम ऊंचाई और SUVAT समीकरण हल करें",
        desc: "JEE/NEET के लिए Projectile Motion और 1D SUVAT समीकरण तुरंत गिनें।",
      },
      "lab-error-calculator": {
        title: "लैब एरर और सिग-फिग कैलकुलेटर",
        hint: "प्रैक्टिकल जर्नल के लिए % Error और Significant Figures गिनें",
        desc: "प्रायोगिक % त्रुटि, औसत अनिश्चितता और सार्थक अंक (Sig Figs) निकालें।",
      },
      "revision-sheet-maker": {
        title: "कॉर्नेल नोट्स और रिवीजन शीट",
        hint: "परीक्षा के लिए A4 कॉर्नेल नोट्स या फॉर्मूला शीट PDF प्रिंट करें",
        desc: "परीक्षा रिवीजन के लिए साफ A4 कॉर्नेल नोट्स और 2-कॉलम फॉर्मूला शीट बनाएं।",
      },
      "reading-time-calculator": {
        title: "बुक रीडिंग टाइम एस्टिमेटर",
        hint: "पेज या शब्दों से सिलेबस पढ़ने का कुल समय और दिन गिनें",
        desc: "अपनी पढ़ने की गति के अनुसार किताब या PDF पूरा करने का समय जानें।",
      },
      "cover-letter-maker": {
        title: "इंटर्नशिप कवर लेटर मेकर",
        hint: "इंटर्नशिप या स्कॉलरशिप के लिए 1-पेज कवर लेटर PDF बनाएं",
        desc: "कॉलेज इंटर्नशिप, फ्रेशर जॉब या स्कॉलरशिप के लिए कवर लेटर तैयार करें।",
      },
      "organic-reactions-guide": {
        title: "ऑर्गेनिक नेम रिएक्शंस और IUPAC",
        hint: "JEE/NEET के लिए Name Reactions और IUPAC प्राथमिकता तालिका",
        desc: "Aldol, Cannizzaro, Wurtz जैसी मुख्य अभिक्रियाएं और IUPAC क्रम खोजें।",
      },
      "dsa-complexity-guide": {
        title: "DSA Big-O कॉम्प्लेक्सिटी गाइड",
        hint: "Sorting, Trees और Graphs की Time/Space Complexity तालिका",
        desc: "CS/IT परीक्षा और कोडिंग इंटरव्यू के लिए त्वरित Big-O चीटशीट।",
      },
      "bonafide-letter-maker": {
        title: "बोनाफाइड और TC आवेदन मेकर",
        hint: "स्कॉलरशिप, बस पास या लोन के लिए बोनाफाइड/TC आवेदन PDF बनाएं",
        desc: "कॉलेज/स्कूल से Bonafide, Fee Structure या TC के लिए तैयार आवेदन बनाएं।",
      },
      "room-duty-roster": {
        title: "हॉस्टल ड्यूटी रोस्टर मेकर",
        hint: "हॉस्टल/PG रूममेट्स के लिए साप्ताहिक काम रोटेशन चार्ट",
        desc: "रूममेट्स के बीच साप्ताहिक काम बराबर बांटकर प्रिंट या व्हाट्सएप कॉपी करें।",
      },
      "optics-lens-calculator": {
        title: "ऑप्टिक्स लेंस और मिरर कैलकुलेटर",
        hint: "JEE/NEET के लिए लेंस/दर्पण सूत्र, आवर्धन और पावर निकालें",
        desc: "प्रतिबिंब की दूरी, आवर्धन, डायोप्टर पावर और प्रकृति तुरंत जानें।",
      },
      "ideal-gas-calculator": {
        title: "आदर्श गैस नियम (PV = nRT)",
        hint: "दाब, आयतन, मोल और तापमान के न्यूमेरिकल हल करें",
        desc: "PV = nRT से P, V, n या T की गणना और यूनिट कन्वर्ज़न करें।",
      },
      "negative-marking-calculator": {
        title: "नेगेटिव मार्किंग कैलकुलेटर",
        hint: "JEE, NEET, GPSC और SSC के लिए नेट स्कोर व सटीकता % गिनें",
        desc: "सही, गलत और नेगेटिव मार्किंग के साथ सटीक परीक्षा स्कोर निकालें।",
      },
      "capacitor-coulomb-calculator": {
        title: "कैपेसिटर और कूलॉम नियम",
        hint: "कूलॉम बल, सीरीज/पैरेलल कैपेसिटर और ऊर्जा (½CV²) निकालें",
        desc: "कक्षा 12 और JEE/NEET इलेक्ट्रोस्टैटिक्स के सवाल तुरंत हल करें।",
      },
      "thermodynamics-calculator": {
        title: "थर्मोडायनामिक्स और कार्नोट",
        hint: "विशिष्ट ऊष्मा (Q = mcΔT) और कार्नोट दक्षता (η) निकालें",
        desc: "ऊष्मा ऊर्जा (Joules/kcal) और कार्नोट इंजन की दक्षता गिनें।",
      },
      "lab-observation-table": {
        title: "लैब ऑब्जर्वेशन और स्लोप",
        hint: "X-Y प्रैक्टिकल रीडिंग से Best-Fit Slope (dy/dx) व CSV/PDF बनाएं",
        desc: "प्रैक्टिकल जर्नल के लिए X-Y रीडिंग, स्लोप और CSV/PDF निर्यात करें।",
      },
      "half-life-calculator": {
        title: "हाफ-लाइफ और क्षय कैलकुलेटर",
        hint: "Half-life t½, क्षय स्थिरांक λ और शेष मात्रा N गिनें",
        desc: "रेडियोधर्मी क्षय और प्रथम-कोटि अभिक्रिया के सवाल तुरंत हल करें।",
      },
      "wave-frequency-calculator": {
        title: "तरंग आवृत्ति और फोटॉन ऊर्जा",
        hint: "तरंगदैर्घ्य λ से आवृत्ति f और फोटॉन ऊर्जा (eV/J) निकालें",
        desc: "Frequency (f = v/λ), आवर्तकाल T और फोटॉन ऊर्जा eV व जूल में गिनें।",
      },
      "group-project-tracker": {
        title: "ग्रुप प्रोजेक्ट टास्क ट्रैकर",
        hint: "सेमेस्टर टीम प्रोजेक्ट के मॉड्यूल, सदस्य और डेडलाइन ट्रैक करें",
        desc: "साथियों को कार्य सौंपें और ऑफलाइन प्रोजेक्ट प्रगति ट्रैक करें।",
      },
      "essay-outline-builder": {
        title: "निबंध और सेमिनार आउटलाइन",
        hint: "निबंध या सेमिनार के लिए Intro, Body और Conclusion रूपरेखा बनाएं",
        desc: "परीक्षा निबंध और भाषण की साफ रूपरेखा बनाकर कॉपी या PDF प्रिंट करें।",
      },
      "electrochemistry-calculator": {
        title: "नर्नस्ट और सेल EMF कैलकुलेटर",
        hint: "JEE/NEET के लिए Standard EMF, Nernst समीकरण व ΔG° गिनें",
        desc: "298 K पर सेल विभव और मानक गिब्स ऊर्जा ΔG° तुरंत निकालें।",
      },
      "ac-circuit-calculator": {
        title: "AC सर्किट और RLC रेजोनेंस",
        hint: "XL, XC, प्रतिबाधा Z, अनुनाद आवृत्ति f₀ और पावर फैक्टर गिनें",
        desc: "Series RLC AC सर्किट के सभी मान और RMS करंट हल करें।",
      },
      "library-fine-calculator": {
        title: "लाइब्रेरी बुक और फाइन ट्रैकर",
        hint: "कॉलेज लाइब्रेरी किताबों की अंतिम तिथि और लेट फाइन ट्रैक करें",
        desc: "जारी की गई किताबें, बचे दिन और ₹/दिन जुर्माना ऑफलाइन ट्रैक करें।",
      },
      "study-habit-tracker": {
        title: "स्टडी हैबिट और कंसिस्टेंसी",
        hint: "सोम–रवि दैनिक पढ़ाई आदतें टिक करके साप्ताहिक % ट्रैक करें",
        desc: "दैनिक रिवीजन और अभ्यास आदतों का साप्ताहिक ट्रैकर।",
      },
      "snells-law-calculator": {
        title: "स्नेल का नियम और TIR कैलकुलेटर",
        hint: "अपवर्तन कोण θ₂, क्रांतिक कोण और TIR की गणना करें",
        desc: "n₁ sin(θ₁) = n₂ sin(θ₂) और क्रांतिक कोण तुरंत हल करें।",
      },
      "bohr-atom-calculator": {
        title: "बोर परमाणु और स्पेक्ट्रम",
        hint: "कक्षा ऊर्जा Eₙ, त्रिज्या rₙ और हाइड्रोजन स्पेक्ट्रम λ गिनें",
        desc: "JEE/NEET के लिए बोर ऊर्जा, त्रिज्या और रिडबर्ग तरंगदैर्घ्य निकालें।",
      },
      "mess-bill-calculator": {
        title: "हॉस्टल मेस बिल और रिबेट",
        hint: "छुट्टी में मेस बंद रखने के बाद शुद्ध मेस बिल निकालें",
        desc: "स्किप किए गए दिनों की छूट और गेस्ट मील जोड़कर शुद्ध बिल गिनें।",
      },
      "viva-prep-spinner": {
        title: "लैब वाइवा क्वेश्चन पिकर",
        hint: "वाइवा प्रश्न डालकर 30 सेकंड टाइमर के साथ अभ्यास करें",
        desc: "प्रैक्टिकल वाइवा और सेमिनार के लिए रैंडम प्रश्नों का त्वरित अभ्यास।",
      },
      "shm-pendulum-calculator": {
        title: "SHM और लोलक कैलकुलेटर",
        hint: "सरल लोलक T = 2π√(L/g), स्प्रिंग-मास और v_max गिनें",
        desc: "दोलन आवर्तकाल, आवृत्ति, अधिकतम वेग व त्वरण तुरंत निकालें।",
      },
      "magnetic-force-calculator": {
        title: "चुंबकीय बल और साइक्लोट्रॉन",
        hint: "लॉरेंट्ज़ बल F = qvB sinθ और साइक्लोट्रॉन त्रिज्या निकालें",
        desc: "कक्षा 12 और JEE/NEET चुंबकत्व के सवाल तुरंत हल करें।",
      },
      "atkt-credit-calculator": {
        title: "सेमेस्टर क्रेडिट और ATKT चेकर",
        hint: "अर्जित क्रेडिट, बैकलॉग और प्रमोशन पात्रता % जांचें",
        desc: "विश्वविद्यालय क्रेडिट नियमों के अनुसार बैकलॉग और पात्रता गिनें।",
      },
      "lab-report-maker": {
        title: "लैब प्रैक्टिकल रिपोर्ट PDF",
        hint: "जर्नल के लिए Aim, Apparatus, Formula और Result PDF बनाएं",
        desc: "कॉलेज प्रैक्टिकल फाइल के लिए साफ A4 रिपोर्ट प्रिंट करें।",
      },
      "fluid-mechanics-calculator": {
        title: "फ्लूइड प्रेशर और कंटिन्यूटी",
        hint: "दाब P = P₀ + ρgh, बहिःस्राव √2gh और A₁v₁ = A₂v₂ गिनें",
        desc: "हाइड्रोस्टैटिक दाब और पाइप प्रवाह के न्यूमेरिकल हल करें।",
      },
      "gravitation-orbit-calculator": {
        title: "गुरुत्वाकर्षण और पलायन वेग",
        hint: "सतह/ऊंचाई गुरुत्व g, कक्षीय और पलायन वेग (km/s) गिनें",
        desc: "JEE/NEET के लिए Orbital और Escape Velocity तुरंत निकालें।",
      },
      "exam-pacing-calculator": {
        title: "एग्जाम हॉल टाइम पेसिंग",
        hint: "प्रति प्रश्न सटीक सेकंड और OMR रिवीजन बफर प्लान करें",
        desc: "परीक्षा समय प्रबंधन के लिए 30-मिनट चेकपॉइंट गिनें।",
      },
      "resume-bullet-builder": {
        title: "रेज़्यूमे बुलेट पॉइंट बिल्डर",
        hint: "प्लेसमेंट के लिए Action Verb + Task + Impact लाइन बनाएं",
        desc: "इंटर्नशिप और जॉब रेज़्यूमे के लिए ATS बुलेट पॉइंट तैयार करें।",
      },
      "work-energy-calculator": {
        title: "कार्य, शक्ति और ऊर्जा कैलकुलेटर",
        hint: "कार्य W = Fd cosθ, गतिज ऊर्जा ½mv² और स्थितिज ऊर्जा mgh गिनें",
        desc: "JEE/NEET के लिए Work, Power (W/hp), KE और PE तुरंत निकालें।",
      },
      "torque-inertia-calculator": {
        title: "टॉर्क और जड़त्व आघूर्ण",
        hint: "गोला/डिस्क/छड़ जड़त्व आघूर्ण, कोणीय संवेग और टॉर्क निकालें",
        desc: "घूर्णन गति के लिए I, L = Iω, ½Iω² और τ = rF sinθ हल करें।",
      },
      "buffer-ph-calculator": {
        title: "बफर विलयन pH कैलकुलेटर",
        hint: "हेंडरसन-हैसेलबाल्च से बफर pH, pOH और Ka गिनें",
        desc: "रसायन विज्ञान व फार्मेसी लैब के लिए अम्लीय/क्षारीय बफर pH निकालें।",
      },
      "student-email-maker": {
        title: "स्टूडेंट फॉर्मल ईमेल मेकर",
        hint: "प्रोफेसर या HR को इंटर्नशिप, LOR व एक्सटेंशन ईमेल बनाएं",
        desc: "कॉलेज और प्लेसमेंट के लिए तैयार औपचारिक ईमेल एक क्लिक में कॉपी करें।",
      },
      "colligative-calculator": {
        title: "अणुसंख्यक गुणधर्म (ΔTb/ΔTf)",
        hint: "क्वथनांक उन्नयन, हिमांक अवनमन और परासरण दाब (π) गिनें",
        desc: "JEE/NEET के लिए ΔTb = iKbm, ΔTf और π = iMRT हल करें।",
      },
      "elasticity-modulus-calculator": {
        title: "प्रतिबल, विकृति और यंग मापांक",
        hint: "तनाव प्रतिबल, विकृति और यंग मापांक (Y) निकालें",
        desc: "भौतिकी व इंजीनियरिंग के लिए Stress, Strain और Young's Modulus गिनें।",
      },
      "doppler-effect-calculator": {
        title: "डॉप्लर प्रभाव कैलकुलेटर",
        hint: "गतिमान स्रोत व श्रोता के लिए आभासी आवृत्ति f' निकालें",
        desc: "ध्वनि तरंगों में डॉप्लर प्रभाव से आवृत्ति परिवर्तन गिनें।",
      },
      "exam-bag-checklist": {
        title: "परीक्षा बैग और हॉस्टल चेकलिस्ट",
        hint: "एडमिट कार्ड, ID, पेन और हॉस्टल पैकिंग की इंटरैक्टिव सूची",
        desc: "परीक्षा और हॉस्टल शिफ्टिंग के लिए ऑफलाइन पैकिंग चेकलिस्ट।",
      },
      "wheatstone-bridge-calculator": {
        title: "व्हीटस्टोन और मीटर ब्रिज",
        hint: "संतुलित ब्रिज अज्ञात प्रतिरोध R₄ और मीटर ब्रिज X गिनें",
        desc: "कक्षा 12 भौतिकी लैब और JEE/NEET के लिए ब्रिज प्रतिरोध निकालें।",
      },
      "photoelectric-calculator": {
        title: "फोटोइलेक्ट्रिक और डी-ब्रॉग्ली",
        hint: "K_max, निरोधी विभव V₀ और तरंगदैर्घ्य λ = h/mv गिनें",
        desc: "आइंस्टीन प्रकाश-विद्युत समीकरण और डी-ब्रॉग्ली तरंगदैर्घ्य हल करें।",
      },
      "rubric-score-calculator": {
        title: "वाइवा और प्रोजेक्ट रुब्रिक",
        hint: "जर्नल, वाइवा, प्रदर्शन और उपस्थिति के आंतरिक अंक गिनें",
        desc: "कॉलेज प्रैक्टिकल और प्रोजेक्ट मूल्यांकन के कुल अंक व ग्रेड जानें।",
      },
      "event-duty-leave-maker": {
        title: "ऑन-ड्यूटी (OD) अवकाश पत्र",
        hint: "हैकथॉन, NCC, NSS या खेलों के लिए OD उपस्थिति पत्र PDF",
        desc: "कॉलेज इवेंट्स के लिए HOD को देने हेतु औपचारिक OD पत्र बनाएं।",
      },
      "voltage-divider-calculator": {
        title: "वोल्टेज और करंट डिवाइडर",
        hint: "V_out = V_in·R₂/(R₁+R₂) और शाखा धारा गिनें",
        desc: "इलेक्ट्रॉनिक्स और भौतिकी सर्किट के लिए वोल्टेज व करंट डिवाइडर हल करें।",
      },
      "binding-energy-calculator": {
        title: "नाभिकीय बंधन ऊर्जा (Δmc²)",
        hint: "द्रव्यमान क्षति Δm, कुल बंधन ऊर्जा (MeV) व BE/A गिनें",
        desc: "JEE/NEET नाभिक अध्याय के लिए Mass Defect और Binding Energy निकालें।",
      },
      "lab-equipment-log": {
        title: "लैब उपकरण इश्यू ट्रैकर",
        hint: "कॉलेज लैब से लिए Arduino, मल्टीमीटर व किट रिटर्न ट्रैक करें",
        desc: "लैब से जारी उपकरणों की वापसी स्थिति ऑफलाइन सेव रखें।",
      },
      "paper-pattern-planner": {
        title: "पेपर पैटर्न और टारगेट मार्क्स",
        hint: "GTU 70-अंक या बोर्ड पेपर के Q1–Q5 लक्ष्य अंक प्लान करें",
        desc: "विश्वविद्यालय और बोर्ड परीक्षा के प्रत्येक सेक्शन के लक्ष्य अंक जोड़ें।",
      },
      "faraday-electrolysis-calculator": {
        title: "फैराडे विद्युत-अपघटन कैलकुलेटर",
        hint: "जमा द्रव्यमान w = (E·I·t)/96500 व STP गैस आयतन गिनें",
        desc: "कक्षा 12 रसायन विज्ञान के लिए फैराडे के नियम के सवाल हल करें।",
      },
      "beer-lambert-calculator": {
        title: "बीयर-लैम्बर्ट और अवशोषण",
        hint: "A = ε·c·l और % पारगम्यता (Transmittance) निकालें",
        desc: "केमिस्ट्री और फार्मेसी लैब के लिए स्पेक्ट्रोफोटोमीटर कैलकुलेटर।",
      },
      "transformer-calculator": {
        title: "ट्रांसफार्मर टर्न्स और दक्षता",
        hint: "द्वितीयक वोल्टेज V₂, धारा I₂ और दक्षता % गिनें",
        desc: "Step-Up और Step-Down ट्रांसफार्मर न्यूमेरिकल तुरंत हल करें।",
      },
      "circular-motion-calculator": {
        title: "वृत्तीय गति और रोड बैंकिंग",
        hint: "अभिकेंद्रीय बल mv²/r, सुरक्षित गति √μrg और बैंकिंग कोण θ गिनें",
        desc: "भौतिकी यांत्रिकी के लिए Circular Motion व Road Banking हल करें।",
      },
      "blackbody-radiation-calculator": {
        title: "स्टीफन और वीन विकिरण",
        hint: "पीक तरंगदैर्घ्य λ_m और विकिरित शक्ति eσAT⁴ निकालें",
        desc: "ब्लैकबॉडी विकिरण और थर्मल भौतिकी के सवाल तुरंत गिनें।",
      },
      "arrhenius-kinetics-calculator": {
        title: "आर्हेनियस सक्रियण ऊर्जा (Ea)",
        hint: "k₁, k₂ और T₁, T₂ से सक्रियण ऊर्जा Ea (kJ/mol) गिनें",
        desc: "रासायनिक बलगतिकी के लिए आर्हेनियस समीकरण हल करें।",
      },
      "timer-555-calculator": {
        title: "555 टाइमर IC कैलकुलेटर",
        hint: "Astable आवृत्ति, ड्यूटी साइकिल % और Monostable पल्स निकालें",
        desc: "इलेक्ट्रॉनिक्स लैब के लिए 555 IC के सभी मान गिनें।",
      },
      "opamp-gain-calculator": {
        title: "ऑप-एम्प गेन कैलकुलेटर",
        hint: "Inverting (−Rf/Rin) व Non-Inverting (1+Rf/R1) गेन गिनें",
        desc: "एनालॉग इलेक्ट्रॉनिक्स के लिए Op-Amp Av, Vout और dB निकालें।",
      },
      "minterm-helper": {
        title: "DLD मिनटरम (Σm) हेल्पर",
        hint: "2/3/4-चर मिनटरम से बाइनरी और SOP बूलियन पद बनाएं",
        desc: "डिजिटल लॉजिक डिज़ाइन के लिए Minterm से SOP कनवर्टर।",
      },
      "ieee754-converter": {
        title: "IEEE-754 फ्लोट कनवर्टर",
        hint: "दशमलव को 32-bit Sign, Exponent, Mantissa व Hex में बदलें",
        desc: "COA विषय के लिए 32-bit IEEE-754 फ्लोटिंग पॉइंट ब्रेकडाउन।",
      },
      "breakeven-calculator": {
        title: "ब्रेक-ईवन और लाभ कैलकुलेटर",
        hint: "लागत और बिक्री मूल्य से Break-Even यूनिट्स व लाभ गिनें",
        desc: "B.Com, BBA और MBA के लिए कॉस्ट अकाउंटिंग कैलकुलेटर।",
      },
      "depreciation-calculator": {
        title: "मूल्यह्रास (SLM & WDV) कैलकुलेटर",
        hint: "अकाउंटेंसी के लिए SLM और WDV वर्षवार तालिका बनाएं",
        desc: "संपत्ति का वार्षिक मूल्यह्रास और क्लोजिंग बैलेंस शेड्यूल।",
      },
      "gst-calculator": {
        title: "GST और CGST/SGST स्प्लिटर",
        hint: "5%, 12%, 18%, 28% Exclusive/Inclusive GST व कर विभाजन गिनें",
        desc: "कॉमर्स छात्रों के लिए सटीक GST, CGST + SGST और IGST गणना।",
      },
      "reimbursement-log": {
        title: "इवेंट खर्च क्लेम लॉग",
        hint: "हैकथॉन, NCC या टूर बिल जोड़कर क्लेम CSV/PDF निकालें",
        desc: "कॉलेज यात्रा और प्रोजेक्ट खर्च की क्लेम शीट प्रिंट करें।",
      },
      "reading-bookmarks": {
        title: "थीसिस और बुक बुकमार्क्स",
        hint: "किताब के पेज नंबर और मुख्य कोट्स ऑफलाइन सेव करें",
        desc: "असाइनमेंट व शोध के लिए पेज रेफरेंस सेव करके कॉपी करें।",
      },
      "interference-diffraction-calculator": {
        title: "YDSE और विवर्तन ग्रेटिंग",
        hint: "फ्रिंज चौड़ाई β = λD/d और विवर्तन कोण θ गिनें",
        desc: "तरंग प्रकाशिकी के YDSE और ग्रेटिंग न्यूमेरिकल हल करें।",
      },
      "rc-rl-time-constant": {
        title: "RC और RL समय स्थिरांक (τ)",
        hint: "संधारित्र चार्जिंग V(t), τ = RC और L/R गिनें",
        desc: "इलेक्ट्रिकल सर्किट के लिए RC/RL समय स्थिरांक निकालें।",
      },
      "thermal-expansion-calculator": {
        title: "ऊष्मीय प्रसार कैलकुलेटर",
        hint: "रेखीय ΔL = αLΔT, क्षेत्रफल और आयतन प्रसार % गिनें",
        desc: "ठोस पदार्थों और धातुओं का ऊष्मीय प्रसार तुरंत गिनें।",
      },
      "stokes-reynolds-calculator": {
        title: "स्टोक्स और रेनॉल्ड्स संख्या",
        hint: "Laminar/Turbulent Re और स्टोक्स बल 6πηrv निकालें",
        desc: "द्रव प्रवाह की प्रकृति और श्यान बल तुरंत जांचें।",
      },
      "channel-capacity-calculator": {
        title: "शैनन और नाइक्विस्ट बिटरेट",
        hint: "नेटवर्किंग के लिए Shannon Capacity और Nyquist Bitrate गिनें",
        desc: "CS/EC के लिए चैनल क्षमता B log₂(1+SNR) हल करें।",
      },
      "hardy-weinberg-calculator": {
        title: "हार्डी-वेनबर्ग (NEET जीवविज्ञान)",
        hint: "p + q = 1 और p² + 2pq + q² = 1 जीनोटाइप % गिनें",
        desc: "कक्षा 12 बायोलॉजी और NEET विकासवाद के सवाल हल करें।",
      },
      "serial-dilution-calculator": {
        title: "सीरियल डाइल्यूशन (C₁V₁=C₂V₂)",
        hint: "स्टॉक आयतन V₁ और 5-ट्यूब डाइल्यूशन तालिका पाएं",
        desc: "जीवविज्ञान व फार्मेसी लैब के लिए सटीक डाइल्यूशन कैलकुलेटर।",
      },
      "raoults-law-calculator": {
        title: "राउल्ट का नियम और वाष्प दाब",
        hint: "P_total = P°A·XA + P°B·XB और वाष्प मोल अंश गिनें",
        desc: "आदर्श विलयन के आंशिक व कुल वाष्प दाब के न्यूमेरिकल हल करें।",
      },
      "set-theory-calculator": {
        title: "समुच्चय संक्रियाएं (A ∪ B, A ∩ B)",
        hint: "सम्मिलन, सर्वनिष्ठ, अंतर और घात समुच्चय (2^n) गिनें",
        desc: "डिस्क्रीट मैथ्स के लिए Set Union, Intersection व Difference।",
      },
      "zscore-calculator": {
        title: "Z-Score और नॉर्मल पर्सेंटाइल",
        hint: "z = (x − μ)/σ और नॉर्मल डिस्ट्रीब्यूशन % गिनें",
        desc: "सांख्यिकी और डेटा साइंस के लिए Z-Score कैलकुलेटर।",
      },
      "elasticity-demand-calculator": {
        title: "मांग की कीमत लोच",
        hint: "अर्थशास्त्र के लिए Arc Elasticity %ΔQ/%ΔP व राजस्व गिनें",
        desc: "मांग लोचदार है या बेलोचदार, तुरंत जांचें।",
      },
      "cagr-roi-calculator": {
        title: "CAGR, ROI और Rule of 72",
        hint: "वार्षिक वृद्धि दर CAGR %, ROI % और दोगुना होने के वर्ष गिनें",
        desc: "फाइनेंस, BBA और MBA के लिए CAGR व ROI कैलकुलेटर।",
      },
      "sleep-cycle-calculator": {
        title: "स्टूडेंट स्लीप साइकिल प्लानर",
        hint: "परीक्षा के दिन तरोताजा उठने के लिए 90-मिनट REM नींद गिनें",
        desc: "जागने के समय के अनुसार सोने का सही समय (6h / 7.5h) जानें।",
      },
      "offer-compare-calculator": {
        title: "जॉब ऑफर A vs B तुलना",
        hint: "प्लेसमेंट में 2 ऑफर (वेतन, बोनस, किराया) की शुद्ध बचत तुलना",
        desc: "मेट्रो बनाम होमटाउन जॉब ऑफर की वास्तविक बचत जांचें।",
      },
      "kepler-orbit-calculator": {
        title: "केप्लर का तीसरा नियम और कक्षा",
        hint: "कक्षीय आवर्तकाल T² = 4π²r³/GM और गति गिनें",
        desc: "ग्रहों व उपग्रहों का कक्षीय आवर्तकाल और गति तुरंत निकालें।",
      },
      "ktg-speed-calculator": {
        title: "गैस अणुओं की गति (v_rms, v_avg)",
        hint: "KTG के लिए v_rms, v_avg, v_mp और औसत गतिज ऊर्जा गिनें",
        desc: "तापमान व मोलर द्रव्यमान से गैस अणुओं की गति निकालें।",
      },
      "solenoid-field-calculator": {
        title: "सॉलेनॉइड और लूप चुंबकीय क्षेत्र",
        hint: "सॉलेनॉइड μ₀nI, सीधे तार और वृत्ताकार लूप का चुंबकीय क्षेत्र गिनें",
        desc: "कक्षा 12 भौतिकी के चुंबकीय क्षेत्र के सवाल हल करें।",
      },
      "electric-flux-calculator": {
        title: "गॉस का नियम और विद्युत फ्लक्स",
        hint: "विद्युत फ्लक्स Φ = q/ε₀ और विद्युत क्षेत्र kq/r² निकालें",
        desc: "बंद पृष्ठ के भीतर आवेश से कुल विद्युत फ्लक्स गिनें।",
      },
      "titration-calculator": {
        title: "अनुमापन (N₁V₁ = N₂V₂)",
        hint: "ब्यूरेट रीडिंग से अज्ञात नॉर्मलता N₂ और मोलरता M₂ निकालें",
        desc: "रसायन व फार्मेसी लैब के लिए सटीक अनुमापन कैलकुलेटर।",
      },
      "empirical-formula-calculator": {
        title: "मूलानुपाती और अणुसूत्र",
        hint: "C, H, N, O के % और मोलर द्रव्यमान से सूत्र निकालें",
        desc: "मोल अवधारणा के लिए Empirical और Molecular Formula पाएं।",
      },
      "led-zener-calculator": {
        title: "LED सीरीज रेसिस्टर कैलकुलेटर",
        hint: "Arduino/सर्किट के लिए LED रेसिस्टर R = (Vs-Vf)/If व वाट गिनें",
        desc: "इलेक्ट्रॉनिक्स प्रोजेक्ट के लिए सही रेसिस्टर मान निकालें।",
      },
      "bjt-transistor-calculator": {
        title: "BJT ट्रांजिस्टर गेन (β, α)",
        hint: "कलेक्टर धारा I_c, I_e और कॉमन-बेस गेन α गिनें",
        desc: "एनालॉग इलेक्ट्रॉनिक्स के लिए BJT ट्रांजिस्टर न्यूमेरिकल हल करें।",
      },
      "twos-complement-calculator": {
        title: "2's कॉम्प्लीमेंट (8/16-bit)",
        hint: "चिह्नित पूर्णांक को 1's व 2's कॉम्प्लीमेंट बाइनरी/Hex में बदलें",
        desc: "COA और डिजिटल लॉजिक के लिए साइन्ड बाइनरी कनवर्टर।",
      },
      "parity-checksum-calculator": {
        title: "पैरिटी और हैमिंग दूरी",
        hint: "Even/Odd पैरिटी बिट और दो बाइनरी शब्दों की हैमिंग दूरी गिनें",
        desc: "कंप्यूटर नेटवर्क्स के लिए त्रुटि पहचान कैलकुलेटर।",
      },
      "ap-gp-calculator": {
        title: "AP और GP श्रेणी योग",
        hint: "समांतर व गुणोत्तर श्रेणी का n-वां पद, योग Sₙ और अनंत GP गिनें",
        desc: "कक्षा 11 गणित, JEE व एप्टीट्यूड के लिए AP/GP कैलकुलेटर।",
      },
      "npv-pv-calculator": {
        title: "NPV और प्रेजेंट वैल्यू",
        hint: "फाइनेंस के लिए शुद्ध वर्तमान मूल्य (NPV) व PI गिनें",
        desc: "BBA, MBA और कॉमर्स के लिए कैश फ्लो डिस्काउंटिंग कैलकुलेटर।",
      },
      "financial-ratios-calculator": {
        title: "लेखांकन अनुपात (ROE/CR)",
        hint: "Current Ratio, Quick Ratio, Debt-Equity और ROE % गिनें",
        desc: "वित्तीय विवरण विश्लेषण के लिए प्रमुख अनुपात तुरंत निकालें।",
      },
      "exam-scratchpad": {
        title: "ऑफलाइन स्टडी स्क्रैचपैड",
        hint: "रफ गणना और सूत्र लिखने के लिए ऑटो-सेव नोटपैड",
        desc: "ब्राउज़र में ऑफलाइन सेव रहने वाला आसान रफ-वर्क पैड।",
      },
      "vernier-screw-calculator": {
        title: "वर्नियर कैलिपर्स और स्क्रू गेज",
        hint: "लीस्ट काउंट, शून्य त्रुटि और सही रीडिंग",
        desc: "फिजिक्स प्रैक्टिकल के लिए वर्नियर कैलिपर्स और स्क्रू गेज की सही रीडिंग निकालें।",
      },
      "collision-momentum-calculator": {
        title: "मोमेंटम और 1D कोलिजन कैल्क",
        hint: "टक्कर के बाद वेग और गतिज ऊर्जा हानि",
        desc: "प्रत्यास्थता गुणांक e के आधार पर 1D टक्कर में अंतिम वेग और KE हानि निकालें।",
      },
      "gas-work-calculator": {
        title: "थर्मोडायनामिक गैस वर्क कैल्क",
        hint: "समदाबी व समतापी कार्य W, ΔU और ऊष्मा Q",
        desc: "आदर्श गैस के लिए कार्य (W), आंतरिक ऊर्जा परिवर्तन (ΔU) और ऊष्मा (Q) निकालें।",
      },
      "ksp-solubility-calculator": {
        title: "विलेयता गुणनफल (Ksp) कैल्क",
        hint: "AB, AB2, A2B3 लवणों के लिए Ksp और विलेयता",
        desc: "आयनिक साम्य के लिए Ksp और मोलर विलेयता (s) की गणना करें।",
      },
      "bond-order-calculator": {
        title: "MOT बॉन्ड ऑर्डर और फॉर्मल चार्ज",
        hint: "बॉन्ड ऑर्डर (Nb-Na)/2 और लुईस फॉर्मल चार्ज",
        desc: "आण्विक कक्षक बॉन्ड ऑर्डर और परमाणु फॉर्मल चार्ज की गणना करें।",
      },
      "inductor-coupling-calculator": {
        title: "इंडक्टर कपलिंग और ½LI² कैल्क",
        hint: "म्यूचुअल इंडक्टेंस M, सीरीज/पैरेलल व ऊर्जा",
        desc: "कपलिंग गुणांक से म्यूचुअल इंडक्टेंस M और संचित चुंबकीय ऊर्जा निकालें।",
      },
      "cpu-scheduling-calculator": {
        title: "OS CPU शेड्यूलिंग (FCFS/SJF)",
        hint: "गैंट चार्ट, TAT और वेटिंग टाइम कैलकुलेटर",
        desc: "FCFS और SJF एल्गोरिदम के लिए गैंट चार्ट, TAT और वेटिंग टाइम निकालें।",
      },
      "page-replacement-calculator": {
        title: "OS पेज रिप्लेसमेंट (FIFO/LRU)",
        hint: "स्टेप-बाय-स्टेप पेज फॉल्ट, हिट और हिट रेशियो",
        desc: "FIFO और LRU एल्गोरिदम से पेज फॉल्ट्स और हिट रेशियो की गणना करें।",
      },
      "network-delay-calculator": {
        title: "नेटवर्क डिले और BDP कैल्क",
        hint: "ट्रांसमिशन (L/R), प्रोपेगेशन (d/s) व BDP",
        desc: "पैकेट ट्रांसमिशन डिले, प्रोपेगेशन डिले और बैंडविड्थ-डिले प्रोडक्ट निकालें।",
      },
      "binomial-probability-calculator": {
        title: "द्विपद प्रायिकता P(X = k)",
        hint: "सटीक व संचयी प्रायिकता, माध्य और प्रसरण",
        desc: "द्विपद बंटन के लिए P(X=k), संचयी P(X≤k), माध्य और मानक विचलन निकालें।",
      },
      "numerical-integration-calculator": {
        title: "ट्रैपेज़ॉइडल व सिम्पसन 1/3 नियम",
        hint: "सारणीबद्ध मानों से संख्यात्मक समाकलन",
        desc: "ट्रैपेज़ॉइडल और सिम्पसन 1/3 नियम से निश्चित समाकलन का मान निकालें।",
      },
      "working-capital-calculator": {
        title: "वर्किंग कैपिटल व CCC कैल्क",
        hint: "नेट वर्किंग कैपिटल, अनुपात और CCC दिन",
        desc: "नेट वर्किंग कैपिटल, करंट/क्विक रेशियो और कैश कन्वर्जन साइकिल निकालें।",
      },
      "income-tax-estimator": {
        title: "न्यू-रिजीम इनकम टैक्स एस्टिमेटर",
        hint: "FY 2025-26 स्लैब, ₹75k डिडक्शन, 87A व सेस",
        desc: "नई कर व्यवस्था के तहत स्लैब टैक्स, 87A रिबेट और 4% सेस का अनुमान लगाएं।",
      },
      "topic-confidence-tracker": {
        title: "टॉपिक कॉन्फिडेंस मैट्रिक्स",
        hint: "अध्यायों को Weak, Medium या Strong टैग करें",
        desc: "परीक्षा रिवीजन के लिए ब्राउज़र में ऑफलाइन टॉपिक-वार आत्मविश्वास ट्रैक करें।",
      },
      "disk-scheduling-calculator": {
        title: "OS डिस्क शेड्यूलिंग (FCFS/SSTF/SCAN)",
        hint: "डिस्क हेड मूवमेंट और सीक सीक्वेंस कैल्क",
        desc: "FCFS, SSTF और SCAN डिस्क शेड्यूलिंग के लिए कुल हेड मूवमेंट निकालें।",
      },
      "bankers-algorithm-checker": {
        title: "बैंकर्स एल्गोरिदम सेफ्टी चेकर",
        hint: "नीड मैट्रिक्स और डेडलॉक-सेफ सीक्वेंस",
        desc: "ऑपरेटिंग सिस्टम में डेडलॉक सेफ्टी और सेफ सीक्वेंस की जांच करें।",
      },
      "gray-bcd-converter": {
        title: "ग्रे कोड, BCD और एक्सेस-3",
        hint: "बाइनरी, ग्रे कोड, 8421 BCD व XS-3 कन्वर्टर",
        desc: "दशमलव संख्या को बाइनरी, ग्रे कोड, BCD और एक्सेस-3 में बदलें।",
      },
      "chmod-cron-helper": {
        title: "यूनिक्स Chmod और Cron हेल्पर",
        hint: "Linux chmod 755 परमिशन और Cron शेड्यूल",
        desc: "लिनक्स chmod नंबर/प्रतीक परमिशन और 5-फील्ड Cron एक्सप्रेशन बनाएं।",
      },
      "projectile-motion-calculator": {
        title: "प्रक्षेप्य गति (Projectile) कैल्क",
        hint: "परास R, अधिकतम ऊंचाई H व उड्डयन काल T",
        desc: "प्रारंभिक वेग u और कोण θ से प्रक्षेप्य गति के मान निकालें।",
      },
      "calorimetry-conduction-calculator": {
        title: "कैलोरीमेट्री और ऊष्मा चालन कैल्क",
        hint: "मिश्रण संतुलन ताप (Q=mcΔT) और चालन दर",
        desc: "कैलोरीमेट्री मिश्रण तापमान और स्थिर-अवस्था ऊष्मा चालन दर निकालें।",
      },
      "punnett-square-simulator": {
        title: "पनेट स्क्वायर (मेंडेलियन क्रॉस)",
        hint: "जीनोटाइप और फीनोटाइप अनुपात (3:1 / 1:2:1)",
        desc: "NEET बायोलॉजी के लिए मोनोहाइब्रिड पनेट स्क्वायर और अनुपात प्राप्त करें।",
      },
      "dna-primer-tm-calculator": {
        title: "DNA प्राइमर Tm और GC% कैल्क",
        hint: "GC कंटेंट % और वॉलेस मेल्टिंग टेम्प Tm",
        desc: "DNA अनुक्रम से GC% और PCR एनीलिंग तापमान (Tm) की गणना करें।",
      },
      "linear-regression-calculator": {
        title: "लीनियर रिग्रेशन और पियर्सन r",
        hint: "बेस्ट-फिट रेखा y = mx + c, r और R²",
        desc: "(x, y) डेटा से न्यूनतम-वर्ग रेखा और सहसंबंध गुणांक r निकालें।",
      },
      "poisson-distribution-calculator": {
        title: "पॉइसन बंटन P(X = k) कैल्क",
        hint: "λ से सटीक और संचयी प्रायिकता",
        desc: "पॉइसन बंटन के लिए प्रायिकता, माध्य और मानक विचलन निकालें।",
      },
      "normal-distribution-calculator": {
        title: "नॉर्मल डिस्ट्रीब्यूशन और Z-एरिया",
        hint: "Z-टेबल के बिना नॉर्मल कर्व एरिया P(Z ≤ z)",
        desc: "माध्य, SD और x से Z-स्कोर व संचयी प्रायिकता निकालें।",
      },
      "root-finding-calculator": {
        title: "बाइसेक्शन और न्यूटन-रैफसन",
        hint: "समीकरण के मूल हेतु स्टेप-बाय-स्टेप इटरेशन",
        desc: "बाइसेक्शन और न्यूटन-रैफसन विधि से संख्यात्मक मूल निकालें।",
      },
      "eoq-inventory-calculator": {
        title: "EOQ और रीऑर्डर लेवल कैल्क",
        hint: "इकोनॉमिक ऑर्डर क्वांटिटी √(2DS/H) और ROL",
        desc: "कॉस्ट अकाउंटिंग के लिए EOQ, ऑर्डरिंग लागत और रीऑर्डर लेवल निकालें।",
      },
      "ear-compound-calculator": {
        title: "नॉमिनल बनाम इफेक्टिव रेट (EAR)",
        hint: "मासिक, त्रैमासिक और सतत चक्रवृद्धि EAR",
        desc: "विभिन्न चक्रवृद्धि आवृत्तियों के लिए प्रभावी वार्षिक ब्याज दर (EAR) की तुलना करें।",
      },
      "bond-ytm-calculator": {
        title: "बॉन्ड यील्ड (Approx YTM) कैल्क",
        hint: "करंट यील्ड और यील्ड टू मैच्योरिटी (YTM)",
        desc: "बॉन्ड के अंकित मूल्य और बाजार मूल्य से YTM की गणना करें।",
      },
      "mock-mistake-analyzer": {
        title: "मॉक टेस्ट मिस्टेक एनालाइजर",
        hint: "Silly, Conceptual व Formula त्रुटियां ट्रैक करें",
        desc: "मॉक टेस्ट में किन गलतियों से अंक कटे, इसे ब्राउज़र में ऑफलाइन लॉग करें।",
      },
      "multi-sem-gpa-forecaster": {
        title: "मल्टी-सेम GPA और क्रेडिट प्लानर",
        hint: "टारगेट CGPA के लिए शेष सेम में आवश्यक SGPA",
        desc: "शेष क्रेडिट के आधार पर लक्ष्य CGPA पाने हेतु आवश्यक औसत SGPA निकालें।",
      },
      "si-prefix-dimension-checker": {
        title: "SI प्रीफिक्स और विमा (Dimension) चेकर",
        hint: "Tera से Femto उपसर्ग और भौतिकी विमीय सूत्र",
        desc: "SI मीट्रिक उपसर्ग बदलें और भौतिकी के विमीय सूत्र जांचें।",
      },
      "dbms-closure-finder": {
        title: "DBMS एट्रिब्यूट क्लोजर (X⁺)",
        hint: "फंक्शनल डिपेंडेंसी क्लोजर व सुपरकी जांच",
        desc: "DBMS के लिए FD से एट्रिब्यूट क्लोजर X⁺ और सुपरकी स्थिति निकालें।",
      },
      "cache-mapping-calculator": {
        title: "कैश मेमोरी मैपिंग बिट्स",
        hint: "डायरेक्ट/सेट-एसोसिएटिव Tag, Index, Offset",
        desc: "COA और GATE के लिए Tag, Index और ब्लॉक ऑफसेट बिट्स की गणना करें।",
      },
      "crc-frame-calculator": {
        title: "CRC फ्रेम और रिमाइंडर कैल्क",
        hint: "मॉड्यूलो-2 विभाजन से CRC व ट्रांसमिटेड फ्रेम",
        desc: "कंप्यूटर नेटवर्क के लिए CRC शेषफल और कोडवर्ड निकालें।",
      },
      "bigo-tle-estimator": {
        title: "CP Big-O TLE एस्टिमेटर",
        hint: "इनपुट N के लिए 1-सेकंड TLE (10⁸ ops) जांच",
        desc: "कॉम्पिटिटिव प्रोग्रामिंग के लिए Big-O ऑपरेशंस और TLE सीमा जांचें।",
      },
      "x86-address-calculator": {
        title: "8086 फिजिकल एड्रेस कैल्क",
        hint: "Segment × 10H + Offset (20-बिट हेक्स एड्रेस)",
        desc: "8086 माइक्रोप्रोसेसर के लिए 20-बिट फिजिकल मेमोरी एड्रेस निकालें।",
      },
      "rlc-resonance-calculator": {
        title: "RLC रेजोनेंस और Q-फैक्टर",
        hint: "अनुनाद आवृत्ति f₀, बैंडविड्थ और Q-फैक्टर",
        desc: "सीरीज RLC परिपथ के लिए f₀, Q-फैक्टर और हाफ-पावर आवृत्तियां निकालें।",
      },
      "three-phase-power-calculator": {
        title: "3-फेज पावर और स्टार-डेल्टा",
        hint: "kW, kVAR, kVA और स्टार-डेल्टा प्रतिरोध",
        desc: "थ्री-फेज AC पावर और संतुलित स्टार-डेल्टा रूपांतरण निकालें।",
      },
      "beam-bending-calculator": {
        title: "बीम बेंडिंग और शियर फोर्स",
        hint: "SOM रिएक्शन, अधिकतम शियर Vmax व मोमेंट Mmax",
        desc: "सिम्पली सपोर्टेड व कैंटीलीवर बीम के लिए शियर व बेंडिंग मोमेंट निकालें।",
      },
      "rydberg-spectrum-calculator": {
        title: "हाइड्रोजन स्पेक्ट्रम (राइडबर्ग)",
        hint: "लाइमन/बामर तरंगदैर्ध्य (nm) व ऊर्जा (eV)",
        desc: "राइडबर्ग सूत्र से स्पेक्ट्रल तरंगदैर्ध्य और फोटॉन ऊर्जा की गणना करें।",
      },
      "nernst-equation-calculator": {
        title: "नेर्न्स्ट समीकरण (E_cell) कैल्क",
        hint: "298K पर गैर-मानक सेल विभव E_cell व ΔG",
        desc: "विद्युत रसायन के लिए E_cell और गिब्स मुक्त ऊर्जा ΔG निकालें।",
      },
      "lens-maker-calculator": {
        title: "लेंस मेकर सूत्र और क्षमता",
        hint: "फोकस दूरी f और डायोप्टर क्षमता P = 100/f",
        desc: "लेंस मेकर सूत्र से फोकस दूरी और लेंस की क्षमता ज्ञात करें।",
      },
      "enzyme-kinetics-calculator": {
        title: "एंजाइम काइनेटिक्स (Vmax / Km)",
        hint: "माइकलिस-मेंटेन वेग व लाइनवीवर-बर्क मान",
        desc: "जैव रसायन के लिए एंजाइम अभिक्रिया वेग और इंटरसेप्ट निकालें।",
      },
      "eigenvalue-matrix-calculator": {
        title: "2×2 मैट्रिक्स आइगेनवैल्यू कैल्क",
        hint: "ट्रेस, सारणिक और अभिलक्षणिक समीकरण",
        desc: "2×2 आव्यूह का ट्रेस, सारणिक और आइगेनमान (λ₁, λ₂) ज्ञात करें।",
      },
      "de-moivre-roots-calculator": {
        title: "डी मॉइवर कॉम्प्लेक्स रूट्स",
        hint: "ध्रुवीय रूप r∠θ, zⁿ और सभी n-वें मूल",
        desc: "सम्मिश्र संख्या को ध्रुवीय रूप में बदलें और n-वें मूल निकालें।",
      },
      "taylor-series-calculator": {
        title: "टेलर व मैकलॉरिन श्रेणी त्रुटि",
        hint: "N पदों का सन्निकटन बनाम सटीक मान",
        desc: "e^x, sin(x), cos(x) के लिए मैकलॉरिन बहुपद त्रुटि की तुलना करें।",
      },
      "annuity-pv-fv-calculator": {
        title: "एन्युइटी PV और FV कैलकुलेटर",
        hint: "ऑर्डिनरी एन्युइटी बनाम एन्युइटी ड्यू PV/FV",
        desc: "वित्त के लिए वार्षिकी का वर्तमान और भविष्य मूल्य निकालें।",
      },
      "cost-sheet-builder": {
        title: "कॉस्ट शीट और COGS बिल्डर",
        hint: "प्राइम कॉस्ट, वर्क्स कॉस्ट व विक्रय मूल्य",
        desc: "सामग्री, श्रम और उपरिव्यय से संपूर्ण कॉस्ट शीट तैयार करें।",
      },
      "market-surplus-calculator": {
        title: "बाजार संतुलन और अधिशेष कैल्क",
        hint: "संतुलन (P*, Q*), उपभोक्ता व उत्पादक अधिशेष",
        desc: "मांग और आपूर्ति वक्रों से बाजार संतुलन और अधिशेष निकालें।",
      },
      "weekly-study-goal-tracker": {
        title: "साप्ताहिक अध्ययन लक्ष्य ट्रैकर",
        hint: "विषय-वार साप्ताहिक अध्ययन घंटे ट्रैक करें",
        desc: "प्रत्येक विषय के साप्ताहिक घंटे तय करें और ब्राउज़र में ऑफलाइन लॉग करें।",
      },
      "attempt-accuracy-simulator": {
        title: "अटेम्प्ट बनाम एक्यूरेसी सिम्युलेटर",
        hint: "नेगेटिव मार्किंग में संभावित स्कोर सिम्युलेट करें",
        desc: "अटेम्प्ट % और एक्यूरेसी % के आधार पर परीक्षा स्कोर का अनुमान लगाएं।",
      },
      "confusion-matrix-calculator": {
        title: "ML कन्फ्यूजन मैट्रिक्स और F1-स्कोर",
        hint: "TP, FP, FN, TN से Precision, Recall व F1",
        desc: "कन्फ्यूजन मैट्रिक्स से Accuracy, Precision, Recall और F1-Score निकालें।",
      },
      "shannon-entropy-calculator": {
        title: "शैनन एन्ट्रॉपी H(X) कैल्क",
        hint: "सूचना एन्ट्रॉपी (bits/symbol) व दक्षता",
        desc: "प्रतीक प्रायिकताओं से शैनन एन्ट्रॉपी H(X) और स्रोत दक्षता निकालें।",
      },
      "ipv4-class-checker": {
        title: "IPv4 क्लास व बाइनरी चेकर",
        hint: "Class A-E, Private RFC1918 व 32-बिट बाइनरी",
        desc: "IPv4 पते का क्लास, प्राइवेट/पब्लिक स्थिति और 32-बिट बाइनरी देखें।",
      },
      "postfix-stack-evaluator": {
        title: "DSA पोस्टफिक्स स्टैक इवेल्युएटर",
        hint: "स्टेप-बाय-स्टेप RPN स्टैक ट्रेस",
        desc: "DSA के लिए पोस्टफिक्स व्यंजक को लाइव स्टैक ट्रेस के साथ हल करें।",
      },
      "control-system-damping": {
        title: "कंट्रोल सिस्टम डैम्पिंग और %Mp",
        hint: "% ओवरशूट, पीक टाइम व सेटलिंग टाइम",
        desc: "2nd-ऑर्डर सिस्टम के लिए ζ व ωₙ से %Mp, Tₚ और Tₛ निकालें।",
      },
      "concrete-mix-estimator": {
        title: "कंक्रीट मिक्स (M15/M20/M25)",
        hint: "गीले आयतन से सीमेंट बैग, रेत व गिट्टी",
        desc: "सिविल इंजीनियरिंग के लिए सीमेंट बैग, रेत और एग्रीगेट मात्रा निकालें।",
      },
      "dew-point-calculator": {
        title: "ओसांक (Dew Point) व वाष्प दाब",
        hint: "तापमान और आर्द्रता से ड्यू पॉइंट °C",
        desc: "मैग्नस सूत्र से ओसांक तापमान और संतृप्त वाष्प दाब निकालें।",
      },
      "pump-power-calculator": {
        title: "हाइड्रोलिक पंप पावर व हेड",
        hint: "फ्लो Q, हेड H से kW और HP पावर",
        desc: "द्रव यांत्रिकी के लिए हाइड्रोलिक और शाफ्ट पावर की गणना करें।",
      },
      "molarity-molality-converter": {
        title: "मोलरता, मोललता और नॉर्मलता",
        hint: "% w/w और घनत्व से M, m, N कन्वर्टर",
        desc: "द्रव्यमान प्रतिशत और घनत्व से M, m और N की गणना करें।",
      },
      "vant-hoff-osmotic-calculator": {
        title: "वान्ट हॉफ और परासरण दाब",
        hint: "वियोजन गुणांक i व π = iMRT",
        desc: "विद्युत-अपघट्यों के लिए वान्ट हॉफ गुणांक i और परासरण दाब निकालें।",
      },
      "braggs-law-calculator": {
        title: "ब्रैग का नियम (2d sinθ = nλ)",
        hint: "एक्स-रे विवर्तन कोण θ व अधिकतम क्रम",
        desc: "क्रिस्टल दूरी d और तरंगदैर्ध्य λ से ब्रैग कोण θ की गणना करें।",
      },
      "student-bmr-protein-calculator": {
        title: "छात्र BMR, कैलोरी व प्रोटीन कैल्क",
        hint: "BMI, दैनिक कैलोरी और प्रोटीन लक्ष्य",
        desc: "कॉलेज छात्रों के लिए BMI, BMR, TDEE और दैनिक प्रोटीन लक्ष्य निकालें।",
      },
      "matrix-3x3-determinant": {
        title: "3×3 मैट्रिक्स सारणिक व ट्रेस",
        hint: "सारणिक |A|, ट्रेस और व्युत्क्रमणीयता",
        desc: "किसी भी 3×3 आव्यूह का सारणिक और ट्रेस ज्ञात करें।",
      },
      "vector-cross-area-calculator": {
        title: "सदिश क्रॉस गुणन व क्षेत्रफल",
        hint: "3D क्रॉस गुणन a×b और त्रिभुज क्षेत्रफल",
        desc: "दो 3D सदिशों का क्रॉस गुणनफल, डॉट गुणनफल और क्षेत्रफल निकालें।",
      },
      "partial-fractions-calculator": {
        title: "आंशिक भिन्न (Partial Fractions)",
        hint: "(px+q)/[(x-a)(x-b)] को A व B में तोड़ें",
        desc: "समाकलन और लाप्लास के लिए आंशिक भिन्न गुणांक A और B निकालें।",
      },
      "payback-arr-calculator": {
        title: "पेबैक पीरियड व ARR कैल्क",
        hint: "प्रोजेक्ट पेबैक वर्ष और ARR %",
        desc: "नकदी प्रवाह से पेबैक अवधि और ARR % की गणना करें।",
      },
      "markup-margin-discount-calc": {
        title: "मार्कअप बनाम मार्जिन व छूट",
        hint: "क्रमिक छूट और मार्कअप बनाम मार्जिन %",
        desc: "व्यापारिक छूट के बाद शुद्ध मूल्य और मार्कअप-मार्जिन तुलना करें।",
      },
      "step-up-sip-calculator": {
        title: "स्टेप-अप SIP वेल्थ प्रोजेक्टर",
        hint: "वार्षिक % वृद्धि के साथ SIP कोष",
        desc: "वार्षिक स्टेप-अप % के साथ दीर्घकालिक म्यूचुअल फंड कोष का अनुमान लगाएं।",
      },
      "playback-speed-calculator": {
        title: "लेक्चर प्लेबैक स्पीड सेवर",
        hint: "1.25× से 2× गति पर समय की बचत",
        desc: "तेज गति पर रिकॉर्डेड लेक्चर देखने से बचने वाला समय निकालें।",
      },
      "assignment-deadline-tracker": {
        title: "असाइनमेंट डेडलाइन ट्रैकर",
        hint: "ऑफलाइन सबमिशन काउंटडाउन ट्रैकर",
        desc: "कॉलेज असाइनमेंट और लैब जमा करने की अंतिम तिथियां ब्राउज़र में सहेजें।",
      },
      "sql-join-visualizer": {
        title: "SQL जॉइन विज़ुअलाइज़र",
        hint: "INNER, LEFT, RIGHT, FULL JOIN लाइव टेबल",
        desc: "DBMS के लिए विभिन्न SQL JOIN प्रकार और उनका लाइव आउटपुट देखें।",
      },
      "jwt-decoder-checker": {
        title: "ऑफलाइन JWT टोकन डिकोडर",
        hint: "ब्राउज़र में JWT Header, Payload व एक्सपायरी",
        desc: "बिना सर्वर के ब्राउज़र में JWT डिकोड करें और exp समय जांचें।",
      },
      "hamming-code-calculator": {
        title: "हैमिंग (7,4) एरर-करेक्टर",
        hint: "7-बिट हैमिंग कोड व सिंगल-बिट एरर लोकेटर",
        desc: "4 डेटा बिट्स से 7-बिट हैमिंग कोड बनाएं और त्रुटि स्थिति खोजें।",
      },
      "uuid-dummy-json-generator": {
        title: "UUID v4 और डमी JSON जनरेटर",
        hint: "प्रोजेक्ट के लिए बल्क UUID व डमी JSON डेटा",
        desc: "वेब/API टेस्टिंग के लिए UUID v4 और प्लेसहोल्डर JSON ऐरे बनाएं।",
      },
      "decibel-cutoff-calculator": {
        title: "डेसिबल (dB) व RC कटऑफ कैल्क",
        hint: "वोल्टेज/पावर dB गेन और −3 dB कटऑफ f_c",
        desc: "वोल्टेज/पावर अनुपात को dB में बदलें और RC कटऑफ आवृत्ति निकालें।",
      },
      "gear-ratio-torque-calculator": {
        title: "गियर रेशियो, RPM व टॉर्क",
        hint: "Z₂/Z₁ गियर अनुपात, आउटपुट RPM व टॉर्क",
        desc: "मैकेनिकल व रोबोटिक्स के लिए गियर अनुपात, गति और टॉर्क निकालें।",
      },
      "surveying-rl-level-calculator": {
        title: "सर्वेइंग HI और RL लेवल कैल्क",
        hint: "हाइट ऑफ इंस्ट्रूमेंट व रिड्यूस्ड लेवल जांच",
        desc: "सिविल सर्वेइंग लैब के लिए HI, RL और अंकगणितीय जांच निकालें।",
      },
      "compton-scattering-calculator": {
        title: "कॉम्पटन प्रकीर्णन (Δλ) कैल्क",
        hint: "फोटॉन तरंगदैर्ध्य विस्थापन Δλ व ऊर्जा",
        desc: "आधुनिक भौतिकी के लिए कॉम्पटन शिफ्ट Δλ और प्रकीर्णित λ' निकालें।",
      },
      "isoelectric-point-calculator": {
        title: "अमीनो अम्ल समविभव बिंदु (pI)",
        hint: "pKa1, pKa2 से pI और pH पर नेट आवेश",
        desc: "जैव रसायन के लिए pI और किसी भी pH पर अमीनो अम्ल का आवेश जानें।",
      },
      "faraday-emf-calculator": {
        title: "फैराडे प्रेरण (EMF) कैल्क",
        hint: "प्रेरित EMF, धारा और प्रवाहित आवेश ΔQ",
        desc: "फ्लक्स परिवर्तन से प्रेरित EMF, धारा और कुल आवेश ΔQ की गणना करें।",
      },
      "geometry-3d-direction-cosines": {
        title: "3D दूरी और दिक्-कोसाइन",
        hint: "3D दूरी, विभाजन बिंदु और (l, m, n)",
        desc: "दो 3D बिंदुओं के बीच दूरी, मध्यबिंदु और दिक्-कोसाइन (l, m, n) निकालें।",
      },
      "word-anagram-circular-perm": {
        title: "शब्द एनाग्राम व वृत्तीय क्रमचय",
        hint: "दोहराए गए अक्षर व वृत्तीय व्यवस्था (n−1)!",
        desc: "दोहराए गए अक्षरों के क्रमचय और वृत्तीय मेज व्यवस्था की गणना करें।",
      },
      "prime-totient-calculator": {
        title: "अभाज्य गुणनखंड व टोटिएंट φ(n)",
        hint: "अभाज्य घात, भाजक τ(n) व यूलर φ(n)",
        desc: "संख्या के अभाज्य गुणनखंड, भाजकों की संख्या और φ(n) निकालें।",
      },
      "inflation-real-return-calculator": {
        title: "रियल रिटर्न व महंगाई कैल्क",
        hint: "फिशर समीकरण से वास्तविक प्रतिफल व क्रय शक्ति",
        desc: "मुद्रास्फीति के बाद वास्तविक प्रतिफल दर और भविष्य की क्रय शक्ति निकालें।",
      },
      "si-ci-rule72-calculator": {
        title: "SI बनाम CI व रूल ऑफ 72 कैल्क",
        hint: "साधारण बनाम चक्रवृद्धि ब्याज व डबलिंग समय",
        desc: "साधारण व चक्रवृद्धि ब्याज की तुलना और रूल ऑफ 72 से दोगुना समय निकालें।",
      },
      "composite-breakeven-calculator": {
        title: "कम्पोजिट मल्टी-प्रोडक्ट BEP",
        hint: "सेल्स मिक्स से भारित अंशदान व समग्र BEP",
        desc: "दो उत्पादों के सेल्स मिक्स के लिए भारित अंशदान और समग्र BEP निकालें।",
      },
      "essay-word-budget-planner": {
        title: "निबंध वर्ड-बजट प्लानर",
        hint: "भूमिका, मुख्य अनुच्छेद व निष्कर्ष में शब्द बांटें",
        desc: "UPSC और विश्वविद्यालय निबंधों के लिए शब्द सीमा को अनुभागों में बांटें।",
      },
      "presentation-time-splitter": {
        title: "ग्रुप प्रेजेंटेशन टाइम-स्प्लिट",
        hint: "प्रति सदस्य बोलने का समय व Q&A बफर",
        desc: "कॉलेज सेमिनार और वाइवा के लिए टीम के प्रत्येक सदस्य का समय तय करें।",
      },
      "gold-jewellery-bill-calculator": {
        title: "गोल्ड ज्वेलरी बिल कैलकुलेटर",
        hint: "22K/24K आज का भाव, मेकिंग चार्ज, 3% GST व पुराना सोना एक्सचेंज",
        desc: "सोना खरीदने से पहले 22K/24K भाव, मेकिंग चार्ज, 3% GST और पुराने सोने के एक्सचेंज सहित कुल बिल का अनुमान लगाएं।",
      },
    },
  },
};
