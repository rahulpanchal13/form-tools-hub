export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  publishedAt: string;
  updatedAt?: string;
  keywords: string[];
  toolLinks: { href: string; label: string; desc: string }[];
  sections: BlogSection[];
  faqs: { question: string; answer: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "ojas-gpsc-photo-signature-size-rules",
    title: "OJAS & GPSC Photo and Signature Size Rules 2026 (Step-by-Step Guide)",
    description:
      "Complete guide to OJAS, GPSC, and GSSSB passport photo (144×200 px) & signature (300×100 px) dimensions, 10–15KB limit, and how to resize them cleanly without blur.",
    category: "Sarkari Exam Guides",
    readTime: "3 min read",
    publishedAt: "2026-12-28",
    updatedAt: "2026-12-28",
    keywords: [
      "ojas photo size rules",
      "ojas signature 10kb to 15kb guide",
      "gpsc photo dimensions 144x200",
      "gsssb photo upload error fix",
    ],
    toolLinks: [
      {
        href: "/presets/ojas-photo-resizer",
        label: "OJAS / GPSC Photo Resizer (144×200, 10–15KB)",
        desc: "1-click official OJAS passport photo preset",
      },
      {
        href: "/presets/ojas-signature-resizer",
        label: "OJAS Signature Resizer (300×100, 10–15KB)",
        desc: "1-click official OJAS signature preset",
      },
      {
        href: "/tools/signature-cleaner",
        label: "Signature Whitener & Cleaner",
        desc: "Remove grey phone-camera shadow before uploading",
      },
    ],
    sections: [
      {
        heading: "Why OJAS & GPSC Reject Photos During Form Upload",
        paragraphs: [
          "Almost every Gujarat government recruitment portal—including OJAS, GPSC, GSSSB, and Police Bharti—enforces strict pixel dimensions and a tight 10KB–15KB file-size window. If your file is too large (for example, a 2MB smartphone photo) or smaller than 10KB, the portal rejects it immediately.",
          "Using random compression apps often drops JPEG quality or shrinks the file under 10KB. The cleanest fix is resizing to the exact portal pixel dimensions first, then targeting 14KB (strictly within 10KB–15KB).",
        ],
      },
      {
        heading: "Official OJAS / GPSC Dimensions & KB Limits",
        paragraphs: [
          "Before uploading on OJAS, double-check these standard specifications:",
        ],
        bullets: [
          "Passport Photo: 144 × 200 pixels (5 cm high × 3.6 cm wide), JPG/JPEG format, strictly 10KB–15KB.",
          "Signature: 300 × 100 pixels (2.5 cm high × 7.5 cm wide, black or dark blue pen on plain white paper), JPG/JPEG format, strictly 10KB–15KB.",
          "Background: Light or plain white background with clear visibility of both ears and eyes.",
        ],
      },
      {
        heading: "How to Resize Your Photo & Signature in 10 Seconds",
        paragraphs: [
          "Open our OJAS Photo Resizer or Signature Resizer preset, select your image from your phone or PC, and click Download. All image processing happens directly inside your browser—your personal photo is never uploaded to any external server.",
        ],
      },
    ],
    faqs: [
      {
        question: "What if my OJAS signature looks grey after taking a phone photo?",
        answer:
          "Use our Signature Whitener & Cleaner tool first to turn the paper background pure white and sharpen the ink, then compress it under 15KB.",
      },
      {
        question: "Is JPG mandatory for OJAS photo upload?",
        answer:
          "Yes, OJAS and GPSC portals accept .jpg / .jpeg files. Our OJAS presets automatically export in JPEG format.",
      },
    ],
  },
  {
    slug: "ssc-photo-date-dop-and-kb-rules",
    title: "SSC CGL, CHSL & MTS Photo with Date (DOP) & 20–50KB Size Rules",
    description:
      "SSC forms capture your photo live. Learn SSC signature rules (140×60 px, 10–20KB), and photo/DOP size rules (200×230 px, 20–50KB) in case your exam notice asks for an upload.",
    category: "SSC & Central Exams",
    readTime: "3 min read",
    publishedAt: "2026-12-28",
    updatedAt: "2026-12-28",
    keywords: [
      "ssc photo date dop rules",
      "ssc cgl photo size 20kb to 50kb",
      "ssc signature size 10kb to 20kb",
      "date on photo maker ssc",
    ],
    toolLinks: [
      {
        href: "/tools/date-on-photo",
        label: "Name & Date on Photo (DOP) Maker",
        desc: "Add clean white DOP strip at the bottom of your photo",
      },
      {
        href: "/presets/ssc-photo-resizer",
        label: "SSC Photo Resizer (200×230, 20–50KB)",
        desc: "Instant SSC CGL, CHSL & MTS photo preset",
      },
      {
        href: "/presets/ssc-signature-resizer",
        label: "SSC Signature Resizer (140×60, 10–20KB)",
        desc: "Instant SSC signature preset",
      },
    ],
    sections: [
      {
        heading: "SSC Photo & Signature Specifications Explained",
        paragraphs: [
          "Staff Selection Commission (SSC) forms for CGL, CHSL, MTS, GD, and Stenographer reject thousands of applications every year due to blurred signatures, caps/spectacles in photos, or wrong KB limits.",
        ],
        bullets: [
          "Live Photo Capture: In SSC application forms, the candidate photo is captured live. Resize a photo only if your specific exam notice asks for an upload.",
          "Photo Dimensions (only if your notice asks for an upload): 200 × 230 pixels (3.5 cm × 4.5 cm), JPEG format, strictly between 20KB and 50KB.",
          "Signature Dimensions: 140 × 60 pixels (4.0 cm × 2.0 cm), JPEG format, strictly between 10KB and 20KB.",
          "Date on Photo (DOP): Only if required by your exam notice, print it on a clean white strip at the bottom without covering your chin or chest.",
        ],
      },
      {
        heading: "Common Mistakes to Avoid",
        paragraphs: [
          "Never upload a cropped screenshot of an old admit card, and avoid dark shadows behind your head. Keep your signature horizontal in dark ink on unruled white paper so it remains legible at 140×60 px.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I add both my Name and Date of Photo (DOP) on the strip?",
        answer:
          "Yes, our Date on Photo (DOP) Maker lets you include your Name, Date, or both on a crisp white bottom strip and export under 50KB.",
      },
      {
        question: "Why does SSC reject photos below 20KB?",
        answer:
          "SSC enforces a minimum 20KB floor to prevent low-resolution thumbnails. Our SSC preset targets 42KB right inside the 20KB–50KB window. Note that SSC forms capture your photo live — resize a photo only if the exam notice asks for an upload.",
      },
    ],
  },
  {
    slug: "gtu-spi-cpi-cgpa-to-percentage-formula",
    title: "How to Convert GTU SPI / CPI / CGPA to Percentage (Official Formula & Examples)",
    description:
      "Understand the official GTU and Indian university CGPA/SPI to Percentage conversion formulas ((CGPA - 0.5) x 10 vs 9.5x), with solved examples.",
    category: "College & University",
    readTime: "4 min read",
    publishedAt: "2026-12-28",
    keywords: [
      "gtu cgpa to percentage formula",
      "spi cpi to percentage conversion",
      "9.5 vs 10 cgpa formula",
      "how to calculate sgpa",
    ],
    toolLinks: [
      {
        href: "/tools/sgpa-calculator",
        label: "SGPA & CGPA Calculator",
        desc: "Calculate semester SGPA & overall CGPA",
      },
      {
        href: "/tools/percentage-cgpa",
        label: "CGPA to Percentage Converter",
        desc: "Supports 9.5x, 10x, and GTU (CGPA - 0.5) × 10",
      },
      {
        href: "/tools/target-cgpa-calculator",
        label: "Target CGPA Planner",
        desc: "Find the exact SPI needed next semester",
      },
    ],
    sections: [
      {
        heading: "Which CGPA to Percentage Formula Does Your University Use?",
        paragraphs: [
          "Different universities in India use different conversion multipliers when converting a 10-point CGPA or CPI into percentage for job applications and competitive exam forms.",
        ],
        bullets: [
          "GTU (Gujarat Technological University): Percentage = (CPI / CGPA − 0.5) × 10. Example: 8.20 CPI = (8.20 − 0.5) × 10 = 77.0%.",
          "CBSE / Many Autonomous Colleges: Percentage = CGPA × 9.5. Example: 8.20 CGPA = 77.9%.",
          "Direct 10x Scale (AICTE / Several NITs): Percentage = CGPA × 10. Example: 8.20 CGPA = 82.0%.",
        ],
      },
      {
        heading: "Difference Between SPI, SGPA, CPI, and CGPA",
        paragraphs: [
          "SPI / SGPA measures your grade point average for a single semester weighted by subject credits. CPI / CGPA is the cumulative credit-weighted average across all completed semesters.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which formula should I enter in Sarkari or placement forms?",
        answer:
          "Always check the back of your university marksheet or official ordinance. If your university specifies a formula like (CPI - 0.5) × 10, use that exact value.",
      },
      {
        question: "Can I plan what SGPA I need next semester to reach 8.0 CGPA?",
        answer:
          "Yes, use our Target CGPA Calculator by entering your current CGPA, completed credits, and upcoming semester credits.",
      },
    ],
  },
  {
    slug: "75-percent-attendance-rule-college-guide",
    title: "75% Attendance Rule in College: How Many Lectures Can You Bunk Safely?",
    description:
      "Learn how the 75% college attendance formula works, how many classes you must attend to recover low attendance, and how to submit valid leave or OD letters.",
    category: "College & University",
    readTime: "3 min read",
    publishedAt: "2026-12-28",
    keywords: [
      "75 percent attendance calculator guide",
      "how many classes can i bunk",
      "college attendance recovery formula",
      "on duty leave letter format",
    ],
    toolLinks: [
      {
        href: "/tools/attendance-calculator",
        label: "75% Attendance Tracker",
        desc: "Instantly check classes to attend or safely bunk",
      },
      {
        href: "/tools/leave-letter-maker",
        label: "College Leave Letter Maker",
        desc: "Generate medical or personal leave PDF",
      },
      {
        href: "/tools/event-duty-leave-maker",
        label: "On-Duty (OD) Attendance Letter",
        desc: "Claim attendance for hackathons, NCC, NSS & sports",
      },
    ],
    sections: [
      {
        heading: "How the 75% Attendance Math Works",
        paragraphs: [
          "Most engineering, medical, and degree colleges require at least 75% attendance per subject or overall to sit in university exams. Missing classes early in the semester hurts less than missing classes near submission week because the denominator grows slowly.",
        ],
        bullets: [
          "To check safe bunks: Find maximum total classes where Attended / Total ≥ 0.75.",
          "To recover from below 75%: Every continuous class you attend adds +1 to both numerator and denominator, gradually pulling your percentage up.",
        ],
      },
      {
        heading: "Don't Forget On-Duty (OD) & Medical Leave",
        paragraphs: [
          "If you attended a college hackathon, NSS/NCC camp, or university sports tournament, submit an On-Duty (OD) letter to your HOD within 2–3 days with event proof so those lectures are counted as present.",
        ],
      },
    ],
    faqs: [
      {
        question: "If I have 65% attendance out of 60 classes, how many straight classes do I need for 75%?",
        answer:
          "At 39/60 (65%), attending 24 consecutive classes brings you to 63/84 = 75.0%. You can check your exact numbers in our Attendance Calculator.",
      },
    ],
  },
  {
    slug: "negative-marking-accuracy-strategy-exams",
    title: "Negative Marking in Competitive Exams (UPSC, SSC, JEE, NEET): How Accuracy Affects Your Score",
    description:
      "See how 1/3rd and 1/4th negative marking affects your net exam score in UPSC, SSC, JEE, and NEET—and when guessing helps or hurts your rank.",
    category: "Exam Strategy",
    readTime: "4 min read",
    publishedAt: "2026-12-28",
    keywords: [
      "negative marking calculator guide",
      "mpsc upsc negative marking formula",
      "ssc 0.25 negative marking calculation",
      "neet jee score accuracy strategy",
    ],
    toolLinks: [
      {
        href: "/tools/attempt-accuracy-simulator",
        label: "Attempt & Accuracy Simulator",
        desc: "Test how different accuracy % changes your net score",
      },
      {
        href: "/tools/exam-score",
        label: "Negative Marking Score Calculator",
        desc: "Calculate exact marks with +4/-1, +2/-0.5, or custom rules",
      },
      {
        href: "/tools/omr-grader",
        label: "OMR Answer Key Grader",
        desc: "Compare your responses against official answer keys",
      },
    ],
    sections: [
      {
        heading: "Common Negative Marking Schemes in Indian Exams",
        paragraphs: [
          "Understanding your exam's exact penalty ratio is essential before deciding how many borderline questions to attempt:",
        ],
        bullets: [
          "NEET UG & JEE Main: +4 for correct, −1 for wrong (1/4th penalty).",
          "UPSC Prelims & MPSC: +2 for correct, −0.66 for wrong (1/3rd penalty).",
          "SSC CGL / Banking (IBPS): +2 / +1 for correct, −0.50 / −0.25 for wrong (1/4th penalty).",
        ],
      },
      {
        heading: "When Does Eliminating Options Make an Attempt Worth It?",
        paragraphs: [
          "With 4 options and 1/4th negative marking, random blind guessing has an expected value of zero. However, if you confidently eliminate 2 wrong options (50% chance of being right), attempting the question has a positive expected score over a full paper.",
        ],
      },
    ],
    faqs: [
      {
        question: "How is 1/3rd negative marking calculated?",
        answer:
          "For every 3 wrong answers, 1 full question's marks are deducted. So Net Score = (Correct × Marks) − (Wrong × Marks / 3).",
      },
    ],
  },
  {
    slug: "gold-jewellery-making-charges-gst-formula",
    title: "How Gold Jewellery Bill Is Calculated in India (22K/24K Rate, Making Charges & 3% GST)",
    description:
      "Learn the exact formula jewellers use to calculate gold jewellery invoices in India: 22K rate from 24K rate, making charges (% or per gram), 3% GST, and old gold exchange.",
    category: "Daily Utility Guides",
    readTime: "3 min read",
    publishedAt: "2026-12-28",
    keywords: [
      "gold jewellery bill calculation formula",
      "22k gold rate from 24k",
      "gold making charges gst 3 percent",
      "old gold exchange value calculation",
    ],
    toolLinks: [
      {
        href: "/tools/gold-jewellery-bill-calculator",
        label: "Gold Jewellery Bill Calculator",
        desc: "Estimate 22K/24K gold value, making charges, 3% GST & old gold exchange",
      },
      {
        href: "/tools/percentage-change",
        label: "Percentage Change Calculator",
        desc: "Compare gold price changes or discounts",
      },
    ],
    sections: [
      {
        heading: "Step-by-Step Gold Jewellery Invoice Formula",
        paragraphs: [
          "Before visiting a showroom, knowing the invoice math helps you verify making charges and taxes transparently:",
        ],
        bullets: [
          "1. Gold Value: Weight (grams) × Rate per gram for selected purity (22K is ~91.6% of 24K).",
          "2. Making Charges: Either a percentage of gold value (typically 8%–18%), per-gram rate, or flat amount.",
          "3. GST (3%): Applied on (Gold Value + Making Charges + Hallmark Charges).",
          "4. Old Gold Exchange: Subtracted after melting/purity deduction if exchanging old jewellery.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is 3% GST charged on making charges too?",
        answer:
          "Yes, in India 3% GST applies to the total taxable value (Gold Value + Making Charges).",
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
