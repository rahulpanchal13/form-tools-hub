import { Lang } from "@/lib/i18n";
import { EXAM_PRESETS, ExamPreset } from "@/lib/presets";

export interface ToolGuideContent {
  title: string;
  steps: string[];
  faqs: { question: string; answer: string }[];
}

function buildPresetGuide(preset: ExamPreset): Record<Lang, ToolGuideContent> {
  const catGu = preset.category === "Signature" ? "સહી" : "ફોટો";
  const catHi = preset.category === "Signature" ? "हस्ताक्षर" : "फोटो";
  const limitWordGu = preset.verifiedLimit ? "સત્તાવાર" : "જણાવેલ";
  const limitWordHi = preset.verifiedLimit ? "आधिकारिक" : "सूचीबद्ध";

  return {
    en: {
      title: `How to Resize ${preset.examName} (${preset.widthPx}×${preset.heightPx} px, ${preset.minKb}–${preset.maxKb} KB)`,
      steps: [
        `The ${preset.shortName} preset is already selected (${preset.widthPx}×${preset.heightPx} px, target ${preset.targetKb} KB; limit ${preset.minKb}–${preset.maxKb} KB).`,
        `Upload your ${preset.category.toLowerCase()} image (JPG, PNG, or WebP) — your browser automatically resizes and compresses it right away.`,
        `Optional: adjust the crop or open Advanced settings if needed, then click "Resize & Compress Now" to re-process.`,
        `Check the size status and click "Download JPG" to save it for your form.`,
      ],
      faqs: [
        {
          question: `What is the required ${preset.examName} size in KB and pixels?`,
          answer: `${preset.notes} Our tool targets ${preset.targetKb} KB at ${preset.widthPx}×${preset.heightPx} px in JPG format.`,
        },
        {
          question: `Is my ${preset.category.toLowerCase()} uploaded to any server?`,
          answer:
            "No. Everything runs 100% locally in your browser using HTML5 Canvas, so your personal photo or signature never leaves your phone or computer.",
        },
        {
          question: "What if my original photo is from a phone camera (2MB–5MB)?",
          answer:
            "No problem! You can upload a high-resolution mobile photo directly and our binary-search compressor will shrink it cleanly to the exact KB limit.",
        },
      ],
    },
    gu: {
      title: `${preset.examName} રિસાઇઝ કેવી રીતે કરવો (${preset.widthPx}×${preset.heightPx} px, ${preset.minKb}–${preset.maxKb} KB)`,
      steps: [
        `${preset.shortName} પ્રીસેટ પહેલેથી જ પસંદ કરેલ છે (${preset.widthPx}×${preset.heightPx} px, ટાર્ગેટ ${preset.targetKb} KB; ${limitWordGu} મર્યાદા ${preset.minKb}–${preset.maxKb} KB).`,
        `તમારો ${catGu} (JPG, PNG, અથવા WebP) અપલોડ કરો — બ્રાઉઝર આપમેળે તરત જ રિસાઇઝ અને કોમ્પ્રેસ કરી દેશે.`,
        `જરૂર હોય તો ક્રોપ એડજસ્ટ કરો અથવા Advanced settings ખોલીને ફરી "રિસાઇઝ અને કોમ્પ્રેસ કરો" પર ક્લિક કરો.`,
        `સાઇઝ સ્ટેટસ ચકાસો અને "JPG ડાઉનલોડ કરો" પર ક્લિક કરીને ફાઇલ સેવ કરો.`,
      ],
      faqs: [
        {
          question: `${preset.examName} માટે કેટલા KB અને પિક્સેલ જરૂરી છે?`,
          answer: `${preset.shortName} માટે ${preset.widthPx}×${preset.heightPx} px અને ${preset.minKb}–${preset.maxKb} KB JPG સાઇઝ જરૂરી છે. અમારું ટૂલ ${preset.targetKb} KB ટાર્ગેટ રાખીને સાઇઝ તૈયાર કરે છે.`,
        },
        {
          question: `શું મારો ${catGu} કોઈ સર્વર પર અપલોડ થાય છે?`,
          answer:
            "ના. બધું જ કામ 100% તમારા ફોન કે કોમ્પ્યુટરના બ્રાઉઝરમાં થાય છે, એટલે તમારો ફોટો કે સહી ક્યાંય અપલોડ થતા નથી.",
        },
        {
          question: "ફોન કેમેરાથી પાડેલો મોટો (2MB–5MB) ફોટો ચાલશે?",
          answer:
            "હા, તમે સીધો હાઇ-રિઝોલ્યુશન મોબાઇલ ફોટો અપલોડ કરી શકો છો. અમારું ટૂલ તેને આપમેળે ચોક્કસ KB માં સેટ કરી દેશે.",
        },
      ],
    },
    hi: {
      title: `${preset.examName} रिसाइज कैसे करें (${preset.widthPx}×${preset.heightPx} px, ${preset.minKb}–${preset.maxKb} KB)`,
      steps: [
        `${preset.shortName} प्रीसेट पहले से चुना हुआ है (${preset.widthPx}×${preset.heightPx} px, लक्ष्य ${preset.targetKb} KB; ${limitWordHi} सीमा ${preset.minKb}–${preset.maxKb} KB)।`,
        `अपना ${catHi} (JPG, PNG, या WebP) अपलोड करें — आपका ब्राउज़र तुरंत अपने आप रिसाइज और कंप्रेस कर देगा।`,
        `ज़रूरत हो तो क्रॉप या Advanced settings बदलें और फिर "रिसाइज और कंप्रेस करें" पर क्लिक करें।`,
        `साइज स्टेटस जांचें और फॉर्म के लिए "JPG डाउनलोड करें" पर क्लिक करें।`,
      ],
      faqs: [
        {
          question: `${preset.examName} के लिए कितने KB और पिक्सेल चाहिए?`,
          answer: `${preset.shortName} के लिए ${preset.widthPx}×${preset.heightPx} px और ${preset.minKb}–${preset.maxKb} KB JPG साइज जरूरी है। हमारा टूल ${preset.targetKb} KB लक्ष्य के साथ फाइल तैयार करता है।`,
        },
        {
          question: `क्या मेरा ${catHi} किसी सर्वर पर अपलोड होता है?`,
          answer:
            "नहीं। सब कुछ 100% आपके फोन या कंप्यूटर के ब्राउज़र में ही होता है, आपकी फाइल कभी बाहर नहीं भेजी जाती।",
        },
        {
          question: "क्या फोन कैमरे से खींचा बड़ा (2MB–5MB) फोटो भी चलेगा?",
          answer:
            "हां, आप सीधे हाई-रिज़ॉल्यूशन मोबाइल फोटो अपलोड कर सकते हैं, यह टूल उसे सटीक KB सीमा में बदल देगा।",
        },
      ],
    },
  };
}

const PRESET_GUIDES: Record<string, Record<Lang, ToolGuideContent>> = Object.fromEntries(
  EXAM_PRESETS.map((p) => [p.slug, buildPresetGuide(p)])
);

export const TOOL_GUIDES: Record<string, Record<Lang, ToolGuideContent>> = {
  ...PRESET_GUIDES,
  "photo-resizer": {
    en: {
      title: "How to Resize Photo & Signature for Sarkari Forms",
      steps: [
        "Select your exam preset at the top (OJAS, GPSC, SSC, UPSC, NEET, IBPS, PAN, or Passport) or enter custom Width, Height, and Max KB.",
        "Upload your passport photo or white-paper signature image.",
        "Use the interactive Crop & Zoom box to frame your photo, or choose 'Fit White BG' for signatures.",
        "Click 'Resize & Compress Now' and download the exact-KB JPG file.",
      ],
      faqs: [
        {
          question: "Which fit mode should I use for Signature?",
          answer:
            "Use 'Fit White BG' for signatures so your signature is never cropped at the edges and stays centered on a clean white background.",
        },
        {
          question: "Can I resize photo to 15 KB for OJAS or 20–50 KB for SSC?",
          answer:
            "Yes! Simply click the 'OJAS / GPSC Photo' or 'SSC Photo' preset button and it will automatically set the exact pixel dimensions and KB limit.",
        },
      ],
    },
    gu: {
      title: "સરકારી ફોર્મ માટે ફોટો અને સહી કેવી રીતે રિસાઇઝ કરવી",
      steps: [
        "ઉપરથી તમારી પરીક્ષાનો પ્રીસેટ પસંદ કરો (OJAS, GPSC, SSC, UPSC, NEET, IBPS, PAN, Passport) અથવા કસ્ટમ Width, Height અને Max KB નાખો.",
        "તમારો પાસપોર્ટ ફોટો અથવા સફેદ કાગળ પર કરેલી સહી અપલોડ કરો.",
        "ફોટો માટે Crop અને Zoom સેટ કરો, અથવા સહી માટે 'Fit White BG' પસંદ કરો.",
        "'રિસાઇઝ અને કોમ્પ્રેસ કરો' બટન દબાવીને ચોક્કસ KB ની JPG ફાઇલ ડાઉનલોડ કરો.",
      ],
      faqs: [
        {
          question: "સહી (Signature) માટે કયો Fit Mode વાપરવો?",
          answer:
            "સહી માટે 'Fit White BG' વાપરો જેથી સહીની કિનારીઓ કપાય નહીં અને સફેદ બેકગ્રાઉન્ડમાં વચ્ચે રહે.",
        },
        {
          question: "શું હું OJAS માટે 15 KB કે SSC માટે 20–50 KB ફોટો બનાવી શકું?",
          answer:
            "હા! ફક્ત 'OJAS / GPSC Photo' કે 'SSC Photo' પ્રીસેટ પર ક્લિક કરો, તે આપમેળે ચોક્કસ પિક્સેલ અને KB સેટ કરી દેશે.",
        },
      ],
    },
    hi: {
      title: "सरकारी फॉर्म के लिए फोटो और हस्ताक्षर कैसे रिसाइज करें",
      steps: [
        "ऊपर से अपना परीक्षा प्रीसेट चुनें (OJAS, GPSC, SSC, UPSC, NEET, IBPS, PAN, Passport) या कस्टम Width, Height और Max KB दर्ज करें।",
        "अपना पासपोर्ट फोटो या सफेद कागज पर किया गया हस्ताक्षर अपलोड करें।",
        "फोटो के लिए Crop और Zoom सेट करें, या हस्ताक्षर के लिए 'Fit White BG' चुनें।",
        "'रिसाइज और कंप्रेस करें' पर क्लिक करके सटीक KB की JPG फाइल डाउनलोड करें।",
      ],
      faqs: [
        {
          question: "हस्ताक्षर (Signature) के लिए कौन सा Fit Mode चुनना चाहिए?",
          answer:
            "हस्ताक्षर के लिए 'Fit White BG' चुनें ताकि हस्ताक्षर किनारों से कटे नहीं और सफेद बैकग्राउंड पर साफ दिखे।",
        },
        {
          question: "क्या मैं OJAS के लिए 15 KB या SSC के लिए 20–50 KB फोटो बना सकता हूँ?",
          answer:
            "हाँ! बस 'OJAS / GPSC Photo' या 'SSC Photo' प्रीसेट पर क्लिक करें, यह अपने आप सटीक पिक्सेल और KB सेट कर देगा।",
        },
      ],
    },
  },
  "kb-compressor": {
    en: {
      title: "How to Compress an Image to Exact KB (15KB, 20KB, 50KB, 100KB)",
      steps: [
        "Upload your JPG, PNG, or WebP photo, marksheet, or certificate.",
        "Pick a quick target size (15 KB, 20 KB, 50 KB, 100 KB, 200 KB) or type any custom KB value.",
        "Click 'Compress' — your browser automatically optimizes JPEG quality and dimensions while preserving aspect ratio.",
        "Download the compressed JPG and upload it directly to your exam or govt portal.",
      ],
      faqs: [
        {
          question: "Does this compressor change my image aspect ratio?",
          answer:
            "No. It maintains your original aspect ratio so marksheets, certificates, and photos never look stretched.",
        },
        {
          question: "Can I reduce a 3MB phone photo down to 20KB or 50KB?",
          answer:
            "Yes! Our multi-step compressor automatically scales down huge camera resolutions if needed so even 5MB photos hit 20KB or 50KB cleanly.",
        },
      ],
    },
    gu: {
      title: "ફોટો કે ડોક્યુમેન્ટને ચોક્કસ KB (15KB, 20KB, 50KB, 100KB) માં કેવી રીતે ઘટાડવો",
      steps: [
        "તમારો JPG, PNG કે WebP ફોટો, માર્કશીટ અથવા સર્ટિફિકેટ અપલોડ કરો.",
        "જરૂરી સાઇઝ પસંદ કરો (15 KB, 20 KB, 50 KB, 100 KB, 200 KB) અથવા કસ્ટમ KB લખો.",
        "'Compress' પર ક્લિક કરો — બ્રાઉઝર ઓરિજિનલ રેશિયો જાળવીને ચોક્કસ KB માં ફાઇલ બનાવી દેશે.",
        "તૈયાર JPG ડાઉનલોડ કરીને પોર્ટલ પર અપલોડ કરો.",
      ],
      faqs: [
        {
          question: "શું આ કોમ્પ્રેસરથી ફોટાનો રેશિયો બદલાઈ જાય છે?",
          answer:
            "ના. તે તમારો ઓરિજિનલ રેશિયો જાળવી રાખે છે જેથી માર્કશીટ કે ફોટો ખેંચાયેલો ન દેખાય.",
        },
        {
          question: "શું 3MB નો મોબાઇલ ફોટો 20KB કે 50KB માં થઈ શકે?",
          answer:
            "હા! અમારું મલ્ટી-સ્ટેપ કોમ્પ્રેસર મોટા કેમેરા રિઝોલ્યુશનને પણ સરળતાથી 20KB કે 50KB માં લાવી દે છે.",
        },
      ],
    },
    hi: {
      title: "इमेज को सटीक KB (15KB, 20KB, 50KB, 100KB) में कैसे कंप्रेस करें",
      steps: [
        "अपना JPG, PNG या WebP फोटो, मार्कशीट या सर्टिफिकेट अपलोड करें।",
        "लक्ष्य साइज चुनें (15 KB, 20 KB, 50 KB, 100 KB, 200 KB) या कस्टम KB लिखें।",
        "'Compress' पर क्लिक करें — ब्राउज़र बिना आकार बिगाड़े सटीक KB में फाइल बना देगा।",
        "कंप्रेस की गई JPG डाउनलोड करें और पोर्टल पर अपलोड करें।",
      ],
      faqs: [
        {
          question: "क्या यह कंप्रेसर फोटो का अनुपात (aspect ratio) बदलता है?",
          answer:
            "नहीं। यह मूल अनुपात को बनाए रखता है ताकि मार्कशीट और फोटो खिंचे हुए न दिखें।",
        },
        {
          question: "क्या 3MB के मोबाइल फोटो को 20KB या 50KB में बदला जा सकता है?",
          answer:
            "हाँ! हमारा मल्टी-स्टेप कंप्रेसर बड़े कैमरा फोटो को भी साफ-सुथरे तरीके से 20KB या 50KB में बदल देता है।",
        },
      ],
    },
  },
  "date-on-photo": {
    en: {
      title: "How to Add Name & Date of Photo (DOP) for SSC & Railway Exams",
      steps: [
        "Upload your passport photo and adjust the crop frame.",
        "Enter your Full Name in capital letters and select the Date of Photo (DOP).",
        "Set your target file size (default 40 KB works for SSC 20–50 KB limit).",
        "Click 'Generate DOP Photo' and download the ready-to-upload JPG.",
      ],
      faqs: [
        {
          question: "Why do SSC and Railway forms ask for Date on Photo (DOP)?",
          answer:
            "Many notifications require a recent photo with the candidate's name and the date the photo was taken printed clearly on a white strip at the bottom.",
        },
        {
          question: "What is the output size of the generated DOP photo?",
          answer:
            "The output is 350×450 px JPG compressed under your chosen KB limit (40 KB by default, ideal for SSC's 20–50 KB rule).",
        },
      ],
    },
    gu: {
      title: "SSC અને રેલવે માટે ફોટો પર નામ અને તારીખ (DOP) કેવી રીતે ઉમેરવી",
      steps: [
        "તમારો પાસપોર્ટ ફોટો અપલોડ કરો અને ક્રોપ ફ્રેમ સેટ કરો.",
        "કેપિટલ અક્ષરોમાં તમારું પૂરું નામ અને ફોટો પાડ્યાની તારીખ (DOP) નાખો.",
        "ફાઇલ સાઇઝ (ડિફોલ્ટ 40 KB — SSC ની 20–50 KB લિમિટ માટે પરફેક્ટ) સેટ કરો.",
        "'Generate DOP Photo' પર ક્લિક કરીને તૈયાર JPG ડાઉનલોડ કરો.",
      ],
      faqs: [
        {
          question: "SSC અને રેલવે ફોર્મમાં ફોટો પર તારીખ (DOP) કેમ માંગે છે?",
          answer:
            "ઘણી ભરતીઓમાં તાજેતરનો ફોટો અને તેની નીચે સફેદ પટ્ટીમાં નામ તથા તારીખ લખેલી હોવી ફરજિયાત હોય છે.",
        },
        {
          question: "બનેલા DOP ફોટાની સાઇઝ કેટલી હોય છે?",
          answer:
            "આઉટપુટ 350×450 px JPG હોય છે અને તમારી નક્કી કરેલી KB લિમિટ (ડિફોલ્ટ 40 KB) ની અંદર બને છે.",
        },
      ],
    },
    hi: {
      title: "SSC और रेलवे परीक्षाओं के लिए फोटो पर नाम और तारीख (DOP) कैसे जोड़ें",
      steps: [
        "अपना पासपोर्ट फोटो अपलोड करें और क्रॉप फ्रेम सेट करें।",
        "बड़े अक्षरों में अपना पूरा नाम और फोटो की तारीख (DOP) चुनें।",
        "फाइल साइज सेट करें (डिफ़ॉल्ट 40 KB SSC की 20–50 KB सीमा के लिए उपयुक्त है)।",
        "'Generate DOP Photo' पर क्लिक करें और तैयार JPG डाउनलोड करें।",
      ],
      faqs: [
        {
          question: "SSC और रेलवे फॉर्म में फोटो पर तारीख (DOP) क्यों मांगी जाती है?",
          answer:
            "कई परीक्षाओं में हाल ही में खींची गई फोटो के नीचे सफेद पट्टी पर नाम और तारीख छपी होना अनिवार्य होता है।",
        },
        {
          question: "बने हुए DOP फोटो का साइज क्या होता है?",
          answer:
            "आउटपुट 350×450 px JPG होता है और आपकी चुनी हुई KB सीमा (डिफ़ॉल्ट 40 KB) के अंदर बनता है।",
        },
      ],
    },
  },
  "pdf-merger": {
    en: {
      title: "How to Merge Marksheets & Certificates into One PDF",
      steps: [
        "Click 'Add PDF Files' and select 2 or more PDF files (marksheets, LC, caste certificate, Aadhar).",
        "Use the Up/Down arrows to arrange the pages in the exact order required by the portal.",
        "Click 'Merge PDFs Now' — everything combines locally in your browser via pdf-lib.",
        "Download your single merged PDF file.",
      ],
      faqs: [
        {
          question: "Are my confidential PDF documents uploaded to any server?",
          answer:
            "No. Merging runs 100% inside your browser memory, so your marksheets and certificates never leave your device.",
        },
        {
          question: "Is there any watermark or page limit?",
          answer:
            "Zero watermarks and completely free. You can merge multiple documents up to 30 MB per file.",
        },
      ],
    },
    gu: {
      title: "માર્કશીટ અને સર્ટિફિકેટ્સને 1 PDF માં કેવી રીતે જોડવા",
      steps: [
        "'Add PDF Files' પર ક્લિક કરીને 2 કે વધુ PDF ફાઇલો પસંદ કરો (માર્કશીટ, LC, જાતિનો દાખલો, આધાર).",
        "ઉપર-નીચેના એરો વડે પેજનો ક્રમ ગોઠવો.",
        "'Merge PDFs Now' પર ક્લિક કરો — બધું તમારા બ્રાઉઝરમાં જ મર્જ થશે.",
        "તૈયાર સિંગલ PDF ફાઇલ ડાઉનલોડ કરો.",
      ],
      faqs: [
        {
          question: "શું મારા ડોક્યુમેન્ટ PDF સર્વર પર અપલોડ થાય છે?",
          answer:
            "ના. મર્જિંગ 100% તમારા બ્રાઉઝરમાં જ થાય છે, તેથી તમારી ફાઇલો ક્યારેય બહાર જતી નથી.",
        },
        {
          question: "શું તેમાં કોઈ વોટરમાર્ક કે ફી છે?",
          answer:
            "બિલકુલ ફ્રી અને વોટરમાર્ક વગર. તમે ફાઇલ દીઠ 30 MB સુધીની PDF જોડી શકો છો.",
        },
      ],
    },
    hi: {
      title: "मार्कशीट और सर्टिफिकेट को एक PDF में कैसे जोड़ें",
      steps: [
        "'Add PDF Files' पर क्लिक करें और 2 या अधिक PDF फाइलें चुनें।",
        "ऊपर/नीचे के तीर से पेज का सही क्रम सेट करें।",
        "'Merge PDFs Now' पर क्लिक करें — सब कुछ आपके ब्राउज़र में ही जुड़ जाएगा।",
        "अपनी मर्ज की गई सिंगल PDF डाउनलोड करें।",
      ],
      faqs: [
        {
          question: "क्या मेरे गोपनीय PDF दस्तावेज़ किसी सर्वर पर अपलोड होते हैं?",
          answer:
            "नहीं। मर्जिंग 100% आपके ब्राउज़र में होती है, आपकी फाइलें कभी डिवाइस से बाहर नहीं जातीं।",
        },
        {
          question: "क्या इसमें कोई वॉटरमार्क या शुल्क है?",
          answer:
            "बिल्कुल फ्री और बिना किसी वॉटरमार्क के। आप प्रति फाइल 30 MB तक के PDF जोड़ सकते हैं।",
        },
      ],
    },
  },
  "jpg-to-pdf": {
    en: {
      title: "How to Convert JPG / PNG Scans into an A4 PDF",
      steps: [
        "Select one or multiple scanned document photos (JPG, PNG, or WebP).",
        "Verify the page order listed above.",
        "Click 'Convert to A4 PDF' to fit each image cleanly onto an A4 page with proper margins.",
        "Download the generated PDF file.",
      ],
      faqs: [
        {
          question: "Does it support multiple images in a single PDF?",
          answer:
            "Yes! You can select multiple photos at once and each image becomes one neat A4 page in the final PDF.",
        },
        {
          question: "Can I merge this PDF with another existing PDF?",
          answer:
            "Yes, after downloading your A4 PDF, you can combine it with other PDFs using our PDF Merger tool.",
        },
      ],
    },
    gu: {
      title: "JPG / PNG ફોટાને A4 PDF માં કેવી રીતે કન્વર્ટ કરવા",
      steps: [
        "એક અથવા વધુ સ્કેન કરેલા ડોક્યુમેન્ટ ફોટા (JPG, PNG, WebP) પસંદ કરો.",
        "ઉપર આપેલ પેજ ઓર્ડર તપાસો.",
        "'Convert to A4 PDF' પર ક્લિક કરો જેથી દરેક ફોટો યોગ્ય માર્જિન સાથે A4 પેજ પર સેટ થાય.",
        "તૈયાર PDF ફાઇલ ડાઉનલોડ કરો.",
      ],
      faqs: [
        {
          question: "શું એક જ PDF માં ઘણા ફોટા ઉમેરી શકાય?",
          answer:
            "હા! તમે એકસાથે ઘણા ફોટા પસંદ કરી શકો છો અને દરેક ફોટો અલગ A4 પેજ બની જશે.",
        },
        {
          question: "શું હું આ PDF ને બીજી PDF સાથે મર્જ કરી શકું?",
          answer:
            "હા, A4 PDF ડાઉનલોડ કર્યા પછી અમારા PDF Merger ટૂલથી બીજી PDF સાથે જોડી શકો છો.",
        },
      ],
    },
    hi: {
      title: "JPG / PNG स्कैन फोटो को A4 PDF में कैसे बदलें",
      steps: [
        "एक या एक से अधिक स्कैन किए गए दस्तावेज़ फोटो (JPG, PNG, WebP) चुनें।",
        "ऊपर दिए गए पेज क्रम की जांच करें।",
        "'Convert to A4 PDF' पर क्लिक करें ताकि हर फोटो साफ मार्जिन के साथ A4 पेज पर सेट हो जाए।",
        "तैयार PDF फाइल डाउनलोड करें।",
      ],
      faqs: [
        {
          question: "क्या एक ही PDF में कई फोटो जोड़े जा सकते हैं?",
          answer:
            "हाँ! आप एक साथ कई फोटो चुन सकते हैं और हर फोटो एक अलग A4 पेज बन जाएगा।",
        },
        {
          question: "क्या मैं इस PDF को किसी अन्य PDF के साथ मर्ज कर सकता हूँ?",
          answer:
            "हाँ, A4 PDF डाउनलोड करने के बाद आप हमारे PDF Merger टूल से इसे अन्य PDF के साथ जोड़ सकते हैं।",
        },
      ],
    },
  },
  "age-calculator": {
    en: {
      title: "How to Calculate Exact Exam Age on Cut-Off Date",
      steps: [
        "Select your Date of Birth (DOB) as printed on your 10th marksheet / LC.",
        "Enter the Cut-Off Date mentioned in the exam notification (e.g., 01-08-2026).",
        "Enter the General category maximum age limit (e.g., 30, 33, or 35 years).",
        "Instantly view your exact age in Years, Months, and Days along with OBC (+3 yrs), SC/ST (+5 yrs), and PwBD (+10 yrs) eligibility.",
      ],
      faqs: [
        {
          question: "Why do government forms ask for age in Years, Months, and Days?",
          answer:
            "Portals like OJAS, GPSC, SSC, and UPSC verify eligibility strictly against a specific cut-off date, down to the exact day.",
        },
        {
          question: "Are category age relaxations automatically calculated?",
          answer:
            "Yes, standard central/state relaxations (+3 yrs for OBC/SEBC, +5 yrs for SC/ST, +10 yrs for PwBD) are shown automatically.",
        },
      ],
    },
    gu: {
      title: "કટ-ઓફ તારીખ મુજબ પરીક્ષાની ચોક્કસ ઉંમર કેવી રીતે ગણવી",
      steps: [
        "તમારી 10મી માર્કશીટ / LC મુજબ જન્મ તારીખ (DOB) પસંદ કરો.",
        "ભરતી નોટિફિકેશનમાં આપેલી કટ-ઓફ તારીખ નાખો.",
        "જનરલ કેટેગરીની મહત્તમ ઉંમર મર્યાદા (દા.ત. 30, 33 કે 35 વર્ષ) નાખો.",
        "તરત જ વર્ષ, મહિના અને દિવસમાં ચોક્કસ ઉંમર તથા OBC (+3), SC/ST (+5) અને PwBD (+10) પાત્રતા જુઓ.",
      ],
      faqs: [
        {
          question: "સરકારી ફોર્મમાં વર્ષ, મહિના અને દિવસમાં ઉંમર કેમ પૂછાય છે?",
          answer:
            "OJAS, GPSC, SSC અને UPSC જેવા પોર્ટલ નક્કી કરેલી કટ-ઓફ તારીખ મુજબ દિવસ સુધીની ચોક્કસ ઉંમર તપાસે છે.",
        },
        {
          question: "શું કેટેગરી મુજબ ઉંમરની છૂટછાટ આપમેળે ગણાય છે?",
          answer:
            "હા, OBC/SEBC (+3 વર્ષ), SC/ST (+5 વર્ષ) અને PwBD (+10 વર્ષ) ની છૂટછાટ આપમેળે બતાવવામાં આવે છે.",
        },
      ],
    },
    hi: {
      title: "कट-ऑफ तारीख के अनुसार परीक्षा की सटीक उम्र कैसे निकालें",
      steps: [
        "अपनी 10वीं की मार्कशीट के अनुसार जन्म तिथि (DOB) चुनें।",
        "परीक्षा नोटिफिकेशन में दी गई कट-ऑफ तारीख दर्ज करें।",
        "सामान्य श्रेणी की अधिकतम आयु सीमा (जैसे 30, 33 या 35 वर्ष) दर्ज करें।",
        "तुरंत वर्ष, माह और दिन में सटीक उम्र तथा OBC (+3), SC/ST (+5), PwBD (+10) पात्रता देखें।",
      ],
      faqs: [
        {
          question: "सरकारी फॉर्म में वर्ष, माह और दिन में उम्र क्यों पूछी जाती है?",
          answer:
            "OJAS, GPSC, SSC और UPSC जैसे पोर्टल एक निश्चित कट-ऑफ तारीख तक सटीक दिन के अनुसार पात्रता जांचते हैं।",
        },
        {
          question: "क्या श्रेणी के अनुसार आयु छूट अपने आप गिनी जाती है?",
          answer:
            "हाँ, OBC/SEBC (+3 वर्ष), SC/ST (+5 वर्ष) और PwBD (+10 वर्ष) की छूट अपने आप दिखाई जाती है।",
        },
      ],
    },
  },
  "percentage-cgpa": {
    en: {
      title: "How to Convert CGPA / SPI to Percentage",
      steps: [
        "Enter your CGPA or SPI in the left card.",
        "Choose your university's conversion formula: 9.5× (CBSE / UGC standard) or 10× (GTU / direct 10-point scale).",
        "For subject-wise marks, enter Obtained and Max marks on the right card (click '+ Add' for more subjects).",
        "Copy your exact percentage directly into your exam or admission form.",
      ],
      faqs: [
        {
          question: "Which formula does CBSE / UGC use for CGPA to Percentage?",
          answer:
            "CBSE and many Indian universities use Percentage = CGPA × 9.5. Always check your marksheet back for your specific university rule.",
        },
        {
          question: "Can I calculate percentage for 10th or 12th board subjects?",
          answer:
            "Yes! Use the Subject Marks & % Calculator on the right to add all your subjects and get the exact total and percentage.",
        },
      ],
    },
    gu: {
      title: "CGPA / SPI માંથી ટકાવારી (%) કેવી રીતે કાઢવી",
      steps: [
        "ડાબી બાજુના કાર્ડમાં તમારો CGPA અથવા SPI નાખો.",
        "તમારી યુનિવર્સિટીનો ફોર્મ્યુલા પસંદ કરો: 9.5× (CBSE / UGC) અથવા 10× (GTU / ડાયરેક્ટ).",
        "વિષય મુજબ ગુણ ગણવા જમણી બાજુ મેળવેલ અને કુલ ગુણ નાખો ('+ Add' થી વધુ વિષયો ઉમેરો).",
        "ચોક્કસ ટકાવારી કોપી કરીને તમારા ફોર્મમાં ભરો.",
      ],
      faqs: [
        {
          question: "CBSE / UGC માં CGPA થી ટકાવારી માટે કયો ફોર્મ્યુલા વપરાય છે?",
          answer:
            "CBSE અને ઘણી યુનિવર્સિટીઓ Percentage = CGPA × 9.5 વાપરે છે. ચોક્કસ નિયમ માટે તમારી માર્કશીટની પાછળ તપાસો.",
        },
        {
          question: "શું 10મા કે 12મા બોર્ડના વિષયોની ટકાવારી ગણી શકાય?",
          answer:
            "હા! જમણી બાજુના Subject Marks Calculator માં બધા વિષયો ઉમેરીને કુલ ગુણ અને ટકા મેળવી શકો છો.",
        },
      ],
    },
    hi: {
      title: "CGPA / SPI से प्रतिशत (%) कैसे निकालें",
      steps: [
        "बाईं ओर के कार्ड में अपना CGPA या SPI दर्ज करें।",
        "अपने विश्वविद्यालय का फॉर्मूला चुनें: 9.5× (CBSE / UGC) या 10× (GTU / डायरेक्ट)।",
        "विषयवार अंकों के लिए दाईं ओर प्राप्त और अधिकतम अंक दर्ज करें ('+ Add' से और विषय जोड़ें)।",
        "सटीक प्रतिशत कॉपी करके अपने परीक्षा या प्रवेश फॉर्म में भरें।",
      ],
      faqs: [
        {
          question: "CBSE / UGC में CGPA से प्रतिशत के लिए कौन सा फॉर्मूला उपयोग होता है?",
          answer:
            "CBSE और कई भारतीय विश्वविद्यालय Percentage = CGPA × 9.5 का उपयोग करते हैं।",
        },
        {
          question: "क्या 10वीं या 12वीं बोर्ड के विषयों का प्रतिशत निकाला जा सकता है?",
          answer:
            "हाँ! दाईं ओर के Subject Marks Calculator में सभी विषय जोड़कर कुल अंक और प्रतिशत प्राप्त करें।",
        },
      ],
    },
  },
  "biodata-maker": {
    en: {
      title: "How to Create a Clean 1-Page Biodata PDF",
      steps: [
        "Replace the sample details (XYZ, 0123456789) with your own personal details, education, and skills.",
        "Watch the live A4 biodata preview update on the right.",
        "Click 'Print / Save as PDF' at the top right and select 'Save as PDF' as the destination.",
      ],
      faqs: [
        {
          question: "Is my personal data saved anywhere?",
          answer:
            "No. Everything stays in your browser tab only and is cleared when you close the page.",
        },
        {
          question: "How do I save it as a PDF on mobile or PC?",
          answer:
            "Click 'Print / Save as PDF' and choose 'Save as PDF' in your browser's print dialog.",
        },
      ],
    },
    gu: {
      title: "1-પેજનો ક્લીન બાયોડેટા PDF કેવી રીતે બનાવવો",
      steps: [
        "ડાબી બાજુના ફોર્મમાં સેમ્પલ વિગતો (XYZ, 0123456789) બદલીને તમારી પોતાની વિગતો, અભ્યાસ અને સ્કિલ્સ ભરો.",
        "જમણી બાજુ લાઇવ A4 બાયોડેટા પ્રિવ્યુ જુઓ.",
        "ઉપર 'Print / Save as PDF' પર ક્લિક કરો અને 'Save as PDF' પસંદ કરીને સેવ કરો.",
      ],
      faqs: [
        {
          question: "શું મારી અંગત માહિતી ક્યાંય સેવ થાય છે?",
          answer:
            "ના. બધો ડેટા ફક્ત તમારા બ્રાઉઝર ટેબમાં જ રહે છે અને પેજ બંધ કરતા જ સાફ થઈ જાય છે.",
        },
        {
          question: "મોબાઇલ કે PC માં PDF તરીકે કેવી રીતે સેવ કરવું?",
          answer:
            "'Print / Save as PDF' પર ક્લિક કરો અને પ્રિન્ટ ઓપ્શનમાં 'Save as PDF' પસંદ કરો.",
        },
      ],
    },
    hi: {
      title: "1-पेज का साफ बायोडाटा PDF कैसे बनाएं",
      steps: [
        "बाईं ओर फॉर्म में सैंपल जानकारी (XYZ, 0123456789) बदलकर अपनी जानकारी, शिक्षा और कौशल भरें।",
        "दाईं ओर लाइव A4 बायोडाटा प्रीव्यू देखें।",
        "ऊपर 'Print / Save as PDF' पर क्लिक करें और 'Save as PDF' चुनकर सेव करें।",
      ],
      faqs: [
        {
          question: "क्या मेरी व्यक्तिगत जानकारी कहीं सेव होती है?",
          answer:
            "नहीं। सब कुछ केवल आपके ब्राउज़र टैब में रहता है और पेज बंद करते ही हट जाता है।",
        },
        {
          question: "मोबाइल या PC में PDF के रूप में कैसे सेव करें?",
          answer:
            "'Print / Save as PDF' पर क्लिक करें और प्रिंट विकल्प में 'Save as PDF' चुनें।",
        },
      ],
    },
  },
  "signature-cleaner": {
    en: {
      title: "How to Make Signature Background Pure White Online",
      steps: [
        "Sign on plain white paper with a dark pen and take a clear photo.",
        "Upload the signature photo above and adjust the Whiteness Threshold slider if needed.",
        "Set Max Size (e.g., 15 KB for OJAS/GPSC or 20 KB for SSC) and click Clean Signature Background.",
        "Download the crisp white-background JPG ready for portal upload.",
      ],
      faqs: [
        {
          question: "Why do exam portals reject phone-clicked signature photos?",
          answer:
            "Phone cameras add grey shadows on paper. Portals require a bright white background and dark, clear ink.",
        },
        {
          question: "Does this work for blue pen signatures too?",
          answer:
            "Yes! Choose 'Black Ink' to convert blue/black ink to sharp black, or 'Original' to keep blue ink while turning the paper pure white.",
        },
      ],
    },
    gu: {
      title: "સહીનો ફોટો પ્યોર વ્હાઇટ બેકગ્રાઉન્ડમાં કેવી રીતે બનાવવો",
      steps: [
        "સફેદ કાગળ પર ઘાટી પેનથી સહી કરીને સ્પષ્ટ ફોટો પાડો.",
        "સહીનો ફોટો અપલોડ કરો અને જરૂર મુજબ Whiteness Threshold સ્લાઇડર સેટ કરો.",
        "Max Size (દા.ત. OJAS માટે 15 KB કે SSC માટે 20 KB) નાખી 'Clean Signature Background' દબાવો.",
        "ચોખ્ખા સફેદ બેકગ્રાઉન્ડ વાળી JPG ડાઉનલોડ કરો.",
      ],
      faqs: [
        {
          question: "ફોનથી પાડેલો સહીનો ફોટો પોર્ટલ કેમ રિજેક્ટ કરે છે?",
          answer:
            "ફોનના કેમેરાથી કાગળ પર ગ્રે શેડો આવી જાય છે. પોર્ટલને એકદમ સફેદ બેકગ્રાઉન્ડ અને ઘાટી સહી જોઈએ છે.",
        },
        {
          question: "શું બ્લુ પેનની સહી પણ સાફ થઈ શકે?",
          answer:
            "હા! ઘાટા કાળા માટે 'Black Ink' પસંદ કરો અથવા બ્લુ રંગ જાળવવા 'Original' પસંદ કરો.",
        },
      ],
    },
    hi: {
      title: "हस्ताक्षर (Signature) का बैकग्राउंड शुद्ध सफेद कैसे बनाएं",
      steps: [
        "सादे सफेद कागज पर गहरे पेन से हस्ताक्षर करके साफ फोटो लें।",
        "हस्ताक्षर फोटो अपलोड करें और जरूरत के अनुसार Whiteness Threshold स्लाइडर सेट करें।",
        "Max Size (जैसे OJAS के लिए 15 KB या SSC के लिए 20 KB) डालें और 'Clean Signature Background' पर क्लिक करें।",
        "शुद्ध सफेद बैकग्राउंड वाली JPG डाउनलोड करें।",
      ],
      faqs: [
        {
          question: "परीक्षा पोर्टल फोन से खींचे गए हस्ताक्षर क्यों रिजेक्ट कर देते हैं?",
          answer:
            "फोन के कैमरे से कागज पर ग्रे छाया आ जाती है। पोर्टल को साफ सफेद बैकग्राउंड और गहरी स्याही चाहिए होती है।",
        },
        {
          question: "क्या यह नीले पेन के हस्ताक्षर पर भी काम करता है?",
          answer:
            "हाँ! गहरे काले के लिए 'Black Ink' चुनें या नीला रंग बनाए रखने के लिए 'Original' चुनें।",
        },
      ],
    },
  },
  "photo-sheet": {
    en: {
      title: "How to Make a Printable Passport Photo Sheet at Home",
      steps: [
        "Upload your passport photo and adjust the crop frame (3.5×4.5 cm standard ratio).",
        "Select 4×6 Sheet (8 photos — standard studio photo paper) or A4 Sheet (20 photos).",
        "Click Generate Printable Sheet and download the high-resolution 300 DPI JPG.",
        "Print it on glossy photo paper at any local print shop for ₹5–₹10.",
      ],
      faqs: [
        {
          question: "What is the resolution of the generated photo sheet?",
          answer:
            "4×6 sheets are generated at 1800×1200 px (300 DPI) and A4 sheets at 2480×3508 px (300 DPI), matching professional photo lab print quality.",
        },
        {
          question: "What size is each passport photo on the sheet?",
          answer:
            "Each photo is 3.5 cm × 4.5 cm (413×531 px at 300 DPI), the standard Indian passport and exam form size.",
        },
      ],
    },
    gu: {
      title: "ઘરે બેઠા પ્રિન્ટેબલ પાસપોર્ટ ફોટો શીટ કેવી રીતે બનાવવી",
      steps: [
        "તમારો પાસપોર્ટ ફોટો અપલોડ કરો અને 3.5×4.5 cm રેશિયોમાં ક્રોપ સેટ કરો.",
        "4×6 Sheet (8 ફોટા — સ્ટુડિયો પેપર) અથવા A4 Sheet (20 ફોટા) પસંદ કરો.",
        "'Generate Printable Sheet' દબાવીને 300 DPI JPG ડાઉનલોડ કરો.",
        "નજીકની કોઈપણ પ્રિન્ટ શોપ પર ₹5–₹10 માં પ્રિન્ટ કઢાવી લો.",
      ],
      faqs: [
        {
          question: "આ ફોટો શીટની ક્વોલિટી (Resolution) કેટલી હોય છે?",
          answer:
            "4×6 શીટ 1800×1200 px (300 DPI) અને A4 શીટ 2480×3508 px (300 DPI) પર બને છે, જે સ્ટુડિયો પ્રિન્ટ જેવી જ હોય છે.",
        },
        {
          question: "શીટમાં દરેક પાસપોર્ટ ફોટાની સાઇઝ કેટલી હોય છે?",
          answer:
            "દરેક ફોટો 3.5 cm × 4.5 cm (413×531 px @ 300 DPI) નો હોય છે.",
        },
      ],
    },
    hi: {
      title: "घर बैठे प्रिंटेबल पासपोर्ट फोटो शीट कैसे बनाएं",
      steps: [
        "अपना पासपोर्ट फोटो अपलोड करें और 3.5×4.5 cm अनुपात में क्रॉप सेट करें।",
        "4×6 Sheet (8 फोटो — स्टूडियो पेपर) या A4 Sheet (20 फोटो) चुनें।",
        "'Generate Printable Sheet' पर क्लिक करें और 300 DPI JPG डाउनलोड करें।",
        "किसी भी नजदीकी प्रिंट शॉप से ₹5–₹10 में प्रिंट निकलवा लें।",
      ],
      faqs: [
        {
          question: "इस फोटो शीट की प्रिंट क्वालिटी (Resolution) क्या होती है?",
          answer:
            "4×6 शीट 1800×1200 px (300 DPI) और A4 शीट 2480×3508 px (300 DPI) पर बनती है, जो बिल्कुल स्टूडियो जैसी होती है।",
        },
        {
          question: "शीट में प्रत्येक पासपोर्ट फोटो का साइज क्या होता है?",
          answer:
            "हर फोटो 3.5 cm × 4.5 cm (413×531 px @ 300 DPI) का होता है।",
        },
      ],
    },
  },
  "pdf-compressor": {
    en: {
      title: "How to Compress a PDF Under 200KB or 500KB Online",
      steps: [
        "Upload your large PDF file (marksheet, certificate, or merged document).",
        "Choose a target size (100 KB, 200 KB, 300 KB, 500 KB, or custom KB).",
        "Click 'Compress PDF' — your browser optimizes each page locally.",
        "Download the reduced-size PDF ready for OJAS, GPSC, SSC, or UPSC upload.",
      ],
      faqs: [
        {
          question: "Are my PDFs uploaded to any server during compression?",
          answer:
            "No! All PDF rendering and compression happens 100% inside your own browser.",
        },
        {
          question: "Why do govt portals ask for PDF under 200KB or 500KB?",
          answer:
            "Portals limit file sizes to save server space. Our tool shrinks heavy scanned PDFs while keeping text readable.",
        },
      ],
    },
    gu: {
      title: "PDF ફાઇલને 200KB કે 500KB થી ઓછી કેવી રીતે કરવી",
      steps: [
        "તમારી મોટી PDF ફાઇલ (માર્કશીટ, સર્ટિફિકેટ, કે મર્જ કરેલી PDF) અપલોડ કરો.",
        "જરૂરી સાઇઝ (100 KB, 200 KB, 300 KB, 500 KB, કે કસ્ટમ KB) પસંદ કરો.",
        "'Compress PDF' પર ક્લિક કરો — બ્રાઉઝરમાં જ દરેક પેજ ઓપ્ટિમાઇઝ થશે.",
        "OJAS, GPSC, SSC કે UPSC માટે તૈયાર નાની PDF ડાઉનલોડ કરો.",
      ],
      faqs: [
        {
          question: "શું PDF કોમ્પ્રેસ કરતી વખતે ફાઇલ સર્વર પર અપલોડ થાય છે?",
          answer:
            "ના! બધું પ્રોસેસિંગ 100% તમારા બ્રાઉઝરમાં જ થાય છે.",
        },
        {
          question: "સરકારી પોર્ટલ 200KB કે 500KB થી ઓછી PDF કેમ માંગે છે?",
          answer:
            "પોર્ટલ પર ફાઇલ અપલોડ ઝડપી થાય તે માટે સાઇઝ લિમિટ હોય છે. અમારું ટૂલ વાંચી શકાય તેવી ક્વોલિટી સાથે સાઇઝ ઘટાડે છે.",
        },
      ],
    },
    hi: {
      title: "PDF फाइल को 200KB या 500KB से कम कैसे करें",
      steps: [
        "अपनी बड़ी PDF फाइल (मार्कशीट, सर्टिफिकेट या मर्ज की गई PDF) अपलोड करें।",
        "लक्ष्य साइज चुनें (100 KB, 200 KB, 300 KB, 500 KB या कस्टम KB)।",
        "'Compress PDF' पर क्लिक करें — आपका ब्राउज़र हर पेज को लोकली ऑप्टिमाइज़ करेगा।",
        "OJAS, GPSC, SSC या UPSC अपलोड के लिए तैयार PDF डाउनलोड करें।",
      ],
      faqs: [
        {
          question: "क्या PDF कंप्रेस करते समय फाइल सर्वर पर अपलोड होती है?",
          answer:
            "नहीं! पूरी प्रक्रिया 100% आपके ब्राउज़र के अंदर ही होती है।",
        },
        {
          question: "सरकारी पोर्टल 200KB या 500KB से कम PDF क्यों मांगते हैं?",
          answer:
            "तेज़ अपलोड और स्टोरेज के लिए पोर्टल साइज लिमिट रखते हैं। हमारा टूल पढ़ने योग्य क्वालिटी के साथ साइज कम करता है।",
        },
      ],
    },
  },
  "typing-test": {
    en: {
      title: "How to Practice for Clerk & GSSSB Typing Speed Test",
      steps: [
        "Choose English or ગુજરાતી and select your test duration (1 Min, 2 Min, or 5 Min).",
        "Click inside the typing box and start typing — the countdown timer begins automatically.",
        "Green letters show correct keystrokes and red highlights show mistakes.",
        "Check your final WPM (Words Per Minute) and Accuracy % when the timer ends.",
      ],
      faqs: [
        {
          question: "What typing speed is required in GSSSB / Clerk exams?",
          answer:
            "Most clerk and court exams require 25–35 WPM in English or 20–25 WPM in Gujarati with high accuracy.",
        },
        {
          question: "How is WPM calculated?",
          answer:
            "Standard Gross/Net WPM counts 5 characters as 1 word, divided by the elapsed minutes.",
        },
      ],
    },
    gu: {
      title: "ક્લાર્ક અને GSSSB ટાઇપિંગ સ્પીડ ટેસ્ટની પ્રેક્ટિસ કેવી રીતે કરવી",
      steps: [
        "English અથવા ગુજરાતી પસંદ કરો અને સમય (1 Min, 2 Min, કે 5 Min) નક્કી કરો.",
        "ટાઇપિંગ બોક્સમાં ક્લિક કરીને લખવાનું શરૂ કરો — ટાઇમર આપમેળે ચાલુ થઈ જશે.",
        "સાચા અક્ષરો લીલા રંગમાં અને ભૂલો લાલ રંગમાં દેખાશે.",
        "સમય પૂરો થાય એટલે તમારી WPM સ્પીડ અને Accuracy % જુઓ.",
      ],
      faqs: [
        {
          question: "GSSSB / ક્લાર્ક પરીક્ષામાં કેટલી ટાઇપિંગ સ્પીડ જોઈએ?",
          answer:
            "મોટાભાગની પરીક્ષાઓમાં અંગ્રેજીમાં 25–35 WPM અથવા ગુજરાતીમાં 20–25 WPM સ્પીડ જરૂરી હોય છે.",
        },
        {
          question: "WPM કેવી રીતે ગણાય છે?",
          answer:
            "દરેક 5 સાચા અક્ષરોને 1 શબ્દ ગણીને કુલ મિનિટ વડે ભાગાકાર કરવામાં આવે છે.",
        },
      ],
    },
    hi: {
      title: "क्लर्क और GSSSB टाइपिंग स्पीड टेस्ट का अभ्यास कैसे करें",
      steps: [
        "English या ગુજરાતી चुनें और समय (1 Min, 2 Min, या 5 Min) चुनें।",
        "टाइपिंग बॉक्स में लिखना शुरू करें — टाइमर अपने आप शुरू हो जाएगा।",
        "सही अक्षर हरे रंग में और गलतियां लाल रंग में दिखेंगी।",
        "समय समाप्त होने पर अपनी अंतिम WPM और Accuracy % देखें।",
      ],
      faqs: [
        {
          question: "GSSSB / क्लर्क परीक्षाओं में कितनी टाइपिंग स्पीड चाहिए होती है?",
          answer:
            "अधिकांश क्लर्क और कोर्ट परीक्षाओं में अंग्रेजी में 25–35 WPM या गुजराती में 20–25 WPM की आवश्यकता होती है।",
        },
        {
          question: "WPM की गणना कैसे की जाती है?",
          answer:
            "मानक नियम के अनुसार 5 अक्षरों को 1 शब्द मानकर कुल मिनटों से विभाजित किया जाता है।",
        },
      ],
    },
  },
  "dv-checklist": {
    en: {
      title: "How to Prepare Your Document Verification File",
      steps: [
        "Tick each document above as you collect the original and 2 self-attested photocopies.",
        "Add any exam-specific document using the '+ Add' box at the bottom.",
        "Your progress stays saved automatically in your browser even if you close the tab.",
        "Click 'Print List' to keep a printed copy inside your document folder.",
      ],
      faqs: [
        {
          question: "How many photocopy sets should I carry for DV?",
          answer:
            "Always carry all Original documents along with at least 2 self-attested photocopy sets and 4–6 passport size photos.",
        },
        {
          question: "Is my checklist saved if I refresh the page?",
          answer:
            "Yes, your ticks and custom items are stored locally in your browser's localStorage.",
        },
      ],
    },
    gu: {
      title: "ડોક્યુમેન્ટ વેરિફિકેશન (DV) ફાઇલ કેવી રીતે તૈયાર કરવી",
      steps: [
        "ઓરિજિનલ ડોક્યુમેન્ટ અને 2 સેલ્ફ-અટેસ્ટેડ ઝેરોક્ષ સેટ તૈયાર થાય તેમ ઉપર ટીક કરતા જાઓ.",
        "જો કોઈ વધારાનું ડોક્યુમેન્ટ હોય તો નીચે '+ Add' થી ઉમેરો.",
        "તમારી યાદી બ્રાઉઝરમાં આપમેળે સેવ રહે છે.",
        "'Print List' દબાવીને પ્રિન્ટ કાઢી ફાઇલમાં રાખો.",
      ],
      faqs: [
        {
          question: "DV માં કેટલા ઝેરોક્ષ સેટ લઈ જવા જોઈએ?",
          answer:
            "હંમેશા બધા ઓરિજિનલ ડોક્યુમેન્ટ સાથે ઓછામાં ઓછા 2 સેલ્ફ-અટેસ્ટેડ ઝેરોક્ષ સેટ અને 4–6 પાસપોર્ટ ફોટા રાખો.",
        },
        {
          question: "શું પેજ રિફ્રેશ કરતા ટીક કરેલી યાદી જતી રહેશે?",
          answer:
            "ના, તમારું ચેકલિસ્ટ તમારા બ્રાઉઝરમાં લોકલી સેવ રહે છે.",
        },
      ],
    },
    hi: {
      title: "डॉक्यूमेंट वेरिफिकेशन (DV) फाइल कैसे तैयार करें",
      steps: [
        "जैसे-जैसे मूल दस्तावेज़ और 2 स्व-सत्यापित फोटोकॉपी सेट तैयार हों, ऊपर टिक करें।",
        "कोई अतिरिक्त दस्तावेज़ जोड़ने के लिए नीचे '+ Add' का उपयोग करें।",
        "आपकी प्रगति आपके ब्राउज़र में अपने आप सेव रहती है।",
        "'Print List' पर क्लिक करके प्रिंट कॉपी अपने फोल्डर में रखें।",
      ],
      faqs: [
        {
          question: "DV के लिए कितने फोटोकॉपी सेट ले जाने चाहिए?",
          answer:
            "हमेशा सभी मूल दस्तावेज़ों के साथ कम से कम 2 स्व-सत्यापित फोटोकॉपी सेट और 4–6 पासपोर्ट फोटो साथ रखें।",
        },
        {
          question: "क्या पेज रिफ्रेश करने पर मेरी चेकलिस्ट हट जाएगी?",
          answer:
            "नहीं, आपके टिक और कस्टम आइटम ब्राउज़र के localStorage में सेव रहते हैं।",
        },
      ],
    },
  },
  "pdf-splitter": {
    en: {
      title: "How to Split or Remove Pages from a PDF Online",
      steps: [
        "Upload your PDF document (up to 30 MB).",
        "Click page numbers to keep/remove them, or type a page range like '1-3, 5'.",
        "Click 'Extract Selected Page(s)' to generate a clean new PDF.",
        "Download the extracted PDF instantly with zero watermarks.",
      ],
      faqs: [
        {
          question: "Can I delete just 1 unwanted page from a PDF?",
          answer:
            "Yes! Upload your PDF, click the unwanted page number to deselect it, and click Extract.",
        },
        {
          question: "Are my PDFs uploaded to any server?",
          answer:
            "No. Splitting runs 100% inside your own browser using pdf-lib.",
        },
      ],
    },
    gu: {
      title: "PDF માંથી જરૂરી પેજ અલગ કાઢવા કે નકામા પેજ હટાવવા",
      steps: [
        "તમારી PDF ફાઇલ (30 MB સુધી) અપલોડ કરો.",
        "જે પેજ રાખવા હોય તેના પર ક્લિક કરો અથવા '1-3, 5' જેવી રેન્જ લખો.",
        "'Extract Selected Page(s)' પર ક્લિક કરીને નવી PDF બનાવો.",
        "વોટરમાર્ક વગર તરત જ નવી PDF ડાઉનલોડ કરો.",
      ],
      faqs: [
        {
          question: "શું હું PDF માંથી ફક્ત 1 નકામું પેજ ડિલીટ કરી શકું?",
          answer:
            "હા! PDF અપલોડ કરો, જે પેજ હટાવવું હોય તેના પર ક્લિક કરીને અનસિલેક્ટ કરો અને Extract દબાવો.",
        },
        {
          question: "શું મારી PDF સર્વર પર અપલોડ થાય છે?",
          answer:
            "ના. બધું જ પ્રોસેસિંગ તમારા બ્રાઉઝરમાં થાય છે.",
        },
      ],
    },
    hi: {
      title: "PDF से पेज अलग कैसे करें या अनचाहे पेज कैसे हटाएं",
      steps: [
        "अपनी PDF फाइल (30 MB तक) अपलोड करें।",
        "रखने वाले पेज नंबर पर क्लिक करें या '1-3, 5' जैसी रेंज लिखें।",
        "'Extract Selected Page(s)' पर क्लिक करके नई PDF बनाएं।",
        "बिना किसी वॉटरमार्क के तुरंत PDF डाउनलोड करें।",
      ],
      faqs: [
        {
          question: "क्या मैं PDF से सिर्फ 1 अनचाहा पेज हटा सकता हूँ?",
          answer:
            "हाँ! PDF अपलोड करें, अनचाहे पेज नंबर को क्लिक करके हटा दें और Extract पर क्लिक करें।",
        },
        {
          question: "क्या मेरी PDF किसी सर्वर पर अपलोड होती है?",
          answer:
            "नहीं। सब कुछ 100% आपके ब्राउज़र में ही होता है।",
        },
      ],
    },
  },
  "exam-score": {
    en: {
      title: "How to Calculate Exam Score with Negative Marking",
      steps: [
        "Select an exam preset (GPSC, SSC, UPSC, NEET, Police/Clerk) or enter custom marking rules.",
        "Enter Total Questions, Right Answers, and Wrong Answers from your answer key.",
        "Instantly see Positive Marks, Negative Deduction, Net Score, and Accuracy %.",
      ],
      faqs: [
        {
          question: "How is 1/3rd negative marking calculated?",
          answer:
            "For a 1-mark question, 1/3rd negative marking deducts 0.33 marks per wrong answer. For a 2-mark question (like UPSC), it deducts 0.66 marks.",
        },
        {
          question: "Do unattempted questions reduce my score?",
          answer: "No. Unattempted questions carry 0 negative marking.",
        },
      ],
    },
    gu: {
      title: "નેગેટિવ માર્કિંગ સાથે પરીક્ષાનો સ્કોર કેવી રીતે ગણવો",
      steps: [
        "પરીક્ષાનો પ્રીસેટ પસંદ કરો (GPSC, SSC, UPSC, NEET, Police/Clerk) અથવા કસ્ટમ માર્કિંગ નાખો.",
        "તમારી આન્સર કી મુજબ Total Questions, Right અને Wrong જવાબો નાખો.",
        "તરત જ Positive Marks, Negative Deduction, Net Score અને Accuracy % જુઓ.",
      ],
      faqs: [
        {
          question: "1/3 નેગેટિવ માર્કિંગ કેવી રીતે ગણાય છે?",
          answer:
            "1 માર્કના પ્રશ્નમાં ખોટા જવાબ દીઠ 0.33 માર્ક કપાય છે. 2 માર્કના પ્રશ્નમાં 0.66 માર્ક કપાય છે.",
        },
        {
          question: "છોડી દીધેલા (Unattempted) પ્રશ્નોના માર્ક કપાય છે?",
          answer: "ના. છોડી દીધેલા પ્રશ્નોમાં કોઈ નેગેટિવ માર્કિંગ હોતું નથી.",
        },
      ],
    },
    hi: {
      title: "नेगेटिव मार्किंग के साथ परीक्षा स्कोर कैसे गिनें",
      steps: [
        "परीक्षा प्रीसेट चुनें (GPSC, SSC, UPSC, NEET, Police/Clerk) या कस्टम नियम डालें।",
        "अपनी आंसर की के अनुसार Total Questions, Right और Wrong उत्तर दर्ज करें।",
        "तुरंत Positive Marks, Negative Deduction, Net Score और Accuracy % देखें।",
      ],
      faqs: [
        {
          question: "1/3 नेगेटिव मार्किंग कैसे गिनी जाती है?",
          answer:
            "1 अंक के प्रश्न में गलत उत्तर पर 0.33 अंक कटते हैं। 2 अंक के प्रश्न में 0.66 अंक कटते हैं।",
        },
        {
          question: "क्या छोड़े गए प्रश्नों से अंक कटते हैं?",
          answer: "नहीं। छोड़े गए प्रश्नों पर कोई नेगेटिव मार्किंग नहीं होती।",
        },
      ],
    },
  },
  "photo-bg-changer": {
    en: {
      title: "How to Change Passport Photo Background to White or Blue",
      steps: [
        "Upload a front-facing photo taken against a plain wall or even background.",
        "Choose Pure White or Studio Light Blue background.",
        "Adjust the Background Sensitivity slider if needed and click Apply New Background.",
        "Download the clean JPG ready for exam forms or Passport Photo Sheet.",
      ],
      faqs: [
        {
          question: "Which background color is required for OJAS, SSC, and UPSC?",
          answer:
            "Most Indian exam portals (OJAS, SSC, UPSC, NEET, Passport) prefer a plain white or very light background.",
        },
        {
          question: "Does it upload my photo to any server?",
          answer:
            "No. Edge flood-fill background replacement runs 100% inside your own browser.",
        },
      ],
    },
    gu: {
      title: "પાસપોર્ટ ફોટાનું બેકગ્રાઉન્ડ સફેદ કે બ્લુ કેવી રીતે કરવું",
      steps: [
        "સાદી દિવાલ કે એકસરખા બેકગ્રાઉન્ડ સામે પાડેલો ફોટો અપલોડ કરો.",
        "Pure White અથવા Studio Light Blue બેકગ્રાઉન્ડ પસંદ કરો.",
        "જરૂર મુજબ Sensitivity સ્લાઇડર સેટ કરી 'Apply New Background' પર ક્લિક કરો.",
        "તૈયાર સ્ટુડિયો JPG ડાઉનલોડ કરો.",
      ],
      faqs: [
        {
          question: "OJAS, SSC અને UPSC માટે કયો બેકગ્રાઉન્ડ કલર જોઈએ?",
          answer:
            "મોટાભાગની ભારતીય પરીક્ષાઓ અને પાસપોર્ટ ફોર્મમાં સફેદ (White) અથવા આછું બેકગ્રાઉન્ડ જરૂરી હોય છે.",
        },
        {
          question: "શું મારો ફોટો સર્વર પર અપલોડ થાય છે?",
          answer:
            "ના. બેકગ્રાઉન્ડ બદલવાનું કામ 100% તમારા બ્રાઉઝરમાં જ થાય છે.",
        },
      ],
    },
    hi: {
      title: "पासपोर्ट फोटो का बैकग्राउंड सफेद या हल्का नीला कैसे करें",
      steps: [
        "सादी दीवार या एक जैसे बैकग्राउंड के सामने ली गई फोटो अपलोड करें।",
        "Pure White या Studio Light Blue बैकग्राउंड चुनें।",
        "जरूरत के अनुसार Sensitivity स्लाइडर सेट करें और 'Apply New Background' पर क्लिक करें।",
        "साफ स्टूडियो JPG डाउनलोड करें।",
      ],
      faqs: [
        {
          question: "OJAS, SSC और UPSC के लिए कौन सा बैकग्राउंड रंग चाहिए होता है?",
          answer:
            "अधिकांश भारतीय परीक्षा पोर्टल और पासपोर्ट फॉर्म में सादा सफेद (White) या हल्का बैकग्राउंड पसंद किया जाता है।",
        },
        {
          question: "क्या मेरी फोटो किसी सर्वर पर अपलोड होती है?",
          answer:
            "नहीं। बैकग्राउंड बदलने का पूरा काम आपके ही ब्राउज़र में होता है।",
        },
      ],
    },
  },
  "pdf-unlocker": {
    en: {
      title: "How to Remove Password from e-Aadhaar or Digilocker PDF",
      steps: [
        "Upload your password-protected e-Aadhaar or marksheet PDF.",
        "Enter the current PDF password (for e-Aadhaar: first 4 capital letters of name + birth year).",
        "Click 'Unlock & Remove Password' — everything decrypts locally inside your browser.",
        "Download the unlocked PDF ready for exam portal upload.",
      ],
      faqs: [
        {
          question: "Is it safe to enter my e-Aadhaar password here?",
          answer:
            "Yes, 100% safe. Your PDF and password are never sent to any server; decryption runs strictly inside your browser.",
        },
        {
          question: "Why do exam portals reject e-Aadhaar PDFs?",
          answer:
            "Portals cannot read password-protected PDFs automatically, so unlocking it first prevents upload errors.",
        },
      ],
    },
    gu: {
      title: "e-આધાર કે ડિજીલોકર PDF માંથી પાસવર્ડ કેવી રીતે હટાવવો",
      steps: [
        "તમારી પાસવર્ડ વાળી e-આધાર કે માર્કશીટ PDF અપલોડ કરો.",
        "હાલનો PDF પાસવર્ડ નાખો (e-આધાર માટે: નામના પહેલા 4 કેપિટલ અક્ષર + જન્મ વર્ષ).",
        "'Unlock & Remove Password' દબાવો — બધું તમારા બ્રાઉઝરમાં જ અનલોક થશે.",
        "ફોર્મ અપલોડ માટે તૈયાર અનલોક્ડ PDF ડાઉનલોડ કરો.",
      ],
      faqs: [
        {
          question: "શું અહીં e-આધારનો પાસવર્ડ નાખવો સુરક્ષિત છે?",
          answer:
            "હા, 100% સુરક્ષિત. તમારી PDF કે પાસવર્ડ કોઈ સર્વર પર મોકલવામાં આવતા નથી.",
        },
        {
          question: "સરકારી પોર્ટલ e-આધાર PDF કેમ રિજેક્ટ કરે છે?",
          answer:
            "પોર્ટલ પાસવર્ડ વાળી PDF વાંચી શકતા નથી, તેથી પહેલા પાસવર્ડ હટાવવો જરૂરી હોય છે.",
        },
      ],
    },
    hi: {
      title: "e-आधार या डिजिलॉकर PDF से पासवर्ड कैसे हटाएं",
      steps: [
        "अपनी पासवर्ड वाली e-आधार या मार्कशीट PDF अपलोड करें।",
        "वर्तमान PDF पासवर्ड डालें (e-आधार के लिए: नाम के पहले 4 बड़े अक्षर + जन्म वर्ष)।",
        "'Unlock & Remove Password' पर क्लिक करें — सब कुछ आपके ब्राउज़र में ही अनलॉक होगा।",
        "पोर्टल अपलोड के लिए तैयार अनलॉक्ड PDF डाउनलोड करें।",
      ],
      faqs: [
        {
          question: "क्या यहां e-आधार पासवर्ड डालना सुरक्षित है?",
          answer:
            "हाँ, 100% सुरक्षित। आपकी PDF और पासवर्ड कभी किसी सर्वर पर नहीं भेजे जाते।",
        },
        {
          question: "परीक्षा पोर्टल e-आधार PDF क्यों अस्वीकार कर देते हैं?",
          answer:
            "पोर्टल पासवर्ड-संरक्षित PDF को पढ़ नहीं पाते, इसलिए पहले पासवर्ड हटाना जरूरी होता है।",
        },
      ],
    },
  },
  "salary-calculator": {
    en: {
      title: "How to Calculate 7th Pay Govt Job In-Hand Salary",
      steps: [
        "Select a 7th Pay Matrix Level preset (Level 2 to Level 10) or enter your Basic Pay.",
        "Adjust DA% (Dearness Allowance), HRA% (9% X/Z, 18% Y, 27% Metro), and TA/Medical.",
        "Toggle NPS (10% of Basic + DA) and Professional Tax.",
        "Instantly view Gross Salary, Deductions, and Monthly In-Hand Salary.",
      ],
      faqs: [
        {
          question: "What is HRA percentage in Gujarat / Central Govt cities?",
          answer:
            "Generally 27% in X-class metro cities, 18% in Y-class cities, and 9% in Z-class towns.",
        },
        {
          question: "How is NPS employee contribution calculated?",
          answer:
            "Employee NPS contribution is 10% of (Basic Pay + Dearness Allowance).",
        },
      ],
    },
    gu: {
      title: "7મા પગાર પંચ મુજબ સરકારી નોકરીનો ઇન-હેન્ડ પગાર કેવી રીતે ગણવો",
      steps: [
        "7th Pay Matrix Level પ્રીસેટ (Level 2 થી Level 10) પસંદ કરો અથવા Basic Pay નાખો.",
        "DA% (મોંઘવારી ભથ્થું), HRA% (9%, 18%, 27%) અને TA/Medical સેટ કરો.",
        "NPS (Basic + DA ના 10%) અને Professional Tax પસંદ કરો.",
        "તરત જ Gross Salary, કપાત અને માસિક In-Hand પગાર જુઓ.",
      ],
      faqs: [
        {
          question: "શહેરો મુજબ HRA કેટલા ટકા મળે છે?",
          answer:
            "સામાન્ય રીતે મેટ્રો શહેરોમાં 27%, Y-ક્લાસ શહેરોમાં 18% અને અન્ય શહેરો/ગામોમાં 9% HRA મળે છે.",
        },
        {
          question: "NPS કપાત કેવી રીતે ગણાય છે?",
          answer:
            "કર્મચારીનો NPS ફાળો (Basic Pay + DA) ના 10% લેખે કપાય છે.",
        },
      ],
    },
    hi: {
      title: "7वें वेतन आयोग के अनुसार सरकारी नौकरी की इन-हैंड सैलरी कैसे गिनें",
      steps: [
        "7th Pay Matrix Level प्रीसेट (Level 2 से Level 10) चुनें या Basic Pay दर्ज करें।",
        "DA%, HRA% (9%, 18%, 27%) और TA/Medical समायोजित करें।",
        "NPS (Basic + DA का 10%) और Professional Tax चुनें।",
        "तुरंत Gross Salary, कटौती और मासिक In-Hand सैलरी देखें।",
      ],
      faqs: [
        {
          question: "शहरों के अनुसार HRA कितना मिलता है?",
          answer:
            "सामान्यतः X-क्लास मेट्रो शहरों में 27%, Y-क्लास शहरों में 18% और Z-क्लास कस्बों में 9% HRA मिलता है।",
        },
        {
          question: "NPS कटौती कैसे गिनी जाती है?",
          answer:
            "कर्मचारी का NPS योगदान (Basic Pay + DA) का 10% होता है।",
        },
      ],
    },
  },
  "word-counter": {
    en: {
      title: "How to Check Form Character Limits & Convert Text Case",
      steps: [
        "Paste or type your text (address, essay, or bio) into the text box above.",
        "Check Words, Characters, and Lines updating live.",
        "Use UPPERCASE, lowercase, Title Case, or Clean Spaces to format text for government portals.",
        "Set your Form Character Limit (e.g. 200 chars) to make sure it fits before pasting.",
      ],
      faqs: [
        {
          question: "Does this count characters with spaces?",
          answer:
            "Yes, 'Characters' shows total characters including spaces (used by most govt portals), while 'No Spaces' excludes spaces.",
        },
        {
          question: "Does it work with Gujarati and Hindi text?",
          answer:
            "Yes! You can paste English, Gujarati, or Hindi text to count words and characters.",
        },
      ],
    },
    gu: {
      title: "ફોર્મની અક્ષર લિમિટ અને શબ્દો કેવી રીતે ગણવા",
      steps: [
        "તમારું ટેક્સ્ટ (સરનામું, નિબંધ, કે બાયો) ઉપરના બોક્સમાં પેસ્ટ કરો.",
        "Words, Characters અને Lines લાઇવ જુઓ.",
        "UPPERCASE, lowercase, Title Case કે Clean Spaces વડે ટેક્સ્ટ ફોર્મેટ કરો.",
        "ફોર્મમાં આપેલી Character Limit (દા.ત. 200 અક્ષર) નાખીને તપાસો.",
      ],
      faqs: [
        {
          question: "શું આમાં સ્પેસ સાથેના અક્ષરો ગણાય છે?",
          answer:
            "હા, 'Characters' માં સ્પેસ સાથેના કુલ અક્ષરો અને 'No Spaces' માં સ્પેસ વગરના અક્ષરો દેખાય છે.",
        },
        {
          question: "શું આ ગુજરાતી અને હિન્દી ટેક્સ્ટ માટે કામ કરે છે?",
          answer:
            "હા! તમે અંગ્રેજી, ગુજરાતી કે હિન્દી કોઈપણ ટેક્સ્ટ પેસ્ટ કરીને ગણતરી કરી શકો છો.",
        },
      ],
    },
    hi: {
      title: "फॉर्म की अक्षर सीमा और शब्द कैसे गिनें",
      steps: [
        "अपना टेक्स्ट (पता, निबंध या बायो) ऊपर दिए गए बॉक्स में पेस्ट करें।",
        "Words, Characters और Lines को लाइव देखें।",
        "UPPERCASE, lowercase, Title Case या Clean Spaces से टेक्स्ट फॉर्मेट करें।",
        "फॉर्म की Character Limit (जैसे 200 अक्षर) डालकर जांचें।",
      ],
      faqs: [
        {
          question: "क्या इसमें स्पेस के साथ अक्षर गिने जाते हैं?",
          answer:
            "हाँ, 'Characters' में स्पेस सहित कुल अक्षर और 'No Spaces' में बिना स्पेस के अक्षर दिखते हैं।",
        },
        {
          question: "क्या यह गुजराती और हिंदी टेक्स्ट के लिए काम करता है?",
          answer:
            "हाँ! आप अंग्रेजी, गुजराती या हिंदी किसी भी टेक्स्ट के शब्द और अक्षर गिन सकते हैं।",
        },
      ],
    },
  },
  "image-converter": {
    en: {
      title: "How to Convert PNG or WebP Images to JPG Online",
      steps: [
        "Upload your PNG, WebP, or JPG image.",
        "Select your target format: JPG (recommended for exam portals), PNG, or WebP.",
        "Click Convert and download your converted image immediately.",
      ],
      faqs: [
        {
          question: "Why do exam portals reject PNG or WebP photos?",
          answer:
            "Most Indian exam portals (OJAS, SSC, UPSC, GPSC) strictly accept .jpg / .jpeg files. Converting WebP/PNG to JPG fixes upload errors.",
        },
        {
          question: "What happens to transparent backgrounds when converting PNG to JPG?",
          answer:
            "Transparent areas are automatically filled with a clean white background so your image looks crisp.",
        },
      ],
    },
    gu: {
      title: "PNG કે WebP ફોટાને JPG માં કેવી રીતે કન્વર્ટ કરવો",
      steps: [
        "તમારો PNG, WebP કે JPG ફોટો અપલોડ કરો.",
        "જરૂરી ફોર્મેટ પસંદ કરો: JPG (સરકારી પોર્ટલ માટે બેસ્ટ), PNG, કે WebP.",
        "'Convert' પર ક્લિક કરીને તરત જ નવી ફાઇલ ડાઉનલોડ કરો.",
      ],
      faqs: [
        {
          question: "પરીક્ષા પોર્ટલ PNG કે WebP ફોટા કેમ રિજેક્ટ કરે છે?",
          answer:
            "OJAS, SSC, UPSC અને GPSC જેવા મોટાભાગના પોર્ટલ ફક્ત .jpg / .jpeg ફાઇલ જ સ્વીકારે છે.",
        },
        {
          question: "PNG માંથી JPG કરતી વખતે ટ્રાન્સપરન્ટ બેકગ્રાઉન્ડનું શું થાય છે?",
          answer:
            "ટ્રાન્સપરન્ટ ભાગ આપમેળે ચોખ્ખા સફેદ બેકગ્રાઉન્ડમાં ફેરવાઈ જાય છે.",
        },
      ],
    },
    hi: {
      title: "PNG या WebP फोटो को JPG में कैसे बदलें",
      steps: [
        "अपनी PNG, WebP या JPG इमेज अपलोड करें।",
        "लक्ष्य फॉर्मेट चुनें: JPG (परीक्षा पोर्टल के लिए बेस्ट), PNG, या WebP।",
        "'Convert' पर क्लिक करें और तुरंत बदली हुई इमेज डाउनलोड करें।",
      ],
      faqs: [
        {
          question: "परीक्षा पोर्टल PNG या WebP फोटो क्यों रिजेक्ट करते हैं?",
          answer:
            "OJAS, SSC, UPSC और GPSC जैसे अधिकांश पोर्टल केवल .jpg / .jpeg फाइल ही स्वीकार करते हैं।",
        },
        {
          question: "PNG से JPG बदलते समय पारदर्शी बैकग्राउंड का क्या होता है?",
          answer:
            "पारदर्शी हिस्सा अपने आप साफ सफेद बैकग्राउंड में बदल जाता है।",
        },
      ],
    },
  },
  "digital-signature": {
    en: {
      title: "How to Create a Digital Signature Online",
      steps: [
        "Draw your signature inside the white pad using your finger (mobile) or mouse.",
        "Pick Black or Blue ink and adjust pen thickness if needed.",
        "Click 'Create JPG' for OJAS/SSC/UPSC forms (compressed under 15KB/20KB), or 'Transparent PNG' for signing documents.",
        "Click Download to save your signature immediately.",
      ],
      faqs: [
        {
          question: "Is my digital signature stored anywhere?",
          answer:
            "No. Your signature is drawn locally on your device's HTML5 Canvas and never leaves your browser.",
        },
        {
          question: "Which format should I download for exam forms?",
          answer:
            "For OJAS, GPSC, SSC, and UPSC forms, download the White-Background JPG (15KB or 20KB). For PDFs, use Transparent PNG.",
        },
      ],
    },
    gu: {
      title: "ઓનલાઇન ડિજિટલ સહી (Digital Signature) કેવી રીતે બનાવવી",
      steps: [
        "સફેદ પેડ પર તમારી આંગળી (મોબાઇલ) કે માઉસથી સહી દોરો.",
        "કાળી કે બ્લુ પેન અને પેનની જાડાઈ પસંદ કરો.",
        "OJAS/SSC ફોર્મ માટે 'Create JPG' (15KB/20KB) અથવા ડોક્યુમેન્ટ માટે 'Transparent PNG' પર ક્લિક કરો.",
        "તૈયાર સહી તરત જ ડાઉનલોડ કરો.",
      ],
      faqs: [
        {
          question: "શું મારી ડિજિટલ સહી ક્યાંય સેવ થાય છે?",
          answer:
            "ના. તમારી સહી તમારા ડિવાઇસના બ્રાઉઝરમાં જ બને છે અને ક્યાંય અપલોડ થતી નથી.",
        },
        {
          question: "પરીક્ષાના ફોર્મ માટે કયું ફોર્મેટ ડાઉનલોડ કરવું?",
          answer:
            "OJAS, GPSC, SSC અને UPSC માટે White-Background JPG (15KB કે 20KB) વાપરો. PDF પર લગાવવા માટે Transparent PNG વાપરો.",
        },
      ],
    },
    hi: {
      title: "ऑनलाइन डिजिटल हस्ताक्षर (Digital Signature) कैसे बनाएं",
      steps: [
        "सफेद पैड पर अपनी उंगली (मोबाइल) या माउस से हस्ताक्षर बनाएं।",
        "काली या नीली स्याही और पेन की मोटाई चुनें।",
        "OJAS/SSC फॉर्म के लिए 'Create JPG' (15KB/20KB) या दस्तावेजों के लिए 'Transparent PNG' पर क्लिक करें।",
        "तैयार हस्ताक्षर तुरंत डाउनलोड करें।",
      ],
      faqs: [
        {
          question: "क्या मेरा डिजिटल हस्ताक्षर कहीं सेव होता है?",
          answer:
            "नहीं। आपका हस्ताक्षर आपके डिवाइस के ब्राउज़र में ही बनता है और कहीं अपलोड नहीं होता।",
        },
        {
          question: "परीक्षा फॉर्म के लिए कौन सा फॉर्मेट डाउनलोड करें?",
          answer:
            "OJAS, GPSC, SSC और UPSC के लिए White-Background JPG (15KB या 20KB) चुनें। PDF के लिए Transparent PNG उपयोग करें।",
        },
      ],
    },
  },
  "pdf-signer": {
    en: {
      title: "How to Sign a PDF Document Online Without Printing",
      steps: [
        "Upload your PDF document and your signature image (PNG or JPG).",
        "Select the page number and click anywhere on the PDF preview to place your signature.",
        "Adjust the Signature Width slider if needed.",
        "Click 'Sign & Create PDF' and download your signed PDF immediately.",
      ],
      faqs: [
        {
          question: "Where can I create a transparent signature image first?",
          answer:
            "Use our Digital Signature Maker tool to draw your signature and download it as a Transparent PNG.",
        },
        {
          question: "Are my PDF and signature uploaded to any server?",
          answer:
            "No. Signing happens 100% inside your own browser using pdf-lib.",
        },
      ],
    },
    gu: {
      title: "પ્રિન્ટ કાઢ્યા વગર ઓનલાઇન PDF પર સહી કેવી રીતે કરવી",
      steps: [
        "તમારી PDF ફાઇલ અને સહીનો ફોટો (PNG કે JPG) અપલોડ કરો.",
        "પેજ નંબર પસંદ કરો અને PDF પ્રિવ્યુ પર જ્યાં સહી મૂકવી હોય ત્યાં ક્લિક કરો.",
        "જરૂર મુજબ Signature Width સ્લાઇડર સેટ કરો.",
        "'Sign & Create PDF' દબાવીને તરત જ Signed PDF ડાઉનલોડ કરો.",
      ],
      faqs: [
        {
          question: "ટ્રાન્સપરન્ટ સહીની ઇમેજ પહેલા ક્યાંથી બનાવવી?",
          answer:
            "અમારા Digital Signature Maker ટૂલથી સહી દોરીને Transparent PNG ડાઉનલોડ કરી શકો છો.",
        },
        {
          question: "શું મારી PDF અને સહી સર્વર પર અપલોડ થાય છે?",
          answer:
            "ના. PDF સાઇન કરવાનું કામ 100% તમારા બ્રાઉઝરમાં જ થાય છે.",
        },
      ],
    },
    hi: {
      title: "बिना प्रिंट निकाले ऑनलाइन PDF पर हस्ताक्षर कैसे करें",
      steps: [
        "अपना PDF दस्तावेज़ और हस्ताक्षर इमेज (PNG या JPG) अपलोड करें।",
        "पेज नंबर चुनें और PDF प्रीव्यू पर जहां साइन लगाना है वहां क्लिक करें।",
        "जरूरत के अनुसार Signature Width स्लाइडर सेट करें।",
        "'Sign & Create PDF' पर क्लिक करें और तुरंत Signed PDF डाउनलोड करें।",
      ],
      faqs: [
        {
          question: "पहले पारदर्शी हस्ताक्षर इमेज कहां से बनाएं?",
          answer:
            "हमारे Digital Signature Maker टूल से हस्ताक्षर बनाकर Transparent PNG डाउनलोड करें।",
        },
        {
          question: "क्या मेरी PDF और हस्ताक्षर सर्वर पर अपलोड होते हैं?",
          answer:
            "नहीं। PDF साइन करने का पूरा काम आपके ही ब्राउज़र में होता है।",
        },
      ],
    },
  },
  "thumb-declaration": {
    en: {
      title: "How to Resize Thumb Impression & Declaration for IBPS / NEET",
      steps: [
        "Select IBPS Left Thumb (240×240 px, 20–50KB) or IBPS Declaration (800×400 px, 50–100KB).",
        "Upload your white-paper thumb impression or hand-written declaration photo.",
        "Keep 'Auto-Whiten Paper Background' checked to remove grey shadows.",
        "Click Resize & Compress Now and download the exact JPG.",
      ],
      faqs: [
        {
          question: "Should the hand-written declaration be in capital letters?",
          answer:
            "No. IBPS/SBI notifications require the declaration to be written in English in running handwriting (NOT in ALL CAPS).",
        },
        {
          question: "Which ink should be used for Left Thumb Impression?",
          answer:
            "Use blue or black ink stamp pad on clean white paper and upload in JPG format.",
        },
      ],
    },
    gu: {
      title: "IBPS / NEET માટે થમ્બ ઇમ્પ્રેશન અને ડિક્લેરેશન કેવી રીતે રિસાઇઝ કરવું",
      steps: [
        "IBPS Left Thumb (240×240 px, 20–50KB) અથવા IBPS Declaration (800×400 px, 50–100KB) પસંદ કરો.",
        "સફેદ કાગળ પર કરેલા અંગૂઠાના નિશાન કે હેન્ડ-રિટન ડિક્લેરેશનનો ફોટો અપલોડ કરો.",
        "ગ્રે શેડો દૂર કરવા 'Auto-Whiten Paper Background' ચાલુ રાખો.",
        "Resize & Compress Now દબાવીને ચોક્કસ JPG ડાઉનલોડ કરો.",
      ],
      faqs: [
        {
          question: "શું હેન્ડ-રિટન ડિક્લેરેશન કેપિટલ અક્ષરોમાં લખવું જોઈએ?",
          answer:
            "ના. IBPS/SBI માં ડિક્લેરેશન સાદી રનિંગ હેન્ડરાઇટિંગમાં જ લખવું જરૂરી હોય છે (ALL CAPS માં નહીં).",
        },
        {
          question: "અંગૂઠાના નિશાન માટે કઈ શાહી વાપરવી?",
          answer:
            "સફેદ કાગળ પર બ્લુ કે કાળા સ્ટેમ્પ પેડથી અંગૂઠાનું નિશાન પાડીને JPG ફોર્મેટમાં અપલોડ કરો.",
        },
      ],
    },
    hi: {
      title: "IBPS / NEET के लिए थंब इम्प्रेशन और डिक्लेरेशन कैसे रिसाइज करें",
      steps: [
        "IBPS Left Thumb (240×240 px, 20–50KB) या IBPS Declaration (800×400 px, 50–100KB) चुनें।",
        "सफेद कागज पर अंगूठे के निशान या हस्तलिखित घोषणा का फोटो अपलोड करें।",
        "ग्रे छाया हटाने के लिए 'Auto-Whiten Paper Background' चालू रखें।",
        "Resize & Compress Now पर क्लिक करके सटीक JPG डाउनलोड करें।",
      ],
      faqs: [
        {
          question: "क्या हस्तलिखित घोषणा बड़े अक्षरों (ALL CAPS) में होनी चाहिए?",
          answer:
            "नहीं। IBPS/SBI परीक्षाओं में घोषणा सामान्य रनिंग हैंडराइटिंग में लिखी होनी चाहिए (ALL CAPS में नहीं)।",
        },
        {
          question: "अंगूठे के निशान के लिए कौन सी स्याही उपयोग करें?",
          answer:
            "सफेद कागज पर नीले या काले स्टैम्प पैड से निशान लगाकर JPG में अपलोड करें।",
        },
      ],
    },
  },
  "qr-generator": {
    en: {
      title: "How to Create a Free QR Code for Links or UPI",
      steps: [
        "Choose 'Website / Text / Drive' or 'UPI Payment QR'.",
        "Enter your link (such as your resume or portfolio URL) or UPI ID.",
        "Pick QR color and resolution (512 px or 1024 px for printing).",
        "Click Download QR PNG — your QR code never expires!",
      ],
      faqs: [
        {
          question: "Do these QR codes ever expire?",
          answer:
            "No! Static QR codes encode your link or UPI ID directly, so they work forever with zero limits.",
        },
        {
          question: "Is my UPI ID or link saved on any server?",
          answer:
            "No. QR generation runs 100% locally inside your own browser.",
        },
      ],
    },
    gu: {
      title: "લિંક કે UPI માટે ફ્રી QR કોડ કેવી રીતે બનાવવો",
      steps: [
        "'Website / Text / Drive' અથવા 'UPI Payment QR' પસંદ કરો.",
        "તમારી લિંક (જેમ કે રિઝ્યુમ કે ડ્રાઇવ લિંક) અથવા UPI ID નાખો.",
        "QR કલર અને રિઝોલ્યુશન (પ્રિન્ટ માટે 512 px કે 1024 px) પસંદ કરો.",
        "Download QR PNG દબાવો — આ QR કોડ ક્યારેય એક્સપાયર થતો નથી!",
      ],
      faqs: [
        {
          question: "શું આ QR કોડ ક્યારેય એક્સપાયર થાય છે?",
          answer:
            "ના! આ સ્ટેટિક QR કોડ છે, જે હંમેશા માટે ફ્રીમાં કામ કરે છે.",
        },
        {
          question: "શું મારો UPI ID કે લિંક કોઈ સર્વર પર સેવ થાય છે?",
          answer:
            "ના. QR કોડ તમારા બ્રાઉઝરમાં જ જનરેટ થાય છે.",
        },
      ],
    },
    hi: {
      title: "लिंक या UPI के लिए फ्री QR कोड कैसे बनाएं",
      steps: [
        "'Website / Text / Drive' या 'UPI Payment QR' चुनें।",
        "अपना लिंक (जैसे रिज्यूमे या ड्राइव लिंक) या UPI ID दर्ज करें।",
        "QR रंग और रेज़ोल्यूशन (प्रिंटिंग के लिए 512 px या 1024 px) चुनें।",
        "Download QR PNG पर क्लिक करें — यह QR कोड कभी एक्सपायर नहीं होता!",
      ],
      faqs: [
        {
          question: "क्या ये QR कोड कभी एक्सपायर होते हैं?",
          answer:
            "नहीं! स्टैटिक QR कोड हमेशा के लिए काम करते हैं।",
        },
        {
          question: "क्या मेरी UPI ID या लिंक किसी सर्वर पर सेव होता है?",
          answer:
            "नहीं। QR कोड पूरी तरह आपके ब्राउज़र में ही बनता है।",
        },
      ],
    },
  },
  "camera-photo": {
    en: {
      title: "How to Take a Passport Photo Using Your Camera",
      steps: [
        "Select your exam preset (OJAS 15KB, SSC 20–50KB, UPSC, or Passport).",
        "Stand in front of a plain light-colored wall and click 'Start Camera'.",
        "Align your face inside the oval guide and click 'Capture Photo'.",
        "Adjust the crop frame, click 'Resize & Compress', and download your JPG.",
      ],
      faqs: [
        {
          question: "Is my live camera video recorded or uploaded anywhere?",
          answer:
            "No. Camera access stays strictly inside your own browser tab and stops immediately after capture.",
        },
        {
          question: "Can I switch between front and back camera on mobile?",
          answer: "Yes, tap the Switch Camera button next to Capture Photo.",
        },
      ],
    },
    gu: {
      title: "કેમેરાથી પાસપોર્ટ ફોટો કેવી રીતે પાડવો અને રિસાઇઝ કરવો",
      steps: [
        "તમારી પરીક્ષાનો પ્રીસેટ (OJAS 15KB, SSC 20–50KB, UPSC, Passport) પસંદ કરો.",
        "સાદી સફેદ કે આછા રંગની દિવાલ સામે ઊભા રહી 'Start Camera' દબાવો.",
        "ગોળ ફ્રેમમાં ચહેરો ગોઠવીને 'Capture Photo' દબાવો.",
        "ક્રોપ સેટ કરી 'Resize & Compress' દબાવી JPG ડાઉનલોડ કરો.",
      ],
      faqs: [
        {
          question: "શું મારો લાઇવ કેમેરા વિડિયો ક્યાંય અપલોડ કે રેકોર્ડ થાય છે?",
          answer:
            "ના. કેમેરા ફક્ત તમારા બ્રાઉઝરમાં જ ચાલે છે અને ફોટો પડતા જ બંધ થઈ જાય છે.",
        },
        {
          question: "શું મોબાઇલમાં ફ્રન્ટ અને બેક કેમેરા બદલી શકાય?",
          answer: "હા, Switch Camera બટન વડે બદલી શકો છો.",
        },
      ],
    },
    hi: {
      title: "कैमरे से पासपोर्ट फोटो कैसे लें और रिसाइज करें",
      steps: [
        "अपना परीक्षा प्रीसेट (OJAS 15KB, SSC 20–50KB, UPSC, Passport) चुनें।",
        "सादी हल्की दीवार के सामने खड़े होकर 'Start Camera' पर क्लिक करें।",
        "गोलाकार गाइड में चेहरा सेट करके 'Capture Photo' दबाएं।",
        "क्रॉप एडजस्ट करें, 'Resize & Compress' दबाएं और JPG डाउनलोड करें।",
      ],
      faqs: [
        {
          question: "क्या मेरा लाइव कैमरा वीडियो कहीं रिकॉर्ड या अपलोड होता है?",
          answer:
            "नहीं। कैमरा केवल आपके ब्राउज़र में चलता है और फोटो लेने के तुरंत बाद बंद हो जाता है।",
        },
        {
          question: "क्या मोबाइल पर फ्रंट और बैक कैमरा बदला जा सकता है?",
          answer: "हाँ, Switch Camera बटन से आप कैमरा बदल सकते हैं।",
        },
      ],
    },
  },
  "rent-receipt": {
    en: {
      title: "How to Generate an HRA Rent Receipt PDF",
      steps: [
        "Enter Receipt No., Date, Tenant Name, Monthly Rent, and Landlord Name.",
        "Add Landlord PAN if annual rent exceeds ₹1,00,000 (required for HRA claim).",
        "Click 'Print / Save as PDF' and select 'Save as PDF'.",
      ],
      faqs: [
        {
          question: "When is Landlord PAN mandatory on a rent receipt?",
          answer:
            "Under Indian Income Tax rules, Landlord PAN is required if total annual rent exceeds ₹1,00,000 (more than ₹8,333/month).",
        },
        {
          question: "Is my rent or PAN data saved anywhere?",
          answer: "No. Everything stays strictly inside your browser tab.",
        },
      ],
    },
    gu: {
      title: "HRA રેન્ટ રિસીપ્ટ PDF કેવી રીતે બનાવવી",
      steps: [
        "રસીદ નંબર, તારીખ, ભાડૂઆતનું નામ, માસિક ભાડું અને મકાનમાલિકનું નામ નાખો.",
        "જો વાર્ષિક ભાડું ₹1,00,000 થી વધુ હોય તો મકાનમાલિકનો PAN નંબર નાખો.",
        "'Print / Save as PDF' પર ક્લિક કરીને 'Save as PDF' પસંદ કરો.",
      ],
      faqs: [
        {
          question: "ભાડાની રસીદ પર મકાનમાલિકનો PAN ક્યારે જરૂરી હોય છે?",
          answer:
            "ઇન્કમ ટેક્સ નિયમ મુજબ જો વાર્ષિક ભાડું ₹1,00,000 (મહિને ₹8,333 થી વધુ) હોય તો PAN જરૂરી છે.",
        },
        {
          question: "શું મારી વિગતો ક્યાંય સેવ થાય છે?",
          answer: "ના. બધો ડેટા ફક્ત તમારા બ્રાઉઝરમાં જ રહે છે.",
        },
      ],
    },
    hi: {
      title: "HRA रेंट रसीद PDF कैसे बनाएं",
      steps: [
        "रसीद नंबर, तारीख, किरायेदार का नाम, मासिक किराया और मकान मालिक का नाम दर्ज करें।",
        "यदि वार्षिक किराया ₹1,00,000 से अधिक है तो मकान मालिक का PAN जोड़ें।",
        "'Print / Save as PDF' पर क्लिक करें और 'Save as PDF' चुनें।",
      ],
      faqs: [
        {
          question: "रेंट रसीद पर मकान मालिक का PAN कब अनिवार्य होता है?",
          answer:
            "आयकर नियमों के अनुसार यदि वार्षिक किराया ₹1,00,000 (₹8,333/माह से अधिक) है, तो PAN आवश्यक है।",
        },
        {
          question: "क्या मेरा किराया या PAN डेटा कहीं सेव होता है?",
          answer: "नहीं। सब कुछ केवल आपके ब्राउज़र टैब में रहता है।",
        },
      ],
    },
  },
  "study-timer": {
    en: {
      title: "How to Use the Exam Countdown & Pomodoro Study Timer",
      steps: [
        "Add your upcoming exam name and date on the right to see exact Days Left.",
        "Pick 25m Focus or 50m Deep Study on the left and click Start Study.",
        "Take a 5m Break after each completed session — your progress saves automatically.",
      ],
      faqs: [
        {
          question: "Are my exam countdowns saved if I close the browser?",
          answer:
            "Yes, your exam dates and completed study sessions are saved locally in your browser's localStorage.",
        },
        {
          question: "What is the Pomodoro study technique?",
          answer:
            "Studying in focused 25-minute or 50-minute blocks followed by a short 5-minute break improves retention and prevents burnout.",
        },
      ],
    },
    gu: {
      title: "પરીક્ષા કાઉન્ટડાઉન અને સ્ટડી ટાઇમર કેવી રીતે વાપરવું",
      steps: [
        "જમણી બાજુ તમારી આવનારી પરીક્ષાનું નામ અને તારીખ ઉમેરો — કેટલા દિવસ બાકી છે તે તરત દેખાશે.",
        "ડાબી બાજુ 25m Focus કે 50m Deep Study પસંદ કરી Start Study દબાવો.",
        "દરેક સેશન પછી 5m Break લો — તમારો સ્ટડી રેકોર્ડ આપમેળે સેવ રહે છે.",
      ],
      faqs: [
        {
          question: "શું બ્રાઉઝર બંધ કરવાથી મારી પરીક્ષાની તારીખો જતી રહેશે?",
          answer:
            "ના, તમારી તારીખો અને સેશન્સ બ્રાઉઝરમાં લોકલી સેવ રહે છે.",
        },
        {
          question: "Pomodoro સ્ટડી ટેકનિક શું છે?",
          answer:
            "25 કે 50 મિનિટ પૂરા ધ્યાનથી વાંચન અને ત્યારબાદ 5 મિનિટનો બ્રેક લેવાથી યાદશક્તિ અને એકાગ્રતા વધે છે.",
        },
      ],
    },
    hi: {
      title: "परीक्षा काउंटडाउन और स्टडी टाइमर का उपयोग कैसे करें",
      steps: [
        "दाईं ओर अपनी आगामी परीक्षा का नाम और तारीख जोड़ें — बचे हुए दिन तुरंत दिखेंगे।",
        "बाईं ओर 25m Focus या 50m Deep Study चुनकर Start Study पर क्लिक करें।",
        "हर सेशन के बाद 5m Break लें — आपकी प्रगति अपने आप सेव रहती है।",
      ],
      faqs: [
        {
          question: "क्या ब्राउज़र बंद करने पर परीक्षा की तारीखें हट जाएंगी?",
          answer:
            "नहीं, आपकी तारीखें और पूरे किए गए सेशन ब्राउज़र के localStorage में सेव रहते हैं।",
        },
        {
          question: "Pomodoro स्टडी तकनीक क्या है?",
          answer:
            "25 या 50 मिनट पूरे फोकस से पढ़ाई करने के बाद 5 मिनट का ब्रेक लेने से एकाग्रता और याददाश्त बढ़ती है।",
        },
      ],
    },
  },
  "sgpa-calculator": {
    en: {
      title: "How to Calculate Overall CGPA from Semester SGPAs",
      steps: [
        "Enter your SGPA / SPI and Credits for each completed semester (click Add Semester for Sem 5–8).",
        "Select your university's percentage conversion rule (GTU, Direct ×10, or UGC ×9.5).",
        "Instantly view your credit-weighted Overall CGPA / CPI and Final Percentage.",
      ],
      faqs: [
        {
          question: "What if all my semesters have equal credits?",
          answer:
            "Leave the Credits column at the same number (e.g. 20) for every semester and it will calculate the exact average CGPA.",
        },
        {
          question: "How does GTU convert CPI/CGPA to percentage?",
          answer:
            "GTU uses the standard formula: Percentage = (CPI / CGPA - 0.5) × 10.",
        },
      ],
    },
    gu: {
      title: "સેમેસ્ટર SGPA માંથી કુલ CGPA અને ટકા કેવી રીતે ગણવા",
      steps: [
        "દરેક સેમેસ્ટરના SGPA / SPI અને Credits નાખો (Sem 5–8 માટે Add Semester દબાવો).",
        "તમારી યુનિવર્સિટીનો ફોર્મ્યુલા પસંદ કરો (GTU, Direct ×10, કે UGC ×9.5).",
        "તરત જ કુલ CGPA / CPI અને ફાઇનલ ટકાવારી જુઓ.",
      ],
      faqs: [
        {
          question: "જો બધા સેમેસ્ટરમાં સરખા ક્રેડિટ હોય તો શું કરવું?",
          answer:
            "દરેક સેમેસ્ટરમાં Credits ખાનામાં સરખો નંબર (દા.ત. 20) રાખો — તે ચોક્કસ સરેરાશ CGPA ગણી આપશે.",
        },
        {
          question: "GTU માં CPI/CGPA થી ટકાવારી કેવી રીતે ગણાય છે?",
          answer:
            "GTU નો ફોર્મ્યુલા છે: Percentage = (CPI / CGPA - 0.5) × 10.",
        },
      ],
    },
    hi: {
      title: "सेमेस्टर SGPA से कुल CGPA और प्रतिशत कैसे निकालें",
      steps: [
        "प्रत्येक सेमेस्टर के SGPA / SPI और Credits दर्ज करें (Sem 5–8 के लिए Add Semester दबाएं)।",
        "अपने विश्वविद्यालय का नियम चुनें (GTU, Direct ×10, या UGC ×9.5)।",
        "तुरंत कुल CGPA / CPI और अंतिम प्रतिशत देखें।",
      ],
      faqs: [
        {
          question: "यदि सभी सेमेस्टर में समान क्रेडिट हों तो क्या करें?",
          answer:
            "हर सेमेस्टर में Credits कॉलम में समान संख्या (जैसे 20) रखें — यह सटीक औसत CGPA निकाल देगा।",
        },
        {
          question: "GTU में CPI/CGPA से प्रतिशत कैसे बदला जाता है?",
          answer:
            "GTU का मानक सूत्र है: Percentage = (CPI / CGPA - 0.5) × 10।",
        },
      ],
    },
  },
  "attendance-calculator": {
    en: {
      title: "How to Use the College Attendance Planner (Subject-Wise & Overall)",
      steps: [
        "Add your college subjects with Attended and Total lectures so far.",
        "Set your required attendance target (75%, 80%, 85%, or any custom percentage).",
        "Use +1 Present or +1 Absent (with Undo) to see lectures you must attend or can safely miss per subject and overall.",
      ],
      faqs: [
        {
          question: "How is required classes calculated?",
          answer:
            "It solves (Attended + X) / (Total + X) ≥ Target% so you know the exact consecutive classes needed per subject and overall.",
        },
        {
          question: "Can I track individual subjects?",
          answer:
            "Yes, add all your subjects in the planner to track both per-subject and combined overall attendance.",
        },
      ],
    },
    gu: {
      title: "કોલેજ હાજરી પ્લાનર (વિષય મુજબ અને કુલ) કેવી રીતે વાપરવું",
      steps: [
        "તમારા દરેક વિષય સાથે ભરેલા (Attended) અને કુલ (Total) લેક્ચર્સ ઉમેરો.",
        "જરૂરી ટાર્ગેટ ટકાવારી પસંદ કરો (75%, 80%, 85%, કે કસ્ટમ %).",
        "+1 હાજર કે +1 ગેરહાજર (Undo સાથે) વાપરીને વિષય મુજબ અને કુલ હાજરી જુઓ.",
      ],
      faqs: [
        {
          question: "શું હું દરેક વિષયની અલગ અને કુલ હાજરી ટ્રેક કરી શકું?",
          answer:
            "હા, પ્લાનરમાં તમારા બધા વિષયો ઉમેરીને વિષય મુજબ અને કુલ (Overall) હાજરી એકસાથે જોઈ શકો છો.",
        },
        {
          question: "જો મારી હાજરી 75% થી ઓછી હોય તો શું થાય?",
          answer:
            "પ્લાનર તમને ચોક્કસ બતાવશે કે સતત કેટલા વધુ લેક્ચર ભરવાથી હાજરી ટાર્ગેટ સુધી પહોંચશે.",
        },
      ],
    },
    hi: {
      title: "75% अटेंडेंस और बंक कैलकुलेटर का उपयोग कैसे करें",
      steps: [
        "अब तक अटेंड की गई क्लास और कुल हुई क्लास की संख्या दर्ज करें।",
        "अपना लक्ष्य चुनें (75%, 80%, 85%, या कस्टम प्रतिशत)।",
        "तुरंत देखें कि 75% के लिए लगातार कितनी क्लास करनी होंगी या कितने लेक्चर बंक कर सकते हैं।",
      ],
      faqs: [
        {
          question: "क्या मैं हर विषय की अलग अटेंडेंस ट्रैक कर सकता हूँ?",
          answer:
            "हाँ, नीचे दिए गए Subject-Wise Quick Tracker में आप हर विषय को अलग से ट्रैक कर सकते हैं।",
        },
        {
          question: "अगर मेरी अटेंडेंस 75% से कम है तो क्या होगा?",
          answer:
            "यह टूल आपको बताएगा कि लगातार कितनी क्लास अटेंड करने पर आपकी अटेंडेंस 75% पूरी हो जाएगी।",
        },
      ],
    },
  },
  "target-cgpa-calculator": {
    en: {
      title: "How to Predict Required SGPA for Your Target CGPA",
      steps: [
        "Choose By Semesters (equal credits) or By Credits (credit-weighted).",
        "Enter your Current CGPA/CPI, Target CGPA, Completed semesters/credits, and Remaining semesters/credits.",
        "See the exact average SGPA needed in your upcoming semesters.",
      ],
      faqs: [
        {
          question: "What if the required SGPA is above 10.00?",
          answer:
            "That means the target CGPA cannot be reached within the remaining semesters; try adjusting your target slightly.",
        },
        {
          question: "Does this work for GTU CPI and university CGPA?",
          answer:
            "Yes, it works for all 10-point CGPA/CPI grading systems including GTU, Gujarat University, and CBSE/UGC colleges.",
        },
      ],
    },
    gu: {
      title: "ટાર્ગેટ CGPA માટે જરૂરી SGPA કેવી રીતે ગણવી",
      steps: [
        "By Semesters અથવા By Credits મોડ પસંદ કરો.",
        "તમારો હાલનો CGPA, ટાર્ગેટ CGPA, પૂર્ણ થયેલા અને બાકી રહેલા સેમેસ્ટર/ક્રેડિટ નાખો.",
        "આવતા સેમેસ્ટરમાં કેટલી સરેરાશ SGPA લાવવી પડશે તે તરત જુઓ.",
      ],
      faqs: [
        {
          question: "જો જરૂરી SGPA 10.00 થી વધુ બતાવે તો?",
          answer:
            "તેનો અર્થ એ કે બાકીના સેમેસ્ટરમાં તે ટાર્ગેટ શક્ય નથી; થોડો ઓછો ટાર્ગેટ સેટ કરીને ચકાસો.",
        },
        {
          question: "શું આ GTU CPI માટે પણ ચાલે?",
          answer:
            "હા, GTU સહિત બધી 10-પોઇન્ટ CGPA/CPI સિસ્ટમ માટે એકદમ ચોક્કસ કામ કરે છે.",
        },
      ],
    },
    hi: {
      title: "टारगेट CGPA के लिए आवश्यक SGPA कैसे निकालें",
      steps: [
        "By Semesters या By Credits विकल्प चुनें।",
        "अपना वर्तमान CGPA, टारगेट CGPA, पूरे हो चुके और बचे हुए सेमेस्टर/क्रेडिट दर्ज करें।",
        "आने वाले सेमेस्टर में औसतन कितनी SGPA चाहिए, यह तुरंत देखें।",
      ],
      faqs: [
        {
          question: "यदि आवश्यक SGPA 10.00 से अधिक दिखे तो?",
          answer:
            "इसका मतलब है कि बचे हुए सेमेस्टर में वह लक्ष्य संभव नहीं है; थोड़ा कम टारगेट रखकर देखें।",
        },
        {
          question: "क्या यह GTU CPI के लिए भी काम करता है?",
          answer:
            "हाँ, यह GTU सहित सभी 10-पॉइंट CGPA/CPI सिस्टम के लिए बिल्कुल सटीक है।",
        },
      ],
    },
  },
  "front-page-maker": {
    en: {
      title: "How to Create an Assignment or Practical Front Page PDF",
      steps: [
        "Select Assignment, Lab Practical File, or Project Report.",
        "Fill in your University, College, Subject Name/Code, Student Name, and Enrollment Number.",
        "Click Print / Save as PDF to save a clean, bordered A4 cover page.",
      ],
      faqs: [
        {
          question: "Is there any watermark on the generated PDF?",
          answer:
            "No, AbhyasTools never adds any branding or watermark to your college front page.",
        },
        {
          question: "How do I save it as a PDF file on mobile or PC?",
          answer:
            "Click Print / Save as PDF and choose Save as PDF as the printer destination.",
        },
      ],
    },
    gu: {
      title: "અસાઇનમેન્ટ કે પ્રેક્ટિકલ ફ્રન્ટ પેજ PDF કેવી રીતે બનાવવું",
      steps: [
        "Assignment, Lab Practical File, કે Project Report પસંદ કરો.",
        "યુનિવર્સિટી, કોલેજ, વિષય, તમારું નામ અને એનરોલમેન્ટ નંબર ભરો.",
        "Print / Save as PDF દબાવીને સ્વચ્છ A4 કવર પેજ સેવ કરો.",
      ],
      faqs: [
        {
          question: "શું PDF માં કોઈ વોટરમાર્ક આવશે?",
          answer:
            "ના, તમારી કોલેજ ફાઇલ માટે બિલકુલ ફ્રી અને વોટરમાર્ક વગરનું સ્વચ્છ A4 પેજ બને છે.",
        },
        {
          question: "મોબાઇલ કે PC માં PDF કેવી રીતે સેવ કરવું?",
          answer:
            "Print / Save as PDF બટન દબાવીને પ્રિન્ટરમાં Save as PDF પસંદ કરો.",
        },
      ],
    },
    hi: {
      title: "असाइनमेंट या प्रैक्टिकल फ्रंट पेज PDF कैसे बनाएं",
      steps: [
        "Assignment, Lab Practical File, या Project Report चुनें।",
        "यूनिवर्सिटी, कॉलेज, विषय, अपना नाम और एनरोलमेंट नंबर भरें।",
        "Print / Save as PDF दबाकर साफ A4 कवर पेज सेव करें।",
      ],
      faqs: [
        {
          question: "क्या PDF पर कोई वॉटरमार्क आएगा?",
          answer:
            "नहीं, बिना किसी वॉटरमार्क के बिल्कुल साफ A4 फ्रंट पेज तैयार होता है।",
        },
        {
          question: "मोबाइल या PC में PDF कैसे सेव करें?",
          answer:
            "Print / Save as PDF बटन पर क्लिक करें और प्रिंटर में Save as PDF चुनें।",
        },
      ],
    },
  },
  "self-attest-pdf": {
    en: {
      title: "How to Add Self-Attested Stamp & Watermark to Documents",
      steps: [
        "Upload your PDF, JPG, PNG, or WebP document (Aadhar, marksheet, or certificate).",
        "Enter your Name, Date, and Watermark text (e.g. FOR ADMISSION PURPOSE ONLY).",
        "Click Apply Stamp & Watermark and download your protected PDF or JPG.",
      ],
      faqs: [
        {
          question: "Are my Aadhar card and marksheets uploaded to a server?",
          answer:
            "No, 100% of the stamping and watermarking happens locally in your browser using Canvas and pdf-lib.",
        },
        {
          question: "Can I add only a watermark without the Self-Attested box?",
          answer:
            "Yes, toggle the Self-Attested Stamp or Privacy Watermark buttons on/off anytime.",
        },
      ],
    },
    gu: {
      title: "ડોક્યુમેન્ટ પર Self-Attested સ્ટેમ્પ અને વોટરમાર્ક કેવી રીતે લગાવવો",
      steps: [
        "તમારી PDF, JPG, PNG કે WebP ફાઇલ (આધાર, માર્કશીટ, સર્ટિફિકેટ) અપલોડ કરો.",
        "તમારું નામ, તારીખ અને વોટરમાર્ક ટેક્સ્ટ (જેમ કે FOR ADMISSION PURPOSE ONLY) લખો.",
        "Apply Stamp & Watermark દબાવીને તૈયાર PDF કે JPG ડાઉનલોડ કરો.",
      ],
      faqs: [
        {
          question: "શું મારો આધાર કાર્ડ કે માર્કશીટ સર્વર પર અપલોડ થાય છે?",
          answer:
            "ના, 100% પ્રોસેસિંગ તમારા જ બ્રાઉઝરમાં થાય છે — તમારી ફાઇલ ક્યાંય અપલોડ થતી નથી.",
        },
        {
          question: "શું હું ફક્ત વોટરમાર્ક અથવા ફક્ત Self-Attested સ્ટેમ્પ લગાવી શકું?",
          answer:
            "હા, તમે ઉપરના બટનથી કોઈ પણ એકને ON કે OFF કરી શકો છો.",
        },
      ],
    },
    hi: {
      title: "डॉक्यूमेंट पर Self-Attested स्टैम्प और वॉटरमार्क कैसे लगाएं",
      steps: [
        "अपनी PDF, JPG, PNG या WebP फाइल (आधार, मार्कशीट, सर्टिफिकेट) अपलोड करें।",
        "अपना नाम, तारीख और वॉटरमार्क टेक्स्ट (जैसे FOR ADMISSION PURPOSE ONLY) दर्ज करें।",
        "Apply Stamp & Watermark दबाकर अपनी सुरक्षित PDF या JPG डाउनलोड करें।",
      ],
      faqs: [
        {
          question: "क्या मेरा आधार कार्ड या मार्कशीट सर्वर पर अपलोड होता है?",
          answer:
            "नहीं, 100% प्रोसेसिंग आपके ब्राउज़र में लोकली होती है — कोई भी फाइल कहीं भेजी नहीं जाती।",
        },
        {
          question: "क्या मैं केवल वॉटरमार्क या केवल Self-Attested स्टैम्प लगा सकता हूँ?",
          answer:
            "हाँ, आप ऊपर दिए गए टॉगल बटन से दोनों को अपनी जरूरत के अनुसार ON/OFF कर सकते हैं।",
        },
      ],
    },
  },
  "internal-marks-calculator": {
    en: {
      title: "How to Calculate Minimum External Exam Marks to Pass",
      steps: [
        "Choose your university pattern preset (e.g. GTU 30 + 70) or enter custom Internal & External max marks.",
        "Enter the Internal / Mid-Sem marks you already scored.",
        "View the exact minimum External marks required to pass and the score needed for AA, AB, BB, and BC grades.",
      ],
      faqs: [
        {
          question: "Does this check both overall passing % and external minimum %?",
          answer:
            "Yes, it enforces both rules simultaneously so you never fall short on either overall marks or external theory marks.",
        },
        {
          question: "What is GTU's passing rule for 30+70 subjects?",
          answer:
            "In GTU 70-mark external + 30-mark internal subjects, students generally need at least 23/70 (33%) in external and 40/100 overall.",
        },
      ],
    },
    gu: {
      title: "પાસ થવા એક્સટર્નલ પરીક્ષામાં કેટલા માર્ક્સ જોઈએ તે કેવી રીતે ગણવું",
      steps: [
        "તમારી યુનિવર્સિટીની પેટર્ન (જેમ કે GTU 30 + 70) પસંદ કરો.",
        "તમે મેળવેલા ઇન્ટરનલ / મિડ-સેમ માર્ક્સ નાખો.",
        "તરત જ જાણો કે પાસ થવા અને AA/AB/BB ગ્રેડ માટે એક્સટર્નલમાં કેટલા માર્ક્સ લાવવા પડશે.",
      ],
      faqs: [
        {
          question: "શું આ ઓવરઓલ અને એક્સટર્નલ બંને પાસિંગ નિયમો ગણે છે?",
          answer:
            "હા, બંને નિયમો સાથે ચેક કરીને ચોક્કસ જરૂરી માર્ક્સ બતાવે છે.",
        },
        {
          question: "GTU 30+70 પેટર્નમાં પાસ થવા કેટલા માર્ક્સ જોઈએ?",
          answer:
            "સામાન્ય રીતે 70 માંથી ઓછામાં ઓછા 23 (33%) અને કુલ 100 માંથી 40 માર્ક્સ જોઈએ.",
        },
      ],
    },
    hi: {
      title: "पास होने के लिए एक्सटर्नल परीक्षा में कितने अंक चाहिए, कैसे गिनें",
      steps: [
        "अपना विश्वविद्यालय पैटर्न (जैसे GTU 30 + 70) चुनें।",
        "अपने प्राप्त इंटरनल / मिड-सेम अंक दर्ज करें।",
        "तुरंत देखें कि पास होने और AA/AB/BB ग्रेड के लिए एक्सटर्नल में कम से कम कितने अंक चाहिए।",
      ],
      faqs: [
        {
          question: "क्या यह ओवरऑल और एक्सटर्नल दोनों पासिंग नियम चेक करता है?",
          answer:
            "हाँ, यह दोनों नियमों को एक साथ लागू करके सटीक आवश्यक अंक दिखाता है।",
        },
        {
          question: "GTU 30+70 पैटर्न में पास होने का नियम क्या है?",
          answer:
            "आमतौर पर 70 में से कम से कम 23 (33%) और कुल 100 में से 40 अंक जरूरी होते हैं।",
        },
      ],
    },
  },
  "notes-scanner-pdf": {
    en: {
      title: "How to Scan Handwritten Notes into a Clean Black & White PDF",
      steps: [
        "Upload multiple photos of your notebook pages, textbook, or classroom whiteboard.",
        "Pick B&W Document for sharp black ink on white paper, or Magic Color for highlighted notes.",
        "Reorder pages if needed, click Create Clean A4 PDF, and download immediately.",
      ],
      faqs: [
        {
          question: "Are my notes uploaded to any server?",
          answer:
            "No, all contrast enhancement and PDF creation runs locally in your browser.",
        },
        {
          question: "Why use B&W Document mode instead of normal JPG to PDF?",
          answer:
            "B&W Document removes grey shadows from phone camera photos so your notes look clean and save printer ink.",
        },
      ],
    },
    gu: {
      title: "નોટબુક કે બોર્ડના ફોટાને ક્લીન B&W PDF કેવી રીતે બનાવવી",
      steps: [
        "તમારી નોટબુક કે વ્હાઇટબોર્ડના ફોટા અપલોડ કરો.",
        "B&W Document કે Magic Color ફિલ્ટર પસંદ કરો.",
        "પેજ ગોઠવી Create Clean A4 PDF દબાવી ડાઉનલોડ કરો.",
      ],
      faqs: [
        {
          question: "શું મારી નોટ્સના ફોટા સર્વર પર અપલોડ થાય છે?",
          answer:
            "ના, બધું પ્રોસેસિંગ તમારા બ્રાઉઝરમાં લોકલી થાય છે.",
        },
        {
          question: "B&W Document મોડનો શું ફાયદો છે?",
          answer:
            "તે ફોટાની કાળી છાયા દૂર કરી કાગળ સફેદ અને અક્ષરો ઘાટા બનાવે છે, જેથી પ્રિન્ટ સારી આવે.",
        },
      ],
    },
    hi: {
      title: "हैंडरिटन नोट्स को क्लीन ब्लैक एंड व्हाइट PDF में कैसे बदलें",
      steps: [
        "अपनी नोटबुक या व्हाइटबोर्ड की फोटो अपलोड करें।",
        "साफ प्रिंट के लिए B&W Document या Magic Color फिल्टर चुनें।",
        "पेज क्रम सेट करके Create Clean A4 PDF पर क्लिक करें और डाउनलोड करें।",
      ],
      faqs: [
        {
          question: "क्या मेरे नोट्स किसी सर्वर पर भेजे जाते हैं?",
          answer:
            "नहीं, सारी प्रोसेसिंग आपके ब्राउज़र में लोकली होती है।",
        },
        {
          question: "B&W Document मोड का क्या फायदा है?",
          answer:
            "यह फोटो की परछाई हटाकर पेज को सफेद और लिखावट को गहरा बनाता है, जिससे प्रिंट साफ आता है।",
        },
      ],
    },
  },
  "timetable-maker": {
    en: {
      title: "How to Make a Printable College or Study Timetable",
      steps: [
        "Enter your timetable heading and batch or exam name.",
        "Click any cell in the Monday–Saturday grid to type your subject, lab, or study block.",
        "Click Add Time Slot for extra periods, then hit Print / Save as PDF.",
      ],
      faqs: [
        {
          question: "Can I use this for UPSC / GPSC / NEET daily study plans?",
          answer:
            "Yes, replace the subjects with your daily revision slots, mock tests, and breaks, then save as PDF.",
        },
        {
          question: "Will the delete buttons show in the printed PDF?",
          answer:
            "No, all editing buttons are automatically hidden when printing or saving as PDF.",
        },
      ],
    },
    gu: {
      title: "પ્રિન્ટેબલ કોલેજ કે સ્ટડી ટાઇમટેબલ કેવી રીતે બનાવવું",
      steps: [
        "તમારા ટાઇમટેબલનું શીર્ષક અને બેચ/પરીક્ષાનું નામ લખો.",
        "સોમવાર થી શનિવારના બોક્સમાં વિષય કે સ્ટડી સ્લોટ લખો.",
        "Print / Save as PDF દબાવીને A4 PDF સેવ કરો.",
      ],
      faqs: [
        {
          question: "શું આ UPSC / GPSC સ્ટડી પ્લાન માટે વાપરી શકાય?",
          answer:
            "હા, તમે વિષયોની જગ્યાએ તમારો દૈનિક અભ્યાસ અને મોક ટેસ્ટનો સમય લખીને PDF બનાવી શકો છો.",
        },
        {
          question: "શું PDF માં ડિલીટ બટન દેખાશે?",
          answer:
            "ના, પ્રિન્ટ કરતી વખતે બધા એડિટિંગ બટન આપમેળે છુપાઈ જાય છે.",
        },
      ],
    },
    hi: {
      title: "प्रिंटेबल कॉलेज या स्टडी टाइमटेबल कैसे बनाएं",
      steps: [
        "अपने टाइमटेबल का शीर्षक और बैच या परीक्षा का नाम लिखें।",
        "सोमवार से शनिवार की ग्रिड में अपने विषय या पढ़ाई का समय भरें।",
        "Print / Save as PDF पर क्लिक करके साफ A4 PDF सेव करें।",
      ],
      faqs: [
        {
          question: "क्या इसे UPSC / GPSC / NEET स्टडी प्लान के लिए इस्तेमाल कर सकते हैं?",
          answer:
            "हाँ, विषयों की जगह अपने रोजाना रिवीजन और मॉक टेस्ट के स्लॉट भरकर PDF सेव कर सकते हैं।",
        },
        {
          question: "क्या प्रिंट में डिलीट बटन दिखाई देंगे?",
          answer:
            "नहीं, प्रिंट या PDF सेव करते समय सभी एडिटिंग बटन अपने आप छिप जाते हैं।",
        },
      ],
    },
  },
  "citation-generator": {
    en: {
      title: "How to Generate APA, MLA, and IEEE Citations",
      steps: [
        "Select your source type: Website, Book, or Research Paper / Journal.",
        "Enter Author name, Publication Year, Title, Publisher/Journal, and URL or DOI.",
        "Click Copy APA, Copy MLA, or Copy IEEE to paste directly into your project report.",
      ],
      faqs: [
        {
          question: "Which citation style is best for Engineering / GTU projects?",
          answer:
            "IEEE style is the standard for Engineering, Computer Science, and GTU B.E./M.E. project reports.",
        },
        {
          question: "Which style is used for Arts, Commerce, and Humanities?",
          answer:
            "APA and MLA are most commonly used for Arts, Commerce, Management, and Social Science assignments.",
        },
      ],
    },
    gu: {
      title: "APA, MLA અને IEEE સાઇટેશન કેવી રીતે બનાવવા",
      steps: [
        "સોર્સનો પ્રકાર પસંદ કરો: Website, Book, કે Research Paper.",
        "લેખકનું નામ, વર્ષ, શીર્ષક, પ્રકાશક અને URL/DOI ભરો.",
        "Copy બટન દબાવીને સીધું તમારા પ્રોજેક્ટ રિપોર્ટમાં પેસ્ટ કરો.",
      ],
      faqs: [
        {
          question: "એન્જિનિયરિંગ / GTU પ્રોજેક્ટ માટે કઈ સ્ટાઇલ વપરાય છે?",
          answer:
            "એન્જિનિયરિંગ અને GTU પ્રોજેક્ટ રિપોર્ટમાં મોટે ભાગે IEEE સ્ટાઇલ વપરાય છે.",
        },
        {
          question: "આર્ટ્સ અને કોમર્સ માટે કઈ સ્ટાઇલ વપરાય છે?",
          answer:
            "આર્ટ્સ, કોમર્સ અને મેનેજમેન્ટમાં APA અથવા MLA સ્ટાઇલ વપરાય છે.",
        },
      ],
    },
    hi: {
      title: "APA, MLA और IEEE साइटेशन कैसे बनाएं",
      steps: [
        "अपना सोर्स चुनें: Website, Book, या Research Paper।",
        "लेखक का नाम, वर्ष, शीर्षक, प्रकाशक और URL/DOI भरें।",
        "Copy बटन दबाकर सीधे अपनी प्रोजेक्ट रिपोर्ट में पेस्ट करें।",
      ],
      faqs: [
        {
          question: "इंजीनियरिंग / GTU प्रोजेक्ट के लिए कौन सी स्टाइल सही है?",
          answer:
            "इंजीनियरिंग और कंप्यूटर साइंस प्रोजेक्ट रिपोर्ट में मुख्य रूप से IEEE स्टाइल उपयोग होती है।",
        },
        {
          question: "आर्ट्स और कॉमर्स असाइनमेंट में कौन सी स्टाइल चलती है?",
          answer:
            "आर्ट्स, कॉमर्स और मैनेजमेंट में APA और MLA स्टाइल सबसे ज्यादा चलती है।",
        },
      ],
    },
  },
  "pdf-page-numbers": {
    en: {
      title: "How to Add Page Numbers or Rotate a PDF Online",
      steps: [
        "Upload your PDF file (project report, assignment, or scanned notes).",
        "Choose Page 1 of N or simple numbering, pick Bottom Center/Right/Top Right, and optionally skip the cover page.",
        "Optionally select 90°/180°/270° rotation, click Apply Changes to PDF, and download instantly.",
      ],
      faqs: [
        {
          question: "Can I skip numbering on my assignment cover page?",
          answer:
            "Yes, enable Skip Cover Page (Page 1) so numbering starts cleanly from your second page.",
        },
        {
          question: "Are my PDFs uploaded to any server?",
          answer:
            "No, all page numbering and rotation happens locally in your browser using pdf-lib.",
        },
      ],
    },
    gu: {
      title: "PDF માં પેજ નંબર કેવી રીતે મૂકવા અને પેજ રોટેટ કેવી રીતે કરવા",
      steps: [
        "તમારી PDF ફાઇલ (પ્રોજેક્ટ રિપોર્ટ કે સ્કેન કરેલી નોટ્સ) અપલોડ કરો.",
        "Page 1 of N કે 1, 2, 3 ફોર્મેટ પસંદ કરો અને જરૂર હોય તો Cover Page છોડો.",
        "જરૂર હોય તો 90°/180° રોટેશન પસંદ કરી PDF ડાઉનલોડ કરો.",
      ],
      faqs: [
        {
          question: "શું હું કવર પેજ પર નંબર છોડી શકું?",
          answer:
            "હા, Skip Cover Page (Page 1) ચાલુ કરવાથી બીજા પેજથી નંબરિંગ શરૂ થશે.",
        },
        {
          question: "શું મારી PDF સર્વર પર અપલોડ થાય છે?",
          answer:
            "ના, બધું કામ તમારા બ્રાઉઝરમાં લોકલી થાય છે.",
        },
      ],
    },
    hi: {
      title: "PDF में पेज नंबर कैसे जोड़ें और पेज कैसे रोटेट करें",
      steps: [
        "अपनी PDF फाइल (प्रोजेक्ट रिपोर्ट या नोट्स) अपलोड करें।",
        "Page 1 of N या 1, 2, 3 स्टाइल चुनें और चाहें तो कवर पेज छोड़ दें।",
        "जरूरत हो तो 90°/180° रोटेशन चुनें और अपडेटेड PDF डाउनलोड करें।",
      ],
      faqs: [
        {
          question: "क्या मैं कवर पेज पर नंबरिंग छोड़ सकता हूँ?",
          answer:
            "हाँ, Skip Cover Page (Page 1) ऑन करने पर दूसरे पेज से नंबर शुरू होंगे।",
        },
        {
          question: "क्या मेरी PDF फाइल सर्वर पर जाती है?",
          answer:
            "नहीं, सारी प्रोसेसिंग आपके ब्राउज़र में लोकली होती है।",
        },
      ],
    },
  },
  "education-loan-emi": {
    en: {
      title: "How to Calculate Your Education Loan EMI",
      steps: [
        "Enter your required Education Loan Amount (or tap quick presets like ₹4L, ₹7.5L, ₹15L, ₹25L).",
        "Enter the bank's annual interest rate (% p.a.) and repayment tenure in years.",
        "Instantly check your monthly EMI, total interest, and total repayment amount.",
      ],
      faqs: [
        {
          question: "Does Indian education loan interest qualify for tax deduction?",
          answer:
            "Yes, under Section 80E of the Income Tax Act, the entire interest paid on a recognized education loan is tax-deductible for up to 8 years.",
        },
        {
          question: "What is the typical tenure for student loans in India?",
          answer:
            "Most Indian banks offer 5 to 15 years of repayment tenure after the course + moratorium period.",
        },
      ],
    },
    gu: {
      title: "એજ્યુકેશન લોન EMI કેવી રીતે ગણવો",
      steps: [
        "તમારી જરૂરી લોનની રકમ નાખો (અથવા ₹4L, ₹7.5L, ₹15L પ્રીસેટ પસંદ કરો).",
        "બેંકનો વાર્ષિક વ્યાજ દર (%) અને લોનના વર્ષ નાખો.",
        "તરત જ માસિક EMI, કુલ વ્યાજ અને કુલ ચૂકવવાની રકમ જુઓ.",
      ],
      faqs: [
        {
          question: "શું એજ્યુકેશન લોનના વ્યાજ પર ટેક્સમાં છૂટ મળે છે?",
          answer:
            "હા, કલમ 80E હેઠળ એજ્યુકેશન લોનના વ્યાજ પર 8 વર્ષ સુધી ટેક્સ છૂટ મળે છે.",
        },
        {
          question: "લોન ચૂકવવાનો સમયગાળો સામાન્ય રીતે કેટલો હોય છે?",
          answer:
            "ભારતની મોટાભાગની બેંકો 5 થી 15 વર્ષનો સમયગાળો આપે છે.",
        },
      ],
    },
    hi: {
      title: "एजुकेशन लोन EMI कैसे कैलकुलेट करें",
      steps: [
        "अपनी लोन राशि दर्ज करें (या ₹4L, ₹7.5L, ₹15L प्रीसेट चुनें)।",
        "बैंक की वार्षिक ब्याज दर (%) और लोन की अवधि (वर्षों में) डालें।",
        "तुरंत मासिक EMI, कुल ब्याज और कुल भुगतान राशि देखें।",
      ],
      faqs: [
        {
          question: "क्या एजुकेशन लोन के ब्याज पर टैक्स छूट मिलती है?",
          answer:
            "हाँ, आयकर की धारा 80E के तहत 8 साल तक पूरे ब्याज पर टैक्स डिडक्शन मिलता है।",
        },
        {
          question: "भारत में स्टूडेंट लोन की अवधि कितनी होती है?",
          answer:
            "ज्यादातर बैंक कोर्स पूरा होने के बाद 5 से 15 साल तक की रिपेमेंट अवधि देते हैं।",
        },
      ],
    },
  },
  "flashcards": {
    en: {
      title: "How to Use Study Flashcards for Fast Exam Revision",
      steps: [
        "Tap the flashcard to flip between Question and Answer.",
        "Click Mark Mastered once you remember a topic well, and use Next/Prev to revise.",
        "Add your own formulas, GK facts, or viva questions below — everything stays saved in your browser.",
      ],
      faqs: [
        {
          question: "Will my flashcards stay saved if I refresh the page?",
          answer:
            "Yes, all cards and mastered progress are saved locally in your browser's localStorage.",
        },
        {
          question: "Do I need to create an account?",
          answer:
            "No, AbhyasTools requires zero login and works offline as an installed PWA.",
        },
      ],
    },
    gu: {
      title: "પરીક્ષાના રિવિઝન માટે સ્ટડી ફ્લેશકાર્ડ્સ કેવી રીતે વાપરવા",
      steps: [
        "પ્રશ્ન અને જવાબ જોવા માટે કાર્ડ પર ક્લિક કરો.",
        "યાદ રહી ગયેલા ટોપિક માટે Mark Mastered દબાવો.",
        "નીચે તમારા પોતાના પ્રશ્નો અને સૂત્રો ઉમેરો — તે બ્રાઉઝરમાં સેવ રહેશે.",
      ],
      faqs: [
        {
          question: "શું પેજ રિફ્રેશ કરવાથી મારા કાર્ડ્સ જતા રહેશે?",
          answer:
            "ના, તમારા બધા ફ્લેશકાર્ડ્સ બ્રાઉઝરના localStorage માં સેવ રહે છે.",
        },
        {
          question: "શું લોગિન કરવાની જરૂર છે?",
          answer:
            "ના, કોઈ લોગિન વગર બિલકુલ ફ્રી અને ઓફલાઇન પણ ચાલે છે.",
        },
      ],
    },
    hi: {
      title: "तेज रिवीजन के लिए स्टडी फ्लैशकार्ड्स का उपयोग कैसे करें",
      steps: [
        "सवाल और जवाब देखने के लिए कार्ड पर क्लिक करें।",
        "जो टॉपिक याद हो जाए उस पर Mark Mastered दबाएं।",
        "नीचे अपने खुद के प्रश्न या फॉर्मूले जोड़ें — सब ब्राउज़र में सेव रहेगा।",
      ],
      faqs: [
        {
          question: "क्या पेज रिफ्रेश करने पर मेरे कार्ड्स हट जाएंगे?",
          answer:
            "नहीं, सभी कार्ड्स आपके ब्राउज़र के localStorage में सुरक्षित सेव रहते हैं।",
        },
        {
          question: "क्या इसमें लॉगिन करना पड़ता है?",
          answer:
            "नहीं, बिना किसी लॉगिन के यह पूरी तरह फ्री है।",
        },
      ],
    },
  },
  "hostel-budget": {
    en: {
      title: "How to Manage Your Hostel / PG Monthly Student Budget",
      steps: [
        "Enter your Monthly Allowance (pocket money) and Days Left in the month.",
        "Log your Mess, PG Rent, Books/Xerox, and Travel expenses as you spend.",
        "Check your Remaining Balance and Safe Daily Spend limit instantly.",
      ],
      faqs: [
        {
          question: "Is my expense data stored on any server?",
          answer:
            "No, all expenses and budget numbers are saved locally inside your own browser's localStorage.",
        },
        {
          question: "How is Safe Daily Spend calculated?",
          answer:
            "It divides your Remaining Balance by the Days Left in the month so you never run out of money before month-end.",
        },
      ],
    },
    gu: {
      title: "હોસ્ટેલ / PG નો મહિનાનો ખર્ચ કેવી રીતે મેનેજ કરવો",
      steps: [
        "તમારી મહિનાની પોકેટ મની અને મહિનાના બાકી દિવસો નાખો.",
        "મેસ, ભાડું, બુક્સ/ઝેરોક્ષ અને મુસાફરીનો ખર્ચ ઉમેરતા રહો.",
        "તરત જ બાકી બેલેન્સ અને રોજની ખર્ચ મર્યાદા (Safe Daily Spend) જુઓ.",
      ],
      faqs: [
        {
          question: "શું મારો ખર્ચનો ડેટા કોઈ સર્વર પર જાય છે?",
          answer:
            "ના, તમારો બધો ડેટા તમારા જ બ્રાઉઝરમાં લોકલી સેવ રહે છે.",
        },
        {
          question: "Safe Daily Spend કેવી રીતે ગણાય છે?",
          answer:
            "બાકી રહેલા પૈસાને મહિનાના બાકી દિવસો વડે ભાગીને રોજની મર્યાદા બતાવે છે.",
        },
      ],
    },
    hi: {
      title: "हॉस्टल / PG का मासिक छात्र बजट कैसे संभालें",
      steps: [
        "अपना मासिक पॉकेट मनी और महीने के बचे हुए दिन दर्ज करें।",
        "मेस, किराया, किताबें/जेरॉक्स और यात्रा का खर्च जोड़ते जाएं।",
        "तुरंत बचा हुआ बैलेंस और रोजाना खर्च की सेफ लिमिट देखें।",
      ],
      faqs: [
        {
          question: "क्या मेरा खर्च डेटा किसी सर्वर पर जाता है?",
          answer:
            "नहीं, आपका सारा डेटा आपके ब्राउज़र के localStorage में लोकली सेव रहता है।",
        },
        {
          question: "Safe Daily Spend कैसे निकलता है?",
          answer:
            "बचे हुए बैलेंस को महीने के बचे दिनों से भाग देकर रोजाना की सुरक्षित खर्च सीमा दिखाई जाती है।",
        },
      ],
    },
  },
  "omr-grader": {
    en: {
      title: "How to Use the Online MCQ OMR Sheet Checker",
      steps: [
        "Select your exam marking scheme (NEET +4/-1, SSC +2/-0.5, GPSC +1/-0.25) and set total questions.",
        "Tap A/B/C/D circles for your marked answers and select the official Answer Key on the right.",
        "Instantly view your Final Score, Correct/Wrong count, and Accuracy %.",
      ],
      faqs: [
        {
          question: "Does it support negative marking?",
          answer:
            "Yes, you can choose presets or enter any custom positive and negative marking values.",
        },
        {
          question: "Can I unmark a bubble if I clicked by mistake?",
          answer:
            "Yes, simply tap the selected A/B/C/D circle again to clear your response.",
        },
      ],
    },
    gu: {
      title: "ઓનલાઈન MCQ OMR શીટ ચેકર કેવી રીતે વાપરવું",
      steps: [
        "તમારી પરીક્ષાની માર્કિંગ સ્કીમ (NEET +4/-1, SSC +2/-0.5, GPSC +1/-0.25) પસંદ કરો.",
        "તમારા જવાબ માટે A/B/C/D ગોળ દબાવો અને જમણી બાજુ Answer Key પસંદ કરો.",
        "તરત જ ફાઇનલ સ્કોર, સાચા/ખોટા જવાબ અને ચોકસાઈ (Accuracy %) જુઓ.",
      ],
      faqs: [
        {
          question: "શું તેમાં નેગેટિવ માર્કિંગ ગણાય છે?",
          answer:
            "હા, પ્રીસેટ્સ ઉપરાંત તમે કોઈ પણ કસ્ટમ પ્લસ/માઇનસ માર્ક્સ નાખી શકો છો.",
        },
        {
          question: "ભૂલથી ક્લિક થયેલ બબલ કેવી રીતે હટાવવું?",
          answer:
            "ફરીથી તે જ A/B/C/D બટન પર ક્લિક કરવાથી જવાબ ક્લિયર થઈ જશે.",
        },
      ],
    },
    hi: {
      title: "ऑनलाइन MCQ OMR शीट चेकर का उपयोग कैसे करें",
      steps: [
        "अपनी परीक्षा की मार्किंग स्कीम (NEET +4/-1, SSC +2/-0.5, GPSC +1/-0.25) चुनें।",
        "अपने उत्तर के लिए A/B/C/D चुनें और दाईं ओर आधिकारिक Answer Key भरें।",
        "तुरंत फाइनल स्कोर, सही/गलत संख्या और सटीकता (Accuracy %) देखें।",
      ],
      faqs: [
        {
          question: "क्या इसमें नेगेटिव मार्किंग शामिल है?",
          answer:
            "हाँ, प्रीसेट के अलावा आप कोई भी कस्टम पॉजिटिव और नेगेटिव अंक दर्ज कर सकते हैं।",
        },
        {
          question: "गलती से चुना गया विकल्प कैसे हटाएं?",
          answer:
            "उसी A/B/C/D गोले पर दोबारा टैप करने से जवाब हट जाता है।",
        },
      ],
    },
  },
  "merit-calculator": {
    en: {
      title: "How to Calculate Combined Board + Entrance Merit Score",
      steps: [
        "Enter your 12th Board theory marks (e.g. PCM/PCB out of 300) and total marks.",
        "Enter your Entrance Exam score (e.g. GUJCET out of 120) and total marks.",
        "Pick the weightage ratio (50% : 50% or 60% : 40%) to view your combined merit score.",
      ],
      faqs: [
        {
          question: "What weightage does ACPC Gujarat use for GUJCET + Board?",
          answer:
            "ACPC commonly uses a 50% Board Theory + 50% GUJCET percentile/marks weightage formula (check the latest official brochure for your year).",
        },
        {
          question: "Can I use this for other state CET exams?",
          answer:
            "Yes, you can enter any Board total and Entrance total with 50:50, 60:40, or 40:60 weightage.",
        },
      ],
    },
    gu: {
      title: "બોર્ડ + એન્ટ્રન્સ મેરિટ સ્કોર કેવી રીતે ગણવો",
      steps: [
        "ધોરણ 12 બોર્ડના થિયરી માર્ક્સ અને કુલ માર્ક્સ નાખો.",
        "GUJCET કે અન્ય એન્ટ્રન્સ પરીક્ષાના માર્ક્સ નાખો.",
        "50%:50% કે 60%:40% વેઇટેજ પસંદ કરી કુલ મેરિટ સ્કોર જુઓ.",
      ],
      faqs: [
        {
          question: "શું આ ACPC ગુજરાત મેરિટ માટે ઉપયોગી છે?",
          answer:
            "હા, બોર્ડ અને GUJCET ના 50-50% વેઇટેજ મુજબ અંદાજિત મેરિટ સ્કોર ગણી શકાય છે.",
        },
        {
          question: "શું અન્ય રાજ્યની CET પરીક્ષા માટે પણ ચાલે?",
          answer:
            "હા, કોઈ પણ બોર્ડ અને એન્ટ્રન્સ કુલ માર્ક્સ નાખીને ગણતરી કરી શકાય છે.",
        },
      ],
    },
    hi: {
      title: "बोर्ड + एंट्रेंस मेरिट स्कोर कैसे निकालें",
      steps: [
        "12वीं बोर्ड के थ्योरी अंक और कुल अंक दर्ज करें।",
        "GUJCET या अन्य एंट्रेंस परीक्षा के अंक डालें।",
        "50%:50% या 60%:40% वेटेज चुनकर अपना संयुक्त मेरिट स्कोर देखें।",
      ],
      faqs: [
        {
          question: "क्या यह ACPC गुजरात मेरिट के लिए उपयोगी है?",
          answer:
            "हाँ, बोर्ड और GUJCET के 50-50% वेटेज से अनुमानित मेरिट स्कोर निकाला जा सकता है।",
        },
        {
          question: "क्या अन्य राज्य की CET परीक्षाओं के लिए भी काम करता है?",
          answer:
            "हाँ, किसी भी बोर्ड और एंट्रेंस के कुल अंकों के साथ इसका उपयोग किया जा सकता है।",
        },
      ],
    },
  },
  "pdf-to-text": {
    en: {
      title: "How to Extract and Copy Text from a PDF",
      steps: [
        "Upload any text-based PDF (syllabus, lecture notes, e-book, or assignment).",
        "Wait 1–2 seconds while your browser extracts text from every page locally.",
        "Click Copy All Text or Download .TXT to save your notes.",
      ],
      faqs: [
        {
          question: "Does this work on scanned image PDFs?",
          answer:
            "This tool extracts selectable text layers from digital PDFs. If a PDF is purely a camera photo without text, it will appear blank.",
        },
        {
          question: "Are my PDF files uploaded anywhere?",
          answer:
            "No, extraction runs 100% inside your own browser with zero server uploads.",
        },
      ],
    },
    gu: {
      title: "PDF માંથી ટેક્સ્ટ કેવી રીતે કાઢવો અને કોપી કરવો",
      steps: [
        "તમારી PDF ફાઇલ (સિલેબસ, નોટ્સ, ઈ-બુક) અપલોડ કરો.",
        "તમારું બ્રાઉઝર લોકલી બધા પેજનો ટેક્સ્ટ કાઢી આપશે.",
        "Copy All Text અથવા Download .TXT દબાવીને સેવ કરો.",
      ],
      faqs: [
        {
          question: "શું મારી PDF સર્વર પર અપલોડ થાય છે?",
          answer:
            "ના, 100% ટેક્સ્ટ એક્સટ્રેક્શન તમારા બ્રાઉઝરમાં જ થાય છે.",
        },
        {
          question: "જો PDF માત્ર ફોટાથી બનેલી હોય તો?",
          answer:
            "આ ટૂલ ડિજિટલ PDF માંથી સિલેક્ટેબલ ટેક્સ્ટ કાઢે છે.",
        },
      ],
    },
    hi: {
      title: "PDF से टेक्स्ट कैसे निकालें और कॉपी करें",
      steps: [
        "अपनी PDF फाइल (सिलेबस, नोट्स, ई-बुक) अपलोड करें।",
        "आपका ब्राउज़र लोकली सभी पेज से टेक्स्ट निकाल लेगा।",
        "Copy All Text या Download .TXT पर क्लिक करके सेव करें।",
      ],
      faqs: [
        {
          question: "क्या मेरी PDF फाइल सर्वर पर जाती है?",
          answer:
            "नहीं, सारा काम आपके ब्राउज़र में ही लोकली होता है।",
        },
        {
          question: "अगर PDF केवल कैमरा फोटो से बनी हो तो?",
          answer:
            "यह टूल डिजिटल PDF से सेलेक्टेबल टेक्स्ट लेयर निकालता है।",
        },
      ],
    },
  },
  "unit-converter": {
    en: {
      title: "How to Use the Science & Engineering Unit Converter",
      steps: [
        "Select a measurement category (Length, Mass, Temperature, Data, Area, or Speed).",
        "Enter your value and choose the From and To units.",
        "View the instant converted value or tap Swap to reverse units.",
      ],
      faqs: [
        {
          question: "Does Data converter use 1024 binary units?",
          answer:
            "Yes, 1 KB = 1024 Bytes, 1 MB = 1024 KB, and 1 GB = 1024 MB.",
        },
        {
          question: "Can I convert Celsius to Kelvin for Physics problems?",
          answer:
            "Yes, select the Temperature tab to convert accurately between °C, °F, and Kelvin.",
        },
      ],
    },
    gu: {
      title: "સાયન્સ અને એન્જિનિયરિંગ યુનિટ કન્વર્ટર કેવી રીતે વાપરવું",
      steps: [
        "કેટેગરી પસંદ કરો (Length, Mass, Temperature, Data, Area, Speed).",
        "વેલ્યુ નાખો અને From / To યુનિટ પસંદ કરો.",
        "તરત જ જવાબ જુઓ અથવા Swap દબાવીને યુનિટ ઉલટાવો.",
      ],
      faqs: [
        {
          question: "શું Data કન્વર્ટરમાં 1 KB = 1024 Bytes ગણાય છે?",
          answer:
            "હા, 1 KB = 1024 B, 1 MB = 1024 KB, અને 1 GB = 1024 MB મુજબ ગણતરી થાય છે.",
        },
        {
          question: "શું ફિઝિક્સ માટે Celsius થી Kelvin કન્વર્ટ થાય?",
          answer:
            "હા, Temperature ટેબમાં °C, °F અને Kelvin વચ્ચે ચોક્કસ કન્વર્ઝન થાય છે.",
        },
      ],
    },
    hi: {
      title: "साइंस और इंजीनियरिंग यूनिट कन्वर्टर का उपयोग कैसे करें",
      steps: [
        "कैटेगरी चुनें (Length, Mass, Temperature, Data, Area, Speed)।",
        "अपनी संख्या दर्ज करें और From व To यूनिट चुनें।",
        "तुरंत परिणाम देखें या Swap दबाकर यूनिट बदलें।",
      ],
      faqs: [
        {
          question: "क्या Data कन्वर्टर 1024 बाइनरी यूनिट का उपयोग करता है?",
          answer:
            "हाँ, 1 KB = 1024 Bytes, 1 MB = 1024 KB और 1 GB = 1024 MB के हिसाब से गणना होती है।",
        },
        {
          question: "क्या फिजिक्स के लिए Celsius को Kelvin में बदल सकते हैं?",
          answer:
            "हाँ, Temperature टैब चुनकर °C, °F और Kelvin में सटीक रूपांतरण करें।",
        },
      ],
    },
  },
  "base-converter": {
    en: {
      title: "How to Convert Binary, Decimal, Octal, and Hexadecimal",
      steps: [
        "Type your number into any box (Decimal, Binary, Octal, or Hexadecimal).",
        "All other three bases update live as you type.",
        "Click the Copy button next to any base to copy the converted value.",
      ],
      faqs: [
        {
          question: "Which digits are valid in Hexadecimal (Base 16)?",
          answer:
            "Hexadecimal uses digits 0–9 and letters A–F (representing 10 to 15).",
        },
        {
          question: "Can I type directly in Binary to get Hex?",
          answer:
            "Yes, type 0s and 1s into the Binary field and Decimal, Octal, and Hexadecimal will update automatically.",
        },
      ],
    },
    gu: {
      title: "બાઇનરી, ડેસિમલ, ઓક્ટલ અને હેક્ઝાડેસિમલ કેવી રીતે કન્વર્ટ કરવું",
      steps: [
        "કોઈ પણ બોક્સમાં (Decimal, Binary, Octal, કે Hex) નંબર લખો.",
        "બાકીના ત્રણેય બેઝ તરત જ અપડેટ થઈ જશે.",
        "Copy બટન દબાવીને જવાબ કોપી કરો.",
      ],
      faqs: [
        {
          question: "Hexadecimal (Base 16) માં કયા અક્ષરો ચાલે?",
          answer:
            "0–9 અંકો અને A–F અક્ષરો (10 થી 15 માટે) વપરાય છે.",
        },
        {
          question: "શું સીધું Binary માંથી Hex મળી શકે?",
          answer:
            "હા, Binary બોક્સમાં 0 અને 1 લખતા જ Hex, Octal અને Decimal મળી જશે.",
        },
      ],
    },
    hi: {
      title: "बाइनरी, डेसिमल, ऑक्टल और हेक्साडेसिमल कैसे बदलें",
      steps: [
        "किसी भी बॉक्स (Decimal, Binary, Octal, या Hex) में संख्या दर्ज करें।",
        "बाकी तीनों बेस टाइप करते ही अपने आप अपडेट हो जाएंगे।",
        "किसी भी परिणाम को कॉपी करने के लिए Copy बटन दबाएं।",
      ],
      faqs: [
        {
          question: "Hexadecimal (Base 16) में कौन से अंक मान्य हैं?",
          answer:
            "इसमें 0–9 अंक और A–F अक्षर (10 से 15 के लिए) उपयोग होते हैं।",
        },
        {
          question: "क्या सीधे Binary से Hex मिल सकता है?",
          answer:
            "हाँ, Binary बॉक्स में 0 और 1 टाइप करते ही Hex, Octal और Decimal तुरंत दिख जाएंगे।",
        },
      ],
    },
  },
  "number-to-words": {
    en: {
      title: "How to Convert Numbers to Words for Fee Challan or Cheque",
      steps: [
        "Enter the numeric amount (e.g. 45680 or 125000).",
        "View both Indian (Lakhs/Crores) and International (Million/Billion) formats instantly.",
        "Click Copy next to the Rupees format to paste or write cleanly on your form.",
      ],
      faqs: [
        {
          question: "Which format is used on Indian bank cheques and college challans?",
          answer:
            "Indian bank slips and college fee challans use the Indian Rupees format with Lakhs and Crores.",
        },
        {
          question: "What is the maximum number supported?",
          answer:
            "It converts up to 99,99,99,999 in Indian format and up to 999 Billion in International format.",
        },
      ],
    },
    gu: {
      title: "ફી ચલણ કે ચેક માટે નંબરને શબ્દોમાં કેવી રીતે બદલવા",
      steps: [
        "તમારી રકમ આંકડામાં નાખો (જેમ કે 45680).",
        "તરત જ ભારતીય (લાખ/કરોડ) અને ઇન્ટરનેશનલ ફોર્મેટમાં શબ્દો જુઓ.",
        "Copy બટન દબાવીને ચેક કે ચલણ ફોર્મમાં લખો.",
      ],
      faqs: [
        {
          question: "ભારતીય બેંક ચેક અને કોલેજ ચલણમાં કયું ફોર્મેટ ચાલે છે?",
          answer:
            "લાખ અને કરોડવાળું Indian Rupees ફોર્મેટ વપરાય છે.",
        },
        {
          question: "વધુમાં વધુ કેટલી રકમ કન્વર્ટ થાય?",
          answer:
            "ભારતીય ફોર્મેટમાં 99,99,99,999 સુધી કન્વર્ટ કરી શકાય છે.",
        },
      ],
    },
    hi: {
      title: "फीस चालान या चेक के लिए संख्या को शब्दों में कैसे बदलें",
      steps: [
        "अपनी राशि अंकों में दर्ज करें (जैसे 45680)।",
        "भारतीय (लाख/करोड़) और अंतर्राष्ट्रीय दोनों प्रारूप तुरंत देखें।",
        "Copy बटन दबाकर आसानी से अपने फॉर्म या चेक पर लिखें।",
      ],
      faqs: [
        {
          question: "भारतीय बैंक चेक और कॉलेज चालान में कौन सा फॉर्मेट चलता है?",
          answer:
            "इनमें लाख और करोड़ वाला Indian Rupees फॉर्मेट उपयोग होता है।",
        },
        {
          question: "अधिकतम कितनी संख्या बदली जा सकती है?",
          answer:
            "भारतीय फॉर्मेट में 99,99,99,999 तक की संख्या बदली जा सकती है।",
        },
      ],
    },
  },
  "text-formatter": {
    en: {
      title: "How to Clean Copied PDF Text & Format Case",
      steps: [
        "Paste text copied from a PDF, website, or notes into the editor.",
        "Click Clean PDF Line Breaks to join broken lines into smooth paragraphs.",
        "Apply Title Case, Sentence case, UPPERCASE, or lowercase, then click Copy Text.",
      ],
      faqs: [
        {
          question: "Why does text copied from PDF have broken lines?",
          answer:
            "PDF files store lines at fixed coordinates, so copying adds a newline at the end of every visual line. Clean PDF Line Breaks fixes this in 1 click.",
        },
        {
          question: "Is my assignment text uploaded anywhere?",
          answer:
            "No, all formatting runs locally inside your browser.",
        },
      ],
    },
    gu: {
      title: "PDF માંથી કોપી કરેલો ટેક્સ્ટ ક્લીન અને ફોર્મેટ કેવી રીતે કરવો",
      steps: [
        "PDF કે વેબસાઇટ પરથી કોપી કરેલો ટેક્સ્ટ પેસ્ટ કરો.",
        "તૂટેલી લાઇનો જોડવા Clean PDF Line Breaks દબાવો.",
        "Title Case કે Sentence case લગાવી Copy Text દબાવો.",
      ],
      faqs: [
        {
          question: "PDF માંથી કોપી કરવાથી લાઇનો કેમ તૂટી જાય છે?",
          answer:
            "PDF માં દરેક લાઇન અલગ હોય છે, જે Clean PDF Line Breaks વડે 1 ક્લિકમાં સીધી થઈ જાય છે.",
        },
        {
          question: "શું મારો ટેક્સ્ટ સર્વર પર જાય છે?",
          answer:
            "ના, બધું ફોર્મેટિંગ તમારા બ્રાઉઝરમાં લોકલી થાય છે.",
        },
      ],
    },
    hi: {
      title: "PDF से कॉपी किए गए टेक्स्ट को साफ और फॉर्मेट कैसे करें",
      steps: [
        "PDF या वेबसाइट से कॉपी किया गया टेक्स्ट बॉक्स में पेस्ट करें।",
        "टूटी हुई लाइनों को जोड़ने के लिए Clean PDF Line Breaks दबाएं।",
        "Title Case या Sentence case चुनकर Copy Text पर क्लिक करें।",
      ],
      faqs: [
        {
          question: "PDF से कॉपी करने पर लाइनें क्यों टूट जाती हैं?",
          answer:
            "PDF हर लाइन को अलग कोऑर्डिनेट पर रखता है, जिसे Clean PDF Line Breaks 1 क्लिक में ठीक कर देता है।",
        },
        {
          question: "क्या मेरा टेक्स्ट कहीं अपलोड होता है?",
          answer:
            "नहीं, सारी प्रोसेसिंग आपके ब्राउज़र में लोकली होती है।",
        },
      ],
    },
  },
  "equation-solver": {
    en: {
      title: "How to Solve Quadratic & Linear Equations Online",
      steps: [
        "Choose Quadratic (ax² + bx + c = 0) or Linear System (x, y).",
        "Enter the coefficients a, b, c (or a₁, b₁, c₁ and a₂, b₂, c₂).",
        "View the Discriminant, nature of roots, and exact solution immediately.",
      ],
      faqs: [
        {
          question: "Does it solve complex (imaginary) roots too?",
          answer:
            "Yes, when Discriminant D < 0, it displays both complex roots in a + bi and a - bi form.",
        },
        {
          question: "How are 2-variable linear equations solved?",
          answer:
            "It uses Cramer's Rule determinants (Δ, Δx, Δy) to find exact x and y values.",
        },
      ],
    },
    gu: {
      title: "ક્વાડ્રેટિક અને લીનિયર સમીકરણ ઓનલાઇન કેવી રીતે ઉકેલવા",
      steps: [
        "Quadratic (ax² + bx + c = 0) અથવા Linear System (x, y) પસંદ કરો.",
        "a, b, c ની કિંમતો નાખો.",
        "તરત જ Discriminant (D) અને બંને મૂળ (Roots) જુઓ.",
      ],
      faqs: [
        {
          question: "શું તે કોમ્પ્લેક્સ (કાલ્પનિક) મૂળ પણ શોધે છે?",
          answer:
            "હા, જ્યારે D < 0 હોય ત્યારે a + bi અને a - bi સ્વરૂપમાં જવાબ આપે છે.",
        },
        {
          question: "2-ચલ સમીકરણો કેવી રીતે ઉકેલાય છે?",
          answer:
            "Cramer's Rule વડે ચોક્કસ x અને y ની કિંમત ગણાય છે.",
        },
      ],
    },
    hi: {
      title: "क्वाड्रेटिक और लीनियर समीकरण ऑनलाइन कैसे हल करें",
      steps: [
        "Quadratic (ax² + bx + c = 0) या Linear System (x, y) चुनें।",
        "गुणांक a, b, c के मान दर्ज करें।",
        "तुरंत Discriminant (D) और सटीक मूल (Roots) देखें।",
      ],
      faqs: [
        {
          question: "क्या यह काल्पनिक (Complex) मूल भी निकालता है?",
          answer:
            "हाँ, जब D < 0 होता है तो यह a + bi और a - bi के रूप में दोनों मूल दिखाता है।",
        },
        {
          question: "2-चर रैखिक समीकरण कैसे हल होते हैं?",
          answer:
            "यह Cramer's Rule की मदद से सटीक x और y का मान निकालता है।",
        },
      ],
    },
  },
  "resume-builder": {
    en: {
      title: "How to Build an ATS-Friendly Fresher Resume PDF",
      steps: [
        "Fill in your contact details, Education, Technical Skills, and Projects on the left.",
        "Preview your single-column ATS-friendly resume live on the right.",
        "Click Print / Save as PDF to export a clean, text-selectable PDF for campus placements.",
      ],
      faqs: [
        {
          question: "Why is a single-column resume better for ATS?",
          answer:
            "Applicant Tracking Systems (ATS) parse single-column text resumes accurately without scrambling skills or dates.",
        },
        {
          question: "Is my resume data saved on any server?",
          answer:
            "No, everything runs locally in your browser.",
        },
      ],
    },
    gu: {
      title: "ATS-ફ્રેન્ડલી ફ્રેશર રિઝ્યુમ PDF કેવી રીતે બનાવવું",
      steps: [
        "ડાબી બાજુ તમારું નામ, શિક્ષણ, ટેક્નિકલ સ્કિલ્સ અને પ્રોજેક્ટ્સ ભરો.",
        "જમણી બાજુ સિંગલ-કોલમ ATS રિઝ્યુમનું લાઇવ પ્રિવ્યુ જુઓ.",
        "Print / Save as PDF દબાવીને સ્વચ્છ PDF સેવ કરો.",
      ],
      faqs: [
        {
          question: "ATS માટે સિંગલ-કોલમ રિઝ્યુમ કેમ સારું ગણાય?",
          answer:
            "કંપનીઓના ATS સોફ્ટવેર સિંગલ-કોલમ ટેક્સ્ટ રિઝ્યુમને ભૂલ વગર વાંચી શકે છે.",
        },
        {
          question: "શું મારી વિગતો સર્વર પર સેવ થાય છે?",
          answer:
            "ના, બધું જ તમારા બ્રાઉઝરમાં લોકલી બને છે.",
        },
      ],
    },
    hi: {
      title: "ATS-फ्रेंडली फ्रेशर रिज्यूमे PDF कैसे बनाएं",
      steps: [
        "बाईं ओर अपना नाम, शिक्षा, टेक्निकल स्किल्स और प्रोजेक्ट्स भरें।",
        "दाईं ओर सिंगल-कॉलम ATS रिज्यूमे का लाइव प्रीव्यू देखें।",
        "Print / Save as PDF दबाकर साफ PDF डाउनलोड करें।",
      ],
      faqs: [
        {
          question: "ATS के लिए सिंगल-कॉलम रिज्यूमे क्यों बेहतर होता है?",
          answer:
            "कंपनियों के ATS सॉफ्टवेयर सिंगल-कॉलम टेक्स्ट को बिना किसी गड़बड़ी के पढ़ लेते हैं।",
        },
        {
          question: "क्या मेरा डेटा किसी सर्वर पर सेव होता है?",
          answer:
            "नहीं, सब कुछ आपके ब्राउज़र में लोकली बनता है।",
        },
      ],
    },
  },
  "subject-sgpa-calculator": {
    en: {
      title: "How to Calculate Semester SGPA / SPI from Subjects",
      steps: [
        "Enter your Subject names and Credits for the current semester.",
        "Select the letter grade (AA/AB/BB or O/A+/A) for each subject.",
        "View your exact credit-weighted SGPA / SPI immediately.",
      ],
      faqs: [
        {
          question: "What is the formula for SGPA / SPI?",
          answer:
            "SGPA = Sum of (Subject Credits × Grade Points) divided by Total Semester Credits.",
        },
        {
          question: "Can I use this for both GTU and UGC 10-point grading?",
          answer:
            "Yes, both GTU (AA=10, AB=9, BB=8...) and UGC (O=10, A+=9, A=8...) use the exact same 10-point scale.",
        },
      ],
    },
    gu: {
      title: "વિષયોના ગ્રેડ પરથી સેમેસ્ટર SGPA / SPI કેવી રીતે ગણવો",
      steps: [
        "ચાલુ સેમેસ્ટરના દરેક વિષયનું નામ અને ક્રેડિટ નાખો.",
        "દરેક વિષયનો ગ્રેડ (AA/AB/BB અથવા O/A+/A) પસંદ કરો.",
        "તરત જ તમારો ચોક્કસ SGPA / SPI જુઓ.",
      ],
      faqs: [
        {
          question: "SGPA / SPI ગણવાનો ફોર્મ્યુલા શું છે?",
          answer:
            "દરેક વિષયના (Credits × Grade Points) નો સરવાળો ભાગ્યા કુલ ક્રેડિટ્સ.",
        },
        {
          question: "શું આ GTU અને UGC બંને માટે ચાલે?",
          answer:
            "હા, બંનેમાં 10-પોઇન્ટ ગ્રેડિંગ સ્કેલ સરખો જ છે.",
        },
      ],
    },
    hi: {
      title: "विषयों के ग्रेड से सेमेस्टर SGPA / SPI कैसे निकालें",
      steps: [
        "अपने वर्तमान सेमेस्टर के विषयों के नाम और क्रेडिट दर्ज करें।",
        "हर विषय का ग्रेड (AA/AB/BB या O/A+/A) चुनें।",
        "तुरंत अपना सटीक सेमेस्टर SGPA / SPI देखें।",
      ],
      faqs: [
        {
          question: "SGPA / SPI का सूत्र क्या है?",
          answer:
            "सभी विषयों के (क्रेडिट × ग्रेड पॉइंट) का योग / कुल क्रेडिट।",
        },
        {
          question: "क्या यह GTU और UGC दोनों के लिए काम करता है?",
          answer:
            "हाँ, दोनों में 10-पॉइंट ग्रेडिंग स्केल समान है।",
        },
      ],
    },
  },
  "study-planner": {
    en: {
      title: "How to Track Exam Syllabus & Revision Progress",
      steps: [
        "Add each Subject and Chapter or Unit from your exam syllabus.",
        "Tap the status button to mark chapters as Revised or Mastered.",
        "Monitor your overall readiness progress bar — all data stays saved in your browser.",
      ],
      faqs: [
        {
          question: "Will my syllabus list disappear if I close the browser?",
          answer:
            "No, your chapters and revision status are stored locally in your browser's localStorage.",
        },
        {
          question: "Can I use this for GPSC, UPSC, Board, or College exams?",
          answer:
            "Yes, you can add any subject and chapter names for any competitive or university exam.",
        },
      ],
    },
    gu: {
      title: "પરીક્ષા સિલેબસ અને રિવિઝન પ્રગતિ કેવી રીતે ટ્રેક કરવી",
      steps: [
        "તમારી પરીક્ષાના દરેક વિષય અને ચેપ્ટરનું નામ ઉમેરો.",
        "Pending, Revised, કે Mastered બદલવા સ્ટેટસ બટન પર ક્લિક કરો.",
        "ઉપર પ્રોગ્રેસ બારમાં તમારી તૈયારીની ટકાવારી જુઓ.",
      ],
      faqs: [
        {
          question: "શું બ્રાઉઝર બંધ કરવાથી લિસ્ટ જતું રહેશે?",
          answer:
            "ના, તમારો ડેટા બ્રાઉઝરના localStorage માં સેવ રહે છે.",
        },
        {
          question: "શું GPSC, UPSC કે બોર્ડ માટે વાપરી શકાય?",
          answer:
            "હા, કોઈ પણ પરીક્ષાના વિષયો અને પ્રકરણો ઉમેરી શકાય છે.",
        },
      ],
    },
    hi: {
      title: "परीक्षा सिलेबस और रिवीजन प्रगति कैसे ट्रैक करें",
      steps: [
        "अपनी परीक्षा के हर विषय और अध्याय का नाम जोड़ें।",
        "Pending, Revised या Mastered बदलने के लिए स्टेटस बटन दबाएं।",
        "प्रोग्रेस बार में अपनी कुल तैयारी का प्रतिशत देखें।",
      ],
      faqs: [
        {
          question: "क्या ब्राउज़र बंद करने पर मेरी लिस्ट हट जाएगी?",
          answer:
            "नहीं, आपका सारा डेटा ब्राउज़र के localStorage में सुरक्षित रहता है।",
        },
        {
          question: "क्या इसे GPSC, UPSC या बोर्ड परीक्षा के लिए उपयोग कर सकते हैं?",
          answer:
            "हाँ, किसी भी परीक्षा के विषय और चैप्टर इसमें जोड़े जा सकते हैं।",
        },
      ],
    },
  },
  "mock-stopwatch": {
    en: {
      title: "How to Use the Mock Test Lap Stopwatch",
      steps: [
        "Click Start when you begin solving your practice questions or mock test section.",
        "Tap Lap (Next Q) after finishing each question to record exact seconds spent.",
        "Review your Average Time per Question to improve your exam speed.",
      ],
      faqs: [
        {
          question: "How is this different from the Study Timer?",
          answer:
            "Study Timer is a 25/50-minute Pomodoro countdown, while Mock Stopwatch counts up with per-question Lap splits and average speed.",
        },
        {
          question: "Does it work offline?",
          answer:
            "Yes, it runs 100% in your browser with zero internet required once loaded.",
        },
      ],
    },
    gu: {
      title: "મોક ટેસ્ટ લેપ સ્ટોપવોચ કેવી રીતે વાપરવી",
      steps: [
        "પ્રશ્નો સોલ્વ કરવાનું શરૂ કરતી વખતે Start દબાવો.",
        "દરેક પ્રશ્ન પૂરો થાય એટલે Lap (Next Q) દબાવો.",
        "દરેક પ્રશ્નની સેકન્ડ અને એવરેજ સ્પીડ તપાસો.",
      ],
      faqs: [
        {
          question: "આ સ્ટડી ટાઇમરથી કેવી રીતે અલગ છે?",
          answer:
            "સ્ટડી ટાઇમર 25/50 મિનિટનું કાઉન્ટડાઉન છે, જ્યારે મોક સ્ટોપવોચ દરેક પ્રશ્નનો અલગ લેપ ટાઇમ માપે છે.",
        },
        {
          question: "શું તે ઓફલાઇન ચાલે છે?",
          answer:
            "હા, એકવાર લોડ થયા પછી ઇન્ટરનેટ વગર પણ ચાલે છે.",
        },
      ],
    },
    hi: {
      title: "मॉक टेस्ट लैप स्टॉपवॉच का उपयोग कैसे करें",
      steps: [
        "प्रश्नों को हल करना शुरू करते समय Start दबाएं।",
        "हर प्रश्न पूरा होने पर Lap (Next Q) पर क्लिक करें।",
        "प्रत्येक प्रश्न का समय और औसत स्पीड देखें।",
      ],
      faqs: [
        {
          question: "यह स्टडी टाइमर से कैसे अलग है?",
          answer:
            "स्टडी टाइमर 25/50 मिनट का काउंटडाउन है, जबकि मॉक स्टॉपवॉच हर प्रश्न का अलग लैप टाइम और औसत गति मापती है।",
        },
        {
          question: "क्या यह ऑफलाइन काम करता है?",
          answer:
            "हाँ, यह पूरी तरह आपके ब्राउज़र में बिना इंटरनेट के भी चलता है।",
        },
      ],
    },
  },
  "best-of-five": {
    en: {
      title: "How to Calculate Best of 5 & PCM/PCB Percentage",
      steps: [
        "Enter all your 10th or 12th Board subjects, scored marks, and max marks.",
        "Mark Physics, Chemistry, and Maths/Biology as Core to get your PCM/PCB percentage.",
        "Instantly view your Best of 5 %, Overall %, and Core % together.",
      ],
      faqs: [
        {
          question: "How does Best of 5 work?",
          answer:
            "It automatically picks your top 5 highest-scoring subjects out of 6 or 7 subjects and calculates their combined percentage.",
        },
        {
          question: "Can I use this for CBSE, GSEB, and ICSE?",
          answer:
            "Yes, it works for all Indian school boards regardless of whether you have 5, 6, or 7 subjects.",
        },
      ],
    },
    gu: {
      title: "બેસ્ટ ઓફ 5 અને PCM/PCB ટકાવારી કેવી રીતે ગણવી",
      steps: [
        "તમારા ધો. 10 કે 12 ના બધા વિષયો અને માર્ક્સ નાખો.",
        "Physics, Chemistry, Maths/Biology ને Core તરીકે પસંદ કરો.",
        "તરત જ Best of 5 %, Overall %, અને PCM/PCB % જુઓ.",
      ],
      faqs: [
        {
          question: "Best of 5 કેવી રીતે ગણાય છે?",
          answer:
            "6 કે 7 વિષયોમાંથી સૌથી વધુ માર્ક્સ ધરાવતા ટોચના 5 વિષયોની ટકાવારી આપમેળે ગણે છે.",
        },
        {
          question: "શું આ CBSE, GSEB અને ICSE માટે ચાલે?",
          answer:
            "હા, બધા જ બોર્ડ માટે ઉપયોગી છે.",
        },
      ],
    },
    hi: {
      title: "बेस्ट ऑफ 5 और PCM/PCB प्रतिशत कैसे निकालें",
      steps: [
        "10वीं या 12वीं बोर्ड के सभी विषय और अंक दर्ज करें।",
        "Physics, Chemistry और Maths/Biology को Core चुनें।",
        "तुरंत Best of 5 %, Overall % और Core % एक साथ देखें।",
      ],
      faqs: [
        {
          question: "Best of 5 कैसे काम करता है?",
          answer:
            "यह 6 या 7 विषयों में से सबसे अधिक अंक वाले टॉप 5 विषयों का प्रतिशत अपने आप निकालता है।",
        },
        {
          question: "क्या यह CBSE, GSEB और ICSE के लिए काम करता है?",
          answer:
            "हाँ, यह सभी भारतीय स्कूल बोर्ड के लिए काम करता है।",
        },
      ],
    },
  },
  "application-tracker": {
    en: {
      title: "How to Track Exam, Scholarship & Internship Applications",
      steps: [
        "Enter the Exam, Scholarship, or Company name along with your Application ID and Deadline.",
        "Tap the status button to update between Pending, Applied, Admit Card, and Selected.",
        "All entries stay saved locally in your browser with zero login.",
      ],
      faqs: [
        {
          question: "Are my Application IDs stored on a server?",
          answer:
            "No, everything is saved privately inside your own browser's localStorage.",
        },
        {
          question: "Can I use this for Digital Gujarat / NSP scholarships?",
          answer:
            "Yes, it is designed for tracking all government exams, scholarships, and campus placements.",
        },
      ],
    },
    gu: {
      title: "પરીક્ષા, સ્કોલરશિપ અને ઇન્ટર્નશિપ ફોર્મ કેવી રીતે ટ્રેક કરવા",
      steps: [
        "પરીક્ષા/સ્કોલરશિપનું નામ, Application ID અને છેલ્લી તારીખ લખી Save દબાવો.",
        "Pending, Applied, Admit Card, કે Selected બદલવા સ્ટેટસ બટન દબાવો.",
        "બધી વિગતો તમારા જ બ્રાઉઝરમાં સુરક્ષિત સેવ રહે છે.",
      ],
      faqs: [
        {
          question: "શું મારો Application ID કોઈ સર્વર પર જાય છે?",
          answer:
            "ના, બધો ડેટા તમારા બ્રાઉઝરના localStorage માં સેવ રહે છે.",
        },
        {
          question: "શું Digital Gujarat કે NSP સ્કોલરશિપ માટે વાપરી શકાય?",
          answer:
            "હા, બધી સરકારી પરીક્ષાઓ, સ્કોલરશિપ અને પ્લેસમેન્ટ માટે ઉત્તમ છે.",
        },
      ],
    },
    hi: {
      title: "परीक्षा, स्कॉलरशिप और इंटर्नशिप आवेदन कैसे ट्रैक करें",
      steps: [
        "परीक्षा/स्कॉलरशिप का नाम, Application ID और अंतिम तिथि दर्ज कर Save करें।",
        "Pending, Applied, Admit Card या Selected अपडेट करने के लिए स्टेटस बटन दबाएं।",
        "सारी जानकारी आपके ब्राउज़र में लोकली सेव रहती है।",
      ],
      faqs: [
        {
          question: "क्या मेरी Application ID किसी सर्वर पर जाती है?",
          answer:
            "नहीं, सब कुछ आपके ब्राउज़र के localStorage में सुरक्षित रहता है।",
        },
        {
          question: "क्या इसे सरकारी परीक्षा और स्कॉलरशिप के लिए उपयोग कर सकते हैं?",
          answer:
            "हाँ, यह सभी परीक्षाओं, स्कॉलरशिप और इंटर्नशिप ट्रैक करने के लिए बनाया गया है।",
        },
      ],
    },
  },
  "date-difference": {
    en: {
      title: "How to Calculate Days Between Two Dates",
      steps: [
        "Pick the Start Date (e.g. today or your first exam date).",
        "Pick the End Date (e.g. target exam date or internship end date).",
        "Instantly see Total Days, Hours, Weeks, and Years/Months/Days.",
      ],
      faqs: [
        {
          question: "Does it handle leap years automatically?",
          answer:
            "Yes, it uses exact calendar dates so leap years and 30/31-day months are calculated accurately.",
        },
        {
          question: "What if I want to check my exact age for a sarkari exam?",
          answer:
            "Use our dedicated Exam Age Calculator for exact cut-off age verification.",
        },
      ],
    },
    gu: {
      title: "બે તારીખ વચ્ચેના દિવસો કેવી રીતે ગણવા",
      steps: [
        "Start Date (શરૂઆતની તારીખ) પસંદ કરો.",
        "End Date (અંતિમ તારીખ) પસંદ કરો.",
        "તરત જ કુલ દિવસો, અઠવાડિયા, મહિના અને વર્ષ જુઓ.",
      ],
      faqs: [
        {
          question: "શું આ લિપ વર્ષ (Leap Year) આપમેળે ગણે છે?",
          answer:
            "હા, કેલેન્ડર મુજબ લિપ વર્ષ અને 30/31 દિવસ બિલકુલ ચોક્કસ ગણાય છે.",
        },
        {
          question: "સરકારી પરીક્ષા માટે ઉંમર ગણવી હોય તો?",
          answer:
            "તેના માટે અમારું Exam Age Calculator ટૂલ વાપરો.",
        },
      ],
    },
    hi: {
      title: "दो तारीखों के बीच के दिन कैसे गिनें",
      steps: [
        "Start Date (प्रारंभ तिथि) चुनें।",
        "End Date (अंतिम तिथि) चुनें।",
        "तुरंत कुल दिन, घंटे, सप्ताह और वर्ष/महीने/दिन देखें।",
      ],
      faqs: [
        {
          question: "क्या यह लीप ईयर (Leap Year) अपने आप गिनता है?",
          answer:
            "हाँ, यह कैलेंडर के अनुसार लीप ईयर और 30/31 दिन सटीक गिनता है।",
        },
        {
          question: "सरकारी परीक्षा के लिए उम्र निकालनी हो तो?",
          answer:
            "इसके लिए हमारा Exam Age Calculator टूल उपयोग करें।",
        },
      ],
    },
  },
  "sip-calculator": {
    en: {
      title: "How to Use the Student SIP & Savings Calculator",
      steps: [
        "Enter how much you can save every month (₹500, ₹1,000, ₹2,000, or custom).",
        "Set expected annual return % and number of years.",
        "Instantly compare your Total Invested amount vs Estimated Compounded Value.",
      ],
      faqs: [
        {
          question: "Why start a small SIP during college?",
          answer:
            "Starting early gives your money more years to compound, even with small amounts like ₹500 or ₹1,000 per month.",
        },
        {
          question: "Is this an exact financial guarantee?",
          answer:
            "No, it is an educational projection tool using standard monthly compounding.",
        },
      ],
    },
    gu: {
      title: "સ્ટુડન્ટ SIP અને બચત કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "તમે મહિને કેટલા રૂપિયા બચાવી શકો છો તે નાખો (₹500, ₹1000, ₹2000).",
        "અંદાજિત વાર્ષિક વળતર (%) અને વર્ષ પસંદ કરો.",
        "કુલ રોકાણ સામે કુલ અંદાજિત રકમ જુઓ.",
      ],
      faqs: [
        {
          question: "કોલેજ સમયથી નાની SIP શરૂ કરવાનો શું ફાયદો?",
          answer:
            "વહેલી શરૂઆત કરવાથી કમ્પાઉન્ડિંગનો વધુ સમય મળે છે.",
        },
        {
          question: "શું આ ચોક્કસ ગેરંટી રકમ છે?",
          answer:
            "ના, આ માત્ર અંદાજિત કમ્પાઉન્ડિંગ ગણતરી દર્શાવે છે.",
        },
      ],
    },
    hi: {
      title: "स्टूडेंट SIP और बचत कैलकुलेटर का उपयोग कैसे करें",
      steps: [
        "अपनी मासिक बचत राशि दर्ज करें (₹500, ₹1000, ₹2000)।",
        "अनुमानित वार्षिक रिटर्न (%) और वर्ष डालें।",
        "कुल निवेश और अनुमानित कंपाउंडिंग वैल्यू की तुलना करें।",
      ],
      faqs: [
        {
          question: "कॉलेज के समय से छोटी SIP शुरू करने का क्या फायदा है?",
          answer:
            "जल्दी शुरुआत करने से आपके पैसे को कंपाउंड होने के लिए अधिक समय मिलता है।",
        },
        {
          question: "क्या यह कोई पक्की गारंटी है?",
          answer:
            "नहीं, यह मानक मासिक कंपाउंडिंग पर आधारित एक शैक्षिक कैलकुलेटर है।",
        },
      ],
    },
  },
  "rank-estimator": {
    en: {
      title: "How to Estimate Rank from Percentile",
      steps: [
        "Enter your exam Percentile (e.g. 96.50).",
        "Enter the Total Appeared Candidates or pick a quick preset (GUJCET, CAT, JEE Main).",
        "Instantly see your approximate rank using the standard percentile formula.",
      ],
      faqs: [
        {
          question: "What formula is used to estimate rank from percentile?",
          answer:
            "Expected Rank = ((100 - Percentile) / 100) × Total Candidates + 1.",
        },
        {
          question: "Is this the exact official rank?",
          answer:
            "It gives a close mathematical estimate; official ranks also depend on tie-breaking rules and multi-session normalization.",
        },
      ],
    },
    gu: {
      title: "પર્સન્ટાઇલ પરથી અંદાજિત રેન્ક કેવી રીતે ગણવો",
      steps: [
        "તમારો પરીક્ષાનો પર્સન્ટાઇલ નાખો (દા.ત. 96.50).",
        "કુલ બેઠેલા વિદ્યાર્થીઓની સંખ્યા નાખો અથવા પ્રીસેટ પસંદ કરો (GUJCET, CAT, JEE).",
        "તરત જ તમારો અંદાજિત રેન્ક જુઓ.",
      ],
      faqs: [
        {
          question: "પર્સન્ટાઇલ પરથી રેન્ક ગણવાનો ફોર્મ્યુલા શું છે?",
          answer:
            "Expected Rank = ((100 - Percentile) / 100) × Total Candidates + 1.",
        },
        {
          question: "શું આ સત્તાવાર રેન્ક છે?",
          answer:
            "આ ગાણિતિક અંદાજ આપે છે; સત્તાવાર રેન્ક ટાઇ-બ્રેકિંગ નિયમો પર આધાર રાખે છે.",
        },
      ],
    },
    hi: {
      title: "परसेंटाइल से अनुमानित रैंक कैसे निकालें",
      steps: [
        "अपना परीक्षा परसेंटाइल दर्ज करें (जैसे 96.50)।",
        "कुल परीक्षार्थियों की संख्या डालें या प्रीसेट चुनें (GUJCET, CAT, JEE)।",
        "तुरंत अपनी अनुमानित रैंक देखें।",
      ],
      faqs: [
        {
          question: "परसेंटाइल से रैंक निकालने का सूत्र क्या है?",
          answer:
            "Expected Rank = ((100 - Percentile) / 100) × Total Candidates + 1।",
        },
        {
          question: "क्या यह सटीक आधिकारिक रैंक है?",
          answer:
            "यह एक करीबी गणितीय अनुमान है; आधिकारिक रैंक टाई-ब्रेकिंग नियमों पर निर्भर करती है।",
        },
      ],
    },
  },
  "statistics-calculator": {
    en: {
      title: "How to Calculate Mean, Median, Mode & Standard Deviation",
      steps: [
        "Enter or paste your numbers separated by commas or spaces.",
        "Instantly view Mean, Median, Mode, Count, Sum, and Range.",
        "Check both Population (σ) and Sample (s) Standard Deviation plus Variance.",
      ],
      faqs: [
        {
          question: "What is the difference between Population and Sample Std. Dev?",
          answer:
            "Population divides by N, while Sample divides by (N - 1) for unbiased estimation from a sample.",
        },
        {
          question: "Can I paste numbers directly from Excel or a table?",
          answer:
            "Yes, spaces, commas, semicolons, and newlines are all supported automatically.",
        },
      ],
    },
    gu: {
      title: "Mean, Median, Mode અને Standard Deviation કેવી રીતે ગણવું",
      steps: [
        "તમારા આંકડા અલ્પવિરામ કે સ્પેસથી અલગ કરીને નાખો.",
        "તરત જ Mean, Median, Mode, Count અને Range જુઓ.",
        "Population (σ) અને Sample (s) Standard Deviation તથા Variance તપાસો.",
      ],
      faqs: [
        {
          question: "Population અને Sample Std. Dev માં શું તફાવત છે?",
          answer:
            "Population માં N વડે અને Sample માં (N - 1) વડે ભાગવામાં આવે છે.",
        },
        {
          question: "શું Excel માંથી કોપી કરીને પેસ્ટ કરી શકાય?",
          answer:
            "હા, સ્પેસ, કોમા અને નવી લાઇન બધું જ આપમેળે સપોર્ટ થાય છે.",
        },
      ],
    },
    hi: {
      title: "Mean, Median, Mode और Standard Deviation कैसे निकालें",
      steps: [
        "अपनी संख्याएं कॉमा या स्पेस से अलग करके दर्ज करें।",
        "तुरंत Mean, Median, Mode, Count और Range देखें।",
        "Population (σ) और Sample (s) Standard Deviation व Variance जांचें।",
      ],
      faqs: [
        {
          question: "Population और Sample Std. Dev में क्या अंतर है?",
          answer:
            "Population में N से और Sample में (N - 1) से भाग दिया जाता है।",
        },
        {
          question: "क्या Excel से कॉपी करके पेस्ट कर सकते हैं?",
          answer:
            "हाँ, स्पेस, कॉमा और नई लाइन सभी अपने आप सपोर्ट होते हैं।",
        },
      ],
    },
  },
  "leave-letter-maker": {
    en: {
      title: "How to Generate a College Leave or Bonafide Request Letter",
      steps: [
        "Choose Medical Leave, Exam/Event Leave, or Bonafide Request.",
        "Enter your Name, Roll Number, Class/Semester, College Name, and Dates.",
        "Click Copy Letter to paste in an email/WhatsApp, or Print / PDF for hardcopy submission.",
      ],
      faqs: [
        {
          question: "Can I edit the letter for school or college?",
          answer:
            "Yes, change Recipient to The Principal or Class Teacher and customize the fields anytime.",
        },
        {
          question: "Is any personal data stored?",
          answer:
            "No, everything runs locally in your browser.",
        },
      ],
    },
    gu: {
      title: "કોલેજ રજા અરજી કે બોનાફાઇડ લેટર કેવી રીતે બનાવવો",
      steps: [
        "Medical Leave, Exam/Event Leave, કે Bonafide Request પસંદ કરો.",
        "નામ, રોલ નંબર, કોલેજ અને તારીખ ભરો.",
        "Copy Letter અથવા Print / PDF દબાવીને અરજી મેળવો.",
      ],
      faqs: [
        {
          question: "શું શાળા અને કોલેજ બંને માટે વાપરી શકાય?",
          answer:
            "હા, Recipient અને Class બદલીને બંને માટે વાપરી શકાય છે.",
        },
        {
          question: "શું કોઈ ડેટા સર્વર પર જાય છે?",
          answer:
            "ના, બધું તમારા બ્રાઉઝરમાં જ બને છે.",
        },
      ],
    },
    hi: {
      title: "कॉलेज छुट्टी आवेदन या बोनाफाइड लेटर कैसे बनाएं",
      steps: [
        "Medical Leave, Exam/Event Leave, या Bonafide Request चुनें।",
        "अपना नाम, रोल नंबर, कॉलेज का नाम और तारीख भरें।",
        "Copy Letter या Print / PDF पर क्लिक करके पत्र प्राप्त करें।",
      ],
      faqs: [
        {
          question: "क्या इसे स्कूल और कॉलेज दोनों के लिए इस्तेमाल कर सकते हैं?",
          answer:
            "हाँ, प्राप्तकर्ता और कक्षा बदलकर दोनों के लिए उपयोग किया जा सकता है।",
        },
        {
          question: "क्या मेरा डेटा कहीं सेव होता है?",
          answer:
            "नहीं, सब कुछ आपके ब्राउज़र में लोकली बनता है।",
        },
      ],
    },
  },
  "scientific-calculator": {
    en: {
      title: "How to Use the Online Scientific Calculator",
      steps: [
        "Tap buttons or type your math expression directly (e.g. sin(30) + log(100) + 2^3).",
        "Switch between DEG (Degrees) and RAD (Radians) for trigonometric functions.",
        "Click = Calculate or press Enter, and tap any History item to reuse it.",
      ],
      faqs: [
        {
          question: "Is log base 10 or natural log?",
          answer:
            "log() calculates base-10 logarithm (log10), while ln() calculates natural logarithm (base e).",
        },
        {
          question: "Does it support factorials and powers?",
          answer:
            "Yes, use ! for factorial (e.g. 5!) and ^ for exponents (e.g. 2^10).",
        },
      ],
    },
    gu: {
      title: "ઓનલાઇન સાયન્ટિફિક કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "બટન દબાવો અથવા સીધું સમીકરણ લખો (જેમ કે sin(30) + log(100)).",
        "DEG અને RAD મોડ જરૂર મુજબ બદલો.",
        "= Calculate દબાવો અને જૂની ગણતરી ફરી વાપરવા History પર ક્લિક કરો.",
      ],
      faqs: [
        {
          question: "શું log() બેઝ-10 છે?",
          answer:
            "હા, log() બેઝ-10 અને ln() નેચરલ લોગ (બેઝ e) ગણે છે.",
        },
        {
          question: "શું તેમાં ફેક્ટોરિયલ અને ઘાત (Power) ચાલે છે?",
          answer:
            "હા, ફેક્ટોરિયલ માટે ! અને ઘાત માટે ^ વાપરી શકાય છે.",
        },
      ],
    },
    hi: {
      title: "ऑनलाइन साइंटिफिक कैलकुलेटर का उपयोग कैसे करें",
      steps: [
        "बटन दबाएं या सीधे गणित का एक्सप्रेशन लिखें (जैसे sin(30) + log(100))।",
        "जरूरत के अनुसार DEG और RAD मोड बदलें।",
        "= Calculate दबाएं और पुरानी गणना दोबारा उपयोग करने के लिए History पर क्लिक करें।",
      ],
      faqs: [
        {
          question: "क्या log() बेस-10 है?",
          answer:
            "हाँ, log() बेस-10 और ln() नेचुरल लॉग (बेस e) निकालता है।",
        },
        {
          question: "क्या इसमें फैक्टोरियल और घात (Power) चलते हैं?",
          answer:
            "हाँ, फैक्टोरियल के लिए ! और पावर के लिए ^ का उपयोग कर सकते हैं।",
        },
      ],
    },
  },
  "aptitude-calculator": {
    en: {
      title: "How to Use the Aptitude Helper Calculator",
      steps: [
        "Select Profit & Loss %, Simple vs Compound Interest, or Speed/Distance/Time.",
        "Enter the values from your practice question.",
        "Verify your answer immediately including CI − SI difference and km/h to m/s conversion.",
      ],
      faqs: [
        {
          question: "How do I convert km/h to m/s in aptitude exams?",
          answer:
            "Multiply speed in km/h by 5/18 to get m/s (and multiply m/s by 18/5 to get km/h).",
        },
        {
          question: "Does Compound Interest use annual compounding?",
          answer:
            "Yes, CI = P × (1 + R/100)^T − P for standard annual compounding.",
        },
      ],
    },
    gu: {
      title: "એપ્ટિટ્યુડ હેલ્પર કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "Profit & Loss %, Simple vs Compound Interest, કે Speed/Distance/Time પસંદ કરો.",
        "તમારા દાખલાની કિંમતો નાખો.",
        "તરત જ નફો/ખોટ %, વ્યાજ તફાવત અને m/s માં ઝડપ જુઓ.",
      ],
      faqs: [
        {
          question: "km/h ને m/s માં કેવી રીતે ફેરવવું?",
          answer:
            "km/h ને 5/18 વડે ગુણવાથી m/s મળે છે.",
        },
        {
          question: "શું ચક્રવૃદ્ધિ વ્યાજ વાર્ષિક ગણાય છે?",
          answer:
            "હા, સામાન્ય વાર્ષિક કમ્પાઉન્ડિંગ મુજબ ગણતરી થાય છે.",
        },
      ],
    },
    hi: {
      title: "एप्टीट्यूड हेल्पर कैलकुलेटर का उपयोग कैसे करें",
      steps: [
        "Profit & Loss %, Simple vs Compound Interest, या Speed/Distance/Time चुनें।",
        "अपने अभ्यास प्रश्न के मान दर्ज करें।",
        "तुरंत प्रतिशत, CI − SI अंतर और m/s में चाल देखें।",
      ],
      faqs: [
        {
          question: "km/h को m/s में कैसे बदलते हैं?",
          answer:
            "km/h को 5/18 से गुणा करने पर m/s मिलता है।",
        },
        {
          question: "क्या चक्रवृद्धि ब्याज वार्षिक गणना पर है?",
          answer:
            "हाँ, यह मानक वार्षिक कंपाउंडिंग का उपयोग करता है।",
        },
      ],
    },
  },
  "lcm-hcf-calculator": {
    en: {
      title: "How to Find LCM, HCF & Prime Factors",
      steps: [
        "Enter 2 or more whole numbers separated by commas or spaces (e.g. 12, 18, 24).",
        "Instantly view their LCM and HCF / GCD.",
        "Check each number's Prime Factorization right below.",
      ],
      faqs: [
        {
          question: "What is the relationship between LCM and HCF of 2 numbers?",
          answer:
            "For any two positive integers a and b: a × b = LCM(a, b) × HCF(a, b).",
        },
        {
          question: "How many numbers can I enter at once?",
          answer:
            "You can enter up to 10 positive integers at once.",
        },
      ],
    },
    gu: {
      title: "LCM, HCF અને અવિભાજ્ય અવયવો કેવી રીતે ગણવા",
      steps: [
        "અલ્પવિરામ કે સ્પેસથી અલગ કરેલી 2 કે વધુ સંખ્યા નાખો (દા.ત. 12, 18, 24).",
        "તરત જ LCM અને HCF / GCD જુઓ.",
        "નીચે દરેક સંખ્યાના Prime Factors તપાસો.",
      ],
      faqs: [
        {
          question: "બે સંખ્યાના LCM અને HCF વચ્ચે શું સંબંધ છે?",
          answer:
            "a × b = LCM(a, b) × HCF(a, b).",
        },
        {
          question: "એકસાથે કેટલી સંખ્યાઓ નાખી શકાય?",
          answer:
            "એકસાથે 10 સુધી સંખ્યાઓ નાખી શકાય છે.",
        },
      ],
    },
    hi: {
      title: "LCM, HCF और अभाज्य गुणनखंड कैसे निकालें",
      steps: [
        "कॉमा या स्पेस से अलग करके 2 या अधिक संख्याएं दर्ज करें (जैसे 12, 18, 24)।",
        "तुरंत उनका LCM और HCF / GCD देखें।",
        "नीचे प्रत्येक संख्या के अभाज्य गुणनखंड जांचें।",
      ],
      faqs: [
        {
          question: "2 संख्याओं के LCM और HCF में क्या संबंध होता है?",
          answer:
            "a × b = LCM(a, b) × HCF(a, b)।",
        },
        {
          question: "एक साथ कितनी संख्याएं डाल सकते हैं?",
          answer:
            "एक बार में 10 तक धनात्मक पूर्णांक डाल सकते हैं।",
        },
      ],
    },
  },
  "matrix-calculator": {
    en: {
      title: "How to Calculate Determinant, Transpose & Inverse of a Matrix",
      steps: [
        "Select 2×2 or 3×3 matrix size.",
        "Enter the numeric entries of Matrix A.",
        "Instantly view Determinant |A|, Transpose (Aᵀ), and Inverse (A⁻¹).",
      ],
      faqs: [
        {
          question: "When does a matrix not have an inverse?",
          answer:
            "When the Determinant |A| equals 0, the matrix is singular and has no inverse.",
        },
        {
          question: "Can I enter negative or decimal values?",
          answer:
            "Yes, both negative numbers and decimals are supported.",
        },
      ],
    },
    gu: {
      title: "મેટ્રિક્સનો Determinant, Transpose અને Inverse કેવી રીતે ગણવો",
      steps: [
        "2×2 અથવા 3×3 મેટ્રિક્સ સાઇઝ પસંદ કરો.",
        "મેટ્રિક્સ A ના આંકડા નાખો.",
        "તરત જ Determinant |A|, Transpose (Aᵀ), અને Inverse (A⁻¹) જુઓ.",
      ],
      faqs: [
        {
          question: "મેટ્રિક્સનો Inverse ક્યારે ન મળે?",
          answer:
            "જ્યારે Determinant |A| = 0 હોય ત્યારે તે સિંગ્યુલર મેટ્રિક્સ હોય છે અને Inverse શક્ય નથી.",
        },
        {
          question: "શું નેગેટિવ કે દશાંશ આંકડા ચાલે?",
          answer:
            "હા, નેગેટિવ અને દશાંશ બંને આંકડા સપોર્ટ થાય છે.",
        },
      ],
    },
    hi: {
      title: "मैट्रिक्स का Determinant, Transpose और Inverse कैसे निकालें",
      steps: [
        "2×2 या 3×3 मैट्रिक्स आकार चुनें।",
        "मैट्रिक्स A के संख्यात्मक मान भरें।",
        "तुरंत Determinant |A|, Transpose (Aᵀ) और Inverse (A⁻¹) देखें।",
      ],
      faqs: [
        {
          question: "किसी मैट्रिक्स का Inverse कब नहीं होता?",
          answer:
            "जब Determinant |A| = 0 होता है, तब मैट्रिक्स सिंगुलर होता है और Inverse संभव नहीं होता।",
        },
        {
          question: "क्या नेगेटिव या दशमलव संख्या डाल सकते हैं?",
          answer:
            "हाँ, दोनों पूरी तरह सपोर्टेड हैं।",
        },
      ],
    },
  },
  "resistor-ohms-calculator": {
    en: {
      title: "How to Decode a 4-Band Resistor & Use Ohm's Law",
      steps: [
        "Select Band 1, Band 2, Multiplier, and Tolerance colors matching your resistor.",
        "Read the decoded Resistance in Ω, kΩ, or MΩ instantly.",
        "Enter Voltage (V) and Resistance (Ω) on the right to compute Current (I) and Power (W).",
      ],
      faqs: [
        {
          question: "How is a 4-band resistor value calculated?",
          answer:
            "Combine Band 1 and Band 2 as a 2-digit number, then multiply by Band 3 (multiplier).",
        },
        {
          question: "What is Ohm's Law?",
          answer:
            "V = I × R (Voltage = Current × Resistance), and Power P = V × I.",
        },
      ],
    },
    gu: {
      title: "4-બેન્ડ રેઝિસ્ટર કલર કોડ અને ઓહ્મનો નિયમ કેવી રીતે વાપરવો",
      steps: [
        "તમારા રેઝિસ્ટર મુજબ Band 1, Band 2, Multiplier અને Tolerance કલર પસંદ કરો.",
        "તરત જ Ω, kΩ કે MΩ માં વેલ્યુ જુઓ.",
        "જમણી બાજુ Voltage (V) અને Resistance (Ω) નાખી Current (I) અને Power (W) ગણો.",
      ],
      faqs: [
        {
          question: "4-બેન્ડ રેઝિસ્ટરની ગણતરી કેવી રીતે થાય છે?",
          answer:
            "પહેલા 2 બેન્ડના અંકને જોડીને Band 3 (Multiplier) વડે ગુણવામાં આવે છે.",
        },
        {
          question: "ઓહ્મનો નિયમ શું છે?",
          answer:
            "V = I × R અને Power P = V × I.",
        },
      ],
    },
    hi: {
      title: "4-बैंड रेजिस्टर कलर कोड और ओम का नियम कैसे उपयोग करें",
      steps: [
        "अपने रेजिस्टर के अनुसार Band 1, Band 2, Multiplier और Tolerance रंग चुनें।",
        "तुरंत Ω, kΩ या MΩ में मान पढ़ें।",
        "दाईं ओर Voltage (V) और Resistance (Ω) डालकर Current (I) और Power (W) निकालें।",
      ],
      faqs: [
        {
          question: "4-बैंड रेजिस्टर की गणना कैसे होती है?",
          answer:
            "पहले दो बैंड के अंकों को मिलाकर तीसरे बैंड (Multiplier) से गुणा किया जाता है।",
        },
        {
          question: "ओम का नियम क्या है?",
          answer:
            "V = I × R और पावर P = V × I।",
        },
      ],
    },
  },
  "permutation-combination": {
    en: {
      title: "How to Calculate nPr, nCr & Factorial",
      steps: [
        "Enter total number of items (n) and items chosen (r).",
        "Instantly view Combination (nCr), Permutation (nPr), and Factorial (n!).",
        "Supports large values up to n = 100 using exact BigInt arithmetic.",
      ],
      faqs: [
        {
          question: "When should I use nPr vs nCr?",
          answer:
            "Use Permutation (nPr) when order matters (like passwords or rankings), and Combination (nCr) when order does not matter (like choosing a team).",
        },
        {
          question: "What are the formulas for nPr and nCr?",
          answer: "nPr = n! / (n - r)! and nCr = n! / (r! × (n - r)!).",
        },
      ],
    },
    gu: {
      title: "nPr, nCr અને Factorial કેવી રીતે ગણવા",
      steps: [
        "કુલ વસ્તુઓ (n) અને પસંદ કરેલી વસ્તુઓ (r) નાખો.",
        "તરત જ Combination (nCr), Permutation (nPr), અને Factorial (n!) જુઓ.",
        "n = 100 સુધી સચોટ ગણતરી આપે છે.",
      ],
      faqs: [
        {
          question: "nPr અને nCr ક્યારે વાપરવું?",
          answer:
            "ક્રમ મહત્વનો હોય ત્યારે nPr અને માત્ર પસંદગી કરવાની હોય ત્યારે nCr વપરાય છે.",
        },
        {
          question: "nPr અને nCr ના સૂત્રો શું છે?",
          answer: "nPr = n! / (n - r)! અને nCr = n! / (r! × (n - r)!).",
        },
      ],
    },
    hi: {
      title: "nPr, nCr और Factorial कैसे निकालें",
      steps: [
        "कुल वस्तुओं (n) और चुनी गई वस्तुओं (r) का मान दर्ज करें।",
        "तुरंत Combination (nCr), Permutation (nPr) और Factorial (n!) देखें।",
        "n = 100 तक सटीक गणना करता है।",
      ],
      faqs: [
        {
          question: "nPr और nCr कब उपयोग करें?",
          answer:
            "जब क्रम महत्वपूर्ण हो तब nPr और जब केवल चयन करना हो तब nCr उपयोग होता है।",
        },
        {
          question: "nPr और nCr के सूत्र क्या हैं?",
          answer: "nPr = n! / (n - r)! और nCr = n! / (r! × (n - r)!)।",
        },
      ],
    },
  },
  "geometry-calculator": {
    en: {
      title: "How to Use the Geometry Area & Volume Calculator",
      steps: [
        "Pick a 2D or 3D shape (Circle, Rectangle, Triangle, Cylinder, Cone, or Sphere).",
        "Enter the radius, length, width, or height.",
        "View exact Area, Perimeter, Surface Area, and Volume formulas & answers.",
      ],
      faqs: [
        {
          question: "What value of π is used?",
          answer:
            "It uses high-precision JavaScript Math.PI (3.141592653589793) for accurate mensuration results.",
        },
        {
          question: "Does Cone calculate slant height automatically?",
          answer:
            "Yes, it computes Slant Height l = √(r² + h²) and Total Surface Area automatically.",
        },
      ],
    },
    gu: {
      title: "ભૂમિતિ ક્ષેત્રફળ અને ઘનફળ કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "આકાર પસંદ કરો (Circle, Rectangle, Triangle, Cylinder, Cone, Sphere).",
        "ત્રિજ્યા, લંબાઈ, પહોળાઈ કે ઊંચાઈ નાખો.",
        "તરત જ ક્ષેત્રફળ, પરિમિતિ, પૃષ્ઠફળ અને ઘનફળ જુઓ.",
      ],
      faqs: [
        {
          question: "π ની કઈ કિંમત વપરાય છે?",
          answer:
            "ચોક્કસ ગણતરી માટે Math.PI (3.14159265...) વપરાય છે.",
        },
        {
          question: "શું Cone માં ત્રાંસી ઊંચાઈ આપમેળે ગણાય છે?",
          answer:
            "હા, l = √(r² + h²) આપમેળે ગણાય છે.",
        },
      ],
    },
    hi: {
      title: "ज्यामिति क्षेत्रफल और आयतन कैलकुलेटर का उपयोग कैसे करें",
      steps: [
        "आकृति चुनें (Circle, Rectangle, Triangle, Cylinder, Cone, Sphere)।",
        "त्रिज्या, लंबाई, चौड़ाई या ऊंचाई दर्ज करें।",
        "तुरंत क्षेत्रफल, परिमाप, पृष्ठीय क्षेत्रफल और आयतन देखें।",
      ],
      faqs: [
        {
          question: "π का कौन सा मान उपयोग होता है?",
          answer:
            "सटीक परिणाम के लिए Math.PI (3.14159265...) का उपयोग होता है।",
        },
        {
          question: "क्या शंकु (Cone) में तिर्यक ऊंचाई अपने आप निकलती है?",
          answer:
            "हाँ, l = √(r² + h²) अपने आप गणना होती है।",
        },
      ],
    },
  },
  "password-generator": {
    en: {
      title: "How to Generate a Strong Password for Exam Portals",
      steps: [
        "Adjust Password Length (8–16 characters is ideal for OJAS, SSC, UPSC, and NTA).",
        "Keep Uppercase, Lowercase, Numbers, and Symbols enabled for portal compliance.",
        "Click New to regenerate or Copy to paste into your registration form.",
      ],
      faqs: [
        {
          question: "Are generated passwords sent or logged anywhere?",
          answer:
            "No, passwords are generated 100% locally in your browser using window.crypto.getRandomValues().",
        },
        {
          question: "Why are similar characters like 0/O and 1/l avoided?",
          answer:
            "Excluding ambiguous characters prevents typos when you write down or type your exam portal password.",
        },
      ],
    },
    gu: {
      title: "પરીક્ષા પોર્ટલ માટે મજબૂત પાસવર્ડ કેવી રીતે બનાવવો",
      steps: [
        "પાસવર્ડની લંબાઈ પસંદ કરો (8–16 અક્ષરો શ્રેષ્ઠ છે).",
        "Uppercase, Lowercase, Numbers અને Symbols ચાલુ રાખો.",
        "New દબાવી નવો પાસવર્ડ બનાવો અથવા Copy દબાવી ફોર્મમાં પેસ્ટ કરો.",
      ],
      faqs: [
        {
          question: "શું આ પાસવર્ડ સર્વર પર સેવ થાય છે?",
          answer:
            "ના, 100% તમારા બ્રાઉઝરમાં લોકલી બને છે.",
        },
        {
          question: "0/O અને 1/l કેમ નથી રાખ્યા?",
          answer:
            "લખવામાં કે ટાઇપ કરવામાં ભૂલ ન થાય તે માટે મૂંઝવણભર્યા અક્ષરો ટાળ્યા છે.",
        },
      ],
    },
    hi: {
      title: "परीक्षा पोर्टल के लिए मजबूत पासवर्ड कैसे बनाएं",
      steps: [
        "पासवर्ड की लंबाई चुनें (8–16 अक्षर सबसे उपयुक्त हैं)।",
        "Uppercase, Lowercase, Numbers और Symbols ऑन रखें।",
        "New से नया पासवर्ड बनाएं या Copy दबाकर फॉर्म में पेस्ट करें।",
      ],
      faqs: [
        {
          question: "क्या जनरेट किया गया पासवर्ड कहीं सेव होता है?",
          answer:
            "नहीं, यह 100% आपके ब्राउज़र में लोकली बनता है।",
        },
        {
          question: "0/O और 1/l जैसे अक्षर क्यों हटाए गए हैं?",
          answer:
            "फॉर्म भरते समय टाइपिंग की गलती से बचने के लिए ऐसे अक्षर नहीं रखे गए हैं।",
        },
      ],
    },
  },
  "roman-numerals": {
    en: {
      title: "How to Convert Numbers to Roman Numerals",
      steps: [
        "Enter any whole number between 1 and 3999 in the Number box.",
        "Or type a Roman Numeral (like MCMXLVII or MMXXVI) to decode it back to a number.",
        "Use quick preset buttons to check common years and values.",
      ],
      faqs: [
        {
          question: "What are the 7 basic Roman numeral symbols?",
          answer: "I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, and M = 1000.",
        },
        {
          question: "Why is the standard range 1 to 3999?",
          answer:
            "Standard Roman numerals represent up to 3999 (MMMCMXCIX) without needing overline bars.",
        },
      ],
    },
    gu: {
      title: "સંખ્યાને રોમન અંકોમાં કેવી રીતે ફેરવવી",
      steps: [
        "Number બોક્સમાં 1 થી 3999 વચ્ચેની કોઈ પણ સંખ્યા લખો.",
        "અથવા રોમન અંક (જેમ કે MMXXVI) લખીને સામાન્ય સંખ્યા મેળવો.",
        "ઝડપી તપાસ માટે પ્રીસેટ બટનો વાપરો.",
      ],
      faqs: [
        {
          question: "રોમન અંકોના 7 મુખ્ય ચિહ્નો કયા છે?",
          answer: "I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000.",
        },
        {
          question: "રેન્જ 1 થી 3999 કેમ છે?",
          answer:
            "સામાન્ય રોમન અંકોમાં 3999 (MMMCMXCIX) સુધી સરળતાથી લખી શકાય છે.",
        },
      ],
    },
    hi: {
      title: "संख्याओं को रोमन अंकों में कैसे बदलें",
      steps: [
        "Number बॉक्स में 1 से 3999 के बीच कोई भी पूर्ण संख्या लिखें।",
        "या रोमन अंक (जैसे MMXXVI) टाइप करके वापस संख्या देखें।",
        "जल्दी जांचने के लिए प्रीसेट बटन उपयोग करें।",
      ],
      faqs: [
        {
          question: "रोमन अंकों के 7 मुख्य प्रतीक कौन से हैं?",
          answer: "I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000।",
        },
        {
          question: "रेंज 1 से 3999 तक क्यों है?",
          answer:
            "मानक रोमन अंकों में 3999 (MMMCMXCIX) तक बिना ओवरलाइन के लिखा जाता है।",
        },
      ],
    },
  },
  "truth-table": {
    en: {
      title: "How to Generate a Boolean Truth Table",
      steps: [
        "Enter a Boolean expression using variables A, B, C and operators AND, OR, XOR, NOT (or &, |, ^, !).",
        "Use parentheses ( ) for grouping sub-expressions.",
        "View the complete 0/1 Truth Table immediately.",
      ],
      faqs: [
        {
          question: "Which operator symbols are supported?",
          answer:
            "You can type words (AND, OR, XOR, NOT) or symbols (&, |, ^, !, +, *).",
        },
        {
          question: "How many variables are supported?",
          answer:
            "It supports up to 3 variables (A, B, C) with all 8 combinations.",
        },
      ],
    },
    gu: {
      title: "બુલિયન ટ્રુથ ટેબલ કેવી રીતે બનાવવું",
      steps: [
        "A, B, C અને AND, OR, XOR, NOT વાપરીને બુલિયન એક્સપ્રેશન લખો.",
        "જરૂર મુજબ કૌંસ ( ) નો ઉપયોગ કરો.",
        "તરત જ સંપૂર્ણ 0/1 ટ્રુથ ટેબલ જુઓ.",
      ],
      faqs: [
        {
          question: "કયા ઓપરેટર ચિહ્નો ચાલે છે?",
          answer:
            "AND, OR, XOR, NOT શબ્દો અથવા &, |, ^, !, +, * ચિહ્નો વાપરી શકાય.",
        },
        {
          question: "કેટલા વેરિએબલ સપોર્ટ થાય છે?",
          answer:
            "3 વેરિએબલ (A, B, C) સુધી બધા 8 કોમ્બિનેશન બતાવે છે.",
        },
      ],
    },
    hi: {
      title: "बूलियन ट्रुथ टेबल कैसे जनरेट करें",
      steps: [
        "A, B, C और AND, OR, XOR, NOT का उपयोग करके बूलियन एक्सप्रेशन लिखें।",
        "ग्रुपिंग के लिए कोष्ठक ( ) लगाएं।",
        "तुरंत पूरा 0/1 ट्रुथ टेबल देखें।",
      ],
      faqs: [
        {
          question: "कौन से ऑपरेटर सिंबल सपोर्टेड हैं?",
          answer:
            "आप AND, OR, XOR, NOT शब्द या &, |, ^, !, +, * सिंबल लिख सकते हैं।",
        },
        {
          question: "कितने वेरिएबल सपोर्टेड हैं?",
          answer:
            "यह 3 वेरिएबल (A, B, C) तक सभी 8 कॉम्बिनेशन दिखाता है।",
        },
      ],
    },
  },
  "ascii-converter": {
    en: {
      title: "How to Convert Text to ASCII and Binary",
      steps: [
        "Type or paste your text into the Plain Text box.",
        "Instantly view 8-bit Binary, ASCII Decimal, and Hexadecimal representations.",
        "Click Copy next to any format to use in your assignment or lab report.",
      ],
      faqs: [
        {
          question: "What is the ASCII code for uppercase 'A' and lowercase 'a'?",
          answer:
            "Uppercase 'A' is 65 (01000001 in binary) and lowercase 'a' is 97 (01100001 in binary).",
        },
        {
          question: "Are spaces and punctuation included?",
          answer:
            "Yes, every character including space (ASCII 32) is encoded.",
        },
      ],
    },
    gu: {
      title: "ટેક્સ્ટને ASCII અને બાઇનરીમાં કેવી રીતે ફેરવવો",
      steps: [
        "Plain Text બોક્સમાં તમારો ટેક્સ્ટ લખો કે પેસ્ટ કરો.",
        "તરત જ 8-bit Binary, ASCII Decimal, અને Hexadecimal જુઓ.",
        "Copy બટન દબાવીને તમારા રિપોર્ટમાં વાપરો.",
      ],
      faqs: [
        {
          question: "'A' અને 'a' નો ASCII કોડ શું છે?",
          answer:
            "કેપિટલ 'A' નો 65 અને સ્મોલ 'a' નો 97 છે.",
        },
        {
          question: "શું સ્પેસ પણ ગણાય છે?",
          answer:
            "હા, સ્પેસ (ASCII 32) સહિત દરેક અક્ષર કન્વર્ટ થાય છે.",
        },
      ],
    },
    hi: {
      title: "टेक्स्ट को ASCII और बाइनरी में कैसे बदलें",
      steps: [
        "Plain Text बॉक्स में अपना टेक्स्ट टाइप या पेस्ट करें।",
        "तुरंत 8-bit Binary, ASCII Decimal और Hexadecimal देखें।",
        "Copy बटन दबाकर अपने असाइनमेंट में पेस्ट करें।",
      ],
      faqs: [
        {
          question: "'A' और 'a' का ASCII कोड क्या है?",
          answer:
            "कैपिटल 'A' का 65 और स्मॉल 'a' का 97 होता है।",
        },
        {
          question: "क्या स्पेस और चिह्न भी शामिल हैं?",
          answer:
            "हाँ, स्पेस (ASCII 32) सहित हर कैरेक्टर एनकोड होता है।",
        },
      ],
    },
  },
  "chemistry-calculator": {
    en: {
      title: "How to Use the Chemistry Lab Calculator",
      steps: [
        "Choose Molarity (M), Dilution (M₁V₁ = M₂V₂), or pH & pOH.",
        "Enter solute mass, molar mass, and volume in mL.",
        "Get exact moles, molarity, stock volume needed, or [H⁺] concentration instantly.",
      ],
      faqs: [
        {
          question: "What is the dilution formula M₁V₁ = M₂V₂?",
          answer:
            "It calculates the exact volume V₁ of stock solution (M₁) required to prepare V₂ volume of a diluted solution (M₂).",
        },
        {
          question: "How is [H⁺] calculated from pH?",
          answer: "[H⁺] = 10^(-pH) in mol/L (M).",
        },
      ],
    },
    gu: {
      title: "કેમિસ્ટ્રી લેબ કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "Molarity (M), Dilution (M₁V₁ = M₂V₂), કે pH & pOH પસંદ કરો.",
        "દ્રાવ્યનું વજન, મોલર માસ અને કદ (mL) નાખો.",
        "તરત જ Molarity, જરૂરી સ્ટોક વોલ્યુમ અને [H⁺] જુઓ.",
      ],
      faqs: [
        {
          question: "M₁V₁ = M₂V₂ શું છે?",
          answer:
            "સ્ટોક સોલ્યુશનમાંથી પાતળું દ્રાવણ બનાવવા માટે જરૂરી વોલ્યુમ V₁ શોધવાનું સૂત્ર છે.",
        },
        {
          question: "pH પરથી [H⁺] કેવી રીતે ગણાય?",
          answer: "[H⁺] = 10^(-pH) mol/L.",
        },
      ],
    },
    hi: {
      title: "केमिस्ट्री लैब कैलकुलेटर का उपयोग कैसे करें",
      steps: [
        "Molarity (M), Dilution (M₁V₁ = M₂V₂), या pH & pOH चुनें।",
        "विलयन का द्रव्यमान, मोलर मास और आयतन (mL) दर्ज करें।",
        "तुरंत मोलैरिटी, आवश्यक वॉल्यूम और [H⁺] सांद्रता देखें।",
      ],
      faqs: [
        {
          question: "डाइल्यूशन सूत्र M₁V₁ = M₂V₂ क्या है?",
          answer:
            "यह स्टॉक विलयन से तनु विलयन बनाने के लिए आवश्यक आयतन V₁ निकालता है।",
        },
        {
          question: "pH से [H⁺] कैसे निकलता है?",
          answer: "[H⁺] = 10^(-pH) mol/L।",
        },
      ],
    },
  },
  "readability-checker": {
    en: {
      title: "How to Improve Essay Readability & Avoid Repetition",
      steps: [
        "Paste your essay, Statement of Purpose (SOP), or assignment text.",
        "Check your Flesch Reading Ease score (50–75 is ideal for clear college essays).",
        "Review the Most Repeated Words list to replace overused words.",
      ],
      faqs: [
        {
          question: "What is a good Flesch Reading Ease score?",
          answer:
            "A score between 60 and 75 means your writing is clear, engaging, and easy to read.",
        },
        {
          question: "Is my essay stored anywhere?",
          answer:
            "No, all analysis runs locally inside your browser.",
        },
      ],
    },
    gu: {
      title: "નિબંધની રીડેબિલિટી અને રિપીટેડ શબ્દો કેવી રીતે તપાસવા",
      steps: [
        "તમારો નિબંધ, SOP કે અસાઇનમેન્ટ ટેક્સ્ટ પેસ્ટ કરો.",
        "Flesch Readability સ્કોર જુઓ (50–75 સ્પષ્ટ લખાણ માટે ઉત્તમ છે).",
        "વારંવાર વપરાયેલા શબ્દોની યાદી જોઈને લખાણ સુધારો.",
      ],
      faqs: [
        {
          question: "સારો Flesch Readability સ્કોર કેટલો ગણાય?",
          answer: "60 થી 75 વચ્ચેનો સ્કોર વાંચવામાં સરળ અને સ્પષ્ટ ગણાય છે.",
        },
        {
          question: "શું મારો નિબંધ ક્યાંય સેવ થાય છે?",
          answer: "ના, બધું ચેકિંગ તમારા બ્રાઉઝરમાં જ થાય છે.",
        },
      ],
    },
    hi: {
      title: "निबंध की रीडेबिलिटी और दोहराए गए शब्द कैसे जांचें",
      steps: [
        "अपना निबंध, SOP या असाइनमेंट टेक्स्ट पेस्ट करें।",
        "Flesch Readability स्कोर देखें (50–75 स्पष्ट लेखन के लिए अच्छा माना जाता है)।",
        "सबसे अधिक दोहराए गए शब्दों की सूची देखकर सुधार करें।",
      ],
      faqs: [
        {
          question: "अच्छा Flesch Readability स्कोर कितना होता है?",
          answer: "60 से 75 के बीच का स्कोर स्पष्ट और पढ़ने में आसान माना जाता है।",
        },
        {
          question: "क्या मेरा निबंध कहीं अपलोड होता है?",
          answer: "नहीं, सारा विश्लेषण आपके ब्राउज़र में लोकली होता है।",
        },
      ],
    },
  },
  "physical-eligibility": {
    en: {
      title: "How to Check Police, SSC GD & Army Physical Eligibility",
      steps: [
        "Select your target force (Gujarat Police / PSI, SSC GD, or Army Agniveer) and Gender.",
        "Enter your Height (cm), Weight (kg), and Chest (cm).",
        "View your BMI category and instant General PST eligibility check.",
      ],
      faqs: [
        {
          question: "Are there relaxations for reserved categories or hill areas?",
          answer:
            "Yes, SC/ST and notified regions often receive height/chest relaxations as per official recruitment notifications.",
        },
        {
          question: "What is a healthy BMI for physical medical tests?",
          answer:
            "A BMI between 18.5 and 24.9 kg/m² is generally considered ideal for defence and police medical exams.",
        },
      ],
    },
    gu: {
      title: "પોલીસ, SSC GD અને આર્મી ફિઝિકલ લાયકાત કેવી રીતે તપાસવી",
      steps: [
        "તમારી ભરતી (Gujarat Police / PSI, SSC GD, કે Agniveer) અને Gender પસંદ કરો.",
        "તમારી ઊંચાઈ (cm), વજન (kg) અને છાતી (cm) નાખો.",
        "તરત જ BMI અને જનરલ PST લાયકાત જુઓ.",
      ],
      faqs: [
        {
          question: "શું અનામત કેટેગરી માટે છૂટછાટ મળે છે?",
          answer:
            "હા, સત્તાવાર ભરતી નિયમો મુજબ અમુક કેટેગરીને ઊંચાઈ/છાતીમાં છૂટછાટ મળે છે.",
        },
        {
          question: "મેડિકલ ટેસ્ટ માટે યોગ્ય BMI કેટલો ગણાય?",
          answer: "18.5 થી 24.9 kg/m² વચ્ચેનો BMI નોર્મલ ગણાય છે.",
        },
      ],
    },
    hi: {
      title: "पुलिस, SSC GD और आर्मी फिजिकल पात्रता कैसे जांचें",
      steps: [
        "अपनी परीक्षा (Gujarat Police / PSI, SSC GD, या Agniveer) और Gender चुनें।",
        "अपनी ऊंचाई (cm), वजन (kg) और सीना (cm) दर्ज करें।",
        "तुरंत BMI श्रेणी और सामान्य PST पात्रता देखें।",
      ],
      faqs: [
        {
          question: "क्या आरक्षित वर्ग को ऊंचाई या सीने में छूट मिलती है?",
          answer:
            "हाँ, आधिकारिक भर्ती नियमों के अनुसार कुछ श्रेणियों को छूट मिलती है।",
        },
        {
          question: "मेडिकल टेस्ट के लिए सही BMI कितना होना चाहिए?",
          answer: "18.5 से 24.9 kg/m² के बीच का BMI सामान्य माना जाता है।",
        },
      ],
    },
  },
  "subnet-calculator": {
    en: {
      title: "How to Calculate IPv4 Subnets & Host Ranges",
      steps: [
        "Enter an IPv4 address (e.g. 192.168.1.10 or 10.0.0.1).",
        "Enter the CIDR prefix length (e.g. 24 for /24 or 26 for /26).",
        "View Network ID, Broadcast IP, Subnet Mask, and Usable Host Range instantly.",
      ],
      faqs: [
        {
          question: "Why are 2 addresses subtracted from total IPs for usable hosts?",
          answer:
            "The first IP is reserved for the Network Address and the last IP is reserved for the Broadcast Address.",
        },
        {
          question: "What is the subnet mask for /24?",
          answer: "A /24 prefix corresponds to 255.255.255.0 with 254 usable hosts.",
        },
      ],
    },
    gu: {
      title: "IPv4 સબનેટ અને હોસ્ટ રેન્જ કેવી રીતે ગણવી",
      steps: [
        "IPv4 એડ્રેસ નાખો (દા.ત. 192.168.1.10).",
        "CIDR પ્રિફિક્સ નાખો (દા.ત. 24).",
        "તરત જ Network Address, Broadcast IP, Subnet Mask અને Usable Hosts જુઓ.",
      ],
      faqs: [
        {
          question: "કુલ IP માંથી 2 એડ્રેસ કેમ બાદ થાય છે?",
          answer: "પહેલું IP નેટવર્ક માટે અને છેલ્લું IP બ્રોડકાસ્ટ માટે અનામત હોય છે.",
        },
        {
          question: "/24 નો સબનેટ માસ્ક શું છે?",
          answer: "255.255.255.0 અને તેમાં 254 Usable Hosts મળે છે.",
        },
      ],
    },
    hi: {
      title: "IPv4 सबनेट और होस्ट रेंज कैसे निकालें",
      steps: [
        "IPv4 पता दर्ज करें (जैसे 192.168.1.10)।",
        "CIDR प्रीफिक्स दर्ज करें (जैसे /24 के लिए 24)।",
        "तुरंत Network ID, Broadcast IP, Subnet Mask और Usable Host Range देखें।",
      ],
      faqs: [
        {
          question: "कुल IP में से 2 पते क्यों घटाए जाते हैं?",
          answer: "पहला IP नेटवर्क के लिए और अंतिम IP ब्रॉडकास्ट के लिए आरक्षित होता है।",
        },
        {
          question: "/24 का सबनेट मास्क क्या होता है?",
          answer: "255.255.255.0 और इसमें 254 Usable Hosts होते हैं।",
        },
      ],
    },
  },
  "json-formatter": {
    en: {
      title: "How to Format & Validate JSON Online",
      steps: [
        "Paste your JSON object or array into the editor.",
        "Click Beautify (2 Spaces) to indent cleanly or Minify for compact output.",
        "If there is a missing comma or quote, the exact syntax error appears immediately.",
      ],
      faqs: [
        {
          question: "Is my JSON data sent to any server?",
          answer:
            "No, JSON.parse and JSON.stringify run 100% locally in your browser.",
        },
        {
          question: "Can I validate API responses for college projects?",
          answer:
            "Yes, paste any REST API JSON response to format and inspect it cleanly.",
        },
      ],
    },
    gu: {
      title: "JSON ઓનલાઈન ફોર્મેટ અને વેલિડેટ કેવી રીતે કરવું",
      steps: [
        "એડિટરમાં તમારો JSON ડેટા પેસ્ટ કરો.",
        "Beautify (2 Spaces) કે Minify દબાવો.",
        "જો કોઈ સિન્ટેક્સ ભૂલ હશે તો તરત જ દેખાશે.",
      ],
      faqs: [
        {
          question: "શું મારો JSON ડેટા સર્વર પર જાય છે?",
          answer: "ના, બધું જ તમારા બ્રાઉઝરમાં લોકલી થાય છે.",
        },
        {
          question: "શું કોલેજ પ્રોજેક્ટના API ડેટા માટે વાપરી શકાય?",
          answer: "હા, કોઈ પણ API JSON રિસ્પોન્સ તરત ફોર્મેટ કરી શકાય છે.",
        },
      ],
    },
    hi: {
      title: "JSON ऑनलाइन फॉर्मेट और वैलिडेट कैसे करें",
      steps: [
        "एडिटर में अपना JSON डेटा पेस्ट करें।",
        "Beautify (2 Spaces) या Minify पर क्लिक करें।",
        "यदि कोई सिंटैक्स गलती होगी तो तुरंत दिख जाएगी।",
      ],
      faqs: [
        {
          question: "क्या मेरा JSON डेटा सर्वर पर जाता है?",
          answer: "नहीं, सब कुछ आपके ब्राउज़र में लोकली प्रोसेस होता है।",
        },
        {
          question: "क्या कॉलेज प्रोजेक्ट के API डेटा के लिए उपयोग कर सकते हैं?",
          answer: "हाँ, किसी भी API JSON को साफ फॉर्मेट कर सकते हैं।",
        },
      ],
    },
  },
  "expense-splitter": {
    en: {
      title: "How to Split Hostel & Group Expenses",
      steps: [
        "Add all roommates or project teammates and enter how much each person paid.",
        "Check the Equal Share per person calculated automatically.",
        "Follow the Who Pays Whom list to settle balances in the fewest transfers.",
      ],
      faqs: [
        {
          question: "Does it minimize the number of transactions?",
          answer:
            "Yes, it matches the highest debtor with the highest creditor to minimize transfers.",
        },
        {
          question: "Do I need to install an app or sign in?",
          answer:
            "No, it works instantly in your browser with zero sign-up.",
        },
      ],
    },
    gu: {
      title: "હોસ્ટેલ અને ગ્રુપ ખર્ચ કેવી રીતે વહેંચવો",
      steps: [
        "દરેક રૂમમેટ કે મિત્રનું નામ અને તેમણે ચૂકવેલી રકમ નાખો.",
        "વ્યક્તિ દીઠ સરખો ભાગ (Equal Share) આપમેળે ગણાશે.",
        "Who Pays Whom લિસ્ટ જોઈને તરત હિસાબ પૂરો કરો.",
      ],
      faqs: [
        {
          question: "શું આ ઓછામાં ઓછા ટ્રાન્ઝેક્શનમાં હિસાબ બતાવે છે?",
          answer: "હા, તે સૌથી સરળ સેટલમેન્ટ બતાવે છે.",
        },
        {
          question: "શું કોઈ એપ ડાઉનલોડ કે લોગિન કરવાની જરૂર છે?",
          answer: "ના, બિલકુલ ફ્રી અને સીધું બ્રાઉઝરમાં ચાલે છે.",
        },
      ],
    },
    hi: {
      title: "हॉस्टल और ग्रुप खर्च कैसे बांटें",
      steps: [
        "सभी रूममेट्स या दोस्तों के नाम और उनके द्वारा खर्च की गई राशि दर्ज करें।",
        "प्रति व्यक्ति बराबर हिस्सा अपने आप निकल आएगा।",
        "Who Pays Whom लिस्ट देखकर तुरंत हिसाब सेटल करें।",
      ],
      faqs: [
        {
          question: "क्या यह कम से कम ट्रांजेक्शन में हिसाब दिखाता है?",
          answer: "हाँ, यह सबसे आसान सेटलमेंट बताता है।",
        },
        {
          question: "क्या इसके लिए लॉगिन या ऐप की जरूरत है?",
          answer: "नहीं, यह बिना लॉगिन के सीधे ब्राउज़र में चलता है।",
        },
      ],
    },
  },
  "regex-tester": {
    en: {
      title: "How to Test Regular Expressions Online",
      steps: [
        "Enter your Regex pattern or pick a quick preset (Email, Mobile, Date, Numbers).",
        "Set flags like g (global), i (case-insensitive), or m (multiline).",
        "Paste your sample text and view all matched substrings immediately.",
      ],
      faqs: [
        {
          question: "Which Regex engine does this use?",
          answer:
            "It uses the standard JavaScript RegExp engine built into your browser.",
        },
        {
          question: "Is my test data sent anywhere?",
          answer: "No, all matching happens locally in your browser.",
        },
      ],
    },
    gu: {
      title: "ઓનલાઈન Regex પેટર્ન કેવી રીતે ટેસ્ટ કરવી",
      steps: [
        "તમારો Regex પેટર્ન લખો અથવા Email/Mobile/Date પ્રીસેટ પસંદ કરો.",
        "g, i, m જેવા ફ્લેગ્સ સેટ કરો.",
        "ટેક્સ્ટ પેસ્ટ કરીને બધા મેચ થયેલા પરિણામો તરત જુઓ.",
      ],
      faqs: [
        {
          question: "આ કયું Regex એન્જિન વાપરે છે?",
          answer: "તમારા બ્રાઉઝરનું સ્ટાન્ડર્ડ JavaScript RegExp એન્જિન.",
        },
        {
          question: "શું મારો ડેટા સર્વર પર જાય છે?",
          answer: "ના, બધું જ તમારા બ્રાઉઝરમાં લોકલી થાય છે.",
        },
      ],
    },
    hi: {
      title: "ऑनलाइन Regex पैटर्न कैसे टेस्ट करें",
      steps: [
        "अपना Regex पैटर्न लिखें या Email/Mobile/Date प्रीसेट चुनें।",
        "g, i, m जैसे फ्लैग सेट करें।",
        "सैंपल टेक्स्ट पेस्ट करके सभी मैच किए गए परिणाम तुरंत देखें।",
      ],
      faqs: [
        {
          question: "यह किस Regex इंजन का उपयोग करता है?",
          answer: "यह आपके ब्राउज़र के मानक JavaScript RegExp इंजन पर चलता है।",
        },
        {
          question: "क्या मेरा डेटा कहीं भेजा जाता है?",
          answer: "नहीं, सारी मैचिंग आपके ब्राउज़र में लोकली होती है।",
        },
      ],
    },
  },
  "markdown-notes": {
    en: {
      title: "How to Convert Markdown Notes to PDF or HTML",
      steps: [
        "Write or paste your Markdown notes (# Headings, **Bold**, *Italic*, - Lists, `Code`).",
        "See the formatted document live on the right.",
        "Click Print / Save as PDF for clean printable notes or Copy HTML.",
      ],
      faqs: [
        {
          question: "Is my Markdown text uploaded to any server?",
          answer: "No, rendering happens 100% locally in your browser.",
        },
        {
          question: "Can I use this for GitHub README.md previews?",
          answer:
            "Yes, paste your README.md content to preview headings, lists, and code snippets.",
        },
      ],
    },
    gu: {
      title: "Markdown નોટ્સને PDF કે HTML માં કેવી રીતે બદલવી",
      steps: [
        "ડાબી બાજુ Markdown નોટ્સ લખો (# Headings, **Bold**, - Lists, `Code`).",
        "જમણી બાજુ લાઇવ પ્રિવ્યુ જુઓ.",
        "Print / Save as PDF અથવા Copy HTML દબાવો.",
      ],
      faqs: [
        {
          question: "શું મારી નોટ્સ સર્વર પર અપલોડ થાય છે?",
          answer: "ના, 100% તમારા બ્રાઉઝરમાં જ રેન્ડર થાય છે.",
        },
        {
          question: "શું GitHub README.md માટે વાપરી શકાય?",
          answer: "હા, README.md નો લાઇવ પ્રિવ્યુ જોવા માટે ઉત્તમ છે.",
        },
      ],
    },
    hi: {
      title: "Markdown नोट्स को PDF या HTML में कैसे बदलें",
      steps: [
        "बाईं ओर Markdown नोट्स लिखें (# Headings, **Bold**, - Lists, `Code`)।",
        "दाईं ओर लाइव प्रीव्यू देखें।",
        "Print / Save as PDF या Copy HTML पर क्लिक करें।",
      ],
      faqs: [
        {
          question: "क्या मेरे नोट्स सर्वर पर अपलोड होते हैं?",
          answer: "नहीं, यह 100% आपके ब्राउज़र में लोकली रेंडर होता है।",
        },
        {
          question: "क्या इसे GitHub README.md प्रीव्यू के लिए उपयोग कर सकते हैं?",
          answer: "हाँ, आप README.md का लाइव प्रीव्यू देख सकते हैं।",
        },
      ],
    },
  },
  "complex-calculator": {
    en: {
      title: "How to Solve Complex Numbers (a + bi) & Polar Form",
      steps: [
        "Enter the real and imaginary parts of z₁ = a + bi and z₂ = c + di.",
        "Instantly view z₁ + z₂, z₁ − z₂, z₁ × z₂, and z₁ ÷ z₂.",
        "Check Magnitude |z₁| = √(a² + b²) and Angle θ₁ in degrees.",
      ],
      faqs: [
        {
          question: "How is Polar Form calculated?",
          answer: "Magnitude r = √(a² + b²) and angle θ = atan2(b, a) in degrees.",
        },
        {
          question: "What if z₂ is 0 + 0i during division?",
          answer: "Division by zero is undefined and clearly marked.",
        },
      ],
    },
    gu: {
      title: "કોમ્પ્લેક્સ નંબર (a + bi) અને Polar Form કેવી રીતે ગણવો",
      steps: [
        "z₁ = a + bi અને z₂ = c + di ના Real અને Imaginary ભાગ નાખો.",
        "તરત જ સરવાળા, બાદબાકી, ગુણાકાર અને ભાગાકાર જુઓ.",
        "નીચે Magnitude |z₁| અને Angle θ₁ જુઓ.",
      ],
      faqs: [
        {
          question: "Polar Form કેવી રીતે ગણાય છે?",
          answer: "Magnitude r = √(a² + b²) અને કોણ θ = atan2(b, a) ડિગ્રીમાં.",
        },
        {
          question: "જો z₂ = 0 + 0i હોય તો?",
          answer: "શૂન્ય વડે ભાગાકાર અશક્ય (Undefined) દર્શાવે છે.",
        },
      ],
    },
    hi: {
      title: "कॉम्प्लेक्स नंबर (a + bi) और Polar Form कैसे हल करें",
      steps: [
        "z₁ = a + bi और z₂ = c + di के वास्तविक और काल्पनिक भाग दर्ज करें।",
        "तुरंत जोड़, घटाव, गुणा और भाग देखें।",
        "परिमाण |z₁| और कोण θ₁ डिग्री में जांचें।",
      ],
      faqs: [
        {
          question: "Polar Form कैसे निकलता है?",
          answer: "परिमाण r = √(a² + b²) और कोण θ = atan2(b, a) डिग्री में।",
        },
        {
          question: "यदि भाग देते समय z₂ = 0 + 0i हो तो?",
          answer: "शून्य से भाग Undefined दिखाया जाता है।",
        },
      ],
    },
  },
  "timezone-converter": {
    en: {
      title: "How to Convert IST to US, UK, UTC & Australia Time",
      steps: [
        "Select the Date and Time in India Standard Time (IST).",
        "Instantly see the exact local time in UTC, US Eastern, US Pacific, UK London, and Sydney.",
        "Daylight Saving Time (EDT/PDT/BST) is handled automatically by your browser.",
      ],
      faqs: [
        {
          question: "Does this handle US & UK Daylight Saving Time?",
          answer:
            "Yes, it uses Intl.DateTimeFormat with IANA timezones so summer/winter time shifts are automatically accurate.",
        },
        {
          question: "Who is this tool useful for?",
          answer:
            "Students applying to foreign universities (USA, UK, Canada, Australia) or attending international webinars and GRE/TOEFL slots.",
        },
      ],
    },
    gu: {
      title: "IST ને USA, UK, UTC અને ઓસ્ટ્રેલિયા સમયમાં કેવી રીતે બદલવું",
      steps: [
        "ભારતીય સમય (IST) મુજબ તારીખ અને સમય પસંદ કરો.",
        "તરત જ UTC, US Eastern, US Pacific, UK London અને Sydney નો સમય જુઓ.",
        "Daylight Saving Time આપમેળે ગણાય છે.",
      ],
      faqs: [
        {
          question: "શું આ Daylight Saving Time આપમેળે સંભાળે છે?",
          answer: "હા, IANA ટાઇમઝોન મુજબ ઉનાળો/શિયાળો સમય આપમેળે સાચો બતાવે છે.",
        },
        {
          question: "આ કોના માટે ઉપયોગી છે?",
          answer: "વિદેશ અભ્યાસ (GRE, IELTS, TOEFL) અને એડમિશન ડેડલાઇન્સ માટે.",
        },
      ],
    },
    hi: {
      title: "IST को USA, UK, UTC और ऑस्ट्रेलिया समय में कैसे बदलें",
      steps: [
        "भारतीय समय (IST) में तारीख और समय चुनें।",
        "तुरंत UTC, US Eastern, US Pacific, UK London और Sydney का समय देखें।",
        "Daylight Saving Time अपने आप समायोजित होता है।",
      ],
      faqs: [
        {
          question: "क्या यह Daylight Saving Time को अपने आप संभालता है?",
          answer: "हाँ, यह IANA टाइमज़ोन से सटीक स्थानीय समय दिखाता है।",
        },
        {
          question: "यह किसके लिए उपयोगी है?",
          answer: "विदेशी यूनिवर्सिटी आवेदन, IELTS, GRE और TOEFL परीक्षा स्लॉट के लिए।",
        },
      ],
    },
  },
  "coordinate-geometry": {
    en: {
      title: "How to Use the Coordinate Geometry Calculator",
      steps: [
        "Enter coordinates for Point 1 (x₁, y₁) and Point 2 (x₂, y₂).",
        "Instantly view Distance √((x₂−x₁)² + (y₂−y₁)²) and Midpoint.",
        "Check Slope (m) and Straight Line Equation y = mx + c.",
      ],
      faqs: [
        {
          question: "What happens if x₁ equals x₂?",
          answer:
            "That represents a vertical line, so Slope is undefined and the equation is x = x₁.",
        },
        {
          question: "Can I enter negative coordinates?",
          answer: "Yes, negative integers and decimals are fully supported.",
        },
      ],
    },
    gu: {
      title: "કોઓર્ડિનેટ જીઓમેટ્રી કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "બિંદુ 1 (x₁, y₁) અને બિંદુ 2 (x₂, y₂) ના યામ નાખો.",
        "તરત જ Distance અને Midpoint જુઓ.",
        "Slope (m) અને રેખાનું સમીકરણ y = mx + c મેળવો.",
      ],
      faqs: [
        {
          question: "જો x₁ અને x₂ સરખા હોય તો?",
          answer: "તે ઊભી રેખા છે, તેથી Slope Undefined અને સમીકરણ x = x₁ બને.",
        },
        {
          question: "શું નેગેટિવ નંબર ચાલે?",
          answer: "હા, નેગેટિવ અને દશાંશ બંને ચાલે છે.",
        },
      ],
    },
    hi: {
      title: "कोऑर्डिनेट ज्योमेट्री कैलकुलेटर का उपयोग कैसे करें",
      steps: [
        "बिंदु 1 (x₁, y₁) और बिंदु 2 (x₂, y₂) के निर्देशांक दर्ज करें।",
        "तुरंत Distance और Midpoint देखें।",
        "Slope (m) और सीधी रेखा का समीकरण y = mx + c प्राप्त करें।",
      ],
      faqs: [
        {
          question: "यदि x₁ और x₂ बराबर हों तो क्या होगा?",
          answer: "यह एक ऊर्ध्वाधर रेखा है, इसलिए Slope Undefined और समीकरण x = x₁ होता है।",
        },
        {
          question: "क्या नेगेटिव संख्या डाल सकते हैं?",
          answer: "हाँ, नेगेटिव और दशमलव दोनों पूरी तरह सपोर्टेड हैं।",
        },
      ],
    },
  },
  "sql-formatter": {
    en: {
      title: "How to Format SQL Queries Online",
      steps: [
        "Paste your SELECT, JOIN, INSERT, or UPDATE SQL query.",
        "Click Format SQL to uppercase keywords and break clauses cleanly onto new lines.",
        "Click Copy SQL to paste directly into your DBMS lab file or report.",
      ],
      faqs: [
        {
          question: "Are my SQL queries sent to any server?",
          answer: "No, all formatting runs locally inside your browser.",
        },
        {
          question: "Can I also compress SQL into a single line?",
          answer: "Yes, click Minify to 1 Line anytime.",
        },
      ],
    },
    gu: {
      title: "SQL ક્વેરી ઓનલાઈન ફોર્મેટ કેવી રીતે કરવી",
      steps: [
        "તમારી SELECT, JOIN, INSERT કે UPDATE ક્વેરી પેસ્ટ કરો.",
        "Format SQL દબાવો એટલે બધા કીવર્ડ્સ કેપિટલ અને વ્યવસ્થિત ગોઠવાઈ જશે.",
        "Copy SQL દબાવીને DBMS લેબ ફાઇલમાં પેસ્ટ કરો.",
      ],
      faqs: [
        {
          question: "શું મારી SQL ક્વેરી સર્વર પર જાય છે?",
          answer: "ના, બધું જ તમારા બ્રાઉઝરમાં લોકલી થાય છે.",
        },
        {
          question: "શું 1 લાઇનમાં મિનિફાય કરી શકાય?",
          answer: "હા, Minify to 1 Line બટન વાપરી શકાય.",
        },
      ],
    },
    hi: {
      title: "SQL क्वेरी ऑनलाइन फॉर्मेट कैसे करें",
      steps: [
        "अपनी SELECT, JOIN, INSERT या UPDATE क्वेरी पेस्ट करें।",
        "Format SQL पर क्लिक करें ताकि कीवर्ड बड़े अक्षरों में और नई लाइन पर सेट हो जाएं।",
        "Copy SQL दबाकर अपनी DBMS फाइल में पेस्ट करें।",
      ],
      faqs: [
        {
          question: "क्या मेरी SQL क्वेरी सर्वर पर जाती है?",
          answer: "नहीं, सारी प्रोसेसिंग आपके ब्राउज़र में लोकली होती है।",
        },
        {
          question: "क्या एक लाइन में मिनिफाई कर सकते हैं?",
          answer: "हाँ, Minify to 1 Line बटन का उपयोग करें।",
        },
      ],
    },
  },
  "team-randomizer": {
    en: {
      title: "How to Generate Random Project Teams & Viva Order",
      steps: [
        "Paste the list of student names (separated by new lines or commas).",
        "Choose how many teams you want and click Generate Random Teams.",
        "Or click Pick 1 Random Student for fair viva / presentation turns.",
      ],
      faqs: [
        {
          question: "Can I use this to shuffle viva or presentation order?",
          answer:
            "Yes, set Number of Teams to 1 and click Generate Random Teams to get a shuffled list order.",
        },
        {
          question: "Are the names saved or sent anywhere?",
          answer: "No, shuffling happens locally inside your browser.",
        },
      ],
    },
    gu: {
      title: "રેન્ડમ પ્રોજેક્ટ ટીમ અને વાઇવા ક્રમ કેવી રીતે બનાવવો",
      steps: [
        "વિદ્યાર્થીઓના નામ અલ્પવિરામ કે નવી લાઇનમાં પેસ્ટ કરો.",
        "ટીમની સંખ્યા પસંદ કરી Generate Random Teams દબાવો.",
        "અથવા કોઈ એક નામ પસંદ કરવા Pick 1 Random Student દબાવો.",
      ],
      faqs: [
        {
          question: "શું વાઇવા ક્રમ શફલ કરવા વાપરી શકાય?",
          answer: "હા, Number of Teams માં 1 રાખીને Generate દબાવવાથી આખી યાદી શફલ થઈ જશે.",
        },
        {
          question: "શું નામ ક્યાંય સેવ થાય છે?",
          answer: "ના, બધું જ તમારા બ્રાઉઝરમાં લોકલી થાય છે.",
        },
      ],
    },
    hi: {
      title: "रैंडम प्रोजेक्ट टीम और वाइवा क्रम कैसे बनाएं",
      steps: [
        "छात्रों के नाम कॉमा या नई लाइन में पेस्ट करें।",
        "टीमों की संख्या चुनें और Generate Random Teams दबाएं।",
        "या किसी एक छात्र को चुनने के लिए Pick 1 Random Student दबाएं।",
      ],
      faqs: [
        {
          question: "क्या वाइवा या प्रेजेंटेशन क्रम शफल कर सकते हैं?",
          answer: "हाँ, टीम की संख्या 1 रखकर Generate दबाने से पूरी लिस्ट शफल हो जाएगी।",
        },
        {
          question: "क्या नाम कहीं सेव होते हैं?",
          answer: "नहीं, यह पूरी तरह आपके ब्राउज़र में लोकली चलता है।",
        },
      ],
    },
  },
  "morse-code": {
    en: {
      title: "How to Translate & Play Morse Code",
      steps: [
        "Type any English text or numbers in the Plain Text box to encode into Morse Code.",
        "Or paste Morse symbols (dots . , dashes - , and / between words) to decode back to text.",
        "Click Play Morse Audio to hear the standard 650 Hz dot-dash signal.",
      ],
      faqs: [
        {
          question: "How are words separated in Morse Code?",
          answer:
            "Letters are separated by a single space, and words are separated by a forward slash (/).",
        },
        {
          question: "Does audio playback require any external files?",
          answer:
            "No, it generates clean sine-wave tones using your browser's Web Audio API.",
        },
      ],
    },
    gu: {
      title: "મોર્સ કોડ ટ્રાન્સલેટ અને ઓડિયો પ્લે કેવી રીતે કરવો",
      steps: [
        "Plain Text બોક્સમાં અંગ્રેજી ટેક્સ્ટ કે નંબર લખો.",
        "અથવા મોર્સ કોડ (. - અને /) લખીને ટેક્સ્ટમાં ફેરવો.",
        "ઓડિયો બીપ સાંભળવા Play Morse Audio દબાવો.",
      ],
      faqs: [
        {
          question: "શબ્દો કેવી રીતે અલગ થાય છે?",
          answer: "અક્ષરો વચ્ચે સ્પેસ અને શબ્દો વચ્ચે / મુકાય છે.",
        },
        {
          question: "શું ઓડિયો માટે ઇન્ટરનેટ જોઈએ?",
          answer: "ના, Web Audio API વડે બ્રાઉઝરમાં જ બીપ વાગે છે.",
        },
      ],
    },
    hi: {
      title: "मोर्स कोड कैसे ट्रांसलेट करें और ऑडियो सुनें",
      steps: [
        "Plain Text बॉक्स में अंग्रेजी टेक्स्ट या नंबर लिखें।",
        "या मोर्स कोड (. - और /) पेस्ट करके वापस टेक्स्ट में बदलें।",
        "ऑडियो सिग्नल सुनने के लिए Play Morse Audio दबाएं।",
      ],
      faqs: [
        {
          question: "मोर्स कोड में शब्द कैसे अलग किए जाते हैं?",
          answer: "अक्षरों के बीच स्पेस और शब्दों के बीच / लगाया जाता है।",
        },
        {
          question: "क्या ऑडियो के लिए बाहरी फाइल चाहिए?",
          answer: "नहीं, यह ब्राउज़र के Web Audio API से सीधे टोन बजाता है।",
        },
      ],
    },
  },
  "csv-table-converter": {
    en: {
      title: "How to Convert CSV or Excel to Markdown Table / JSON",
      steps: [
        "Paste comma-separated (CSV) or tab-separated (copied from Excel) rows on the left.",
        "Pick Markdown Table or JSON Array format.",
        "Click Copy to paste into your README.md, project report, or code.",
      ],
      faqs: [
        {
          question: "Does this work when copying cells directly from Excel?",
          answer:
            "Yes, Excel copies cells separated by tabs, which are automatically detected and converted.",
        },
        {
          question: "Is my table data uploaded anywhere?",
          answer: "No, all conversion runs locally in your browser.",
        },
      ],
    },
    gu: {
      title: "CSV કે Excel ને Markdown Table / JSON માં કેવી રીતે બદલવું",
      steps: [
        "ડાબી બાજુ CSV અથવા Excel માંથી કોપી કરેલી લાઇનો પેસ્ટ કરો.",
        "Markdown Table કે JSON Array પસંદ કરો.",
        "Copy દબાવીને README કે રિપોર્ટમાં પેસ્ટ કરો.",
      ],
      faqs: [
        {
          question: "શું Excel માંથી સીધું કોપી કરીને પેસ્ટ કરી શકાય?",
          answer: "હા, Excel ની ટેબ-સેપરેટેડ લાઇનો આપમેળે કન્વર્ટ થાય છે.",
        },
        {
          question: "શું મારો ડેટા સર્વર પર જાય છે?",
          answer: "ના, બધું જ તમારા બ્રાઉઝરમાં લોકલી થાય છે.",
        },
      ],
    },
    hi: {
      title: "CSV या Excel को Markdown Table / JSON में कैसे बदलें",
      steps: [
        "बाईं ओर CSV या Excel से कॉपी की गई पंक्तियां पेस्ट करें।",
        "Markdown Table या JSON Array चुनें।",
        "Copy दबाकर अपने README या कोड में पेस्ट करें।",
      ],
      faqs: [
        {
          question: "क्या Excel से सीधे कॉपी करके पेस्ट कर सकते हैं?",
          answer: "हाँ, Excel के टैब-सेपरेटेड कॉलम अपने आप बदल जाते हैं।",
        },
        {
          question: "क्या मेरा डेटा कहीं अपलोड होता है?",
          answer: "नहीं, सब कुछ आपके ब्राउज़र में लोकली होता है।",
        },
      ],
    },
  },
  "color-converter": {
    en: {
      title: "How to Pick & Convert HEX, RGB, and HSL Colors",
      steps: [
        "Use the color picker box or enter a 6-digit HEX code (e.g. #2563EB).",
        "Instantly view the equivalent RGB and HSL CSS values.",
        "Click the Copy icon next to any format to paste into your CSS.",
      ],
      faqs: [
        {
          question: "Which color format is best for CSS?",
          answer:
            "All three (HEX, RGB, and HSL) work in all modern browsers; HSL is easiest for adjusting lightness and saturation.",
        },
        {
          question: "Does this work offline?",
          answer: "Yes, it runs 100% locally in your browser.",
        },
      ],
    },
    gu: {
      title: "HEX, RGB અને HSL કલર કેવી રીતે પસંદ અને કન્વર્ટ કરવા",
      steps: [
        "કલર પિકર બોક્સ વાપરો અથવા HEX કોડ લખો (જેમ કે #2563EB).",
        "તરત જ RGB અને HSL વેલ્યુ જુઓ.",
        "Copy આઇકોન દબાવીને CSS માં પેસ્ટ કરો.",
      ],
      faqs: [
        {
          question: "CSS માટે કયું ફોર્મેટ શ્રેષ્ઠ છે?",
          answer: "ત્રણેય ફોર્મેટ ચાલે છે; HSL થી બ્રાઇટનેસ બદલવી સરળ પડે છે.",
        },
        {
          question: "શું તે ઓફલાઇન ચાલે છે?",
          answer: "હા, 100% તમારા બ્રાઉઝરમાં ચાલે છે.",
        },
      ],
    },
    hi: {
      title: "HEX, RGB और HSL कलर कैसे चुनें और बदलें",
      steps: [
        "कलर पिकर बॉक्स का उपयोग करें या 6-अंक का HEX कोड डालें।",
        "तुरंत RGB और HSL CSS कोड देखें।",
        "Copy आइकन दबाकर अपने CSS में पेस्ट करें।",
      ],
      faqs: [
        {
          question: "CSS के लिए कौन सा कलर फॉर्मेट बेहतर है?",
          answer: "तीनों आधुनिक ब्राउज़र में चलते हैं; HSL से शेड बदलना आसान होता है।",
        },
        {
          question: "क्या यह ऑफलाइन काम करता है?",
          answer: "हाँ, यह 100% आपके ब्राउज़र में लोकली चलता है।",
        },
      ],
    },
  },
  "aspect-ratio-calculator": {
    en: {
      title: "How to Calculate Aspect Ratio & Proportional Dimensions",
      steps: [
        "Enter Original Width and Original Height (or pick a preset like Full HD, 4:5, Passport, or A4).",
        "Enter your desired Target Width to calculate the exact matching Height.",
        "Use these dimensions in our Photo Resizer so your image never looks stretched.",
      ],
      faqs: [
        {
          question: "Why is keeping the same aspect ratio important?",
          answer:
            "Resizing with the same ratio prevents photos, faces, and posters from looking squished or stretched.",
        },
        {
          question: "What is Instagram's 4:5 portrait ratio in pixels?",
          answer: "1080 × 1350 px is the standard 4:5 Instagram post size.",
        },
      ],
    },
    gu: {
      title: "એસ્પેક્ટ રેશિયો અને રિસાઇઝ સાઇઝ કેવી રીતે ગણવી",
      steps: [
        "Original Width અને Height નાખો (અથવા Full HD, 4:5, Passport પ્રીસેટ પસંદ કરો).",
        "નવી Width નાખો એટલે ચોક્કસ Height આપમેળે મળશે.",
        "ફોટો ખેંચાયા વગર રિસાઇઝ કરવા માટે આ સાઇઝ વાપરો.",
      ],
      faqs: [
        {
          question: "સમાન Aspect Ratio કેમ જરૂરી છે?",
          answer: "તેનાથી ફોટો કે પોસ્ટર દબાયેલો કે ખેંચાયેલો દેખાતો નથી.",
        },
        {
          question: "Instagram 4:5 સાઇઝ કેટલી હોય છે?",
          answer: "1080 × 1350 px.",
        },
      ],
    },
    hi: {
      title: "एस्पेक्ट रेशियो और रीसाइज़ साइज कैसे निकालें",
      steps: [
        "Original Width और Height डालें (या Full HD, 4:5, Passport प्रीसेट चुनें)।",
        "नई Target Width डालते ही सटीक Height अपने आप निकल आएगी।",
        "फोटो को बिना खिंचे रीसाइज़ करने के लिए इन मापों का उपयोग करें।",
      ],
      faqs: [
        {
          question: "समान Aspect Ratio क्यों जरूरी है?",
          answer: "इससे फोटो या पोस्टर खिंचा या दबा हुआ नहीं दिखता।",
        },
        {
          question: "Instagram 4:5 पोर्ट्रेट साइज क्या है?",
          answer: "1080 × 1350 px।",
        },
      ],
    },
  },
  "url-encoder": {
    en: {
      title: "How to Encode, Decode & Create URL Slugs",
      steps: [
        "Paste a URL, query parameter, or article title.",
        "Click URL Encode (%20), URL Decode, or Convert to URL Slug.",
        "Click Copy to use the result in your web project or API.",
      ],
      faqs: [
        {
          question: "What is URL encoding used for?",
          answer:
            "It replaces spaces and special characters with %XX sequences so URLs and API query strings work safely.",
        },
        {
          question: "What is a URL slug?",
          answer:
            "A clean, lowercase, hyphen-separated string (e.g. college-exam-notes-2026) used in web page URLs.",
        },
      ],
    },
    gu: {
      title: "URL Encode, Decode અને Slug કેવી રીતે બનાવવો",
      steps: [
        "URL, ક્વેરી સ્ટ્રિંગ કે ટાઇટલ પેસ્ટ કરો.",
        "URL Encode, URL Decode, કે Convert to URL Slug દબાવો.",
        "Copy દબાવીને તમારા વેબ પ્રોજેક્ટમાં વાપરો.",
      ],
      faqs: [
        {
          question: "URL Encoding શેના માટે વપરાય છે?",
          answer: "સ્પેસ અને સ્પેશિયલ અક્ષરોને %20 જેવા સુરક્ષિત કોડમાં ફેરવવા માટે.",
        },
        {
          question: "URL Slug શું છે?",
          answer: "વેબ પેજ લિંક માટે હાઇફન (-) સાથેનું નાનું અને સ્વચ્છ નામ.",
        },
      ],
    },
    hi: {
      title: "URL Encode, Decode और Slug कैसे बनाएं",
      steps: [
        "URL, क्वेरी पैरामीटर या शीर्षक पेस्ट करें।",
        "URL Encode, URL Decode, या Convert to URL Slug पर क्लिक करें।",
        "Copy दबाकर अपने वेब प्रोजेक्ट में उपयोग करें।",
      ],
      faqs: [
        {
          question: "URL Encoding क्यों उपयोग होती है?",
          answer: "यह स्पेस और विशेष चिह्नों को %20 जैसे सुरक्षित कोड में बदलती है।",
        },
        {
          question: "URL Slug क्या होता है?",
          answer: "वेब पेज लिंक के लिए छोटे अक्षरों और हाइफन (-) वाला साफ नाम।",
        },
      ],
    },
  },
  "gpa-scale-converter": {
    en: {
      title: "How to Convert 10-Point CGPA to 4.0 US & German GPA",
      steps: [
        "Select 10-Point CGPA or Percentage (%) as your input.",
        "Enter your overall university score.",
        "View your estimated 4.0 US GPA and German Modified Bavarian Grade.",
      ],
      faqs: [
        {
          question: "What is a good German grade on the 1.0–4.0 scale?",
          answer:
            "In Germany, 1.0 is the highest grade and 4.0 is the minimum passing grade; anything below 2.0 is considered very good.",
        },
        {
          question: "Do US universities require official WES evaluation?",
          answer:
            "Many US/Canadian universities accept self-reported 10-point CGPA or request an official WES evaluation during admission.",
        },
      ],
    },
    gu: {
      title: "10-પોઇન્ટ CGPA ને 4.0 US અને જર્મન GPA માં કેવી રીતે બદલવો",
      steps: [
        "10-Point CGPA અથવા Percentage (%) પસંદ કરો.",
        "તમારો કુલ યુનિવર્સિટી સ્કોર નાખો.",
        "તરત જ અંદાજિત 4.0 US GPA અને German Grade જુઓ.",
      ],
      faqs: [
        {
          question: "જર્મનીમાં 1.0–4.0 સ્કેલ પર સારો ગ્રેડ કયો ગણાય?",
          answer: "જર્મનીમાં 1.0 શ્રેષ્ઠ અને 4.0 પાસિંગ ગ્રેડ છે; 2.0 થી ઓછો ગ્રેડ ખૂબ સારો ગણાય છે.",
        },
        {
          question: "શું US યુનિવર્સિટીમાં WES જરૂરી હોય છે?",
          answer: "ઘણી યુનિવર્સિટી સેલ્ફ-રિપોર્ટેડ CGPA સ્વીકારે છે અથવા WES માંગે છે.",
        },
      ],
    },
    hi: {
      title: "10-पॉइंट CGPA को 4.0 US और जर्मन GPA में कैसे बदलें",
      steps: [
        "10-Point CGPA या Percentage (%) चुनें।",
        "अपना कुल यूनिवर्सिटी स्कोर दर्ज करें।",
        "तुरंत अनुमानित 4.0 US GPA और German Grade देखें।",
      ],
      faqs: [
        {
          question: "जर्मनी में 1.0–4.0 स्केल पर अच्छा ग्रेड क्या है?",
          answer: "जर्मनी में 1.0 सर्वोच्च और 4.0 पासिंग ग्रेड है; 2.0 से कम बहुत अच्छा माना जाता है।",
        },
        {
          question: "क्या US यूनिवर्सिटी में WES जरूरी होता है?",
          answer: "कई यूनिवर्सिटी सेल्फ-रिपोर्टेड CGPA स्वीकार करती हैं या WES मांगती हैं।",
        },
      ],
    },
  },
  "vector-calculator": {
    en: {
      title: "How to Calculate Dot Product, Cross Product & Angle",
      steps: [
        "Enter the i, j, k components of Vector A and Vector B.",
        "Instantly view Dot Product (scalar) and Cross Product (vector).",
        "Check Magnitudes |A|, |B| and Angle θ between the two vectors.",
      ],
      faqs: [
        {
          question: "When are two vectors perpendicular?",
          answer:
            "When their Dot Product (A · B) equals 0, the angle between them is 90°.",
        },
        {
          question: "Can I use this for 2D vectors?",
          answer: "Yes, simply leave the third (k) component as 0.",
        },
      ],
    },
    gu: {
      title: "3D વેક્ટરનો Dot Product, Cross Product અને Angle કેવી રીતે ગણવો",
      steps: [
        "વેક્ટર A અને વેક્ટર B ના i, j, k ઘટકો નાખો.",
        "તરત જ Dot Product (A·B) અને Cross Product (A×B) જુઓ.",
        "નીચે |A|, |B| અને ખૂણો θ તપાસો.",
      ],
      faqs: [
        {
          question: "બે વેક્ટર લંબ (Perpendicular) ક્યારે હોય?",
          answer: "જ્યારે તેમનો Dot Product (A · B) = 0 થાય ત્યારે ખૂણો 90° હોય છે.",
        },
        {
          question: "શું 2D વેક્ટર માટે વાપરી શકાય?",
          answer: "હા, ત્રીજો ઘટક (k) 0 રાખો.",
        },
      ],
    },
    hi: {
      title: "3D वेक्टर का Dot Product, Cross Product और Angle कैसे निकालें",
      steps: [
        "वेक्टर A और वेक्टर B के i, j, k घटक दर्ज करें।",
        "तुरंत Dot Product (A·B) और Cross Product (A×B) देखें।",
        "परिमाण |A|, |B| और कोण θ जांचें।",
      ],
      faqs: [
        {
          question: "दो वेक्टर लंबवत (Perpendicular) कब होते हैं?",
          answer: "जब उनका Dot Product (A · B) = 0 हो, तब कोण 90° होता है।",
        },
        {
          question: "क्या इसे 2D वेक्टर के लिए उपयोग कर सकते हैं?",
          answer: "हाँ, तीसरा घटक (k) 0 रखें।",
        },
      ],
    },
  },
  "text-diff": {
    en: {
      title: "How to Compare Two Texts or Code Snippets",
      steps: [
        "Paste the Original version on the left and the Modified version on the right.",
        "View line-by-line differences highlighted in green (+) and red (−).",
        "Check the summary badges for exact Same, Added, and Removed line counts.",
      ],
      faqs: [
        {
          question: "Is my code or essay uploaded to a server?",
          answer: "No, comparison runs 100% locally inside your browser.",
        },
        {
          question: "Can I compare JSON, SQL, or Java/Python code?",
          answer: "Yes, any plain text or programming code works cleanly.",
        },
      ],
    },
    gu: {
      title: "બે ટેક્સ્ટ કે કોડની સરખામણી કેવી રીતે કરવી",
      steps: [
        "ડાબી બાજુ Original અને જમણી બાજુ Modified ટેક્સ્ટ પેસ્ટ કરો.",
        "લીલા (+) અને લાલ (−) રંગમાં લાઇન-બાય-લાઇન ફેરફારો જુઓ.",
        "ઉપર Same, Added અને Removed લાઇનની સંખ્યા જુઓ.",
      ],
      faqs: [
        {
          question: "શું મારો કોડ કે નિબંધ સર્વર પર જાય છે?",
          answer: "ના, સરખામણી 100% તમારા બ્રાઉઝરમાં જ થાય છે.",
        },
        {
          question: "શું JSON, SQL કે Python કોડ સરખાવી શકાય?",
          answer: "હા, કોઈ પણ ટેક્સ્ટ કે કોડ સરખાવી શકાય છે.",
        },
      ],
    },
    hi: {
      title: "दो टेक्स्ट या कोड की तुलना कैसे करें",
      steps: [
        "बाईं ओर Original और दाईं ओर Modified टेक्स्ट पेस्ट करें।",
        "हरे (+) और लाल (−) रंग में लाइन-दर-लाइन अंतर देखें।",
        "ऊपर Same, Added और Removed लाइनों की संख्या देखें।",
      ],
      faqs: [
        {
          question: "क्या मेरा कोड या निबंध सर्वर पर जाता है?",
          answer: "नहीं, तुलना 100% आपके ब्राउज़र में लोकली होती है।",
        },
        {
          question: "क्या JSON, SQL या Python कोड की तुलना कर सकते हैं?",
          answer: "हाँ, किसी भी प्लेन टेक्स्ट या कोड की तुलना की जा सकती है।",
        },
      ],
    },
  },
  "base64-encoder": {
    en: {
      title: "How to Encode & Decode Base64 Strings",
      steps: [
        "Paste plain text or a Base64-encoded string into the editor.",
        "Click Encode to Base64 or Decode from Base64.",
        "Click Copy to paste the result into your code or API request.",
      ],
      faqs: [
        {
          question: "Does this support Unicode / Gujarati / Hindi text?",
          answer:
            "Yes, it uses UTF-8 TextEncoder and TextDecoder so all Unicode characters encode and decode safely.",
        },
        {
          question: "Is my data sent anywhere?",
          answer: "No, encoding and decoding run 100% locally in your browser.",
        },
      ],
    },
    gu: {
      title: "Base64 Encode અને Decode કેવી રીતે કરવું",
      steps: [
        "એડિટરમાં સાદો ટેક્સ્ટ અથવા Base64 સ્ટ્રિંગ પેસ્ટ કરો.",
        "Encode to Base64 કે Decode from Base64 દબાવો.",
        "Copy દબાવીને તમારા કોડમાં વાપરો.",
      ],
      faqs: [
        {
          question: "શું આ ગુજરાતી કે હિન્દી ટેક્સ્ટ સપોર્ટ કરે છે?",
          answer: "હા, UTF-8 સપોર્ટ હોવાથી બધા યુનિકોડ અક્ષરો સલામત રીતે કન્વર્ટ થાય છે.",
        },
        {
          question: "શું મારો ડેટા સર્વર પર જાય છે?",
          answer: "ના, બધું જ તમારા બ્રાઉઝરમાં લોકલી થાય છે.",
        },
      ],
    },
    hi: {
      title: "Base64 Encode और Decode कैसे करें",
      steps: [
        "एडिटर में सादा टेक्स्ट या Base64 स्ट्रिंग पेस्ट करें।",
        "Encode to Base64 या Decode from Base64 दबाएं।",
        "Copy दबाकर अपने कोड में पेस्ट करें।",
      ],
      faqs: [
        {
          question: "क्या यह हिंदी या गुजराती टेक्स्ट सपोर्ट करता है?",
          answer: "हाँ, UTF-8 सपोर्ट के कारण सभी यूनिकोड अक्षर सही से बदलते हैं।",
        },
        {
          question: "क्या मेरा डेटा कहीं भेजा जाता है?",
          answer: "नहीं, यह 100% आपके ब्राउज़र में लोकली चलता है।",
        },
      ],
    },
  },
  "exif-privacy-remover": {
    en: {
      title: "How to Remove EXIF & GPS Metadata from Photos",
      steps: [
        "Select any photo taken from your phone or camera.",
        "Your browser automatically redraws the pixels onto a fresh HTML5 Canvas, removing all EXIF, GPS coordinates, and device tags.",
        "Click Download Clean JPG for a privacy-safe photo.",
      ],
      faqs: [
        {
          question: "What personal info is hidden inside phone photos?",
          answer:
            "Smartphone photos often store exact GPS latitude/longitude, camera model, and date/time in EXIF headers.",
        },
        {
          question: "Does this reduce image dimensions?",
          answer: "No, it preserves the exact original pixel width and height.",
        },
      ],
    },
    gu: {
      title: "ફોટામાંથી EXIF અને GPS લોકેશન કેવી રીતે હટાવવું",
      steps: [
        "તમારા ફોન કે કેમેરાનો ફોટો પસંદ કરો.",
        "બ્રાઉઝર આપમેળે બધો EXIF અને GPS ડેટા દૂર કરી સ્વચ્છ JPG બનાવશે.",
        "Download Clean JPG દબાવીને સેવ કરો.",
      ],
      faqs: [
        {
          question: "ફોટામાં કઈ અંગત માહિતી છુપાયેલી હોય છે?",
          answer: "ફોનના ફોટામાં GPS લોકેશન, મોબાઇલ મોડલ અને તારીખ હોઈ શકે છે.",
        },
        {
          question: "શું ફોટાની ક્વોલિટી કે સાઇઝ ઘટે છે?",
          answer: "ના, મૂળ Width અને Height જળવાઈ રહે છે.",
        },
      ],
    },
    hi: {
      title: "फोटो से EXIF और GPS मेटाडेटा कैसे हटाएं",
      steps: [
        "अपने फोन या कैमरे से ली गई कोई भी फोटो चुनें।",
        "आपका ब्राउज़र सभी EXIF, GPS लोकेशन और डिवाइस टैग हटाकर साफ JPG बनाएगा।",
        "Download Clean JPG पर क्लिक करके सेव करें।",
      ],
      faqs: [
        {
          question: "फोन की फोटो में क्या छिपा होता है?",
          answer: "स्मार्टफोन फोटो में अक्सर सटीक GPS लोकेशन, कैमरा मॉडल और समय सेव होता है।",
        },
        {
          question: "क्या इससे फोटो की डायमेंशन कम होती है?",
          answer: "नहीं, मूल पिक्सेल चौड़ाई और ऊंचाई बनी रहती है।",
        },
      ],
    },
  },
  "weighted-grade-calculator": {
    en: {
      title: "How to Calculate Weighted Course Grades",
      steps: [
        "Enter each grading component (Assignments, Labs, Mid-Sem, Final Exam).",
        "Enter your percentage score and the syllabus weight (%) for each.",
        "Instantly view your normalized weighted course percentage.",
      ],
      faqs: [
        {
          question: "What if my weights don't add up to 100% yet?",
          answer:
            "The calculator normalizes by your Total Weight so you can see your current standing mid-semester.",
        },
        {
          question: "Can I add extra quizzes or attendance marks?",
          answer: "Yes, click Add Row to include any number of components.",
        },
      ],
    },
    gu: {
      title: "વેઇટેડ કોર્સ ગ્રેડ કેવી રીતે ગણવો",
      steps: [
        "Assignments, Labs, Mid-Sem અને Final Exam ના નામ નાખો.",
        "દરેકના સ્કોર (%) અને સિલેબસ વેઇટેજ (%) નાખો.",
        "તરત જ કુલ વેઇટેડ ટકાવારી જુઓ.",
      ],
      faqs: [
        {
          question: "જો વેઇટેજનો સરવાળો 100% ન હોય તો?",
          answer: "કેલ્ક્યુલેટર કુલ વેઇટેજ મુજબ નોર્મલાઇઝ કરીને વર્તમાન ટકા બતાવે છે.",
        },
        {
          question: "શું વધુ કોમ્પોનન્ટ ઉમેરી શકાય?",
          answer: "હા, Add Row બટનથી ઉમેરી શકાય છે.",
        },
      ],
    },
    hi: {
      title: "वेटेड कोर्स ग्रेड कैसे कैलकुलेट करें",
      steps: [
        "Assignments, Labs, Mid-Sem और Final Exam के नाम दर्ज करें।",
        "प्रत्येक का स्कोर (%) और वेटेज (%) डालें।",
        "तुरंत अपना कुल वेटेड कोर्स प्रतिशत देखें।",
      ],
      faqs: [
        {
          question: "यदि वेटेज का योग 100% न हो तो?",
          answer: "कैलकुलेटर कुल वेटेज के हिसाब से नॉर्मलाइज़ करके वर्तमान स्कोर दिखाता है।",
        },
        {
          question: "क्या अतिरिक्त क्विज़ जोड़ सकते हैं?",
          answer: "हाँ, Add Row बटन से कितने भी घटक जोड़ सकते हैं।",
        },
      ],
    },
  },
  "study-hours-allocator": {
    en: {
      title: "How to Allocate Daily Study Hours by Subject Difficulty",
      steps: [
        "Enter how many hours per day you can study (e.g. 6 hours).",
        "Add your subjects and mark each as Easy (1×), Medium (2×), or Hard (3×).",
        "Follow the automatically calculated daily time split for balanced preparation.",
      ],
      faqs: [
        {
          question: "How are weights assigned to Easy, Medium, and Hard?",
          answer:
            "Easy gets weight 1, Medium gets weight 2, and Hard gets weight 3, so tougher subjects receive 3× more time than easy ones.",
        },
        {
          question: "Can I use this with the Pomodoro Study Timer?",
          answer:
            "Yes, allocate your hours here and run focused sessions with our Study Timer.",
        },
      ],
    },
    gu: {
      title: "વિષય મુજબ રોજના અભ્યાસના કલાક કેવી રીતે વહેંચવા",
      steps: [
        "તમે રોજ કેટલા કલાક વાંચી શકો છો તે નાખો (દા.ત. 6 કલાક).",
        "વિષયો ઉમેરીને Easy, Medium, કે Hard પસંદ કરો.",
        "દરેક વિષયને ફાળવેલો સમય તરત જુઓ.",
      ],
      faqs: [
        {
          question: "Easy, Medium અને Hard ને કેવી રીતે સમય મળે છે?",
          answer: "Easy ને 1×, Medium ને 2× અને Hard વિષયને 3× સમય મળે છે.",
        },
        {
          question: "શું Study Timer સાથે વાપરી શકાય?",
          answer: "હા, અહીંથી સમય નક્કી કરી Study Timer થી અભ્યાસ કરી શકાય.",
        },
      ],
    },
    hi: {
      title: "विषय की कठिनाई के अनुसार पढ़ाई के घंटे कैसे बांटें",
      steps: [
        "रोजाना कुल पढ़ाई के घंटे दर्ज करें (जैसे 6 घंटे)।",
        "विषय जोड़कर Easy, Medium या Hard चुनें।",
        "हर विषय के लिए तय समय तुरंत देखें।",
      ],
      faqs: [
        {
          question: "Easy, Medium और Hard को समय कैसे मिलता है?",
          answer: "Easy को 1×, Medium को 2× और Hard विषय को 3× समय मिलता है।",
        },
        {
          question: "क्या इसे Study Timer के साथ उपयोग कर सकते हैं?",
          answer: "हाँ, यहाँ समय तय करके हमारे Study Timer से पढ़ाई करें।",
        },
      ],
    },
  },
  "number-properties": {
    en: {
      title: "How to Check Prime, Armstrong, Palindrome & Divisors",
      steps: [
        "Enter any whole number between 0 and 1,000,000.",
        "Instantly see Prime/Composite, Even/Odd, Perfect Square, Palindrome, and Armstrong badges.",
        "View Sum of Digits and the complete list of Divisors.",
      ],
      faqs: [
        {
          question: "What is an Armstrong number?",
          answer:
            "A number equal to the sum of its own digits raised to the power of the number of digits (e.g. 153 = 1³ + 5³ + 3³).",
        },
        {
          question: "Is 1 a prime number?",
          answer: "No, 1 is neither prime nor composite; 2 is the smallest prime.",
        },
      ],
    },
    gu: {
      title: "Prime, Armstrong, Palindrome અને Divisors કેવી રીતે તપાસવા",
      steps: [
        "0 થી 1,000,000 વચ્ચેની કોઈ પણ સંખ્યા નાખો.",
        "તરત જ Prime, Even/Odd, Perfect Square, Palindrome અને Armstrong જુઓ.",
        "નીચે અંકોનો સરવાળો અને બધા અવયવો (Divisors) જુઓ.",
      ],
      faqs: [
        {
          question: "Armstrong સંખ્યા કોને કહેવાય?",
          answer: "જે સંખ્યા તેના અંકોની ઘાતના સરવાળા બરાબર હોય (જેમ કે 153 = 1³ + 5³ + 3³).",
        },
        {
          question: "શું 1 અવિભાજ્ય (Prime) સંખ્યા છે?",
          answer: "ના, સૌથી નાની Prime સંખ્યા 2 છે.",
        },
      ],
    },
    hi: {
      title: "Prime, Armstrong, Palindrome और Divisors कैसे जांचें",
      steps: [
        "0 से 1,000,000 के बीच कोई भी पूर्ण संख्या दर्ज करें।",
        "तुरंत Prime, Even/Odd, Perfect Square, Palindrome और Armstrong बैज देखें।",
        "अंकों का योग और सभी भाजक (Divisors) जांचें।",
      ],
      faqs: [
        {
          question: "Armstrong संख्या क्या होती है?",
          answer: "ऐसी संख्या जो अपने अंकों की घात के योग के बराबर हो (जैसे 153 = 1³ + 5³ + 3³)।",
        },
        {
          question: "क्या 1 अभाज्य (Prime) संख्या है?",
          answer: "नहीं, सबसे छोटी अभाज्य संख्या 2 है।",
        },
      ],
    },
  },
  "running-pace-calculator": {
    en: {
      title: "How to Plan 400m Track Laps for Police & Army PET",
      steps: [
        "Select a preset (1600m, 5000m, 800m) or enter your custom distance in meters.",
        "Enter your target qualification time in Minutes and Seconds.",
        "View the exact time per 400m round, pace per km, and required speed in km/h.",
      ],
      faqs: [
        {
          question: "How many 400m rounds are in a 1600m race?",
          answer: "A 1600m race equals 4 complete laps on a standard 400m track.",
        },
        {
          question: "How many 400m rounds are in a 5km (5000m) race?",
          answer: "5000 meters equals 12.5 laps on a 400m track.",
        },
      ],
    },
    gu: {
      title: "પોલીસ અને આર્મી દોડ માટે 400m લેપ ટાઇમ કેવી રીતે ગણવો",
      steps: [
        "1600m, 5000m કે કસ્ટમ અંતર (મીટરમાં) પસંદ કરો.",
        "તમારો ટાર્ગેટ સમય મિનિટ અને સેકન્ડમાં નાખો.",
        "તરત જ દરેક 400m રાઉન્ડનો સમય અને km/h સ્પીડ જુઓ.",
      ],
      faqs: [
        {
          question: "1600m દોડમાં 400m ના કેટલા રાઉન્ડ થાય?",
          answer: "કુલ 4 પૂર્ણ રાઉન્ડ થાય.",
        },
        {
          question: "5km (5000m) માં કેટલા રાઉન્ડ થાય?",
          answer: "કુલ 12.5 રાઉન્ડ થાય.",
        },
      ],
    },
    hi: {
      title: "पुलिस और आर्मी PET दौड़ के लिए 400m लैप टाइम कैसे प्लान करें",
      steps: [
        "1600m, 5000m या कस्टम दूरी (मीटर में) चुनें।",
        "अपना लक्ष्य समय मिनट और सेकंड में दर्ज करें।",
        "तुरंत प्रति 400m लैप का समय और km/h स्पीड देखें।",
      ],
      faqs: [
        {
          question: "1600m दौड़ में 400m के कितने चक्कर होते हैं?",
          answer: "कुल 4 पूरे चक्कर होते हैं।",
        },
        {
          question: "5km (5000m) में कितने चक्कर होते हैं?",
          answer: "कुल 12.5 चक्कर होते हैं।",
        },
      ],
    },
  },
  "formula-cheatsheet": {
    en: {
      title: "How to Use the Quick Exam Formula Cheat Sheet",
      steps: [
        "Filter by Maths, Physics, CS & SQL, or Shortcuts — or type in the search box.",
        "Review key formulas and commands right before your exam or viva.",
        "Click Print / Save as PDF to keep an offline copy.",
      ],
      faqs: [
        {
          question: "Can I print this cheat sheet without search bars?",
          answer:
            "Yes, the search bar and print button are hidden automatically when printing.",
        },
        {
          question: "Does this work offline?",
          answer: "Yes, all formulas load locally in your browser.",
        },
      ],
    },
    gu: {
      title: "પરીક્ષા ફોર્મ્યુલા ચીટ શીટ કેવી રીતે વાપરવી",
      steps: [
        "Maths, Physics, CS & SQL, કે Shortcuts ફિલ્ટર કરો અથવા સર્ચ કરો.",
        "પરીક્ષા કે વાઇવા પહેલા મહત્વના સૂત્રો ઝડપથી વાંચો.",
        "Print / Save as PDF દબાવીને ઓફલાઇન કોપી સેવ કરો.",
      ],
      faqs: [
        {
          question: "શું પ્રિન્ટ કરતી વખતે સર્ચ બોક્સ આવશે?",
          answer: "ના, પ્રિન્ટમાં સર્ચ બોક્સ અને બટનો આપમેળે છુપાઈ જાય છે.",
        },
        {
          question: "શું તે ઓફલાઇન ચાલે છે?",
          answer: "હા, બધા સૂત્રો તમારા બ્રાઉઝરમાં લોકલી લોડ થાય છે.",
        },
      ],
    },
    hi: {
      title: "परीक्षा फॉर्मूला चीट शीट का उपयोग कैसे करें",
      steps: [
        "Maths, Physics, CS & SQL, या Shortcuts फ़िल्टर करें या सर्च करें।",
        "परीक्षा या वाइवा से पहले मुख्य फॉर्मूले तुरंत रिवाइज करें।",
        "Print / Save as PDF पर क्लिक करके ऑफलाइन कॉपी सेव करें।",
      ],
      faqs: [
        {
          question: "क्या प्रिंट करते समय सर्च बार दिखेगा?",
          answer: "नहीं, प्रिंट में सर्च बार और बटन अपने आप छिप जाते हैं।",
        },
        {
          question: "क्या यह ऑफलाइन चलता है?",
          answer: "हाँ, सभी फॉर्मूले आपके ब्राउज़र में लोकली लोड होते हैं।",
        },
      ],
    },
  },
  "scientific-notation": {
    en: {
      title: "How to Convert Decimal to Scientific Notation",
      steps: [
        "Type any decimal (e.g. 0.000456) or E-notation (e.g. 6.022e23).",
        "View Scientific Notation (a × 10ⁿ), E-Notation, and Power of 10 instantly.",
        "Use it for Physics, Chemistry constants, and JEE/NEET numericals.",
      ],
      faqs: [
        {
          question: "What is E-notation?",
          answer:
            "E-notation writes × 10^n using the letter 'e', such as 4.56e-4 for 4.56 × 10⁻⁴.",
        },
        {
          question: "Can I enter Avogadro's number like 6.022e23?",
          answer: "Yes, both standard decimals and e-notation are accepted.",
        },
      ],
    },
    gu: {
      title: "Decimal ને Scientific Notation માં કેવી રીતે બદલવું",
      steps: [
        "કોઈ પણ સંખ્યા (દા.ત. 0.000456 અથવા 6.022e23) નાખો.",
        "તરત જ Scientific Notation (a × 10ⁿ) અને E-Notation જુઓ.",
        "ફિઝિક્સ અને કેમિસ્ટ્રીના દાખલામાં સરળતાથી વાપરો.",
      ],
      faqs: [
        {
          question: "E-notation શું છે?",
          answer: "× 10^n ને ટૂંકમાં 'e' વડે લખવાની રીત (દા.ત. 4.56e-4).",
        },
        {
          question: "શું 6.022e23 જેવી મોટી સંખ્યા ચાલે?",
          answer: "હા, બંને પ્રકારની સંખ્યા સપોર્ટ થાય છે.",
        },
      ],
    },
    hi: {
      title: "दशमलव को साइंटिफिक नोटेशन में कैसे बदलें",
      steps: [
        "कोई भी संख्या (जैसे 0.000456 या 6.022e23) दर्ज करें।",
        "तुरंत Scientific Notation (a × 10ⁿ) और E-Notation देखें।",
        "फिजिक्स, केमिस्ट्री और JEE/NEET प्रश्नों में उपयोग करें।",
      ],
      faqs: [
        {
          question: "E-notation क्या होता है?",
          answer: "× 10^n को 'e' के रूप में लिखने का तरीका, जैसे 4.56e-4।",
        },
        {
          question: "क्या 6.022e23 जैसी बड़ी संख्या डाल सकते हैं?",
          answer: "हाँ, दोनों प्रकार की संख्याएं सपोर्टेड हैं।",
        },
      ],
    },
  },
  "html-escape": {
    en: {
      title: "How to Escape & Unescape HTML Entities",
      steps: [
        "Paste your HTML snippet or escaped entities into the editor.",
        "Click Escape HTML to convert <, >, &, quotes into safe entities, or Unescape HTML to reverse it.",
        "Click Copy to paste directly into your HTML page or report.",
      ],
      faqs: [
        {
          question: "Why do developers escape HTML characters?",
          answer:
            "Escaping prevents browsers from executing pasted HTML tags as live code and prevents XSS issues.",
        },
        {
          question: "Is any text sent to a server?",
          answer: "No, all conversions run locally in your browser.",
        },
      ],
    },
    gu: {
      title: "HTML એન્ટિટીઝ Escape અને Unescape કેવી રીતે કરવી",
      steps: [
        "તમારો HTML કોડ કે ટેક્સ્ટ પેસ્ટ કરો.",
        "Escape HTML અથવા Unescape HTML દબાવો.",
        "Copy દબાવીને તમારા વેબ પેજ કે રિપોર્ટમાં વાપરો.",
      ],
      faqs: [
        {
          question: "HTML કેરેક્ટર Escape કેમ કરવામાં આવે છે?",
          answer: "બ્રાઉઝર ટેગને કોડ તરીકે ચલાવે નહીં અને XSS થી સુરક્ષિત રહે તે માટે.",
        },
        {
          question: "શું ટેક્સ્ટ સર્વર પર જાય છે?",
          answer: "ના, બધું જ તમારા બ્રાઉઝરમાં લોકલી થાય છે.",
        },
      ],
    },
    hi: {
      title: "HTML एंटिटीज़ Escape और Unescape कैसे करें",
      steps: [
        "अपना HTML कोड या टेक्स्ट एडिटर में पेस्ट करें।",
        "Escape HTML या Unescape HTML पर क्लिक करें।",
        "Copy दबाकर अपने वेब पेज या रिपोर्ट में पेस्ट करें।",
      ],
      faqs: [
        {
          question: "HTML कैरेक्टर Escape क्यों किए जाते हैं?",
          answer: "ताकि ब्राउज़र पेस्ट किए गए टैग को लाइव कोड के रूप में न चलाए।",
        },
        {
          question: "क्या कोई डेटा सर्वर पर जाता है?",
          answer: "नहीं, सब कुछ आपके ब्राउज़र में लोकली होता है।",
        },
      ],
    },
  },
  "mental-maths-drill": {
    en: {
      title: "How to Improve Calculation Speed with Mental Maths Drill",
      steps: [
        "Click Start 60s Drill.",
        "Type the answer and press Enter (or Next) to jump immediately to the next question.",
        "Track your score and accuracy % after 60 seconds.",
      ],
      faqs: [
        {
          question: "Which types of questions are included?",
          answer:
            "Two-digit addition, subtraction, multiplication, and squares (11² to 29²).",
        },
        {
          question: "Does it work on mobile keyboards?",
          answer: "Yes, the numeric keypad opens automatically on phones.",
        },
      ],
    },
    gu: {
      title: "મેન્ટલ મેથ્સ ડ્રિલથી ગણતરીની ઝડપ કેવી રીતે વધારવી",
      steps: [
        "Start 60s Drill બટન દબાવો.",
        "જવાબ લખીને Enter દબાવો જેથી તરત જ આગળનો પ્રશ્ન આવે.",
        "60 સેકન્ડ પછી તમારો કુલ સ્કોર અને Accuracy % જુઓ.",
      ],
      faqs: [
        {
          question: "કયા પ્રકારના પ્રશ્નો પૂછાય છે?",
          answer: "બે અંકના સરવાળા, બાદબાકી, ગુણાકાર અને 11² થી 29² ના વર્ગ.",
        },
        {
          question: "શું મોબાઇલમાં સરળતાથી ચાલે?",
          answer: "હા, મોબાઇલમાં નંબર કીપેડ આપમેળે ખુલે છે.",
        },
      ],
    },
    hi: {
      title: "मेंटल मैथ्स ड्रिल से गणना की गति कैसे बढ़ाएं",
      steps: [
        "Start 60s Drill पर क्लिक करें।",
        "जवाब लिखकर Enter दबाएं ताकि तुरंत अगला प्रश्न आए।",
        "60 सेकंड बाद अपना कुल स्कोर और सटीकता % देखें।",
      ],
      faqs: [
        {
          question: "किस प्रकार के प्रश्न शामिल हैं?",
          answer: "दो अंकों का जोड़, घटाव, गुणा और वर्ग (11² से 29²)।",
        },
        {
          question: "क्या यह मोबाइल पर आसानी से चलता है?",
          answer: "हाँ, फोन में नंबर कीपैड अपने आप खुलता है।",
        },
      ],
    },
  },
  "multi-exam-age-checker": {
    en: {
      title: "How to Check Age Eligibility for Multiple Sarkari Exams",
      steps: [
        "Enter your Date of Birth and the reference cut-off date.",
        "Select your Category (GEN, OBC +3 yrs, or SC/ST +5 yrs).",
        "Instantly see your eligibility across UPSC, GPSC, SSC, IBPS, Police, and NEET.",
      ],
      faqs: [
        {
          question: "Should I still verify the official exam notification?",
          answer:
            "Yes, always verify exact cut-off dates and post-specific age limits in the official recruitment notification.",
        },
        {
          question: "Does NEET UG have an upper age limit?",
          answer:
            "As per NMC rules, there is currently no upper age limit for NEET UG.",
        },
      ],
    },
    gu: {
      title: "બધી સરકારી પરીક્ષાઓની ઉંમર લાયકાત કેવી રીતે તપાસવી",
      steps: [
        "તમારી જન્મ તારીખ (DOB) અને ગણતરીની તારીખ નાખો.",
        "તમારી કેટેગરી પસંદ કરો (GEN, OBC +3 વર્ષ, SC/ST +5 વર્ષ).",
        "તરત જ UPSC, GPSC, SSC, IBPS, પોલીસ અને NEET માટે લાયકાત જુઓ.",
      ],
      faqs: [
        {
          question: "શું સત્તાવાર નોટિફિકેશન પણ જોવું જોઈએ?",
          answer: "હા, દરેક ભરતીની ચોક્કસ કટ-ઓફ તારીખ સત્તાવાર જાહેરાતમાં તપાસવી.",
        },
        {
          question: "શું NEET UG માટે મહત્તમ ઉંમર મર્યાદા છે?",
          answer: "હાલના નિયમો મુજબ NEET UG માટે ઉપલી વય મર્યાદા નથી.",
        },
      ],
    },
    hi: {
      title: "सभी सरकारी परीक्षाओं की आयु पात्रता कैसे जांचें",
      steps: [
        "अपनी जन्मतिथि (DOB) और संदर्भ तिथि दर्ज करें।",
        "अपनी श्रेणी चुनें (GEN, OBC +3 वर्ष, SC/ST +5 वर्ष)।",
        "तुरंत UPSC, GPSC, SSC, IBPS, पुलिस और NEET की पात्रता देखें।",
      ],
      faqs: [
        {
          question: "क्या आधिकारिक अधिसूचना भी जांचनी चाहिए?",
          answer: "हाँ, हमेशा आधिकारिक भर्ती नोटिफिकेशन में सटीक कट-ऑफ तिथि जांचें।",
        },
        {
          question: "क्या NEET UG के लिए अधिकतम आयु सीमा है?",
          answer: "वर्तमान नियमों के अनुसार NEET UG के लिए कोई ऊपरी आयु सीमा नहीं है।",
        },
      ],
    },
  },
  "trig-calculator": {
    en: {
      title: "How to Find Trigonometric Ratios & Standard Values",
      steps: [
        "Enter any angle in Degrees or Radians.",
        "Instantly view all 6 trigonometric ratios: sin, cos, tan, cosec, sec, and cot.",
        "Use the Standard Angles table below for quick exam revision.",
      ],
      faqs: [
        {
          question: "How do I convert Degrees to Radians?",
          answer: "Multiply degrees by π / 180 (e.g. 90° = π/2 ≈ 1.5708 rad).",
        },
        {
          question: "Why is tan(90°) undefined?",
          answer:
            "Because tan(θ) = sin(θ) / cos(θ) and cos(90°) = 0, dividing by zero is undefined.",
        },
      ],
    },
    gu: {
      title: "ત્રિકોણમિતિ મૂલ્યો અને સ્ટાન્ડર્ડ ટેબલ કેવી રીતે વાપરવું",
      steps: [
        "Degrees અથવા Radians માં કોઈ પણ ખૂણો નાખો.",
        "તરત જ sin, cos, tan, cosec, sec, cot ના મૂલ્યો જુઓ.",
        "પરીક્ષાના રિવિઝન માટે નીચેનું Standard Table વાપરો.",
      ],
      faqs: [
        {
          question: "Degrees ને Radians માં કેવી રીતે ફેરવવું?",
          answer: "ડિગ્રીને π / 180 વડે ગુણો.",
        },
        {
          question: "tan(90°) કેમ અવ્યાખ્યાયિત (∞) છે?",
          answer: "કારણ કે cos(90°) = 0 થાય છે.",
        },
      ],
    },
    hi: {
      title: "त्रिकोणमिति अनुपात और मानक कोण टेबल कैसे देखें",
      steps: [
        "Degrees या Radians में कोई भी कोण दर्ज करें।",
        "तुरंत sin, cos, tan, cosec, sec और cot के मान देखें।",
        "त्वरित रिवीजन के लिए नीचे दी गई Standard Table उपयोग करें।",
      ],
      faqs: [
        {
          question: "Degrees को Radians में कैसे बदलें?",
          answer: "डिग्री को π / 180 से गुणा करें।",
        },
        {
          question: "tan(90°) अनिर्धारित (∞) क्यों होता है?",
          answer: "क्योंकि cos(90°) = 0 होता है।",
        },
      ],
    },
  },
  "scholarship-eligibility": {
    en: {
      title: "How to Check Scholarship Eligibility & Prepare Documents",
      steps: [
        "Enter your Annual Family Income (as per Income Certificate) and Last Exam Percentage.",
        "Select your Category and Course Level.",
        "Review eligible schemes and prepare your Income, Caste, Marksheet, and Fee Receipt PDFs.",
      ],
      faqs: [
        {
          question: "What documents are usually needed for MYSY & Digital Gujarat?",
          answer:
            "Income Certificate, Caste/EWS Certificate, Aadhaar Card, Bank Passbook, Marksheet, Bonafide, and Fee Receipt.",
        },
        {
          question: "Is this an official government portal?",
          answer:
            "No, this is an informational eligibility helper; always apply on the official mysy.guj.nic.in, digitalgujarat.gov.in, or scholarships.gov.in portals.",
        },
      ],
    },
    gu: {
      title: "સ્કોલરશિપ લાયકાત કેવી રીતે તપાસવી",
      steps: [
        "તમારી વાર્ષિક કુટુંબની આવક અને છેલ્લી પરીક્ષાના ટકા નાખો.",
        "તમારી કેટેગરી અને કોર્સ પસંદ કરો.",
        "યોગ્ય સ્કીમ મુજબ જરૂરી ડોક્યુમેન્ટ્સ તૈયાર કરો.",
      ],
      faqs: [
        {
          question: "કયા ડોક્યુમેન્ટ્સની જરૂર પડે છે?",
          answer: "આવકનો દાખલો, જાતિનો દાખલો, આધાર કાર્ડ, બેંક પાસબુક, માર્કશીટ અને ફી રિસિપ્ટ.",
        },
        {
          question: "અરજી ક્યાં કરવી?",
          answer: "સત્તાવાર mysy.guj.nic.in, digitalgujarat.gov.in અથવા scholarships.gov.in પર.",
        },
      ],
    },
    hi: {
      title: "स्कॉलरशिप पात्रता कैसे जांचें",
      steps: [
        "अपनी वार्षिक पारिवारिक आय और पिछली परीक्षा का प्रतिशत दर्ज करें।",
        "अपनी श्रेणी और कोर्स चुनें।",
        "पात्र योजनाओं के अनुसार जरूरी दस्तावेज तैयार रखें।",
      ],
      faqs: [
        {
          question: "आमतौर पर कौन से दस्तावेज लगते हैं?",
          answer: "आय प्रमाण पत्र, जाति प्रमाण पत्र, आधार कार्ड, बैंक पासबुक, मार्कशीट और फीस रसीद।",
        },
        {
          question: "आवेदन कहाँ करें?",
          answer: "आधिकारिक पोर्टल mysy.guj.nic.in, digitalgujarat.gov.in या scholarships.gov.in पर।",
        },
      ],
    },
  },
  "qr-scanner": {
    en: {
      title: "How to Scan a QR Code from a Screenshot or Image",
      steps: [
        "Upload or select any JPG, PNG, or WebP image containing a QR code.",
        "Your browser decodes the QR code locally without uploading the image.",
        "Click Copy Text or Open Link immediately.",
      ],
      faqs: [
        {
          question: "Which browsers support native QR image scanning?",
          answer:
            "Google Chrome, Microsoft Edge, and Android Chrome support the built-in BarcodeDetector API.",
        },
        {
          question: "Can I also create a QR code for my resume or Drive folder?",
          answer:
            "Yes, use our QR Code Generator tool to create high-resolution QR codes.",
        },
      ],
    },
    gu: {
      title: "ફોટા કે સ્ક્રીનશોટમાંથી QR કોડ કેવી રીતે સ્કેન કરવો",
      steps: [
        "QR કોડ ધરાવતો કોઈ પણ JPG, PNG, કે WebP ફોટો અપલોડ કરો.",
        "બ્રાઉઝર લોકલી QR કોડ વાંચી લેશે.",
        "Copy Text અથવા Open Link દબાવો.",
      ],
      faqs: [
        {
          question: "કયા બ્રાઉઝરમાં ચાલે છે?",
          answer: "Google Chrome, Edge અને Android Chrome માં સરસ ચાલે છે.",
        },
        {
          question: "શું QR કોડ બનાવી પણ શકાય?",
          answer: "હા, અમારા QR Code Generator ટૂલથી બનાવી શકાય છે.",
        },
      ],
    },
    hi: {
      title: "स्क्रीनशॉट या इमेज से QR कोड कैसे स्कैन करें",
      steps: [
        "QR कोड वाली कोई भी JPG, PNG या WebP इमेज अपलोड करें।",
        "आपका ब्राउज़र लोकली QR कोड को डिकोड कर लेगा।",
        "Copy Text या Open Link पर क्लिक करें।",
      ],
      faqs: [
        {
          question: "यह किन ब्राउज़रों में चलता है?",
          answer: "Google Chrome, Edge और Android Chrome में यह बिल्ट-इन चलता है।",
        },
        {
          question: "क्या नया QR कोड भी बना सकते हैं?",
          answer: "हाँ, हमारे QR Code Generator टूल से बना सकते हैं।",
        },
      ],
    },
  },
  "percentage-change": {
    en: {
      title: "How to Calculate Percentage Increase or Decrease",
      steps: [
        "Enter your Previous Score / Value and New Score / Value.",
        "View the exact Percentage Increase (+) or Decrease (−) immediately.",
        "Check the Net Difference between both scores.",
      ],
      faqs: [
        {
          question: "What is the formula for percentage change?",
          answer:
            "Percentage Change = ((New Value − Old Value) / |Old Value|) × 100.",
        },
        {
          question: "Can I use this for aptitude and profit/loss questions?",
          answer:
            "Yes, it works for mock test comparison, Maths aptitude, and financial growth.",
        },
      ],
    },
    gu: {
      title: "ટકાવારી વધારો કે ઘટાડો (% Change) કેવી રીતે ગણવો",
      steps: [
        "જૂનો સ્કોર (Previous) અને નવો સ્કોર (New) નાખો.",
        "તરત જ % વધારો (+) કે ઘટાડો (−) જુઓ.",
        "બંને સ્કોર વચ્ચેનો કુલ તફાવત જુઓ.",
      ],
      faqs: [
        {
          question: "% Change નો ફોર્મ્યુલા શું છે?",
          answer: "((New Value − Old Value) / |Old Value|) × 100.",
        },
        {
          question: "શું એપ્ટિટ્યુડ માટે વાપરી શકાય?",
          answer: "હા, મોક ટેસ્ટ અને ગણિતના દાખલા બંને માટે ઉપયોગી છે.",
        },
      ],
    },
    hi: {
      title: "प्रतिशत वृद्धि या कमी (% Change) कैसे निकालें",
      steps: [
        "अपना पुराना स्कोर (Previous) और नया स्कोर (New) दर्ज करें।",
        "तुरंत % वृद्धि (+) या कमी (−) देखें।",
        "दोनों के बीच का कुल अंतर जांचें।",
      ],
      faqs: [
        {
          question: "% Change का सूत्र क्या है?",
          answer: "((New Value − Old Value) / |Old Value|) × 100।",
        },
        {
          question: "क्या इसे एप्टीट्यूड के लिए उपयोग कर सकते हैं?",
          answer: "हाँ, मॉक टेस्ट तुलना और गणित के सवालों दोनों के लिए उपयोगी है।",
        },
      ],
    },
  },
  "bitwise-calculator": {
    en: {
      title: "How to Use the Bitwise Operator Calculator",
      steps: [
        "Enter two integers A and B, plus the bit shift count.",
        "Inspect the Binary representations of A and B.",
        "View AND, OR, XOR, Left Shift, and Right Shift results in both Binary and Decimal.",
      ],
      faqs: [
        {
          question: "What does Left Shift (<< 1) do?",
          answer:
            "Shifting left by 1 bit multiplies an integer by 2 (e.g. 5 << 1 = 10).",
        },
        {
          question: "What is the difference between & and ^ (XOR)?",
          answer:
            "AND (&) gives 1 only when both bits are 1; XOR (^) gives 1 when the two bits are different.",
        },
      ],
    },
    gu: {
      title: "બિટવાઇઝ ઓપરેટર કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "બે સંખ્યા A અને B તથા Shift Bits નાખો.",
        "A અને B નું Binary સ્વરૂપ જુઓ.",
        "તરત જ AND, OR, XOR, Left Shift અને Right Shift ના જવાબ જુઓ.",
      ],
      faqs: [
        {
          question: "Left Shift (<< 1) શું કરે છે?",
          answer: "ડાબી બાજુ 1 બિટ શિફ્ટ કરવાથી સંખ્યા 2 વડે ગુણાય છે.",
        },
        {
          question: "& અને ^ (XOR) વચ્ચે શું તફાવત છે?",
          answer: "બંને બિટ 1 હોય તો & 1 આપે છે; બંને બિટ અલગ હોય તો ^ 1 આપે છે.",
        },
      ],
    },
    hi: {
      title: "बिटवाइज ऑपरेटर कैलकुलेटर का उपयोग कैसे करें",
      steps: [
        "दो पूर्णांक A और B तथा शिफ्ट बिट्स दर्ज करें।",
        "A और B का बाइनरी रूप देखें।",
        "तुरंत AND, OR, XOR, Left Shift और Right Shift परिणाम देखें।",
      ],
      faqs: [
        {
          question: "Left Shift (<< 1) क्या करता है?",
          answer: "1 बिट बाईं ओर शिफ्ट करने से संख्या 2 से गुणा हो जाती है।",
        },
        {
          question: "& और ^ (XOR) में क्या अंतर है?",
          answer: "दोनों बिट 1 होने पर & 1 देता है; दोनों बिट अलग होने पर ^ 1 देता है।",
        },
      ],
    },
  },
  "speech-timer-calculator": {
    en: {
      title: "How to Estimate Seminar & Speech Duration",
      steps: [
        "Paste your presentation, viva, or elocution script into the text box.",
        "Check your speaking time at Slow (110 WPM), Normal (135 WPM), and Fast (160 WPM) speeds.",
        "Use the Estimated PPT Slides count to plan your deck pacing.",
      ],
      faqs: [
        {
          question: "What is the ideal speaking speed for college seminars?",
          answer:
            "Around 125 to 140 words per minute (Normal) is clear and easy for examiners to follow.",
        },
        {
          question: "Is my script saved or uploaded anywhere?",
          answer: "No, all word counting runs locally inside your browser.",
        },
      ],
    },
    gu: {
      title: "સેમિનાર અને સ્પીચનો સમય કેવી રીતે ગણવો",
      steps: [
        "તમારી સ્પીચ કે વાઇવા સ્ક્રિપ્ટ ટેક્સ્ટ બોક્સમાં પેસ્ટ કરો.",
        "Slow, Normal અને Fast સ્પીડ મુજબ બોલવાનો સમય જુઓ.",
        "અંદાજિત PPT સ્લાઇડ્સની સંખ્યા તપાસો.",
      ],
      faqs: [
        {
          question: "સેમિનાર માટે યોગ્ય સ્પીડ કેટલી ગણાય?",
          answer: "મિનિટે 125 થી 140 શબ્દો (Normal) સૌથી સ્પષ્ટ ગણાય છે.",
        },
        {
          question: "શું મારી સ્ક્રિપ્ટ ક્યાંય સેવ થાય છે?",
          answer: "ના, બધું જ તમારા બ્રાઉઝરમાં લોકલી થાય છે.",
        },
      ],
    },
    hi: {
      title: "सेमिनार और स्पीच का समय कैसे निकालें",
      steps: [
        "अपनी सेमिनार या वाइवा स्क्रिप्ट बॉक्स में पेस्ट करें।",
        "Slow, Normal और Fast गति के अनुसार बोलने का समय देखें।",
        "अनुमानित PPT स्लाइड्स की संख्या जांचें।",
      ],
      faqs: [
        {
          question: "सेमिनार के लिए सही बोलने की गति क्या है?",
          answer: "लगभग 125 से 140 शब्द प्रति मिनट (Normal) सबसे स्पष्ट मानी जाती है।",
        },
        {
          question: "क्या मेरी स्क्रिप्ट कहीं अपलोड होती है?",
          answer: "नहीं, सब कुछ आपके ब्राउज़र में लोकली चलता है।",
        },
      ],
    },
  },
  "stipend-calculator": {
    en: {
      title: "How to Calculate Internship Stipend & Hourly Rate",
      steps: [
        "Enter your Monthly Stipend (₹), Working Days per month, and Hours per day.",
        "Select the internship duration (3, 6, or 12 months).",
        "View your Total Earnings, Daily Rate, and Hourly Rate immediately.",
      ],
      faqs: [
        {
          question: "Is internship stipend taxable in India?",
          answer:
            "Generally, stipends treated as scholarship for education are exempt, while salary-like stipends are taxed only if total annual income exceeds the basic exemption limit.",
        },
        {
          question: "How many working days are in a typical 5-day week?",
          answer: "Around 21 to 22 working days per month.",
        },
      ],
    },
    gu: {
      title: "ઇન્ટર્નશિપ સ્ટાઇપેન્ડ અને કલાક દીઠ દર કેવી રીતે ગણવો",
      steps: [
        "તમારું માસિક સ્ટાઇપેન્ડ (₹), મહિનાના કામકાજના દિવસો અને કલાક નાખો.",
        "ઇન્ટર્નશિપનો સમયગાળો (3, 6, કે 12 મહિના) પસંદ કરો.",
        "તરત જ કુલ કમાણી, Daily Rate અને Hourly Rate જુઓ.",
      ],
      faqs: [
        {
          question: "5-દિવસના અઠવાડિયામાં મહિને કેટલા કામકાજના દિવસો ગણાય?",
          answer: "આશરે 21 થી 22 દિવસ.",
        },
        {
          question: "શું આ પાર્ટ-ટાઇમ જોબ માટે પણ ચાલે?",
          answer: "હા, કલાક અને દિવસો બદલીને પાર્ટ-ટાઇમ આવક ગણી શકાય.",
        },
      ],
    },
    hi: {
      title: "इंटर्नशिप स्टाइपेंड और प्रति घंटा दर कैसे गिनें",
      steps: [
        "अपना मासिक स्टाइपेंड (₹), महीने के कार्यदिवस और प्रतिदिन घंटे दर्ज करें।",
        "इंटर्नशिप की अवधि (3, 6, या 12 माह) चुनें।",
        "तुरंत कुल कमाई, दैनिक दर और प्रति घंटा दर देखें।",
      ],
      faqs: [
        {
          question: "5-दिन के सप्ताह में महीने में कितने कार्यदिवस होते हैं?",
          answer: "लगभग 21 से 22 दिन।",
        },
        {
          question: "क्या यह पार्ट-टाइम जॉब के लिए भी उपयोगी है?",
          answer: "हाँ, घंटे और दिन बदलकर पार्ट-टाइम कमाई भी गिन सकते हैं।",
        },
      ],
    },
  },
  "password-strength": {
    en: {
      title: "How to Check Exam Portal Password Strength",
      steps: [
        "Type a password you plan to use for an exam or college portal.",
        "Verify all 6 security rules (Length, Uppercase, Lowercase, Number, Symbol, No weak patterns).",
        "Need a fresh password? Try our Exam Portal Password Generator.",
      ],
      faqs: [
        {
          question: "Is my typed password sent over the internet?",
          answer:
            "Never. All checks run 100% locally in your browser with zero network requests.",
        },
        {
          question: "What password length is recommended for exam portals?",
          answer: "10 to 14 characters with mixed symbols and numbers is ideal.",
        },
      ],
    },
    gu: {
      title: "પરીક્ષા પોર્ટલ પાસવર્ડ સ્ટ્રેન્થ કેવી રીતે તપાસવી",
      steps: [
        "તમારો પાસવર્ડ બોક્સમાં લખો.",
        "બધા 6 સુરક્ષા નિયમો (લંબાઈ, Uppercase, Lowercase, નંબર, સિમ્બોલ) ચેક કરો.",
        "નવો પાસવર્ડ બનાવવા અમારો Password Generator વાપરો.",
      ],
      faqs: [
        {
          question: "શું મારો પાસવર્ડ ઇન્ટરનેટ પર મોકલાય છે?",
          answer: "ક્યારેય નહીં, બધું જ 100% ઓફલાઇન તમારા બ્રાઉઝરમાં ચેક થાય છે.",
        },
        {
          question: "કેટલા અક્ષરનો પાસવર્ડ શ્રેષ્ઠ ગણાય?",
          answer: "10 થી 14 અક્ષરો શ્રેષ્ઠ ગણાય છે.",
        },
      ],
    },
    hi: {
      title: "परीक्षा पोर्टल पासवर्ड की मजबूती कैसे जांचें",
      steps: [
        "अपना पासवर्ड बॉक्स में टाइप करें।",
        "सभी 6 सुरक्षा नियम (लंबाई, Uppercase, Lowercase, अंक, चिह्न) जांचें।",
        "नया पासवर्ड बनाने के लिए हमारा Password Generator उपयोग करें।",
      ],
      faqs: [
        {
          question: "क्या मेरा पासवर्ड इंटरनेट पर भेजा जाता है?",
          answer: "बिल्कुल नहीं, सभी जांच 100% लोकली आपके ब्राउज़र में होती हैं।",
        },
        {
          question: "कितने अक्षरों का पासवर्ड सुरक्षित माना जाता है?",
          answer: "10 से 14 अक्षरों का मिश्रित पासवर्ड सबसे बेहतर है।",
        },
      ],
    },
  },
  "periodic-lookup": {
    en: {
      title: "How to Use the Periodic Table Lookup",
      steps: [
        "Type an Element Name (e.g. Copper), Symbol (Cu), Atomic Number (29), or Group (Halogen).",
        "Instantly read Atomic Mass (u) for Molarity and Stoichiometry numericals.",
        "Works 100% offline once loaded.",
      ],
      faqs: [
        {
          question: "Which elements are included?",
          answer:
            "Elements 1 (Hydrogen) through 36 (Krypton), which cover 95% of Class 11–12, JEE, and NEET Chemistry problems.",
        },
        {
          question: "Are standard IUPAC atomic masses used?",
          answer: "Yes, standard IUPAC relative atomic masses are shown.",
        },
      ],
    },
    gu: {
      title: "પિરિયોડિક ટેબલ લુકઅપ કેવી રીતે વાપરવું",
      steps: [
        "તત્વનું નામ, સંજ્ઞા (Fe, Cu) કે અણુ ક્રમાંક (1–36) લખો.",
        "તરત જ અણુભાર (Atomic Mass) અને કેટેગરી જુઓ.",
        "એકવાર લોડ થયા પછી ઓફલાઇન પણ ચાલે છે.",
      ],
      faqs: [
        {
          question: "કયા તત્વો સામેલ છે?",
          answer: "હાઇડ્રોજન (1) થી ક્રિપ્ટોન (36) સુધીના બધા તત્વો.",
        },
        {
          question: "શું IUPAC પ્રમાણિત અણુભાર છે?",
          answer: "હા, પ્રમાણિત IUPAC અણુભાર દર્શાવેલ છે.",
        },
      ],
    },
    hi: {
      title: "पीरियोडिक टेबल लुकअप का उपयोग कैसे करें",
      steps: [
        "तत्व का नाम, प्रतीक (Fe, Cu) या परमाणु क्रमांक (1–36) लिखें।",
        "तुरंत परमाणु भार (Atomic Mass) और श्रेणी देखें।",
        "यह ऑफलाइन भी काम करता है।",
      ],
      faqs: [
        {
          question: "कौन से तत्व शामिल हैं?",
          answer: "हाइड्रोजन (1) से क्रिप्टोन (36) तक के सभी तत्व।",
        },
        {
          question: "क्या मानक IUPAC परमाणु भार दिए गए हैं?",
          answer: "हाँ, मानक IUPAC परमाणु भार दिखाए गए हैं।",
        },
      ],
    },
  },
  "electricity-bill-calculator": {
    en: {
      title: "How to Split Hostel / PG Electricity Bills",
      steps: [
        "Enter last month's Previous Reading and this month's Current Reading from your room sub-meter.",
        "Enter your per-unit electricity rate (₹) and any fixed meter charge.",
        "Enter the number of roommates to get the exact per-person share.",
      ],
      faqs: [
        {
          question: "What is 1 unit of electricity?",
          answer: "1 unit equals 1 kilowatt-hour (kWh) of energy consumption.",
        },
        {
          question: "Can I also split other hostel bills?",
          answer:
            "Yes, use our Hostel & Group Expense Splitter for mess, Wi-Fi, and groceries.",
        },
      ],
    },
    gu: {
      title: "હોસ્ટેલ કે PG નું વીજળી બિલ કેવી રીતે વહેંચવું",
      steps: [
        "રૂમના સબ-મીટરનું Previous અને Current રીડિંગ નાખો.",
        "પ્રતિ યુનિટ દર (₹) અને ફિક્સ ચાર્જ નાખો.",
        "રૂમમેટ્સની સંખ્યા નાખો એટલે વ્યક્તિ દીઠ બિલ મળશે.",
      ],
      faqs: [
        {
          question: "1 યુનિટ એટલે કેટલી વીજળી?",
          answer: "1 યુનિટ એટલે 1 કિલોવોટ-અવર (kWh).",
        },
        {
          question: "અન્ય ખર્ચ વહેંચવા હોય તો?",
          answer: "અમારો Group Expense Splitter વાપરી શકાય.",
        },
      ],
    },
    hi: {
      title: "हॉस्टल या PG का बिजली बिल कैसे बांटें",
      steps: [
        "अपने सब-मीटर की पिछली (Previous) और वर्तमान (Current) रीडिंग दर्ज करें।",
        "प्रति यूनिट दर (₹) और फिक्स चार्ज डालें।",
        "रूममेट्स की संख्या डालते ही प्रति व्यक्ति हिस्सा निकल आएगा।",
      ],
      faqs: [
        {
          question: "1 यूनिट बिजली क्या होती है?",
          answer: "1 यूनिट बराबर 1 किलोवाट-घंटा (kWh) होता है।",
        },
        {
          question: "क्या अन्य हॉस्टल खर्च भी बांट सकते हैं?",
          answer: "हाँ, हमारे Group Expense Splitter का उपयोग करें।",
        },
      ],
    },
  },
  "college-fee-planner": {
    en: {
      title: "How to Plan Future College Fees with Education Inflation",
      steps: [
        "Enter the current cost of the degree (e.g. ₹5,00,000) and years remaining.",
        "Set education inflation (typically 8%–10% per year) and expected investment return.",
        "See the future fee amount and the monthly saving needed to achieve it.",
      ],
      faqs: [
        {
          question: "Why is education inflation higher than normal inflation?",
          answer:
            "Tuition, hostel, and coaching fees in India typically rise 8% to 10% annually.",
        },
        {
          question: "Can I also compare with an Education Loan?",
          answer:
            "Yes, check our Education Loan EMI Calculator to compare loan repayments.",
        },
      ],
    },
    gu: {
      title: "શિક્ષણ મોંઘવારી સાથે ભવિષ્યની કોલેજ ફી કેવી રીતે પ્લાન કરવી",
      steps: [
        "હાલની ડિગ્રી ફી અને એડમિશનમાં બાકી વર્ષ નાખો.",
        "ફી ઇન્ફ્લેશન (8%–10%) અને અંદાજિત વળતર (%) પસંદ કરો.",
        "ભવિષ્યની કુલ ફી અને જરૂરી માસિક બચત જુઓ.",
      ],
      faqs: [
        {
          question: "શિક્ષણ મોંઘવારી દર સામાન્ય રીતે કેટલો હોય છે?",
          answer: "ભારતમાં વાર્ષિક 8% થી 10% જેટલો હોય છે.",
        },
        {
          question: "શું એજ્યુકેશન લોન EMI પણ જોઈ શકાય?",
          answer: "હા, અમારો Education Loan EMI Calculator વાપરો.",
        },
      ],
    },
    hi: {
      title: "शिक्षा महंगाई के साथ भविष्य की कॉलेज फीस कैसे प्लान करें",
      steps: [
        "वर्तमान डिग्री फीस और एडमिशन में बचे वर्ष दर्ज करें।",
        "फीस महंगाई (8%–10%) और अनुमानित रिटर्न (%) सेट करें।",
        "भविष्य की कुल फीस और जरूरी मासिक बचत देखें।",
      ],
      faqs: [
        {
          question: "शिक्षा महंगाई दर आमतौर पर कितनी होती है?",
          answer: "भारत में यह सालाना 8% से 10% के आसपास रहती है।",
        },
        {
          question: "क्या एजुकेशन लोन EMI भी देख सकते हैं?",
          answer: "हाँ, हमारा Education Loan EMI Calculator उपयोग करें।",
        },
      ],
    },
  },
  "download-time-calculator": {
    en: {
      title: "How to Calculate File Download Time",
      steps: [
        "Enter the File Size and choose MB or GB.",
        "Enter your internet connection speed in Mbps.",
        "Instantly see Estimated Download Time and real MB/s transfer speed.",
      ],
      faqs: [
        {
          question: "Why is MB/s smaller than Mbps?",
          answer:
            "1 Byte = 8 bits, so a 40 Mbps internet plan downloads at a maximum of 5 MB/s.",
        },
        {
          question: "Does this convert KB, MB, and GB too?",
          answer:
            "For exact binary storage conversions, try our Science & Data Unit Converter.",
        },
      ],
    },
    gu: {
      title: "ફાઇલ ડાઉનલોડ થવાનો સમય કેવી રીતે ગણવો",
      steps: [
        "ફાઇલની સાઇઝ નાખો અને MB કે GB પસંદ કરો.",
        "તમારી ઇન્ટરનેટ સ્પીડ (Mbps) નાખો.",
        "તરત જ અંદાજિત સમય અને MB/s સ્પીડ જુઓ.",
      ],
      faqs: [
        {
          question: "MB/s અને Mbps માં શું તફાવત છે?",
          answer: "1 Byte = 8 bits, એટલે 40 Mbps સ્પીડમાં મહત્તમ 5 MB/s મળે.",
        },
        {
          question: "KB, MB, GB કન્વર્ટ કરવું હોય તો?",
          answer: "Science Unit Converter ટૂલ વાપરો.",
        },
      ],
    },
    hi: {
      title: "फाइल डाउनलोड होने का समय कैसे निकालें",
      steps: [
        "फाइल का साइज दर्ज करें और MB या GB चुनें।",
        "अपनी इंटरनेट स्पीड (Mbps) डालें।",
        "तुरंत अनुमानित डाउनलोड समय और MB/s स्पीड देखें।",
      ],
      faqs: [
        {
          question: "MB/s, Mbps से कम क्यों होता है?",
          answer: "1 Byte = 8 bits होते हैं, इसलिए 40 Mbps स्पीड में अधिकतम 5 MB/s मिलता है।",
        },
        {
          question: "KB, MB और GB बदलने के लिए?",
          answer: "हमारा Science Unit Converter टूल उपयोग करें।",
        },
      ],
    },
  },
  "exam-countdown": {
    en: {
      title: "How to Use the Exam Countdown & Syllabus Tracker",
      steps: [
        "Enter your upcoming Exam Name, Target Date, and Total Syllabus Chapters.",
        "Click Add to pin the exam card with a live days-left countdown.",
        "Tap +1 Ch whenever you finish a chapter to update your completion percentage and required daily pace.",
      ],
      faqs: [
        {
          question: "Is my exam schedule saved if I close the browser?",
          answer:
            "Yes, all your exam targets and chapter counts are automatically saved in your browser's localStorage without any login or server upload.",
        },
        {
          question: "How is the daily study pace calculated?",
          answer:
            "Remaining Chapters divided by Days Left gives the exact average chapters per day needed to finish before exam day.",
        },
      ],
    },
    gu: {
      title: "પરીક્ષા કાઉન્ટડાઉન અને સિલેબસ ટ્રેકર કેવી રીતે વાપરવું",
      steps: [
        "તમારી આગામી પરીક્ષાનું નામ, તારીખ અને કુલ ચેપ્ટરની સંખ્યા લખો.",
        "Add પર ક્લિક કરીને લાઇવ કાઉન્ટડાઉન કાર્ડ ઉમેરો.",
        "દરેક ચેપ્ટર પૂરું થાય એટલે +1 Ch દબાવીને % પ્રોગ્રેસ અને રોજની ઝડપ જુઓ.",
      ],
      faqs: [
        {
          question: "શું બ્રાઉઝર બંધ કર્યા પછી મારો ડેટા સેવ રહેશે?",
          answer: "હા, બધો ડેટા તમારા બ્રાઉઝરના localStorage માં સુરક્ષિત રીતે સેવ રહે છે.",
        },
        {
          question: "રોજની જરૂરી ઝડપ કેવી રીતે ગણાય છે?",
          answer: "બાકી રહેલા ચેપ્ટરને બાકી દિવસો વડે ભાગીને રોજના સરેરાશ ચેપ્ટર ગણવામાં આવે છે.",
        },
      ],
    },
    hi: {
      title: "परीक्षा काउंटडाउन और सिलेबस ट्रैकर कैसे उपयोग करें",
      steps: [
        "अपनी आगामी परीक्षा का नाम, तारीख और कुल चैप्टर्स की संख्या दर्ज करें।",
        "Add पर क्लिक करके लाइव काउंटडाउन कार्ड जोड़ें।",
        "जैसे-जैसे चैप्टर पूरे हों, +1 Ch दबाकर % प्रगति और जरूरी दैनिक गति देखें।",
      ],
      faqs: [
        {
          question: "क्या ब्राउज़र बंद करने पर मेरा डेटा सुरक्षित रहेगा?",
          answer: "हाँ, सारा डेटा आपके ब्राउज़र के localStorage में लोकली सेव रहता है।",
        },
        {
          question: "रोज की जरूरी गति कैसे निकाली जाती है?",
          answer: "बचे हुए चैप्टर्स को बचे हुए दिनों से भाग देकर औसत प्रतिदिन चैप्टर गिने जाते हैं।",
        },
      ],
    },
  },
  "physics-motion-calculator": {
    en: {
      title: "How to Use the Kinematics & Projectile Motion Calculator",
      steps: [
        "Select Projectile Motion (2D) or SUVAT Linear Motion (1D).",
        "Enter Initial Speed, Launch Angle (degrees), and Gravity (9.81 or 10 m/s²).",
        "Read Time of Flight, Maximum Height, Range, and velocity components immediately.",
      ],
      faqs: [
        {
          question: "At what launch angle is Projectile Range maximum?",
          answer:
            "On level ground without air resistance, Horizontal Range R is maximum at 45 degrees because sin(2 × 45°) = sin(90°) = 1.",
        },
        {
          question: "Can I use g = 10 m/s² like in JEE/NEET exams?",
          answer:
            "Yes, click the quick toggle button next to the Gravity field to switch between 9.81 and 10 m/s².",
        },
      ],
    },
    gu: {
      title: "ફિઝિક્સ મોશન અને પ્રોજેક્ટાઇલ કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "Projectile Motion (2D) અથવા SUVAT Linear Motion (1D) પસંદ કરો.",
        "Initial Speed, Launch Angle અને Gravity (9.81 અથવા 10) નાખો.",
        "તરત જ Time of Flight, Max Height, Range અને વેગના ઘટકો મેળવો.",
      ],
      faqs: [
        {
          question: "કયા ખૂણે Projectile Range મહત્તમ હોય છે?",
          answer: "45 ડિગ્રીના ખૂણે Horizontal Range મહત્તમ મળે છે.",
        },
        {
          question: "શું JEE/NEET મુજબ g = 10 લઈ શકાય?",
          answer: "હા, Gravity બોક્સ પાસેના બટનથી 9.81 અને 10 વચ્ચે સ્વિચ કરી શકાય છે.",
        },
      ],
    },
    hi: {
      title: "फिजिक्स मोशन और प्रोजेक्टाइल कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "Projectile Motion (2D) या SUVAT Linear Motion (1D) चुनें।",
        "प्रारंभिक गति, कोण (डिग्री) और गुरुत्वाकर्षण (9.81 या 10 m/s²) दर्ज करें।",
        "तुरंत Time of Flight, Max Height, Range और वेग के घटक देखें।",
      ],
      faqs: [
        {
          question: "किस कोण पर प्रोजेक्टाइल रेंज अधिकतम होती है?",
          answer: "45 डिग्री के कोण पर क्षैतिज रेंज (Range) अधिकतम होती है।",
        },
        {
          question: "क्या JEE/NEET की तरह g = 10 उपयोग कर सकते हैं?",
          answer: "हाँ, Gravity बॉक्स के पास दिए टॉगल बटन से 9.81 और 10 बदल सकते हैं।",
        },
      ],
    },
  },
  "lab-error-calculator": {
    en: {
      title: "How to Calculate Lab Percentage Error & Significant Figures",
      steps: [
        "Enter your Experimental reading and the standard Accepted value to find Percentage Error.",
        "Paste multiple trial readings separated by commas to compute Mean Value and ± Mean Absolute Error.",
        "Type any decimal or scientific number to count its Significant Figures and round it cleanly.",
      ],
      faqs: [
        {
          question: "What is the formula for Percentage Error?",
          answer:
            "Percentage Error = (|Experimental Value − Theoretical Value| / |Theoretical Value|) × 100%.",
        },
        {
          question: "Do leading zeros count as significant figures?",
          answer:
            "No. For example, in 0.004520, the leading zeros do not count, while the trailing zero after the decimal does count (4 significant figures).",
        },
      ],
    },
    gu: {
      title: "લેબ એરર અને સિગ્નિફિકન્ટ ફિગર્સ કેવી રીતે ગણવા",
      steps: [
        "તમારી Experimental અને Theoretical કિંમત નાખીને % Error મેળવો.",
        "એકથી વધુ રીડિંગ કોમાથી અલગ કરીને નાખો એટલે Mean અને ± Mean Absolute Error મળશે.",
        "કોઈપણ સંખ્યા નાખીને તેના Significant Figures ગણો અને રાઉન્ડ ઓફ કરો.",
      ],
      faqs: [
        {
          question: "Percentage Error નું સૂત્ર શું છે?",
          answer: "Percentage Error = (|Experimental − Theoretical| / |Theoretical|) × 100%.",
        },
        {
          question: "શું આગળના શૂન્ય (leading zeros) ગણાય?",
          answer: "ના, દશાંશ પહેલાં કે તરત પછીના આગળના શૂન્ય Significant Figures માં ગણાતા નથી.",
        },
      ],
    },
    hi: {
      title: "लैब प्रतिशत त्रुटि और सार्थक अंक कैसे निकालें",
      steps: [
        "अपनी प्रायोगिक (Experimental) और सैद्धांतिक (Accepted) मान डालकर % त्रुटि निकालें।",
        "एक से अधिक रीडिंग कॉमा से अलग करके डालें और औसत व ± त्रुटि पाएं।",
        "कोई भी संख्या डालकर उसके सार्थक अंक (Significant Figures) गिनें और राउंड करें।",
      ],
      faqs: [
        {
          question: "Percentage Error का सूत्र क्या है?",
          answer: "Percentage Error = (|Experimental − Theoretical| / |Theoretical|) × 100%.",
        },
        {
          question: "क्या शुरुआती शून्य (leading zeros) गिने जाते हैं?",
          answer: "नहीं, शुरुआती शून्य सार्थक अंकों में नहीं गिने जाते हैं।",
        },
      ],
    },
  },
  "revision-sheet-maker": {
    en: {
      title: "How to Make Printable Cornell Notes & Revision Sheets",
      steps: [
        "Choose between Cornell Notes (30/70 split) or 2-Column Cheat Sheet layout.",
        "Fill in your Subject, Topic, Key Cues/Formulas, Detailed Notes, and Bottom Summary.",
        "Click Print / Save as PDF to export a crisp A4 revision page for offline study.",
      ],
      faqs: [
        {
          question: "What is the Cornell Notes method?",
          answer:
            "Cornell Notes divide a page into a narrow left Cues column for keywords/questions, a wide right Notes column, and a bottom Summary box to boost active recall.",
        },
        {
          question: "Does it save cleanly as a PDF without page clutter?",
          answer:
            "Yes, navigation, buttons, and editors are automatically hidden during printing so only your formatted A4 sheet is exported.",
        },
      ],
    },
    gu: {
      title: "પ્રિન્ટેબલ કોર્નેલ નોટ્સ અને રિવિઝન શીટ કેવી રીતે બનાવવી",
      steps: [
        "Cornell Notes અથવા 2-Column Cheat Sheet લેઆઉટ પસંદ કરો.",
        "Subject, Topic, મુખ્ય સૂત્રો/કીવર્ડ્સ, વિગતવાર નોટ્સ અને Summary લખો.",
        "Print / Save as PDF બટન દબાવીને સીધી A4 PDF સેવ કરો.",
      ],
      faqs: [
        {
          question: "કોર્નેલ નોટ્સ પદ્ધતિ શું છે?",
          answer: "તેમાં ડાબી બાજુ કીવર્ડ્સ/પ્રશ્નો, જમણી બાજુ વિગતવાર નોટ્સ અને નીચે ટૂંકો સારાંશ હોય છે જે ઝડપી રિવિઝનમાં મદદ કરે છે.",
        },
        {
          question: "શું પ્રિન્ટ કરતી વખતે બટનો છુપાઈ જશે?",
          answer: "હા, પ્રિન્ટ અને PDF સેવ કરતી વખતે ફક્ત તમારી A4 શીટ જ પ્રિન્ટ થાય છે.",
        },
      ],
    },
    hi: {
      title: "प्रिंटेबल कॉर्नेल नोट्स और रिवीजन शीट कैसे बनाएं",
      steps: [
        "Cornell Notes या 2-Column Cheat Sheet लेआउट चुनें।",
        "Subject, Topic, मुख्य सूत्र/कीवर्ड, विस्तृत नोट्स और Summary भरें।",
        "Print / Save as PDF दबाकर साफ A4 रिवीजन शीट सेव करें।",
      ],
      faqs: [
        {
          question: "कॉर्नेल नोट्स मेथड क्या है?",
          answer: "इसमें बाईं ओर कीवर्ड/प्रश्न, दाईं ओर मुख्य नोट्स और नीचे सारांश होता है, जो परीक्षा रिवीजन में बहुत मददगार है।",
        },
        {
          question: "क्या प्रिंट करते समय केवल नोट्स शीट ही दिखेगी?",
          answer: "हाँ, प्रिंट या PDF सेव करते समय एडिटर और बटन अपने आप छिप जाते हैं।",
        },
      ],
    },
  },
  "reading-time-calculator": {
    en: {
      title: "How to Estimate Book & Syllabus Reading Time",
      steps: [
        "Select By Pages (for textbooks/PDFs) or By Word Count (for notes/articles).",
        "Enter your total pages or words and your realistic study pace (e.g. 12–18 pages/hour for technical subjects).",
        "Set your daily reading hours to see exact total hours and days needed.",
      ],
      faqs: [
        {
          question: "What is an average textbook reading speed for students?",
          answer:
            "For dense Science, Engineering, or Law textbooks with note-taking, 10 to 18 pages per hour is realistic. For general reading, 25 to 35 pages per hour is common.",
        },
        {
          question: "What is a typical study reading speed in WPM?",
          answer:
            "Normal comprehension reading is 150 to 220 words per minute (WPM).",
        },
      ],
    },
    gu: {
      title: "બુક અને સિલેબસ વાંચવાનો સમય કેવી રીતે ગણવો",
      steps: [
        "ચોપડી/PDF માટે By Pages અથવા નોટ્સ માટે By Word Count પસંદ કરો.",
        "કુલ પેજ કે શબ્દો અને તમારી વાંચવાની ઝડપ (દા.ત. 15 pages/hour) નાખો.",
        "રોજના વાંચનના કલાકો નાખતા જ કુલ કલાકો અને દિવસો મળી જશે.",
      ],
      faqs: [
        {
          question: "ટેકનિકલ બુક વાંચવાની સરેરાશ ઝડપ કેટલી હોય છે?",
          answer: "નોટ્સ સાથે વિજ્ઞાન કે એન્જિનિયરિંગ બુક માટે કલાકના 10 થી 18 પેજ સામાન્ય ગણાય છે.",
        },
        {
          question: "સામાન્ય WPM સ્પીડ કેટલી હોય?",
          answer: "સમજણ સાથે વાંચવાની સરેરાશ ઝડપ 150 થી 220 WPM હોય છે.",
        },
      ],
    },
    hi: {
      title: "किताब और सिलेबस पढ़ने का समय कैसे निकालें",
      steps: [
        "किताब/PDF के लिए By Pages या नोट्स के लिए By Word Count चुनें।",
        "कुल पेज या शब्द और अपनी पढ़ने की गति दर्ज करें।",
        "रोज़ के पढ़ाई के घंटे डालकर कुल घंटे और दिन जानें।",
      ],
      faqs: [
        {
          question: "छात्रों की औसत टेक्स्टबुक पढ़ने की गति क्या होती है?",
          answer: "नोट्स बनाने के साथ 10 से 18 पेज प्रति घंटा एक व्यावहारिक गति है।",
        },
        {
          question: "सामान्य अध्ययन की WPM गति कितनी होती है?",
          answer: "समझकर पढ़ने की सामान्य गति 150 से 220 शब्द प्रति मिनट होती है।",
        },
      ],
    },
  },
  "cover-letter-maker": {
    en: {
      title: "How to Create an Internship or Scholarship Cover Letter",
      steps: [
        "Replace the dummy sample details with your Name, Course/Semester, and Contact Info.",
        "Enter the Company or Scholarship Committee name, Role, and your top skills.",
        "Click Copy Text for email applications or Print / Save PDF for formal uploads.",
      ],
      faqs: [
        {
          question: "How long should a student cover letter be?",
          answer:
            "Keep it concise—around 150 to 250 words on a single A4 page, highlighting your degree, key skills, and interest in the role.",
        },
        {
          question: "Is my personal data uploaded anywhere?",
          answer:
            "No, the cover letter is generated 100% locally in your browser.",
        },
      ],
    },
    gu: {
      title: "ઇન્ટર્નશિપ કે સ્કોલરશિપ કવર લેટર કેવી રીતે બનાવવો",
      steps: [
        "ડમી સેમ્પલની જગ્યાએ તમારું નામ, કોર્સ, સેમેસ્ટર અને સંપર્ક વિગતો લખો.",
        "કંપની કે સ્કોલરશિપ સંસ્થાનું નામ, રોલ અને તમારી સ્કિલ્સ નાખો.",
        "Copy Text અથવા Print / Save PDF વડે તરત જ ઉપયોગ કરો.",
      ],
      faqs: [
        {
          question: "સ્ટુડન્ટ કવર લેટર કેટલો લાંબો હોવો જોઈએ?",
          answer: "150 થી 250 શબ્દોમાં એક A4 પેજ પર પૂરો થાય તેવો ટૂંકો અને સ્પષ્ટ હોવો જોઈએ.",
        },
        {
          question: "શું મારો ડેટા સર્વર પર જાય છે?",
          answer: "ના, બધું 100% તમારા બ્રાઉઝરમાં ઓફલાઇન બને છે.",
        },
      ],
    },
    hi: {
      title: "इंटर्नशिप या स्कॉलरशिप कवर लेटर कैसे बनाएं",
      steps: [
        "डमी सैंपल की जगह अपना नाम, कोर्स, सेमेस्टर और संपर्क विवरण भरें।",
        "कंपनी या संस्था का नाम, पद और अपने मुख्य कौशल लिखें।",
        "Copy Text से कॉपी करें या Print / Save PDF से PDF डाउनलोड करें।",
      ],
      faqs: [
        {
          question: "स्टूडेंट कवर लेटर कितना लंबा होना चाहिए?",
          answer: "लगभग 150 से 250 शब्दों में एक A4 पेज का संक्षिप्त लेटर सबसे बेहतर होता है।",
        },
        {
          question: "क्या मेरा डेटा कहीं अपलोड होता है?",
          answer: "नहीं, यह 100% आपके ब्राउज़र में लोकली तैयार होता है।",
        },
      ],
    },
  },
  "organic-reactions-guide": {
    en: {
      title: "How to Revise Organic Name Reactions Quickly",
      steps: [
        "Search any reaction by its name (e.g. Cannizzaro), reagent (e.g. AlCl3, Zn-Hg), or product.",
        "Switch to the IUPAC Priority Order tab to check Prefix and Suffix names for polyfunctional compounds.",
        "Works 100% offline once loaded for last-minute exam revision.",
      ],
      faqs: [
        {
          question: "What is the key difference between Aldol and Cannizzaro reactions?",
          answer:
            "Aldol condensation occurs in aldehydes/ketones WITH α-hydrogen in dilute base, while Cannizzaro occurs in aldehydes WITHOUT α-hydrogen in concentrated base.",
        },
        {
          question: "Which functional group has highest IUPAC priority?",
          answer:
            "Carboxylic Acid (-COOH) holds the highest priority among common organic functional groups.",
        },
      ],
    },
    gu: {
      title: "ઓર્ગેનિક નેમ રિએક્શન્સ ઝડપથી કેવી રીતે રિવાઇઝ કરવા",
      steps: [
        "પ્રક્રિયાનું નામ (જેમ કે Aldol), રિએજન્ટ (AlCl3) કે પ્રોડક્ટ લખીને સર્ચ કરો.",
        "IUPAC Priority Order ટેબમાં જઈને Prefix અને Suffix ના નિયમો જુઓ.",
        "એકવાર લોડ થયા પછી ઓફલાઇન રિવિઝન માટે વાપરો.",
      ],
      faqs: [
        {
          question: "Aldol અને Cannizzaro વચ્ચે મુખ્ય તફાવત શું છે?",
          answer: "Aldol માં α-હાઇડ્રોજન જરૂરી છે, જ્યારે Cannizzaro માં α-હાઇડ્રોજન ન હોય તેવા એલ્ડિહાઇડ ભાગ લે છે.",
        },
        {
          question: "IUPAC માં સૌથી વધુ પ્રાયોરિટી કયા ગ્રુપની છે?",
          answer: "Carboxylic Acid (-COOH) ની પ્રાયોરિટી સૌથી વધુ હોય છે.",
        },
      ],
    },
    hi: {
      title: "ऑर्गेनिक नेम रिएक्शंस का त्वरित रिवीजन कैसे करें",
      steps: [
        "अभिक्रिया का नाम (जैसे Cannizzaro), अभिकर्मक (AlCl3) या उत्पाद लिखकर खोजें।",
        "IUPAC Priority Order टैब में Prefix और Suffix की प्राथमिकता देखें।",
        "परीक्षा से पहले ऑफलाइन रिवीजन के लिए उपयोग करें।",
      ],
      faqs: [
        {
          question: "Aldol और Cannizzaro अभिक्रिया में क्या अंतर है?",
          answer: "Aldol में α-हाइड्रोजन होना जरूरी है, जबकि Cannizzaro बिना α-हाइड्रोजन वाले एल्डिहाइड में होती है।",
        },
        {
          question: "IUPAC में सबसे अधिक प्राथमिकता किस समूह की होती है?",
          answer: "Carboxylic Acid (-COOH) की प्राथमिकता सबसे ऊपर होती है।",
        },
      ],
    },
  },
  "dsa-complexity-guide": {
    en: {
      title: "How to Use the DSA Big-O Complexity Cheatsheet",
      steps: [
        "Type an algorithm name (Quick Sort, Dijkstra), category (Graph, Sorting), or Big-O bound.",
        "Compare Best, Average, Worst time complexity and Auxiliary Space complexity side-by-side.",
        "Bookmark for semester DSA viva prep and technical interview revision.",
      ],
      faqs: [
        {
          question: "Why does Merge Sort have O(n) space while Quick Sort has O(log n)?",
          answer:
            "Merge Sort allocates temporary arrays during merging, whereas in-place Quick Sort only uses O(log n) recursion stack space on average.",
        },
        {
          question: "When is Hash Table lookup O(n)?",
          answer:
            "In the worst case when all keys collide into the same bucket, lookup degrades to O(n), though average-case with good hashing is O(1).",
        },
      ],
    },
    gu: {
      title: "DSA Big-O કોમ્પ્લેક્સિટી ચીટશીટ કેવી રીતે વાપરવી",
      steps: [
        "અલ્ગોરિધમનું નામ (Quick Sort, Dijkstra) કે કેટેગરી (Graph, Sorting) લખીને સર્ચ કરો.",
        "Best, Average, Worst ટાઇમ અને Space Complexity સરખાવો.",
        "સેમેસ્ટર વાઇવા અને કોડિંગ ઇન્ટરવ્યુ રિવિઝન માટે વાપરો.",
      ],
      faqs: [
        {
          question: "Merge Sort માં O(n) સ્પેસ કેમ લાગે છે?",
          answer: "મર્જ કરતી વખતે Merge Sort ને ટેમ્પરરી એરેની જરૂર પડે છે.",
        },
        {
          question: "Hash Table માં O(n) ક્યારે થાય?",
          answer: "જ્યારે બધી કી એક જ બકેટમાં કોલાઇડ થાય ત્યારે Worst case O(n) થાય છે.",
        },
      ],
    },
    hi: {
      title: "DSA Big-O कॉम्प्लेक्सिटी चीटशीट कैसे उपयोग करें",
      steps: [
        "एल्गोरिदम का नाम (Quick Sort, Dijkstra) या श्रेणी (Graph, Sorting) लिखकर खोजें।",
        "Best, Average, Worst समय और Space Complexity की तुलना करें।",
        "सेमेस्टर वाइवा और कोडिंग इंटरव्यू के रिवीजन के लिए उपयोग करें।",
      ],
      faqs: [
        {
          question: "Merge Sort को O(n) स्पेस क्यों लगता है?",
          answer: "मर्ज करने के लिए इसे अस्थायी एरे (temporary array) बनाना पड़ता है।",
        },
        {
          question: "Hash Table में O(n) कब होता है?",
          answer: "जब सभी कीज़ एक ही बकेट में टकरा जाएं (worst-case collision), तब O(n) लगता है।",
        },
      ],
    },
  },
  "bonafide-letter-maker": {
    en: {
      title: "How to Write a Bonafide or TC Application Letter",
      steps: [
        "Select the certificate type: Bonafide Certificate, Fee Structure Certificate, or Transfer Certificate (TC).",
        "Enter your Name, Enrollment/Roll Number, Course, Institute, and Purpose (Scholarship, Bus Pass, Education Loan, etc.).",
        "Click Print / Save PDF to print a clean A4 application for your college office.",
      ],
      faqs: [
        {
          question: "Where is a Bonafide Certificate required?",
          answer:
            "It is commonly required for MYSY / Digital Gujarat scholarships, student bus/train passes, education loans, and passport applications.",
        },
        {
          question: "Is any student information stored on a server?",
          answer:
            "No, everything runs locally in your browser with zero server upload.",
        },
      ],
    },
    gu: {
      title: "બોનાફાઇડ કે TC અરજી પત્ર કેવી રીતે બનાવવો",
      steps: [
        "Bonafide Certificate, Fee Structure કે Transfer Certificate (TC) પસંદ કરો.",
        "તમારું નામ, એનરોલમેન્ટ નંબર, કોર્સ, કોલેજ અને કારણ (સ્કોલરશિપ/લોન/બસ પાસ) લખો.",
        "Print / Save PDF દબાવીને કોલેજ ઓફિસ માટે તૈયાર અરજી પ્રિન્ટ કરો.",
      ],
      faqs: [
        {
          question: "બોનાફાઇડ સર્ટિફિકેટ ક્યાં જરૂરી પડે છે?",
          answer: "MYSY / Digital Gujarat સ્કોલરશિપ, બસ/ટ્રેન પાસ, એજ્યુકેશન લોન અને પાસપોર્ટ માટે.",
        },
        {
          question: "શું મારી વિગતો સર્વર પર સેવ થાય છે?",
          answer: "ના, બધું 100% તમારા બ્રાઉઝરમાં ઓફલાઇન બને છે.",
        },
      ],
    },
    hi: {
      title: "बोनाफाइड या TC आवेदन पत्र कैसे लिखें",
      steps: [
        "Bonafide Certificate, Fee Structure या Transfer Certificate (TC) चुनें।",
        "अपना नाम, एनरोलमेंट नंबर, कोर्स, कॉलेज और उद्देश्य (स्कॉलरशिप/लोन/बस पास) भरें।",
        "Print / Save PDF क्लिक करके कॉलेज ऑफिस के लिए साफ A4 आवेदन प्रिंट करें।",
      ],
      faqs: [
        {
          question: "बोनाफाइड सर्टिफिकेट कहाँ जरूरी होता है?",
          answer: "छात्रवृत्ति (स्कॉलरशिप), बस/ट्रेन पास, एजुकेशन लोन और पासपोर्ट के लिए।",
        },
        {
          question: "क्या मेरी जानकारी सर्वर पर जाती है?",
          answer: "नहीं, यह 100% आपके ब्राउज़र में ऑफलाइन बनता है।",
        },
      ],
    },
  },
  "room-duty-roster": {
    en: {
      title: "How to Create a Fair Roommate Duty Roster",
      steps: [
        "Enter all roommate names separated by commas.",
        "Enter weekly chores such as Room Sweeping, Water Refill, and Dustbin.",
        "Print the auto-rotated schedule for your hostel door or click Copy for WhatsApp.",
      ],
      faqs: [
        {
          question: "How does the rotation ensure fairness?",
          answer:
            "Each week shifts every duty by one roommate in round-robin order so everyone shares every chore equally.",
        },
        {
          question: "Can we also split hostel electricity and mess bills?",
          answer:
            "Yes, use our Hostel Light Bill Splitter and Group Expense Splitter tools.",
        },
      ],
    },
    gu: {
      title: "હોસ્ટેલ રૂમમેટ ડ્યુટી રોસ્ટર કેવી રીતે બનાવવું",
      steps: [
        "બધા રૂમમેટ્સના નામ કોમાથી અલગ કરીને લખો.",
        "સાપ્તાહિક કામો જેવા કે સફાઈ, પાણી ભરવું, ડસ્ટબિન વગેરે લખો.",
        "ઓટો-રોટેટ થયેલું ટેબલ પ્રિન્ટ કરો અથવા WhatsApp માટે કોપી કરો.",
      ],
      faqs: [
        {
          question: "રોટેશન કેવી રીતે સરખું કામ વહેંચે છે?",
          answer: "દરેક અઠવાડિયે દરેક કામ એક-એક વ્યક્તિ આગળ ખસે છે જેથી બધાને સરખું કામ આવે.",
        },
        {
          question: "હોસ્ટેલનું લાઇટ બિલ વહેંચવું હોય તો?",
          answer: "અમારો Hostel Light Bill Splitter ટૂલ વાપરો.",
        },
      ],
    },
    hi: {
      title: "हॉस्टल रूममेट ड्यूटी रोस्टर कैसे बनाएं",
      steps: [
        "सभी रूममेट्स के नाम कॉमा से अलग करके लिखें।",
        "साप्ताहिक काम जैसे सफाई, पानी भरना, डस्टबिन आदि दर्ज करें।",
        "ऑटो-रोटेट शेड्यूल प्रिंट करें या व्हाट्सएप के लिए कॉपी करें।",
      ],
      faqs: [
        {
          question: "रोटेशन से काम बराबर कैसे बंटता है?",
          answer: "हर हफ्ते हर ड्यूटी अगले रूममेट को शिफ्ट हो जाती है।",
        },
        {
          question: "बिजली बिल और मेस खर्च बांटने के लिए?",
          answer: "हमारा Hostel Light Bill Splitter और Group Expense Splitter उपयोग करें।",
        },
      ],
    },
  },
  "optics-lens-calculator": {
    en: {
      title: "How to Use the Lens & Mirror Formula Calculator",
      steps: [
        "Choose Thin Lens or Spherical Mirror formula.",
        "Enter Focal Length f (cm) and Object Distance u (cm) using Cartesian sign convention (object in front is negative, e.g. -30).",
        "Instantly read Image Distance v, Magnification m, Diopter Power P, and Image Nature.",
      ],
      faqs: [
        {
          question: "What sign is used for Convex vs Concave Lens focal length?",
          answer:
            "A Convex (converging) lens has a positive focal length (+f), while a Concave (diverging) lens has a negative focal length (-f).",
        },
        {
          question: "How is Diopter Power calculated?",
          answer: "Power P (in Diopters) = 1 / f(meters) = 100 / f(cm).",
        },
      ],
    },
    gu: {
      title: "લેન્સ અને મિરર ફોર્મ્યુલા કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "Thin Lens અથવા Spherical Mirror પસંદ કરો.",
        "Focal Length f (cm) અને Object Distance u (cm) સાઇન કન્વેન્શન મુજબ નાખો.",
        "તરત જ Image Distance v, Magnification m, Power P અને પ્રતિબિંબનો પ્રકાર જુઓ.",
      ],
      faqs: [
        {
          question: "બહિર્ગોળ અને અંતર્ગોળ લેન્સ માટે f ની નિશાની શું હોય?",
          answer: "બહિર્ગોળ (Convex) લેન્સ માટે +f અને અંતર્ગોળ (Concave) લેન્સ માટે -f હોય છે.",
        },
        {
          question: "લેન્સનો પાવર (Diopter) કેવી રીતે ગણાય?",
          answer: "Power P = 100 / f (cm માં).",
        },
      ],
    },
    hi: {
      title: "लेंस और मिरर फॉर्मूला कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "Thin Lens या Spherical Mirror चुनें।",
        "चिन्ह परिपाटी के अनुसार फोकस दूरी f (cm) और वस्तु दूरी u (cm) दर्ज करें।",
        "तुरंत प्रतिबिंब दूरी v, आवर्धन m, डायोप्टर पावर P और प्रकृति देखें।",
      ],
      faqs: [
        {
          question: "उत्तल और अवतल लेंस की फोकस दूरी का चिन्ह क्या होता है?",
          answer: "उत्तल (Convex) लेंस के लिए +f और अवतल (Concave) लेंस के लिए -f होता है।",
        },
        {
          question: "लेंस की क्षमता (Diopter) कैसे निकाली जाती है?",
          answer: "Power P = 100 / f (सेमी में)।",
        },
      ],
    },
  },
  "ideal-gas-calculator": {
    en: {
      title: "How to Use the Ideal Gas Law (PV = nRT) Calculator",
      steps: [
        "Select the unknown variable you want to solve for: P, V, n, or T.",
        "Enter the other three known values in atm, Liters, moles, and Kelvin.",
        "Read the exact answer along with automatic kPa, mmHg, mL, or °C conversions.",
      ],
      faqs: [
        {
          question: "How do I convert °C to Kelvin?",
          answer: "Add 273.15 to the Celsius temperature (K = °C + 273.15).",
        },
        {
          question: "What is the volume of 1 mole of ideal gas at STP (273.15 K, 1 atm)?",
          answer: "At 1 atm and 273.15 K, 1 mole occupies approximately 22.41 Liters.",
        },
      ],
    },
    gu: {
      title: "આદર્શ વાયુ સમીકરણ (PV = nRT) કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "જે શોધવું હોય તે પસંદ કરો: Pressure (P), Volume (V), Moles (n), કે Temperature (T).",
        "બાકીની ત્રણ જાણીતી કિંમતો atm, Liters, moles અને Kelvin માં નાખો.",
        "તરત જ ચોક્કસ જવાબ અને kPa, mmHg, mL કે °C કન્વર્ઝન મેળવો.",
      ],
      faqs: [
        {
          question: "°C ને Kelvin માં કેવી રીતે ફેરવવું?",
          answer: "સેલ્સિયસમાં 273.15 ઉમેરો (K = °C + 273.15).",
        },
        {
          question: "STP પર 1 મોલ વાયુનું કદ કેટલું હોય છે?",
          answer: "1 atm અને 273.15 K પર લગભગ 22.41 લિટર.",
        },
      ],
    },
    hi: {
      title: "आदर्श गैस नियम (PV = nRT) कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "जिसे निकालना है उसे चुनें: P, V, n, या T।",
        "अन्य तीन ज्ञात मान atm, लीटर, मोल और केल्विन में दर्ज करें।",
        "तुरंत सटीक उत्तर और kPa, mmHg, mL या °C रूपांतरण देखें।",
      ],
      faqs: [
        {
          question: "°C को केल्विन में कैसे बदलें?",
          answer: "सेल्सियस तापमान में 273.15 जोड़ें (K = °C + 273.15)।",
        },
        {
          question: "STP पर 1 मोल आदर्श गैस का आयतन कितना होता है?",
          answer: "1 atm और 273.15 K पर लगभग 22.41 लीटर।",
        },
      ],
    },
  },
  "negative-marking-calculator": {
    en: {
      title: "How to Use the Negative Marking Calculator",
      steps: [
        "Click an exam preset (JEE/NEET, SSC, UPSC, GPSC) or enter custom +Marks and -Marks.",
        "Enter your Correct, Wrong, and Unattempted question counts.",
        "Review your Net Score, Negative Marks Lost, and Accuracy % immediately.",
      ],
      faqs: [
        {
          question: "How is Accuracy % calculated?",
          answer: "Accuracy % = (Correct Answers / Total Attempted Questions) × 100.",
        },
        {
          question: "Does this support 1/3rd and 1/4th negative marking?",
          answer: "Yes, you can use 0.33, 0.25, 0.66, or any custom decimal deduction.",
        },
      ],
    },
    gu: {
      title: "નેગેટિવ માર્કિંગ કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "પરીક્ષા પ્રીસેટ (JEE/NEET, SSC, UPSC, GPSC) પસંદ કરો અથવા કસ્ટમ માર્કિંગ નાખો.",
        "સાચા, ખોટા અને છોડેલા પ્રશ્નોની સંખ્યા નાખો.",
        "તરત જ નેટ સ્કોર, કપાયેલા ગુણ અને એક્યુરસી % જુઓ.",
      ],
      faqs: [
        {
          question: "Accuracy % કેવી રીતે ગણાય છે?",
          answer: "Accuracy % = (સાચા જવાબ / કુલ એટેમ્પ્ટ કરેલા પ્રશ્નો) × 100.",
        },
        {
          question: "શું 1/3 અને 1/4 નેગેટિવ માર્કિંગ સપોર્ટ કરે છે?",
          answer: "હા, 0.33, 0.25 કે 0.66 જેવી કોઈપણ કિંમત વાપરી શકાય.",
        },
      ],
    },
    hi: {
      title: "नेगेटिव मार्किंग कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "परीक्षा प्रीसेट (JEE/NEET, SSC, UPSC, GPSC) चुनें या कस्टम + और - अंक डालें।",
        "सही, गलत और छोड़े गए प्रश्नों की संख्या दर्ज करें।",
        "तुरंत नेट स्कोर, कटे हुए अंक और सटीकता % देखें।",
      ],
      faqs: [
        {
          question: "Accuracy % कैसे निकाला जाता है?",
          answer: "Accuracy % = (सही उत्तर / कुल हल किए गए प्रश्न) × 100.",
        },
        {
          question: "क्या 1/3 और 1/4 नेगेटिव मार्किंग काम करती है?",
          answer: "हाँ, 0.33, 0.25 या 0.66 जैसे कोई भी दशमलव मान डाल सकते हैं।",
        },
      ],
    },
  },
  "capacitor-coulomb-calculator": {
    en: {
      title: "How to Use the Capacitor & Coulomb's Law Calculator",
      steps: [
        "Enter charges q₁ and q₂ in microcoulombs (µC) and separation distance r in meters to find Coulomb Force.",
        "Enter capacitor values in µF separated by commas and supply voltage V.",
        "Read both Parallel and Series equivalent capacitance along with stored energy in millijoules (mJ).",
      ],
      faqs: [
        {
          question: "How do capacitors combine in series vs parallel?",
          answer:
            "In Parallel, C_eq = C1 + C2 + ... In Series, 1/C_eq = 1/C1 + 1/C2 + ... (opposite of resistors).",
        },
        {
          question: "What value of Coulomb constant k is used?",
          answer: "Vacuum constant k = 8.98755 × 10⁹ N·m²/C² is used.",
        },
      ],
    },
    gu: {
      title: "કેપેસિટર અને કુલંબ નિયમ કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "વિદ્યુતભાર q₁, q₂ (µC માં) અને અંતર r (મીટરમાં) નાખીને કુલંબ બળ મેળવો.",
        "કેપેસિટરની કિંમતો µF માં કોમાથી અલગ કરીને અને વોલ્ટેજ V નાખો.",
        "Parallel અને Series સમતુલ્ય કેપેસિટન્સ તથા ઊર્જા (mJ માં) જુઓ.",
      ],
      faqs: [
        {
          question: "સીરીઝ અને પેરેલલમાં કેપેસિટર કેવી રીતે જોડાય?",
          answer: "Parallel માં સીધો સરવાળો (C1+C2) અને Series માં વ્યસ્ત સરવાળો (1/C1+1/C2) થાય છે.",
        },
        {
          question: "કુલંબ અચળાંક k ની કિંમત શું લેવાઈ છે?",
          answer: "શૂન્યાવકાશ માટે k = 8.98755 × 10⁹ N·m²/C².",
        },
      ],
    },
    hi: {
      title: "कैपेसिटर और कूलॉम नियम कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "आवेश q₁, q₂ (µC में) और दूरी r (मीटर में) डालकर कूलॉम बल निकालें।",
        "कैपेसिटर के मान µF में कॉमा से अलग करके और वोल्टेज V दर्ज करें।",
        "Parallel व Series समतुल्य धारिता और संचित ऊर्जा (mJ) देखें।",
      ],
      faqs: [
        {
          question: "सीरीज और पैरेलल में कैपेसिटर कैसे जुड़ते हैं?",
          answer: "Parallel में C_eq = C1 + C2, और Series में 1/C_eq = 1/C1 + 1/C2 होता है।",
        },
        {
          question: "कूलॉम स्थिरांक k का मान क्या है?",
          answer: "निर्वात के लिए k = 8.98755 × 10⁹ N·m²/C² उपयोग किया गया है।",
        },
      ],
    },
  },
  "thermodynamics-calculator": {
    en: {
      title: "How to Use the Thermodynamics & Carnot Calculator",
      steps: [
        "Enter Mass (kg), Specific Heat Capacity (e.g. 4184 J/kg·K for water), and Temperature Change ΔT to compute Heat Q.",
        "Enter Source (Th) and Sink (Tc) temperatures in Kelvin to compute maximum Carnot Efficiency.",
        "Note: Always convert °C to Kelvin (K = °C + 273.15) before computing Carnot efficiency.",
      ],
      faqs: [
        {
          question: "What is the specific heat of water?",
          answer: "Water has a specific heat capacity of approximately 4184 J/(kg·K) or 1 cal/(g·°C).",
        },
        {
          question: "Can a Carnot engine reach 100% efficiency?",
          answer:
            "No, 100% efficiency would require a sink at absolute zero (0 K), which is physically impossible.",
        },
      ],
    },
    gu: {
      title: "થર્મોડાયનેમિક્સ અને કાર્નોટ કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "દળ (kg), વિશિષ્ટ ઉષ્મા (c) અને તાપમાનનો ફેરફાર ΔT નાખીને ઉષ્મા Q ગણો.",
        "કાર્નોટ એન્જિન માટે Source (Th) અને Sink (Tc) તાપમાન Kelvin માં નાખો.",
        "કાર્નોટ ગણતરી પહેલાં °C ને Kelvin (K = °C + 273.15) માં ફેરવવું જરૂરી છે.",
      ],
      faqs: [
        {
          question: "પાણીની વિશિષ્ટ ઉષ્મા કેટલી હોય છે?",
          answer: "લગભગ 4184 J/(kg·K).",
        },
        {
          question: "શું કાર્નોટ એન્જિનની કાર્યક્ષમતા 100% હોઈ શકે?",
          answer: "ના, કારણ કે 0 K (નિરપેક્ષ શૂન્ય) તાપમાન શક્ય નથી.",
        },
      ],
    },
    hi: {
      title: "थर्मोडायनामिक्स और कार्नोट कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "द्रव्यमान (kg), विशिष्ट ऊष्मा (c) और तापमान परिवर्तन ΔT डालकर ऊष्मा Q निकालें।",
        "कार्नोट इंजन के लिए Source (Th) और Sink (Tc) तापमान केल्विन में दर्ज करें।",
        "कार्नोट दक्षता से पहले °C को केल्विन (K = °C + 273.15) में अवश्य बदलें।",
      ],
      faqs: [
        {
          question: "पानी की विशिष्ट ऊष्मा कितनी होती है?",
          answer: "लगभग 4184 J/(kg·K)।",
        },
        {
          question: "क्या कार्नोट इंजन की दक्षता 100% हो सकती है?",
          answer: "नहीं, क्योंकि सिंक का तापमान 0 K होना व्यावहारिक रूप से असंभव है।",
        },
      ],
    },
  },
  "lab-observation-table": {
    en: {
      title: "How to Calculate Best-Fit Slope from Lab Readings",
      steps: [
        "Enter your Experiment Title and X/Y axis labels (e.g. Voltage V and Current I).",
        "Type your observed X and Y values in the table; add rows as needed.",
        "Read the Least-Squares Best-Fit Slope (dy/dx), Inverse Slope (dx/dy), and Export CSV or Print PDF.",
      ],
      faqs: [
        {
          question: "How is Best-Fit Slope calculated?",
          answer:
            "It uses Ordinary Least Squares linear regression: m = Σ((x - x̄)(y - ȳ)) / Σ((x - x̄)²).",
        },
        {
          question: "Why is Inverse Slope (dx/dy) also shown?",
          answer:
            "In experiments like Ohm's Law (I on Y-axis, V on X-axis), Resistance R = dV/dI = 1 / Slope.",
        },
      ],
    },
    gu: {
      title: "લેબ ઓબ્ઝર્વેશન ટેબલ અને સ્લોપ કેવી રીતે ગણવો",
      steps: [
        "પ્રયોગનું નામ અને X/Y અક્ષના નામ (જેમ કે Voltage V અને Current I) લખો.",
        "તમારા પ્રેક્ટિકલ રીડિંગ ટેબલમાં નાખો.",
        "તરત જ Best-Fit Slope (dy/dx), Inverse Slope (dx/dy) જુઓ અને CSV કે PDF સેવ કરો.",
      ],
      faqs: [
        {
          question: "Best-Fit Slope કેવી રીતે ગણાય છે?",
          answer: "Least Squares લિનિયર રિગ્રેશન પદ્ધતિ વડે ચોક્કસ ઢાળ ગણવામાં આવે છે.",
        },
        {
          question: "Inverse Slope (dx/dy) શા માટે આપેલ છે?",
          answer: "ઓહમના નિયમ જેવા પ્રયોગમાં અવરોધ R = dV/dI = 1/Slope સીધો મળી જાય તે માટે.",
        },
      ],
    },
    hi: {
      title: "लैब ऑब्जर्वेशन टेबल से बेस्ट-फिट स्लोप कैसे निकालें",
      steps: [
        "प्रयोग का शीर्षक और X/Y अक्ष के नाम दर्ज करें।",
        "तालिका में अपनी प्रयोग की रीडिंग डालें और जरूरत अनुसार नई पंक्ति जोड़ें।",
        "Best-Fit Slope (dy/dx), Inverse Slope देखें और CSV या PDF प्रिंट करें।",
      ],
      faqs: [
        {
          question: "Best-Fit Slope कैसे निकाला जाता है?",
          answer: "Least Squares लीनियर रिग्रेशन सूत्र से सटीक स्लोप निकाला जाता है।",
        },
        {
          question: "Inverse Slope (dx/dy) क्यों दिखाया गया है?",
          answer: "ओम के नियम जैसे प्रयोगों में प्रतिरोध R = dV/dI = 1/Slope सीधे मिल जाता है।",
        },
      ],
    },
  },
  "half-life-calculator": {
    en: {
      title: "How to Use the Half-Life & First-Order Kinetics Calculator",
      steps: [
        "Enter the Initial Quantity N₀ (grams, nuclei, or % = 100).",
        "Enter the Half-Life t½ and Elapsed Time t in the same time unit (seconds, minutes, days, or years).",
        "Read the Remaining Quantity N, Decayed Amount, Rate/Decay Constant λ, and Mean Life τ.",
      ],
      faqs: [
        {
          question: "How does decay constant λ relate to half-life t½?",
          answer: "λ = ln(2) / t½ ≈ 0.69315 / t½.",
        },
        {
          question: "Does this work for First-Order Chemical Reactions too?",
          answer:
            "Yes, 1st-order chemical kinetics follows the exact same exponential decay law [A] = [A]₀ e^(−kt).",
        },
      ],
    },
    gu: {
      title: "હાફ-લાઇફ અને ડિકે કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "પ્રારંભિક જથ્થો N₀ નાખો (ગ્રામ, પરમાણુ કે 100%).",
        "અર્ધ-આયુષ્ય સમય t½ અને પસાર થયેલ સમય t એક જ એકમમાં નાખો.",
        "તરત જ બાકી રહેલો જથ્થો N, ક્ષય અચળાંક λ અને સરેરાશ આયુષ્ય τ જુઓ.",
      ],
      faqs: [
        {
          question: "λ અને t½ વચ્ચે શું સંબંધ છે?",
          answer: "λ = 0.69315 / t½.",
        },
        {
          question: "શું આ પ્રથમ ક્રમની રાસાયણિક પ્રક્રિયા માટે પણ ચાલે?",
          answer: "હા, બંનેમાં એક જ સૂત્ર લાગુ પડે છે.",
        },
      ],
    },
    hi: {
      title: "हाफ-लाइफ और क्षय कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "प्रारंभिक मात्रा N₀ दर्ज करें।",
        "अर्ध-आयु t½ और बीता हुआ समय t समान इकाई में डालें।",
        "तुरंत शेष मात्रा N, क्षय स्थिरांक λ और औसत आयु τ देखें।",
      ],
      faqs: [
        {
          question: "λ और t½ में क्या संबंध है?",
          answer: "λ = ln(2) / t½ ≈ 0.69315 / t½।",
        },
        {
          question: "क्या यह प्रथम-कोटि रासायनिक अभिक्रिया के लिए भी है?",
          answer: "हाँ, दोनों में एक ही घातीय क्षय नियम लागू होता है।",
        },
      ],
    },
  },
  "wave-frequency-calculator": {
    en: {
      title: "How to Calculate Wave Frequency & Photon Energy",
      steps: [
        "Select Light in Vacuum (c) or Sound in Air (343 m/s), or type a custom wave speed.",
        "Enter the Wavelength λ in nanometers (e.g. 550 nm for green light, 400–700 nm visible).",
        "Read Frequency (Hz & THz), Time Period (s), and Photon Energy in both eV and Joules.",
      ],
      faqs: [
        {
          question: "What is the quick JEE/NEET shortcut for photon energy in eV?",
          answer: "E (in eV) ≈ 1240 / λ (in nm). For example, at 620 nm, E ≈ 1240 / 620 = 2.0 eV.",
        },
        {
          question: "How is 1 nanometer related to meters?",
          answer: "1 nm = 10⁻⁹ meters.",
        },
      ],
    },
    gu: {
      title: "તરંગ આવૃત્તિ અને ફોટોન ઊર્જા કેવી રીતે ગણવી",
      steps: [
        "પ્રકાશનો વેગ (c) અથવા હવામાં અવાજનો વેગ (343 m/s) પસંદ કરો.",
        "તરંગલંબાઈ λ નેનોમીટર (nm) માં નાખો.",
        "તરત જ આવૃત્તિ (Hz/THz), આવર્તકાળ અને ફોટોન ઊર્જા (eV & J) મેળવો.",
      ],
      faqs: [
        {
          question: "eV માં ફોટોન ઊર્જા ગણવાની શોર્ટકટ શું છે?",
          answer: "E (eV) ≈ 1240 / λ (nm).",
        },
        {
          question: "1 નેનોમીટર એટલે કેટલા મીટર?",
          answer: "1 nm = 10⁻⁹ મીટર.",
        },
      ],
    },
    hi: {
      title: "तरंग आवृत्ति और फोटॉन ऊर्जा कैसे निकालें",
      steps: [
        "निर्वात में प्रकाश (c) या हवा में ध्वनि (343 m/s) चुनें।",
        "तरंगदैर्घ्य λ नैनोमीटर (nm) में दर्ज करें।",
        "तुरंत आवृत्ति (Hz/THz), आवर्तकाल और फोटॉन ऊर्जा (eV व जूल) देखें।",
      ],
      faqs: [
        {
          question: "eV में फोटॉन ऊर्जा का त्वरित सूत्र क्या है?",
          answer: "E (eV) ≈ 1240 / λ (nm)।",
        },
        {
          question: "1 नैनोमीटर कितने मीटर के बराबर होता है?",
          answer: "1 nm = 10⁻⁹ मीटर।",
        },
      ],
    },
  },
  "group-project-tracker": {
    en: {
      title: "How to Manage a College Group Project",
      steps: [
        "Enter your Project Title and add each module with teammate name and due date.",
        "Click the status button on any task to cycle between Pending, In Progress, and Done.",
        "Click Copy Status to share a clean progress update on your team WhatsApp group.",
      ],
      faqs: [
        {
          question: "Are my project tasks saved automatically?",
          answer: "Yes, tasks are saved in your browser's localStorage with zero account required.",
        },
        {
          question: "Can we also divide a class into random teams?",
          answer: "Yes, check our Team & Group Randomizer tool.",
        },
      ],
    },
    gu: {
      title: "કોલેજ ગ્રુપ પ્રોજેક્ટ કેવી રીતે મેનેજ કરવો",
      steps: [
        "પ્રોજેક્ટનું નામ લખો અને દરેક મોડ્યુલ સાથે ટીમ મેમ્બર અને તારીખ ઉમેરો.",
        "Pending, In Progress અને Done બદલવા સ્ટેટસ બટન પર ક્લિક કરો.",
        "Copy Status દબાવીને ટીમના WhatsApp ગ્રુપમાં અપડેટ શેર કરો.",
      ],
      faqs: [
        {
          question: "શું ટાસ્ક ઓટોમેટિક સેવ રહેશે?",
          answer: "હા, બધો ડેટા તમારા બ્રાઉઝરના localStorage માં સેવ રહે છે.",
        },
        {
          question: "રેન્ડમ ટીમ બનાવવી હોય તો?",
          answer: "અમારો Team & Group Randomizer ટૂલ વાપરો.",
        },
      ],
    },
    hi: {
      title: "कॉलेज ग्रुप प्रोजेक्ट कैसे मैनेज करें",
      steps: [
        "प्रोजेक्ट का नाम और हर मॉड्यूल के साथ साथी का नाम व तारीख जोड़ें।",
        "Pending, In Progress और Done बदलने के लिए स्टेटस बटन पर क्लिक करें।",
        "Copy Status दबाकर अपनी टीम को प्रोग्रेस अपडेट भेजें।",
      ],
      faqs: [
        {
          question: "क्या मेरे प्रोजेक्ट टास्क सेव रहते हैं?",
          answer: "हाँ, सब कुछ आपके ब्राउज़र के localStorage में सुरक्षित रहता है।",
        },
        {
          question: "रैंडम टीम बनाने के लिए?",
          answer: "हमारा Team & Group Randomizer टूल उपयोग करें।",
        },
      ],
    },
  },
  "essay-outline-builder": {
    en: {
      title: "How to Structure an Essay or Seminar Outline",
      steps: [
        "Enter your Essay or Seminar Topic at the top.",
        "Write a strong Opening Hook/Thesis, 3 supporting Body Points with examples, and a crisp Conclusion.",
        "Click Copy Outline to paste into your document or Print / Save PDF for speaking notes.",
      ],
      faqs: [
        {
          question: "Why use a 5-part essay outline?",
          answer:
            "Exam evaluators reward logical flow: clear introduction, 3 distinct evidence-backed arguments, and a forward-looking conclusion.",
        },
        {
          question: "Can I check speaking time for my seminar?",
          answer: "Yes, use our Seminar & Speech Timer tool after drafting your script.",
        },
      ],
    },
    gu: {
      title: "નિબંધ કે સેમિનારની રૂપરેખા કેવી રીતે બનાવવી",
      steps: [
        "ઉપર નિબંધ કે સેમિનારનો વિષય લખો.",
        "પ્રસ્તાવના (Hook), 3 મુખ્ય મુદ્દાઓ અને અંતિમ સારાંશ (Conclusion) લખો.",
        "Copy Outline અથવા Print / Save PDF વડે તરત ઉપયોગ કરો.",
      ],
      faqs: [
        {
          question: "5-ભાગમાં નિબંધ આઉટલાઇન કેમ ઉપયોગી છે?",
          answer: "તેનાથી પરીક્ષામાં જવાબ સુવ્યવસ્થિત અને મુદ્દાસર લખાય છે.",
        },
        {
          question: "સેમિનારનો બોલવાનો સમય ગણવો હોય તો?",
          answer: "અમારો Seminar & Speech Timer ટૂલ વાપરો.",
        },
      ],
    },
    hi: {
      title: "निबंध या सेमिनार आउटलाइन कैसे बनाएं",
      steps: [
        "सबसे ऊपर निबंध या सेमिनार का विषय लिखें।",
        "प्रस्तावना, 3 मुख्य बिंदु और निष्कर्ष भरें।",
        "Copy Outline से कॉपी करें या Print / Save PDF से सेव करें।",
      ],
      faqs: [
        {
          question: "5-भाग की रूपरेखा क्यों उपयोगी है?",
          answer: "इससे परीक्षा में निबंध स्पष्ट और प्रभावी क्रम में लिखा जाता है।",
        },
        {
          question: "सेमिनार बोलने का समय जांचने के लिए?",
          answer: "हमारा Seminar & Speech Timer टूल उपयोग करें।",
        },
      ],
    },
  },
  "electrochemistry-calculator": {
    en: {
      title: "How to Use the Nernst Equation Calculator",
      steps: [
        "Enter the Standard Reduction Potentials E° of Cathode and Anode in Volts (e.g. +0.34 V for Cu and -0.76 V for Zn).",
        "Enter the number of electrons transferred (n) and Reaction Quotient (Q = [Products]/[Reactants]).",
        "Read Standard EMF, Nernst Cell Potential at 298K, and Standard Gibbs Free Energy ΔG°.",
      ],
      faqs: [
        {
          question: "What is the sign of ΔG° for a working galvanic cell?",
          answer:
            "For a spontaneous galvanic cell, E°_cell is positive (> 0) and ΔG° is negative (< 0).",
        },
        {
          question: "Why is 0.0591 used in the Nernst equation?",
          answer: "At 298 K (25°C), (2.303 × R × T) / F equals approximately 0.0591 Volts.",
        },
      ],
    },
    gu: {
      title: "નર્નસ્ટ અને સેલ EMF કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "Cathode અને Anode ના સ્ટાન્ડર્ડ રિડક્શન પોટેન્શિયલ E° (Volts માં) નાખો.",
        "ટ્રાન્સફર થયેલા ઇલેક્ટ્રોનની સંખ્યા n અને Reaction Quotient Q નાખો.",
        "તરત જ Standard EMF, Nernst EMF (298 K) અને ΔG° મેળવો.",
      ],
      faqs: [
        {
          question: "ગેલ્વેનિક સેલ માટે ΔG° ની નિશાની શું હોય?",
          answer: "સ્વયંભૂ સેલ માટે E°_cell ધન (> 0) અને ΔG° ઋણ (< 0) હોય છે.",
        },
        {
          question: "0.0591 કેમ વપરાય છે?",
          answer: "298 K તાપમાને (2.303 RT / F) ની કિંમત 0.0591 વોલ્ટ થાય છે.",
        },
      ],
    },
    hi: {
      title: "नर्नस्ट और सेल EMF कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "Cathode और Anode के मानक अपचयन विभव E° (वोल्ट में) दर्ज करें।",
        "स्थानांतरित इलेक्ट्रॉनों की संख्या n और Reaction Quotient Q डालें।",
        "तुरंत Standard EMF, Nernst विभव (298K) और ΔG° देखें।",
      ],
      faqs: [
        {
          question: "गैल्वेनिक सेल के लिए ΔG° का चिन्ह क्या होता है?",
          answer: "स्वतः प्रवर्तित सेल के लिए E°_cell धनात्मक और ΔG° ऋणात्मक होता है।",
        },
        {
          question: "नर्नस्ट समीकरण में 0.0591 क्यों आता है?",
          answer: "298 K पर (2.303 RT / F) का मान लगभग 0.0591 V होता है।",
        },
      ],
    },
  },
  "ac-circuit-calculator": {
    en: {
      title: "How to Solve Series RLC AC Circuits",
      steps: [
        "Enter Resistance R (Ω), Inductance L (mH), and Capacitance C (µF).",
        "Enter AC Frequency f (e.g. 50 Hz in India) and RMS Supply Voltage (230 V).",
        "Read XL, XC, Impedance Z, Resonant Frequency f₀, Power Factor, and RMS Current.",
      ],
      faqs: [
        {
          question: "What happens at Resonance (f = f₀)?",
          answer:
            "At resonance, XL equals XC, so Impedance Z is minimum (Z = R), Power Factor cosφ = 1, and circuit current is maximum.",
        },
        {
          question: "How is Peak Voltage related to RMS Voltage?",
          answer: "V_peak = V_rms × √2 ≈ 1.414 × V_rms.",
        },
      ],
    },
    gu: {
      title: "AC સર્કિટ અને RLC રેઝોનન્સ કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "Resistance R (Ω), Inductance L (mH) અને Capacitance C (µF) નાખો.",
        "AC ફ્રીક્વન્સી f (50 Hz) અને સપ્લાય વોલ્ટેજ V_rms નાખો.",
        "તરત જ XL, XC, Impedance Z, Resonant Frequency f₀ અને RMS કરંટ મેળવો.",
      ],
      faqs: [
        {
          question: "રેઝોનન્સ (f = f₀) પર શું થાય છે?",
          answer: "XL = XC થાય છે, તેથી અવરોધ Z લઘુત્તમ (Z = R) અને કરંટ મહત્તમ બને છે.",
        },
        {
          question: "Peak અને RMS વોલ્ટેજ વચ્ચે શું સંબંધ છે?",
          answer: "V_peak = V_rms × √2 ≈ 1.414 × V_rms.",
        },
      ],
    },
    hi: {
      title: "Series RLC AC सर्किट कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "प्रतिरोध R (Ω), प्रेरकत्व L (mH) और धारिता C (µF) दर्ज करें।",
        "AC आवृत्ति f (50 Hz) और RMS वोल्टेज डालें।",
        "तुरंत XL, XC, प्रतिबाधा Z, अनुनाद आवृत्ति f₀ और RMS करंट देखें।",
      ],
      faqs: [
        {
          question: "अनुनाद (Resonance) पर क्या होता है?",
          answer: "XL = XC होने से प्रतिबाधा Z न्यूनतम (Z = R) और करंट अधिकतम होता है।",
        },
        {
          question: "Peak वोल्टेज और RMS वोल्टेज में क्या संबंध है?",
          answer: "V_peak = V_rms × √2 ≈ 1.414 × V_rms.",
        },
      ],
    },
  },
  "library-fine-calculator": {
    en: {
      title: "How to Track Library Due Dates & Fines",
      steps: [
        "Enter the Book Title, Return Due Date, and your college library's daily late fine (e.g. ₹2 or ₹5/day).",
        "Click Add to save the book in your browser.",
        "Check days remaining or overdue fine anytime without any login.",
      ],
      faqs: [
        {
          question: "Are my issued books saved if I refresh the page?",
          answer: "Yes, everything is stored locally in your browser's localStorage.",
        },
        {
          question: "Can I also calculate date differences?",
          answer: "Yes, use our Date Difference Calculator for exact day counts.",
        },
      ],
    },
    gu: {
      title: "લાઇબ્રેરી બુક રિટર્ન તારીખ અને દંડ કેવી રીતે ટ્રેક કરવો",
      steps: [
        "બુકનું નામ, પરત કરવાની તારીખ અને દૈનિક દંડ (₹/day) નાખો.",
        "Add દબાવીને તમારા બ્રાઉઝરમાં સેવ કરો.",
        "ગમે ત્યારે બાકી દિવસો અને કુલ દંડ ચેક કરો.",
      ],
      faqs: [
        {
          question: "શું પેજ રિફ્રેશ કરવાથી ડેટા જતો રહેશે?",
          answer: "ના, બધું localStorage માં સેવ રહે છે.",
        },
        {
          question: "બે તારીખ વચ્ચેના દિવસો ગણવા હોય તો?",
          answer: "Date Difference Calculator વાપરો.",
        },
      ],
    },
    hi: {
      title: "लाइब्रेरी किताबों की अंतिम तिथि और फाइन कैसे ट्रैक करें",
      steps: [
        "किताब का नाम, लौटाने की तारीख और प्रतिदिन जुर्माना (₹/दिन) दर्ज करें।",
        "Add दबाकर अपने ब्राउज़र में सेव करें।",
        "कभी भी बचे दिन और कुल लेट फाइन जांचें।",
      ],
      faqs: [
        {
          question: "क्या पेज रिफ्रेश करने पर डेटा सुरक्षित रहेगा?",
          answer: "हाँ, यह आपके ब्राउज़र के localStorage में सेव रहता है।",
        },
        {
          question: "दो तारीखों के बीच दिन गिनने के लिए?",
          answer: "हमारा Date Difference Calculator उपयोग करें।",
        },
      ],
    },
  },
  "study-habit-tracker": {
    en: {
      title: "How to Build Daily Study Consistency",
      steps: [
        "Add your 3–5 core daily study habits (revision, MCQs, reading, deep focus).",
        "Tick each day from Monday to Sunday as you complete your habit.",
        "Click New Week every Monday to reset checkboxes while keeping your habit list.",
      ],
      faqs: [
        {
          question: "Is my habit checklist saved privately?",
          answer: "Yes, it is saved only in your browser's localStorage with zero server upload.",
        },
        {
          question: "What consistency score should I aim for?",
          answer: "Aiming for 80%+ weekly consistency beats irregular 12-hour cramming sessions.",
        },
      ],
    },
    gu: {
      title: "રોજિંદા અભ્યાસની આદત અને કન્સિસ્ટન્સી કેવી રીતે ટ્રેક કરવી",
      steps: [
        "તમારી 3–5 મુખ્ય રોજિંદી અભ્યાસ આદતો ઉમેરો.",
        "સોમવારથી રવિવાર સુધી રોજ પૂરી થયેલી આદત ટિક કરો.",
        "નવા અઠવાડિયે New Week દબાવીને ચેકબોક્સ રિસેટ કરો.",
      ],
      faqs: [
        {
          question: "શું મારો ચેકલિસ્ટ ડેટા ખાનગી રહેશે?",
          answer: "હા, તે ફક્ત તમારા બ્રાઉઝરના localStorage માં સેવ રહે છે.",
        },
        {
          question: "સારી કન્સિસ્ટન્સી કેટલી ગણાય?",
          answer: "સાપ્તાહિક 80%+ કન્સિસ્ટન્સી પરીક્ષાની તૈયારી માટે શ્રેષ્ઠ ગણાય છે.",
        },
      ],
    },
    hi: {
      title: "दैनिक पढ़ाई की आदत और कंसिस्टेंसी कैसे ट्रैक करें",
      steps: [
        "अपनी 3–5 मुख्य दैनिक पढ़ाई की आदतें जोड़ें।",
        "सोमवार से रविवार तक रोज़ पूरी होने वाली आदत पर टिक लगाएं।",
        "हर सोमवार New Week दबाकर चेकबॉक्स रीसेट करें।",
      ],
      faqs: [
        {
          question: "क्या मेरा हैबिट डेटा निजी रहता है?",
          answer: "हाँ, यह केवल आपके ब्राउज़र के localStorage में सेव होता है।",
        },
        {
          question: "अच्छी साप्ताहिक कंसिस्टेंसी कितनी होनी चाहिए?",
          answer: "80%+ साप्ताहिक निरंतरता परीक्षा की तैयारी के लिए बहुत प्रभावी मानी जाती है।",
        },
      ],
    },
  },
  "snells-law-calculator": {
    en: {
      title: "How to Use the Snell's Law & Critical Angle Calculator",
      steps: [
        "Pick a preset (Air → Glass, Glass → Air, Water → Air) or enter custom refractive indices n₁ and n₂.",
        "Enter the Angle of Incidence θ₁ in degrees (0° to 90°).",
        "Read the Angle of Refraction θ₂ and Critical Angle θ_c, or see if Total Internal Reflection occurs.",
      ],
      faqs: [
        {
          question: "When does Total Internal Reflection (TIR) happen?",
          answer:
            "TIR happens when light travels from a denser medium (n₁ > n₂) and the incidence angle θ₁ exceeds the Critical Angle θ_c.",
        },
        {
          question: "What is the refractive index of Glass and Water?",
          answer: "Crown Glass is approximately 1.50 and Water is 1.33.",
        },
      ],
    },
    gu: {
      title: "સ્નેલનો નિયમ અને ક્રાંતિકોણ કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "Air → Glass કે Glass → Air પ્રીસેટ પસંદ કરો અથવા n₁ અને n₂ નાખો.",
        "આપાતકોણ θ₁ (0° થી 90°) નાખો.",
        "તરત જ વક્રીભવન ખૂણો θ₂, ક્રાંતિકોણ θ_c અને TIR ની સ્થિતિ જુઓ.",
      ],
      faqs: [
        {
          question: "પૂર્ણ આંતરિક પરાવર્તન (TIR) ક્યારે થાય?",
          answer: "જ્યારે પ્રકાશ ઘટ્ટ માધ્યમમાંથી પાતળા માધ્યમમાં (n₁ > n₂) ક્રાંતિકોણથી વધુ ખૂણે પ્રવેશે.",
        },
        {
          question: "કાચ અને પાણીનો વક્રીભવનાંક કેટલો હોય?",
          answer: "કાચ માટે ~1.50 અને પાણી માટે 1.33.",
        },
      ],
    },
    hi: {
      title: "स्नेल का नियम और क्रांतिक कोण कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "प्रीसेट (Air → Glass, Glass → Air) चुनें या n₁ और n₂ दर्ज करें।",
        "आपतन कोण θ₁ (0° से 90°) डालें।",
        "तुरंत अपवर्तन कोण θ₂, क्रांतिक कोण θ_c और TIR की स्थिति देखें।",
      ],
      faqs: [
        {
          question: "पूर्ण आंतरिक परावर्तन (TIR) कब होता है?",
          answer: "जब प्रकाश सघन से विरल माध्यम (n₁ > n₂) में क्रांतिक कोण से अधिक कोण पर जाए।",
        },
        {
          question: "कांच और पानी का अपवर्तनांक कितना होता है?",
          answer: "कांच ~1.50 और पानी 1.33 होता है।",
        },
      ],
    },
  },
  "bohr-atom-calculator": {
    en: {
      title: "How to Use the Bohr Atom & Spectrum Calculator",
      steps: [
        "Enter Atomic Number Z (1 for Hydrogen, 2 for He⁺, 3 for Li²⁺) and Orbit n.",
        "Read Orbit Energy (eV), Radius (Å), and Electron Speed (m/s).",
        "Enter Upper Level n₂ and Lower Level n₁ to find the emitted photon wavelength and spectral series.",
      ],
      faqs: [
        {
          question: "Which spectral series falls in the visible region for Hydrogen?",
          answer: "The Balmer series (transitions ending at n₁ = 2) lies in the visible spectrum.",
        },
        {
          question: "Does Bohr's formula apply to multi-electron neutral atoms?",
          answer:
            "No, it strictly applies to single-electron hydrogen-like species (H, He⁺, Li²⁺, Be³⁺).",
        },
      ],
    },
    gu: {
      title: "બોહ્ર પરમાણુ અને સ્પેક્ટ્રમ કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "પરમાણુ ક્રમાંક Z (H=1, He⁺=2, Li²⁺=3) અને કક્ષા n નાખો.",
        "કક્ષાની ઊર્જા (eV), ત્રિજ્યા (Å) અને ઇલેક્ટ્રોનની ઝડપ જુઓ.",
        "ઉચ્ચ કક્ષા n₂ અને નીચી કક્ષા n₁ નાખીને ઉત્સર્જિત તરંગલંબાઈ λ મેળવો.",
      ],
      faqs: [
        {
          question: "હાઇડ્રોજનની કઈ શ્રેણી દ્રશ્ય પ્રકાશમાં આવે છે?",
          answer: "બામર (Balmer) શ્રેણી (n₁ = 2).",
        },
        {
          question: "શું આ બધા પરમાણુઓને લાગુ પડે છે?",
          answer: "ના, ફક્ત એક-ઇલેક્ટ્રોન ધરાવતી પ્રજાતિઓ (H, He⁺, Li²⁺) ને લાગુ પડે છે.",
        },
      ],
    },
    hi: {
      title: "बोर परमाणु और स्पेक्ट्रम कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "परमाणु क्रमांक Z (H=1, He⁺=2, Li²⁺=3) और कक्षा n दर्ज करें।",
        "कक्षा की ऊर्जा (eV), त्रिज्या (Å) और इलेक्ट्रॉन वेग देखें।",
        "n₂ और n₁ डालकर उत्सर्जित फोटॉन की तरंगदैर्घ्य λ और श्रेणी पाएं।",
      ],
      faqs: [
        {
          question: "हाइड्रोजन की कौन-सी श्रेणी दृश्य प्रकाश में आती है?",
          answer: "बामर (Balmer) श्रेणी (n₁ = 2)।",
        },
        {
          question: "क्या बोर सूत्र बहु-इलेक्ट्रॉन परमाणुओं पर लागू होता है?",
          answer: "नहीं, यह केवल एक-इलेक्ट्रॉन वाले आयनों (H, He⁺, Li²⁺) पर लागू होता है।",
        },
      ],
    },
  },
  "mess-bill-calculator": {
    en: {
      title: "How to Calculate Hostel Mess Rebate & Bill",
      steps: [
        "Enter your Monthly Mess / Tiffin Fee (₹) and Days in the Month (28, 30, or 31).",
        "Enter Skipped Days (mess off) and Rebate % (some hostels allow 80%–100% rebate).",
        "Add any Extra or Guest Meals to see your exact Net Payable Mess Bill.",
      ],
      faqs: [
        {
          question: "Why is Rebate % adjustable?",
          answer:
            "Many college hostels deduct a small fixed establishment charge and refund 80% to 100% of the daily food cost on skipped days.",
        },
        {
          question: "Can I also split hostel light bills and room expenses?",
          answer:
            "Yes, use our Hostel Light Bill Splitter and Group Expense Splitter.",
        },
      ],
    },
    gu: {
      title: "હોસ્ટેલ મેસ બિલ અને રિબેટ કેવી રીતે ગણવું",
      steps: [
        "માસિક મેસ/ટિફિન ફી (₹) અને મહિનાના કુલ દિવસો નાખો.",
        "તમે જેટલા દિવસ મેસ બંધ રાખી હોય તે Skipped Days અને Rebate % નાખો.",
        "જો કોઈ વધારાના ગેસ્ટ મીલ લીધા હોય તો તે ઉમેરો એટલે ચોખ્ખું બિલ મળશે.",
      ],
      faqs: [
        {
          question: "Rebate % બદલવાની સુવિધા કેમ છે?",
          answer: "ઘણી હોસ્ટેલમાં ફિક્સ ચાર્જ કાપીને 80% થી 100% રિફંડ અપાય છે.",
        },
        {
          question: "હોસ્ટેલ લાઇટ બિલ વહેંચવું હોય તો?",
          answer: "અમારો Hostel Light Bill Splitter ટૂલ વાપરો.",
        },
      ],
    },
    hi: {
      title: "हॉस्टल मेस बिल और रिबेट कैसे निकालें",
      steps: [
        "मासिक मेस/टिफिन शुल्क (₹) और महीने के कुल दिन दर्ज करें।",
        "छोड़े गए दिन (Skipped Days) और रिबेट % डालें।",
        "यदि कोई अतिरिक्त गेस्ट मील हो तो जोड़ें और शुद्ध देय बिल देखें।",
      ],
      faqs: [
        {
          question: "रिबेट % बदलने का विकल्प क्यों है?",
          answer: "कई हॉस्टल फिक्स चार्ज काटकर 80% से 100% तक रिबेट देते हैं।",
        },
        {
          question: "हॉस्टल का बिजली बिल बांटने के लिए?",
          answer: "हमारा Hostel Light Bill Splitter उपयोग करें।",
        },
      ],
    },
  },
  "viva-prep-spinner": {
    en: {
      title: "How to Practice for Lab Viva & Oral Exams",
      steps: [
        "Paste your subject's viva or interview questions into the text box (one per line).",
        "Click Pick Random Question to draw a surprise prompt and start the 30-second timer.",
        "Speak your answer aloud before time runs out to build confidence for external vivas.",
      ],
      faqs: [
        {
          question: "Why practice with a 30-second timer?",
          answer:
            "External examiners usually expect a crisp, accurate definition within the first 20–30 seconds.",
        },
        {
          question: "Can I also prepare flashcards with answers?",
          answer: "Yes, use our Study Flashcards tool for front-and-back Q&A cards.",
        },
      ],
    },
    gu: {
      title: "લેબ વાઇવા અને મૌખિક પરીક્ષાની તૈયારી કેવી રીતે કરવી",
      steps: [
        "તમારા વિષયના વાઇવા પ્રશ્નો બોક્સમાં પેસ્ટ કરો (દરેક લીટીમાં એક).",
        "Pick Random Question દબાવીને સરપ્રાઇઝ પ્રશ્ન અને 30-સેકન્ડ ટાઇમર શરૂ કરો.",
        "ટાઇમર પૂરો થાય તે પહેલાં મોટેથી જવાબ બોલીને પ્રેક્ટિસ કરો.",
      ],
      faqs: [
        {
          question: "30-સેકન્ડના ટાઇમરથી પ્રેક્ટિસ કેમ કરવી?",
          answer: "વાઇવામાં પરીક્ષક પ્રથમ 20–30 સેકન્ડમાં સચોટ વ્યાખ્યાની અપેક્ષા રાખે છે.",
        },
        {
          question: "જવાબો સાથે ફ્લેશકાર્ડ બનાવવા હોય તો?",
          answer: "અમારો Study Flashcards ટૂલ વાપરો.",
        },
      ],
    },
    hi: {
      title: "लैब वाइवा और मौखिक परीक्षा का अभ्यास कैसे करें",
      steps: [
        "अपने विषय के वाइवा प्रश्न बॉक्स में पेस्ट करें (एक लाइन में एक)।",
        "Pick Random Question दबाकर रैंडम प्रश्न और 30-सेकंड टाइमर शुरू करें।",
        "समय समाप्त होने से पहले बोलकर उत्तर देने का अभ्यास करें।",
      ],
      faqs: [
        {
          question: "30-सेकंड टाइमर के साथ अभ्यास क्यों करें?",
          answer: "बाहरी परीक्षक पहले 20–30 सेकंड में सटीक परिभाषा की उम्मीद करते हैं।",
        },
        {
          question: "उत्तर के साथ फ्लैशकार्ड बनाने के लिए?",
          answer: "हमारा Study Flashcards टूल उपयोग करें।",
        },
      ],
    },
  },
  "shm-pendulum-calculator": {
    en: {
      title: "How to Use the SHM & Pendulum Calculator",
      steps: [
        "Select Simple Pendulum (T = 2π√(L/g)) or Spring-Mass System (T = 2π√(m/k)).",
        "Enter Length/Gravity or Mass/Spring Constant along with Amplitude A (meters).",
        "Read Time Period, Frequency, Angular Frequency ω, v_max, and a_max immediately.",
      ],
      faqs: [
        {
          question: "What is a Seconds Pendulum?",
          answer:
            "A Seconds Pendulum has a Time Period of exactly 2 seconds (length ≈ 0.994 m at g = 9.81 m/s²).",
        },
        {
          question: "Does pendulum time period depend on bob mass?",
          answer: "No, for small oscillations, T depends only on length L and gravity g.",
        },
      ],
    },
    gu: {
      title: "SHM અને લોલક કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "Simple Pendulum (L, g) અથવા Spring-Mass (m, k) પસંદ કરો.",
        "લંબાઈ/ગુરુત્વપ્રવેગ અથવા દળ/સ્પ્રિંગ અચળાંક અને કંપવિસ્તાર A નાખો.",
        "તરત જ આવર્તકાળ T, આવૃત્તિ f, v_max અને a_max મેળવો.",
      ],
      faqs: [
        {
          question: "સેકન્ડ લોલક (Seconds Pendulum) શું છે?",
          answer: "જે લોલકનો આવર્તકાળ બરાબર 2 સેકન્ડ હોય (લંબાઈ ~0.994 m).",
        },
        {
          question: "શું લોલકનો આવર્તકાળ દળ પર આધાર રાખે છે?",
          answer: "ના, તે ફક્ત લંબાઈ L અને ગુરુત્વપ્રવેગ g પર આધાર રાખે છે.",
        },
      ],
    },
    hi: {
      title: "SHM और लोलक कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "Simple Pendulum या Spring-Mass सिस्टम चुनें।",
        "लंबाई/गुरुत्वाकर्षण या द्रव्यमान/स्प्रिंग नियतांक और आयाम A दर्ज करें।",
        "तुरंत आवर्तकाल T, आवृत्ति f, v_max और a_max देखें।",
      ],
      faqs: [
        {
          question: "सेकंड लोलक क्या होता है?",
          answer: "जिसका आवर्तकाल ठीक 2 सेकंड होता है (लंबाई ≈ 0.994 m)।",
        },
        {
          question: "क्या लोलक का आवर्तकाल द्रव्यमान पर निर्भर करता है?",
          answer: "नहीं, यह केवल लंबाई L और g पर निर्भर करता है।",
        },
      ],
    },
  },
  "magnetic-force-calculator": {
    en: {
      title: "How to Use the Magnetic Force & Cyclotron Calculator",
      steps: [
        "Select Preset: Proton or Electron, or enter custom Charge q (C) and Mass m (kg) in scientific notation (e.g. 1.602e-19).",
        "Enter Particle Speed v (m/s), Magnetic Field B (Tesla), and Angle θ (degrees).",
        "Read Magnetic Force (N), Circular Path Radius (m), and Cyclotron Frequency (MHz).",
      ],
      faqs: [
        {
          question: "What path does a charge follow when θ = 90°?",
          answer:
            "When velocity is perpendicular to a uniform magnetic field (θ = 90°), the particle moves in a circular path of radius r = mv / (qB).",
        },
        {
          question: "Does Cyclotron Frequency depend on particle speed?",
          answer: "No, non-relativistic cyclotron frequency f = qB / (2πm) is independent of speed and radius.",
        },
      ],
    },
    gu: {
      title: "ચુંબકીય બળ અને સાયક્લોટ્રોન કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "Proton કે Electron પ્રીસેટ પસંદ કરો અથવા કસ્ટમ q અને m નાખો.",
        "કણની ઝડપ v (m/s), ચુંબકીય ક્ષેત્ર B (Tesla) અને ખૂણો θ નાખો.",
        "તરત જ ચુંબકીય બળ (N), ત્રિજ્યા (m) અને સાયક્લોટ્રોન ફ્રીક્વન્સી (MHz) મેળવો.",
      ],
      faqs: [
        {
          question: "θ = 90° હોય ત્યારે કણનો માર્ગ કેવો હોય?",
          answer: "કણ r = mv/(qB) ત્રિજ્યાના વર્તુળાકાર માર્ગે ગતિ કરે છે.",
        },
        {
          question: "શું સાયક્લોટ્રોન ફ્રીક્વન્સી ઝડપ પર આધાર રાખે?",
          answer: "ના, f = qB/(2πm) ઝડપથી સ્વતંત્ર હોય છે.",
        },
      ],
    },
    hi: {
      title: "चुंबकीय बल और साइक्लोट्रॉन कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "प्रोटॉन या इलेक्ट्रॉन प्रीसेट चुनें या आवेश q और द्रव्यमान m दर्ज करें।",
        "गति v (m/s), चुंबकीय क्षेत्र B (Tesla) और कोण θ डालें।",
        "तुरंत बल (N), त्रिज्या (m) और साइक्लोट्रॉन आवृत्ति (MHz) देखें।",
      ],
      faqs: [
        {
          question: "θ = 90° पर आवेशित कण का पथ कैसा होता है?",
          answer: "कण r = mv/(qB) त्रिज्या के वृत्ताकार पथ पर घूमता है।",
        },
        {
          question: "क्या साइक्लोट्रॉन आवृत्ति गति पर निर्भर करती है?",
          answer: "नहीं, f = qB/(2πm) गति और त्रिज्या से स्वतंत्र होती है।",
        },
      ],
    },
  },
  "atkt-credit-calculator": {
    en: {
      title: "How to Check Semester Credit & ATKT Eligibility",
      steps: [
        "Set your university's Minimum Earned Credit % and Max Allowed Backlogs.",
        "Enter your subjects and credits, and toggle any failed subject to Backlog / FF.",
        "Check your Earned Credits, Credit %, and Promotion Status immediately.",
      ],
      faqs: [
        {
          question: "Does this replace official university detention rules?",
          answer:
            "No, it is a quick planner—always verify the latest academic circular from your university (e.g. GTU, Mumbai University, SPPU).",
        },
        {
          question: "Can I also calculate my SGPA or CGPA?",
          answer: "Yes, use our Subject-wise SGPA and Target CGPA calculators.",
        },
      ],
    },
    gu: {
      title: "સેમેસ્ટર ક્રેડિટ અને ATKT પાત્રતા કેવી રીતે ચેક કરવી",
      steps: [
        "તમારી યુનિવર્સિટીના લઘુત્તમ ક્રેડિટ % અને મહત્તમ ATKT નિયમ નાખો.",
        "દરેક વિષય અને તેના ક્રેડિટ નાખી Passed અથવા Backlog / FF પસંદ કરો.",
        "તરત જ કુલ ક્રેડિટ %, બેકલોગ સંખ્યા અને પ્રમોશન સ્ટેટસ જુઓ.",
      ],
      faqs: [
        {
          question: "શું આ સત્તાવાર યુનિવર્સિટી નિયમ છે?",
          answer: "ના, આ અંદાજ માટે છે; હંમેશા તમારી યુનિવર્સિટી (જેમ કે GTU) નો પરિપત્ર તપાસો.",
        },
        {
          question: "SGPA અને CGPA ગણવું હોય તો?",
          answer: "Subject-wise SGPA અને Target CGPA ટૂલ્સ વાપરો.",
        },
      ],
    },
    hi: {
      title: "सेमेस्टर क्रेडिट और ATKT पात्रता कैसे जांचें",
      steps: [
        "विश्वविद्यालय के न्यूनतम क्रेडिट % और अधिकतम बैकलॉग नियम दर्ज करें।",
        "सभी विषय और उनके क्रेडिट डालकर Passed या Backlog / FF चुनें।",
        "तुरंत अर्जित क्रेडिट %, बैकलॉग संख्या और प्रमोशन स्थिति देखें।",
      ],
      faqs: [
        {
          question: "क्या यह आधिकारिक विश्वविद्यालय नियम की जगह लेता है?",
          answer: "नहीं, सटीक नियम के लिए हमेशा अपने विश्वविद्यालय का नवीनतम सर्कुलर देखें।",
        },
        {
          question: "SGPA और CGPA गिनने के लिए?",
          answer: "हमारा Subject-wise SGPA और Target CGPA कैलकुलेटर उपयोग करें।",
        },
      ],
    },
  },
  "lab-report-maker": {
    en: {
      title: "How to Create a Clean Lab Practical Report PDF",
      steps: [
        "Enter your Experiment Number, Subject, and Date.",
        "Fill in Aim, Apparatus, Formula, Observation Summary, and Result.",
        "Click Print / Save PDF to export a neat A4 sheet for your lab file.",
      ],
      faqs: [
        {
          question: "Can I pair this with an Observation Table?",
          answer:
            "Yes, use our Lab Observation Table & Slope Calculator for X-Y readings and slope calculations.",
        },
        {
          question: "Does it hide the editor buttons when printing?",
          answer: "Yes, only the formatted A4 lab sheet is printed or saved as PDF.",
        },
      ],
    },
    gu: {
      title: "લેબ પ્રેક્ટિકલ રિપોર્ટ PDF કેવી રીતે બનાવવો",
      steps: [
        "પ્રયોગ નંબર, વિષય અને તારીખ લખો.",
        "Aim, Apparatus, Formula, Observation Summary અને Result લખો.",
        "Print / Save PDF દબાવીને જર્નલ માટે સ્વચ્છ A4 PDF સેવ કરો.",
      ],
      faqs: [
        {
          question: "ઓબ્ઝર્વેશન ટેબલ અને સ્લોપ ગણવા હોય તો?",
          answer: "અમારો Lab Observation Table & Slope ટૂલ વાપરો.",
        },
        {
          question: "શું પ્રિન્ટ કરતી વખતે એડિટર બટનો છુપાઈ જશે?",
          answer: "હા, ફક્ત તમારું A4 રિપોર્ટ પેજ જ પ્રિન્ટ થશે.",
        },
      ],
    },
    hi: {
      title: "लैब प्रैक्टिकल रिपोर्ट PDF कैसे बनाएं",
      steps: [
        "प्रयोग संख्या, विषय और तारीख दर्ज करें।",
        "Aim, Apparatus, Formula, Observation Summary और Result भरें।",
        "Print / Save PDF दबाकर लैब फाइल के लिए साफ A4 शीट सेव करें।",
      ],
      faqs: [
        {
          question: "ऑब्जर्वेशन टेबल और स्लोप के लिए?",
          answer: "हमारा Lab Observation Table & Slope कैलकुलेटर उपयोग करें।",
        },
        {
          question: "क्या प्रिंट करते समय एडिटर बटन छिप जाएंगे?",
          answer: "हाँ, केवल फॉर्मेटेड A4 लैब रिपोर्ट ही प्रिंट होगी।",
        },
      ],
    },
  },
  "fluid-mechanics-calculator": {
    en: {
      title: "How to Use the Fluid Mechanics Calculator",
      steps: [
        "Enter Fluid Density ρ (1000 kg/m³ for water, 13600 for mercury) and Depth h (m).",
        "Read Gauge Pressure, Absolute Pressure (including 101.325 kPa atmospheric), and Torricelli Efflux Speed.",
        "Enter Pipe Areas A₁, A₂ and Speed v₁ to compute Outlet Speed v₂ and Volume Flow Rate.",
      ],
      faqs: [
        {
          question: "What is Torricelli's Law?",
          answer:
            "The speed of fluid flowing out of a small opening at depth h below the surface equals √(2gh), the same as free fall from height h.",
        },
        {
          question: "Why does water speed up in a narrower pipe?",
          answer: "By continuity A₁v₁ = A₂v₂, smaller cross-section area A₂ gives higher velocity v₂.",
        },
      ],
    },
    gu: {
      title: "ફ્લુઇડ પ્રેશર અને કન્ટિન્યૂઇટી કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "પ્રવાહીની ઘનતા ρ (પાણી માટે 1000) અને ઊંડાઈ h (મીટરમાં) નાખો.",
        "Gauge Pressure, Absolute Pressure અને Efflux ઝડપ (√2gh) જુઓ.",
        "પાઇપના ક્ષેત્રફળ A₁, A₂ અને ઝડપ v₁ નાખીને v₂ અને ફ્લો રેટ (L/s) મેળવો.",
      ],
      faqs: [
        {
          question: "ટોરીસેલીનો નિયમ શું છે?",
          answer: "h ઊંડાઈએ છિદ્રમાંથી બહાર નીકળતા પ્રવાહીની ઝડપ √(2gh) જેટલી હોય છે.",
        },
        {
          question: "પાતળી પાઇપમાં પાણી ઝડપી કેમ વહે છે?",
          answer: "A₁v₁ = A₂v₂ મુજબ ક્ષેત્રફળ ઘટતા ઝડપ વધે છે.",
        },
      ],
    },
    hi: {
      title: "फ्लूइड प्रेशर और कंटिन्यूटी कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "द्रव का घनत्व ρ (पानी के लिए 1000) और गहराई h (मीटर) दर्ज करें।",
        "Gauge Pressure, कुल दाब और बहिःस्राव वेग (√2gh) देखें।",
        "पाइप क्षेत्रफल A₁, A₂ और वेग v₁ डालकर v₂ व प्रवाह दर निकालें।",
      ],
      faqs: [
        {
          question: "टॉरीसेली का नियम क्या है?",
          answer: "h गहराई के छिद्र से निकलने वाले द्रव का वेग √(2gh) होता है।",
        },
        {
          question: "संकरी पाइप में वेग क्यों बढ़ता है?",
          answer: "सातत्य समीकरण A₁v₁ = A₂v₂ के कारण।",
        },
      ],
    },
  },
  "gravitation-orbit-calculator": {
    en: {
      title: "How to Use the Gravitation & Orbit Calculator",
      steps: [
        "Select Preset: Earth or Moon, or enter any planet's Mass (kg) and Radius (km).",
        "Enter Satellite Altitude h above the surface in kilometers.",
        "Read Surface Gravity, Altitude Gravity, Orbital Velocity, and Escape Velocity.",
      ],
      faqs: [
        {
          question: "What is the relationship between Escape Velocity and Orbital Velocity near the surface?",
          answer: "v_escape = √2 × v_orbital. On Earth, v_orbital ≈ 7.91 km/s and v_escape ≈ 11.19 km/s.",
        },
        {
          question: "Does Escape Velocity depend on the mass of the rocket?",
          answer: "No, v_e = √(2GM/R) is independent of the escaping object's mass.",
        },
      ],
    },
    gu: {
      title: "ગુરુત્વાકર્ષણ અને નિષ્ક્રમણ વેગ કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "Earth કે Moon પ્રીસેટ પસંદ કરો અથવા ગ્રહનું દળ (kg) અને ત્રિજ્યા (km) નાખો.",
        "સપાટીથી ઉપગ્રહની ઊંચાઈ h (km માં) નાખો.",
        "તરત જ g, g_h, કક્ષીય વેગ v₀ અને નિષ્ક્રમણ વેગ vₑ મેળવો.",
      ],
      faqs: [
        {
          question: "નિષ્ક્રમણ વેગ અને કક્ષીય વેગ વચ્ચે શું સંબંધ છે?",
          answer: "v_escape = √2 × v_orbital (પૃથ્વી પર ~11.19 km/s).",
        },
        {
          question: "શું નિષ્ક્રમણ વેગ રોકેટના દળ પર આધાર રાખે?",
          answer: "ના, તે ફક્ત ગ્રહના દળ અને ત્રિજ્યા પર આધાર રાખે છે.",
        },
      ],
    },
    hi: {
      title: "गुरुत्वाकर्षण और पलायन वेग कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "Earth या Moon प्रीसेट चुनें या ग्रह का द्रव्यमान (kg) व त्रिज्या (km) डालें।",
        "सतह से उपग्रह की ऊंचाई h (km) दर्ज करें।",
        "तुरंत सतह/ऊंचाई गुरुत्व g, कक्षीय वेग और पलायन वेग देखें।",
      ],
      faqs: [
        {
          question: "पलायन वेग और कक्षीय वेग में क्या संबंध है?",
          answer: "v_escape = √2 × v_orbital (पृथ्वी पर लगभग 11.19 km/s)।",
        },
        {
          question: "क्या पलायन वेग रॉकेट के द्रव्यमान पर निर्भर करता है?",
          answer: "नहीं, यह रॉकेट के द्रव्यमान से स्वतंत्र होता है।",
        },
      ],
    },
  },
  "exam-pacing-calculator": {
    en: {
      title: "How to Plan Your Exam Hall Pacing",
      steps: [
        "Select a preset (NEET, JEE Main, SSC, College Descriptive) or enter custom Total Minutes and Questions.",
        "Reserve 10–20 minutes as an OMR bubbling & final review buffer.",
        "Use the Target / 30 Mins metric as your watch checkpoint during the exam.",
      ],
      faqs: [
        {
          question: "Why keep a revision & OMR buffer?",
          answer:
            "Bubble-filling and verifying roll number/skipped questions takes 10–15 minutes; without a buffer, last-minute panic causes silly errors.",
        },
        {
          question: "Can I practice with a live stopwatch?",
          answer: "Yes, use our Mock Test Stopwatch tool.",
        },
      ],
    },
    gu: {
      title: "પરીક્ષા હોલમાં સમયનું આયોજન કેવી રીતે કરવું",
      steps: [
        "NEET, JEE Main, SSC કે College પ્રીસેટ પસંદ કરો અથવા કુલ મિનિટ અને પ્રશ્નો નાખો.",
        "OMR અને રિવિઝન માટે 10–20 મિનિટનો બફર સમય રાખો.",
        "પરીક્ષા દરમિયાન દર 30 મિનિટે કેટલા પ્રશ્નો પૂરા કરવા તે ટાર્ગેટ જુઓ.",
      ],
      faqs: [
        {
          question: "OMR અને રિવિઝન બફર રાખવો કેમ જરૂરી છે?",
          answer: "છેલ્લી 15 મિનિટમાં ભૂલો સુધારવા અને OMR ચકાસવા માટે બફર ખૂબ ઉપયોગી છે.",
        },
        {
          question: "લાઇવ સ્ટોપવોચ સાથે પ્રેક્ટિસ કરવી હોય તો?",
          answer: "અમારો Mock Test Stopwatch ટૂલ વાપરો.",
        },
      ],
    },
    hi: {
      title: "एग्जाम हॉल में समय की योजना कैसे बनाएं",
      steps: [
        "NEET, JEE Main, SSC या College प्रीसेट चुनें या कुल मिनट व प्रश्न दर्ज करें।",
        "OMR और रिवीजन के लिए 10–20 मिनट का बफर समय रखें।",
        "परीक्षा के दौरान हर 30 मिनट का प्रश्न लक्ष्य (Target / 30 Mins) फॉलो करें।",
      ],
      faqs: [
        {
          question: "रिवीजन और OMR बफर क्यों जरूरी है?",
          answer: "अंतिम 10–15 मिनट में बबल भरने और उत्तर जांचने से सिली मिस्टेक्स बचती हैं।",
        },
        {
          question: "लाइव स्टॉपवॉच से अभ्यास करने के लिए?",
          answer: "हमारा Mock Test Stopwatch उपयोग करें।",
        },
      ],
    },
  },
  "resume-bullet-builder": {
    en: {
      title: "How to Write Impactful Student Resume Bullets",
      steps: [
        "Choose a strong Action Verb (Engineered, Optimized, Automated, Led).",
        "Describe what you built, the tools/tech stack used, and a quantifiable result (e.g. % faster, users helped).",
        "Click Copy Bullet Point and paste directly into your Resume or Cover Letter.",
      ],
      faqs: [
        {
          question: "Why do recruiters prefer Action Verb + Metric bullets?",
          answer:
            "ATS systems and hiring managers scan resumes in 6 seconds; concrete verbs and numbers prove real impact immediately.",
        },
        {
          question: "Where can I build my full resume PDF?",
          answer: "Use our Resume / Biodata Builder and Internship Cover Letter Maker.",
        },
      ],
    },
    gu: {
      title: "પ્રભાવશાળી સ્ટુડન્ટ રેઝ્યૂમે બુલેટ્સ કેવી રીતે બનાવવા",
      steps: [
        "મજબૂત Action Verb (Engineered, Optimized, Designed) પસંદ કરો.",
        "તમે શું બનાવ્યું, કઈ ટેકનોલોજી વાપરી અને તેનો માપી શકાય તેવો ફાયદો લખો.",
        "Copy Bullet Point દબાવીને તમારા રેઝ્યૂમે કે કવર લેટરમાં પેસ્ટ કરો.",
      ],
      faqs: [
        {
          question: "રિક્રુટર્સ Action Verb + Metric કેમ પસંદ કરે છે?",
          answer: "ATS સિસ્ટમ અને HR મેનેજર થોડી જ સેકન્ડમાં તમારા કામની અસર સમજી શકે છે.",
        },
        {
          question: "પૂરો રેઝ્યૂમે PDF ક્યાં બનાવવો?",
          answer: "અમારો Resume / Biodata Builder ટૂલ વાપરો.",
        },
      ],
    },
    hi: {
      title: "प्रभावशाली स्टूडेंट रेज़्यूमे बुलेट पॉइंट कैसे लिखें",
      steps: [
        "एक मजबूत Action Verb (Engineered, Optimized, Led) चुनें।",
        "आपने क्या बनाया, कौन-सी तकनीक इस्तेमाल की और उसका मापने योग्य परिणाम लिखें।",
        "Copy Bullet Point से कॉपी करके अपने रेज़्यूमे में पेस्ट करें।",
      ],
      faqs: [
        {
          question: "रिक्रूटर्स Action Verb + संख्यात्मक प्रभाव क्यों पसंद करते हैं?",
          answer: "ATS और HR 6 सेकंड में आपका वास्तविक योगदान समझ लेते हैं।",
        },
        {
          question: "पूरा रेज़्यूमे PDF कहाँ बनाएं?",
          answer: "हमारा Resume / Biodata Builder उपयोग करें।",
        },
      ],
    },
  },
  "work-energy-calculator": {
    en: {
      title: "How to Use the Work, Power & Energy Calculator",
      steps: [
        "Enter Force (N), Displacement (m), Angle (degrees), and Time (s) to compute Work and Power.",
        "Enter Mass (kg), Speed (m/s), and Height (m) to compute Kinetic, Potential, and Total Mechanical Energy.",
        "Includes automatic Watts-to-Horsepower (1 hp = 745.7 W) conversion.",
      ],
      faqs: [
        {
          question: "When is Mechanical Work Done zero even with non-zero Force?",
          answer:
            "When Force is perpendicular to Displacement (θ = 90°), cos(90°) = 0, so Work Done W = 0.",
        },
        {
          question: "What value of g is used for Potential Energy?",
          answer: "Standard Earth gravity g = 9.81 m/s² is used.",
        },
      ],
    },
    gu: {
      title: "કાર્ય, પાવર અને ઊર્જા કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "બળ (N), સ્થાનાંતર (m), ખૂણો (deg) અને સમય (s) નાખીને કાર્ય અને પાવર ગણો.",
        "દળ (kg), ઝડપ (m/s) અને ઊંચાઈ (m) નાખીને ગતિ ઊર્જા અને સ્થિતિ ઊર્જા મેળવો.",
        "વોટ્સમાંથી હોર્સપાવર (hp) કન્વર્ઝન પણ સાથે મળે છે.",
      ],
      faqs: [
        {
          question: "ક્યારે બળ હોવા છતાં કાર્ય શૂન્ય થાય છે?",
          answer: "જ્યારે બળ અને સ્થાનાંતર વચ્ચેનો ખૂણો 90° હોય ત્યારે W = Fd cos90° = 0 થાય.",
        },
        {
          question: "સ્થિતિ ઊર્જા માટે g ની કિંમત શું લેવાઈ છે?",
          answer: "g = 9.81 m/s².",
        },
      ],
    },
    hi: {
      title: "कार्य, शक्ति और ऊर्जा कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "बल (N), विस्थापन (m), कोण (deg) और समय (s) डालकर कार्य व शक्ति निकालें।",
        "द्रव्यमान (kg), गति (m/s) और ऊंचाई (m) डालकर गतिज व स्थितिज ऊर्जा गिनें।",
        "वाट से हॉर्सपावर (hp) रूपांतरण भी स्वतः दिखता है।",
      ],
      faqs: [
        {
          question: "बल लगने पर भी कार्य शून्य कब होता है?",
          answer: "जब बल विस्थापन के लंबवत (θ = 90°) हो, तब W = 0 होता है।",
        },
        {
          question: "स्थितिज ऊर्जा के लिए g का मान क्या है?",
          answer: "मानक g = 9.81 m/s² उपयोग किया गया है।",
        },
      ],
    },
  },
  "torque-inertia-calculator": {
    en: {
      title: "How to Use the Torque & Moment of Inertia Calculator",
      steps: [
        "Choose a standard rigid body shape (Solid Sphere, Hollow Sphere, Disc/Cylinder, or Thin Rod).",
        "Enter Mass M (kg), Radius R or Length L (m), and Angular Speed ω (rad/s).",
        "Optionally enter Force F and Angle θ to compute Torque τ.",
      ],
      faqs: [
        {
          question: "Which has greater Moment of Inertia for the same Mass & Radius: Solid or Hollow Sphere?",
          answer:
            "A Hollow Sphere (2/3 MR² ≈ 0.667 MR²) has greater Moment of Inertia than a Solid Sphere (2/5 MR² = 0.4 MR²).",
        },
        {
          question: "What is the SI unit of Moment of Inertia?",
          answer: "kg·m² (kilogram-meter squared).",
        },
      ],
    },
    gu: {
      title: "ટોર્ક અને જડત્વની ચાકમાત્રા કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "આકાર પસંદ કરો (Solid Sphere, Hollow Sphere, Disc/Cylinder, કે Thin Rod).",
        "દળ M (kg), ત્રિજ્યા R (m) અને કોણીય ઝડપ ω (rad/s) નાખો.",
        "બળ F અને ખૂણો θ નાખીને ટોર્ક τ પણ મેળવો.",
      ],
      faqs: [
        {
          question: "નક્કર અને પોલા ગોળામાંથી કોની જડત્વની ચાકમાત્રા વધુ હોય?",
          answer: "પોલા ગોળા (2/3 MR²) ની જડત્વની ચાકમાત્રા નક્કર ગોળા (2/5 MR²) કરતાં વધુ હોય છે.",
        },
        {
          question: "જડત્વની ચાકમાત્રાનો SI એકમ શું છે?",
          answer: "kg·m².",
        },
      ],
    },
    hi: {
      title: "टॉर्क और जड़त्व आघूर्ण कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "आकृति चुनें (Solid Sphere, Hollow Sphere, Disc/Cylinder, या Thin Rod)।",
        "द्रव्यमान M (kg), त्रिज्या R या लंबाई L (m) और कोणीय वेग ω दर्ज करें।",
        "बल F और कोण θ डालकर टॉर्क τ भी निकालें।",
      ],
      faqs: [
        {
          question: "ठोस और खोखले गोले में किसका जड़त्व आघूर्ण अधिक होता है?",
          answer: "खोखले गोले (2/3 MR²) का जड़त्व आघूर्ण ठोस गोले (2/5 MR²) से अधिक होता है।",
        },
        {
          question: "जड़त्व आघूर्ण का SI मात्रक क्या है?",
          answer: "kg·m²।",
        },
      ],
    },
  },
  "buffer-ph-calculator": {
    en: {
      title: "How to Calculate Buffer pH with Henderson-Hasselbalch",
      steps: [
        "Choose Acidic Buffer (weak acid + conjugate salt) or Basic Buffer (weak base + conjugate salt).",
        "Enter pKa (or pKb) and molar concentrations of Salt and Acid/Base.",
        "Read exact pH, pOH, and Ka/Kb value immediately.",
      ],
      faqs: [
        {
          question: "When does a buffer have maximum buffer capacity?",
          answer:
            "Maximum buffer capacity occurs when [Salt] equals [Acid] (or [Base]), so pH = pKa (or pOH = pKb).",
        },
        {
          question: "What is the pKa of Acetic Acid (CH₃COOH)?",
          answer: "Acetic acid has pKa ≈ 4.76 (Ka ≈ 1.74 × 10⁻⁵) at 25°C.",
        },
      ],
    },
    gu: {
      title: "બફર સોલ્યુશન pH કેવી રીતે ગણવો",
      steps: [
        "Acidic Buffer અથવા Basic Buffer પસંદ કરો.",
        "pKa (કે pKb) અને Salt તથા Acid/Base ની મોલારિટી (M) નાખો.",
        "તરત જ pH, pOH અને Ka/Kb ની કિંમત જુઓ.",
      ],
      faqs: [
        {
          question: "મહત્તમ બફર ક્ષમતા ક્યારે મળે?",
          answer: "જ્યારે [Salt] = [Acid] હોય ત્યારે pH = pKa મળે અને બફર ક્ષમતા મહત્તમ હોય.",
        },
        {
          question: "એસિટિક એસિડનો pKa કેટલો હોય છે?",
          answer: "25°C પર લગભગ 4.76.",
        },
      ],
    },
    hi: {
      title: "बफर विलयन का pH कैसे निकालें",
      steps: [
        "Acidic Buffer या Basic Buffer चुनें।",
        "pKa (या pKb) और Salt व Acid/Base की सांद्रता (M) दर्ज करें।",
        "तुरंत सटीक pH, pOH और Ka/Kb मान देखें।",
      ],
      faqs: [
        {
          question: "अधिकतम बफर क्षमता कब होती है?",
          answer: "जब [Salt] = [Acid] हो, तब pH = pKa और बफर क्षमता अधिकतम होती है।",
        },
        {
          question: "एसिटिक अम्ल का pKa कितना होता है?",
          answer: "25°C पर लगभग 4.76।",
        },
      ],
    },
  },
  "student-email-maker": {
    en: {
      title: "How to Write a Formal Student Email",
      steps: [
        "Choose the scenario: Internship Inquiry, LOR Request, Assignment Extension, or Office Request.",
        "Replace the dummy sample fields with your Name, Enrollment Number, Recipient, and Subject.",
        "Click Copy Subject & Body and paste directly into Gmail or Outlook.",
      ],
      faqs: [
        {
          question: "Should I include my Enrollment / Roll Number when emailing faculty?",
          answer:
            "Yes, professors teach hundreds of students—including your Roll Number and Semester helps them respond much faster.",
        },
        {
          question: "Is any personal data stored?",
          answer: "No, everything runs 100% locally in your browser.",
        },
      ],
    },
    gu: {
      title: "ફોર્મલ સ્ટુડન્ટ ઈમેલ કેવી રીતે લખવો",
      steps: [
        "Internship Inquiry, LOR Request, Assignment Extension કે Office Request પસંદ કરો.",
        "તમારું નામ, એનરોલમેન્ટ નંબર અને વિષય નાખો.",
        "Copy Subject & Body દબાવીને સીધો Gmail માં પેસ્ટ કરો.",
      ],
      faqs: [
        {
          question: "ફેકલ્ટીને ઈમેલ કરતી વખતે રોલ નંબર લખવો જોઈએ?",
          answer: "હા, તેનાથી પ્રોફેસરને તમારી વિગત ઓળખવામાં અને ઝડપથી જવાબ આપવામાં સરળતા રહે છે.",
        },
        {
          question: "શું મારો ડેટા સેવ થાય છે?",
          answer: "ના, બધું 100% તમારા બ્રાઉઝરમાં ઓફલાઇન બને છે.",
        },
      ],
    },
    hi: {
      title: "औपचारिक स्टूडेंट ईमेल कैसे लिखें",
      steps: [
        "Internship Inquiry, LOR Request, Assignment Extension या Office Request चुनें।",
        "अपना नाम, एनरोलमेंट नंबर और प्राप्तकर्ता का विवरण भरें।",
        "Copy Subject & Body दबाकर सीधे Gmail या Outlook में पेस्ट करें।",
      ],
      faqs: [
        {
          question: "प्रोफेसर को ईमेल करते समय रोल नंबर लिखना चाहिए?",
          answer: "हाँ, इससे शिक्षक को आपकी पहचान करने और जल्दी जवाब देने में आसानी होती है।",
        },
        {
          question: "क्या कोई डेटा सर्वर पर जाता है?",
          answer: "नहीं, यह 100% आपके ब्राउज़र में ऑफलाइन बनता है।",
        },
      ],
    },
  },
  "colligative-calculator": {
    en: {
      title: "How to Use the Colligative Properties Calculator",
      steps: [
        "Enter the van't Hoff factor i (1 for Urea/Glucose, 2 for NaCl, 3 for CaCl₂).",
        "Enter Molality m (mol/kg) for ΔT_b / ΔT_f and Molarity M (mol/L) for Osmotic Pressure π.",
        "Adjust Kb, Kf, and Temperature T if using a non-aqueous solvent.",
      ],
      faqs: [
        {
          question: "Why does NaCl have i ≈ 2 while Glucose has i = 1?",
          answer:
            "NaCl dissociates completely into Na⁺ and Cl⁻ (2 particles per formula unit), whereas Glucose does not dissociate.",
        },
        {
          question: "What are Kb and Kf for pure water?",
          answer: "For water, Kb = 0.52 K·kg/mol and Kf = 1.86 K·kg/mol.",
        },
      ],
    },
    gu: {
      title: "કોલિગેટિવ પ્રોપર્ટીઝ કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "van't Hoff અવયવ i નાખો (Glucose = 1, NaCl = 2, CaCl₂ = 3).",
        "મોલાલિટી m (mol/kg) અને મોલારિટી M (mol/L) નાખો.",
        "તરત જ ΔT_b, ΔT_f અને ઓસ્મોટિક પ્રેશર π (atm) મેળવો.",
      ],
      faqs: [
        {
          question: "NaCl માટે i = 2 કેમ હોય છે?",
          answer: "કારણ કે NaCl પાણીમાં Na⁺ અને Cl⁻ એમ 2 આયનોમાં વિભાજિત થાય છે.",
        },
        {
          question: "શુદ્ધ પાણી માટે Kb અને Kf કેટલા હોય?",
          answer: "Kb = 0.52 અને Kf = 1.86 K·kg/mol.",
        },
      ],
    },
    hi: {
      title: "अणुसंख्यक गुणधर्म कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "वॉन्ट हॉफ गुणांक i दर्ज करें (ग्लूकोज़ = 1, NaCl = 2, CaCl₂ = 3)।",
        "मोललता m (mol/kg) और मोलरता M (mol/L) डालें।",
        "तुरंत ΔT_b, ΔT_f और परासरण दाब π (atm) देखें।",
      ],
      faqs: [
        {
          question: "NaCl के लिए i = 2 क्यों होता है?",
          answer: "क्योंकि NaCl जल में Na⁺ और Cl⁻ दो आयनों में टूटता है।",
        },
        {
          question: "शुद्ध जल के लिए Kb और Kf कितने हैं?",
          answer: "Kb = 0.52 और Kf = 1.86 K·kg/mol।",
        },
      ],
    },
  },
  "elasticity-modulus-calculator": {
    en: {
      title: "How to Use the Stress, Strain & Young's Modulus Calculator",
      steps: [
        "Enter the Tensile Force F in Newtons and Cross-Sectional Area A in mm².",
        "Enter Original Length L (m) and measured Elongation ΔL (mm).",
        "Read Stress (MPa), dimensionless Strain, Young's Modulus (GPa), and Elastic Energy Density.",
      ],
      faqs: [
        {
          question: "What is the Young's Modulus of Steel?",
          answer: "Structural steel typically has Young's Modulus Y ≈ 200 GPa (2 × 10¹¹ N/m²).",
        },
        {
          question: "Does Strain have any unit?",
          answer: "No, Strain (ΔL / L) is a dimensionless ratio.",
        },
      ],
    },
    gu: {
      title: "સ્ટ્રેસ, સ્ટ્રેન અને યંગ મોડ્યુલસ કેવી રીતે ગણવો",
      steps: [
        "લાગુ કરેલ બળ F (N માં) અને ક્ષેત્રફળ A (mm² માં) નાખો.",
        "મૂળ લંબાઈ L (m) અને લંબાઈમાં વધારો ΔL (mm) નાખો.",
        "તરત જ Stress (MPa), Strain, Young's Modulus (GPa) અને Energy Density જુઓ.",
      ],
      faqs: [
        {
          question: "સ્ટીલનો યંગ મોડ્યુલસ કેટલો હોય છે?",
          answer: "લગભગ 200 GPa.",
        },
        {
          question: "શું Strain ને કોઈ એકમ હોય છે?",
          answer: "ના, Strain (ΔL/L) એકમરહિત છે.",
        },
      ],
    },
    hi: {
      title: "प्रतिबल, विकृति और यंग मापांक कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "लगाया गया बल F (न्यूटन) और क्षेत्रफल A (mm²) दर्ज करें।",
        "मूल लंबाई L (m) और लंबाई में वृद्धि ΔL (mm) डालें।",
        "तुरंत प्रतिबल (MPa), विकृति, यंग मापांक (GPa) और ऊर्जा घनत्व देखें।",
      ],
      faqs: [
        {
          question: "स्टील का यंग मापांक कितना होता है?",
          answer: "लगभग 200 GPa।",
        },
        {
          question: "क्या विकृति (Strain) की कोई इकाई होती है?",
          answer: "नहीं, यह एक मात्रकहीन अनुपात है।",
        },
      ],
    },
  },
  "doppler-effect-calculator": {
    en: {
      title: "How to Use the Doppler Effect Calculator",
      steps: [
        "Enter the emitted Source Frequency f (Hz) and Speed of Sound v (343 m/s in air at 20°C).",
        "Enter Observer Speed v₀ and Source Speed v_s (use 0 if stationary).",
        "Select whether each is moving Toward or Away to read the Observed Frequency f'.",
      ],
      faqs: [
        {
          question: "Why does pitch increase when an ambulance approaches?",
          answer:
            "When the source moves toward you, sound wavefronts are compressed, increasing observed frequency f' > f.",
        },
        {
          question: "What happens if source speed equals sound speed (v_s = v)?",
          answer: "A shock wave (Sonic Boom) is formed at Mach 1.",
        },
      ],
    },
    gu: {
      title: "ડોપ્લર અસર કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "સ્ત્રોતની આવૃત્તિ f (Hz) અને અવાજની ઝડપ v (343 m/s) નાખો.",
        "શ્રોતાની ઝડપ v₀ અને સ્ત્રોતની ઝડપ v_s નાખો.",
        "નજીક આવે છે કે દૂર જાય છે તે પસંદ કરીને આભાસી આવૃત્તિ f' મેળવો.",
      ],
      faqs: [
        {
          question: "એમ્બ્યુલન્સ નજીક આવે ત્યારે અવાજ તીણો કેમ લાગે?",
          answer: "કારણ કે તરંગો સંકોચાતા હોવાથી આભાસી આવૃત્તિ f' વધી જાય છે.",
        },
        {
          question: "જો v_s = v થાય તો શું થાય?",
          answer: "Mach 1 પર સોનિક બૂમ (Sonic Boom) ઉત્પન્ન થાય છે.",
        },
      ],
    },
    hi: {
      title: "डॉप्लर प्रभाव कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "स्रोत की आवृत्ति f (Hz) और ध्वनि का वेग v (343 m/s) दर्ज करें।",
        "श्रोता की गति v₀ और स्रोत की गति v_s डालें।",
        "पास या दूर जाने की दिशा चुनकर आभासी आवृत्ति f' देखें।",
      ],
      faqs: [
        {
          question: "एम्बुलेंस पास आने पर आवाज तीखी क्यों लगती है?",
          answer: "तरंगों के संपीड़न से आभासी आवृत्ति f' बढ़ जाती है।",
        },
        {
          question: "यदि स्रोत की गति ध्वनि के बराबर हो जाए?",
          answer: "मैक 1 पर सोनिक बूम उत्पन्न होता है।",
        },
      ],
    },
  },
  "exam-bag-checklist": {
    en: {
      title: "How to Use the Exam Day & Hostel Checklist",
      steps: [
        "Switch between Exam Day Bag and Hostel Shifting Bag tabs.",
        "Add any exam-specific requirement (like Scientific Calculator for engineering exams).",
        "Tick off each item the night before your exam or travel.",
      ],
      faqs: [
        {
          question: "Are smartwatches allowed inside competitive exam halls?",
          answer:
            "No, NTA, UPSC, GPSC, and SSC strictly prohibit smartwatches and electronic gadgets—carry only a simple analog watch if permitted.",
        },
        {
          question: "Do you also have a Document Verification checklist?",
          answer: "Yes, use our Document Verification (DV) Checklist tool.",
        },
      ],
    },
    gu: {
      title: "પરીક્ષા બેગ અને હોસ્ટેલ ચેકલિસ્ટ કેવી રીતે વાપરવી",
      steps: [
        "Exam Day Bag અથવા Hostel Shifting Bag ટેબ પસંદ કરો.",
        "તમારી જરૂરિયાત મુજબ નવી વસ્તુ ઉમેરો.",
        "પરીક્ષાની આગલી રાત્રે દરેક વસ્તુ બેગમાં મૂકીને ટિક કરો.",
      ],
      faqs: [
        {
          question: "શું પરીક્ષા હોલમાં સ્માર્ટવોચ લઈ જઈ શકાય?",
          answer: "ના, સ્પર્ધાત્મક પરીક્ષાઓમાં સ્માર્ટવોચ અને ઇલેક્ટ્રોનિક ગેજેટ્સ પ્રતિબંધિત હોય છે.",
        },
        {
          question: "ડોક્યુમેન્ટ વેરિફિકેશન ચેકલિસ્ટ ક્યાં છે?",
          answer: "અમારો DV Document Checklist ટૂલ વાપરો.",
        },
      ],
    },
    hi: {
      title: "परीक्षा बैग और हॉस्टल चेकलिस्ट कैसे उपयोग करें",
      steps: [
        "Exam Day Bag या Hostel Shifting Bag टैब चुनें।",
        "अपनी जरूरत के अनुसार नया सामान जोड़ें।",
        "परीक्षा से एक रात पहले हर सामान बैग में रखकर टिक करें।",
      ],
      faqs: [
        {
          question: "क्या परीक्षा हॉल में स्मार्टवॉच ले जा सकते हैं?",
          answer: "नहीं, अधिकांश परीक्षाओं में स्मार्टवॉच और इलेक्ट्रॉनिक उपकरण सख्त वर्जित हैं।",
        },
        {
          question: "डॉक्यूमेंट वेरिफिकेशन चेकलिस्ट के लिए?",
          answer: "हमारा DV Document Checklist टूल उपयोग करें।",
        },
      ],
    },
  },
  "wheatstone-bridge-calculator": {
    en: {
      title: "How to Use the Wheatstone & Meter Bridge Calculator",
      steps: [
        "Choose Wheatstone Bridge (enter R₁, R₂, R₃) or Meter Bridge (enter Known R and Null Length l in cm).",
        "Read the exact Unknown Resistance required for zero galvanometer deflection.",
        "Ideal for Class 12 Physics Board practical verification.",
      ],
      faqs: [
        {
          question: "When is a Wheatstone Bridge balanced?",
          answer:
            "When no current flows through the center galvanometer, i.e., R₁/R₂ = R₃/R₄ (or R₁·R₄ = R₂·R₃).",
        },
        {
          question: "Why is null point kept near 40–60 cm in a Meter Bridge?",
          answer: "Keeping l near 50 cm minimizes percentage end-error in the measurement.",
        },
      ],
    },
    gu: {
      title: "વ્હીટસ્ટોન અને મીટર બ્રિજ કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "Wheatstone Bridge (R₁, R₂, R₃) અથવા Meter Bridge (Known R, l cm) પસંદ કરો.",
        "ગેલ્વેનોમીટરમાં શૂન્ય આવર્તન માટે અજ્ઞાત અવરોધની કિંમત મેળવો.",
        "ધોરણ 12 ફિઝિક્સ પ્રેક્ટિકલ ચકાસણી માટે ખૂબ ઉપયોગી.",
      ],
      faqs: [
        {
          question: "વ્હીટસ્ટોન બ્રિજ સંતુલિત ક્યારે કહેવાય?",
          answer: "જ્યારે ગેલ્વેનોમીટરમાંથી કોઈ પ્રવાહ પસાર ન થાય (R₁/R₂ = R₃/R₄).",
        },
        {
          question: "મીટર બ્રિજમાં નલ પોઇન્ટ 50 cm ની આસપાસ કેમ રખાય છે?",
          answer: "માપનમાં પ્રતિશત ભૂલ ઘટાડવા માટે.",
        },
      ],
    },
    hi: {
      title: "व्हीटस्टोन और मीटर ब्रिज कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "Wheatstone Bridge या Meter Bridge विकल्प चुनें।",
        "ज्ञात प्रतिरोध और शून्य विक्षेप लंबाई l (cm) दर्ज करें।",
        "तुरंत अज्ञात प्रतिरोध का सटीक मान देखें।",
      ],
      faqs: [
        {
          question: "व्हीटस्टोन ब्रिज संतुलित कब होता है?",
          answer: "जब गैल्वेनोमीटर में धारा शून्य हो (R₁/R₂ = R₃/R₄)।",
        },
        {
          question: "मीटर ब्रिज में संतुलन बिंदु 50 cm के पास क्यों रखते हैं?",
          answer: "प्रतिशत त्रुटि को न्यूनतम रखने के लिए।",
        },
      ],
    },
  },
  "photoelectric-calculator": {
    en: {
      title: "How to Use the Photoelectric & de Broglie Calculator",
      steps: [
        "Enter Incident Wavelength λ (nm) and Metal Work Function φ (eV) to find K_max, Stopping Potential V₀, and Threshold Wavelength λ₀.",
        "Enter Particle Mass (kg) and Speed (m/s) to compute de Broglie Wavelength λ = h/(mv).",
        "Uses hc ≈ 1240 eV·nm for fast exam-style verification.",
      ],
      faqs: [
        {
          question: "When does photoelectric emission occur?",
          answer:
            "Photoelectric emission occurs only when the incident photon energy E exceeds the metal's work function φ (i.e. λ < λ₀).",
        },
        {
          question: "How is Stopping Potential V₀ related to K_max?",
          answer: "K_max (in eV) numerically equals Stopping Potential V₀ (in Volts).",
        },
      ],
    },
    gu: {
      title: "ફોટોઇલેક્ટ્રિક અને ડી-બ્રોગ્લી કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "આપાત તરંગલંબાઈ λ (nm) અને ધાતુનું વર્ક ફંક્શન φ (eV) નાખીને K_max અને V₀ ગણો.",
        "કણનું દળ m (kg) અને ઝડપ v (m/s) નાખીને ડી-બ્રોગ્લી તરંગલંબાઈ λ મેળવો.",
        "પરીક્ષા માટે hc ≈ 1240 eV·nm નો ઉપયોગ થાય છે.",
      ],
      faqs: [
        {
          question: "ફોટોઇલેક્ટ્રિક ઉત્સર્જન ક્યારે થાય?",
          answer: "જ્યારે ફોટોનની ઊર્જા ધાતુના વર્ક ફંક્શન φ કરતાં વધુ હોય (λ < λ₀).",
        },
        {
          question: "V₀ અને K_max વચ્ચે શું સંબંધ છે?",
          answer: "eV માં K_max ની સંખ્યાત્મક કિંમત વોલ્ટમાં V₀ જેટલી જ હોય છે.",
        },
      ],
    },
    hi: {
      title: "फोटोइलेक्ट्रिक और डी-ब्रॉग्ली कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "आपतित तरंगदैर्घ्य λ (nm) और कार्यफलन φ (eV) डालकर K_max और निरोधी विभव V₀ निकालें।",
        "कण का द्रव्यमान (kg) और वेग (m/s) डालकर डी-ब्रॉग्ली तरंगदैर्घ्य λ = h/mv गिनें।",
        "त्वरित गणना के लिए hc ≈ 1240 eV·nm का उपयोग किया गया है।",
      ],
      faqs: [
        {
          question: "प्रकाश-विद्युत उत्सर्जन कब होता है?",
          answer: "जब फोटॉन की ऊर्जा धातु के कार्यफलन φ से अधिक हो (λ < λ₀)।",
        },
        {
          question: "निरोधी विभव V₀ और K_max में क्या संबंध है?",
          answer: "eV में K_max का मान वोल्ट में V₀ के बराबर होता है।",
        },
      ],
    },
  },
  "rubric-score-calculator": {
    en: {
      title: "How to Estimate Practical & Project Rubric Marks",
      steps: [
        "List your college's internal assessment components (Performance, Journal, Viva, Attendance).",
        "Enter your expected or scored marks out of the maximum marks for each component.",
        "View your combined score, percentage, and estimated grade instantly.",
      ],
      faqs: [
        {
          question: "Can I add custom rubric rows like Presentation or Team Peer Review?",
          answer: "Yes, click Add Component to add as many rows as needed.",
        },
        {
          question: "Can I also check how many marks I need in the final theory exam?",
          answer: "Yes, use our Internal & Final Marks Calculator.",
        },
      ],
    },
    gu: {
      title: "વાઇવા અને પ્રોજેક્ટ રુબ્રિક ગુણ કેવી રીતે ગણવા",
      steps: [
        "તમારી કોલેજના ઇન્ટરનલ મૂલ્યાંકન ઘટકો (Performance, Journal, Viva, Attendance) લખો.",
        "દરેક ઘટકના મેળવેલા અને કુલ ગુણ નાખો.",
        "તરત જ કુલ ગુણ, ટકાવારી અને અંદાજિત ગ્રેડ જુઓ.",
      ],
      faqs: [
        {
          question: "શું નવા ઘટકો (જેમ કે Presentation) ઉમેરી શકાય?",
          answer: "હા, Add Component બટનથી ગમે તેટલા ઘટકો ઉમેરી શકાય.",
        },
        {
          question: "ફાઇનલ થીયરી પરીક્ષાના ટાર્ગેટ ગુણ ગણવા હોય તો?",
          answer: "અમારો Internal & Final Marks Calculator વાપરો.",
        },
      ],
    },
    hi: {
      title: "वाइवा और प्रोजेक्ट रुब्रिक अंक कैसे निकालें",
      steps: [
        "अपने कॉलेज के आंतरिक मूल्यांकन घटक (Performance, Journal, Viva, Attendance) दर्ज करें।",
        "प्रत्येक घटक के प्राप्त और अधिकतम अंक डालें।",
        "तुरंत कुल अंक, प्रतिशत और अनुमानित ग्रेड देखें।",
      ],
      faqs: [
        {
          question: "क्या मैं Presentation जैसे कस्टम घटक जोड़ सकता हूँ?",
          answer: "हाँ, Add Component से कितने भी घटक जोड़ सकते हैं।",
        },
        {
          question: "अंतिम थ्योरी परीक्षा के अंक गिनने के लिए?",
          answer: "हमारा Internal & Final Marks Calculator उपयोग करें।",
        },
      ],
    },
  },
  "event-duty-leave-maker": {
    en: {
      title: "How to Write an On-Duty (OD) Attendance Letter",
      steps: [
        "Enter your Name, Enrollment Number, Course, and HOD / Coordinator title.",
        "Fill in the Event Name (Hackathon, NCC, NSS, Sports), Dates, and Organizing Body.",
        "Click Print / Save PDF to submit a clean hardcopy with your event invite.",
      ],
      faqs: [
        {
          question: "When should I submit an OD letter?",
          answer:
            "Always submit your OD request at least 2–3 days before the event with the official invitation or registration proof attached.",
        },
        {
          question: "Can I also track my 75% attendance?",
          answer: "Yes, use our 75% Attendance Tracker tool.",
        },
      ],
    },
    gu: {
      title: "ઓન-ડ્યુટી (OD) હાજરી અરજી કેવી રીતે બનાવવી",
      steps: [
        "તમારું નામ, એનરોલમેન્ટ નંબર, કોર્સ અને HOD નું નામ લખો.",
        "ઇવેન્ટનું નામ (Hackathon, NCC, NSS, Sports), તારીખ અને આયોજકનું નામ લખો.",
        "Print / Save PDF દબાવીને ઇવેન્ટ પ્રૂફ સાથે કોલેજમાં જમા કરાવો.",
      ],
      faqs: [
        {
          question: "OD અરજી ક્યારે જમા કરાવવી જોઈએ?",
          answer: "ઇવેન્ટના ઓછામાં ઓછા 2–3 દિવસ પહેલાં સત્તાવાર આમંત્રણ કે રજિસ્ટ્રેશન પ્રૂફ સાથે.",
        },
        {
          question: "75% હાજરી ટ્રેક કરવી હોય તો?",
          answer: "અમારો 75% Attendance Tracker ટૂલ વાપરો.",
        },
      ],
    },
    hi: {
      title: "ऑन-ड्यूटी (OD) अवकाश पत्र कैसे लिखें",
      steps: [
        "अपना नाम, एनरोलमेंट नंबर, कोर्स और HOD का पद दर्ज करें।",
        "इवेंट का नाम (Hackathon, NCC, NSS, Sports), तारीख और आयोजक लिखें।",
        "Print / Save PDF क्लिक करके आधिकारिक प्रूफ के साथ जमा करें।",
      ],
      faqs: [
        {
          question: "OD पत्र कब जमा करना चाहिए?",
          answer: "इवेंट से कम से कम 2–3 दिन पहले आमंत्रण या रजिस्ट्रेशन प्रमाण के साथ।",
        },
        {
          question: "75% उपस्थिति ट्रैक करने के लिए?",
          answer: "हमारा 75% Attendance Tracker टूल उपयोग करें।",
        },
      ],
    },
  },
  "voltage-divider-calculator": {
    en: {
      title: "How to Use the Voltage & Current Divider Calculator",
      steps: [
        "For Voltage Divider, enter V_in, top resistor R₁, and bottom resistor R₂ to get V_out across R₂.",
        "For Current Divider, enter Total Current and parallel resistors R₁, R₂ to find branch currents I₁ and I₂.",
        "Great for Arduino/ESP32 sensor interfacing and Basic Electrical Engineering labs.",
      ],
      faqs: [
        {
          question: "How do I step down 5V to 3.3V using a Voltage Divider?",
          answer: "Use R₁ = 1 kΩ (1000 Ω) and R₂ = 2 kΩ (2000 Ω) to get V_out ≈ 3.33 V.",
        },
        {
          question: "Which branch gets more current in a Current Divider?",
          answer: "The branch with the SMALLER resistance receives the larger share of the current.",
        },
      ],
    },
    gu: {
      title: "વોલ્ટેજ અને કરંટ ડિવાઇડર કેવી રીતે વાપરવું",
      steps: [
        "Voltage Divider માટે V_in, R₁ અને R₂ નાખીને R₂ પરનું V_out મેળવો.",
        "Current Divider માટે કુલ કરંટ અને સમાંતર અવરોધો R₁, R₂ નાખો.",
        "Arduino/ESP32 સેન્સર અને ઇલેક્ટ્રિકલ લેબ માટે ખૂબ ઉપયોગી.",
      ],
      faqs: [
        {
          question: "5V ને 3.3V માં ફેરવવા કયા અવરોધ વાપરવા?",
          answer: "R₁ = 1 kΩ અને R₂ = 2 kΩ વાપરવાથી લગભગ 3.33 V મળે છે.",
        },
        {
          question: "કરંટ ડિવાઇડરમાં કઈ બ્રાન્ચમાં વધુ કરંટ વહે?",
          answer: "જે બ્રાન્ચનો અવરોધ ઓછો હોય તેમાં વધુ કરંટ વહે છે.",
        },
      ],
    },
    hi: {
      title: "वोल्टेज और करंट डिवाइडर कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "Voltage Divider के लिए V_in, R₁ और R₂ डालकर V_out निकालें।",
        "Current Divider के लिए कुल करंट और समानांतर प्रतिरोध R₁, R₂ दर्ज करें।",
        "Arduino/ESP32 और इलेक्ट्रिकल इंजीनियरिंग लैब के लिए उपयोगी।",
      ],
      faqs: [
        {
          question: "5V को 3.3V में बदलने के लिए कौन से प्रतिरोध लें?",
          answer: "R₁ = 1 kΩ और R₂ = 2 kΩ से V_out ≈ 3.33 V मिलता है।",
        },
        {
          question: "करंट डिवाइडर में किस शाखा में अधिक धारा बहती है?",
          answer: "कम प्रतिरोध वाली शाखा में अधिक धारा बहती है।",
        },
      ],
    },
  },
  "binding-energy-calculator": {
    en: {
      title: "How to Calculate Nuclear Binding Energy",
      steps: [
        "Select Helium-4 or Iron-56 preset, or enter Atomic Number Z, Mass Number A, and Measured Atomic Mass (u).",
        "Mass Defect Δm is computed as [Z·m(¹H) + (A−Z)·m_n] − M_actual.",
        "Multiply Δm by 931.5 MeV/u to obtain Total Binding Energy and BE/A.",
      ],
      faqs: [
        {
          question: "Which nucleus has the highest Binding Energy per Nucleon?",
          answer: "Iron-56 (⁵⁶Fe) and Nickel-62 have the highest BE/A (~8.8 MeV), making them the most stable nuclei.",
        },
        {
          question: "Why is ¹H mass (1.007825 u) used with Atomic Mass?",
          answer: "Using ¹H atomic mass automatically includes the Z electron masses so they cancel cleanly with the neutral atom's mass.",
        },
      ],
    },
    gu: {
      title: "ન્યુક્લિયર બાઇન્ડિંગ એનર્જી કેવી રીતે ગણવી",
      steps: [
        "Helium-4 કે Iron-56 પ્રીસેટ પસંદ કરો અથવા Z, A અને પરમાણુ દળ (u) નાખો.",
        "દળ ક્ષતિ Δm અને કુલ બંધન ઊર્જા (MeV) તરત ગણાય છે.",
        "પ્રતિ ન્યુક્લિયોન બંધન ઊર્જા BE/A પણ સાથે મળે છે.",
      ],
      faqs: [
        {
          question: "સૌથી વધુ BE/A કયા ન્યુક્લિયસની હોય છે?",
          answer: "Iron-56 (⁵⁶Fe) ની લગભગ 8.8 MeV હોય છે.",
        },
        {
          question: "1 u એટલે કેટલા MeV?",
          answer: "1 u ≈ 931.5 MeV.",
        },
      ],
    },
    hi: {
      title: "नाभिकीय बंधन ऊर्जा कैसे निकालें",
      steps: [
        "Helium-4 या Iron-56 प्रीसेट चुनें या Z, A और परमाणु द्रव्यमान (u) दर्ज करें।",
        "द्रव्यमान क्षति Δm को 931.5 MeV/u से गुणा करके कुल बंधन ऊर्जा निकाली जाती है।",
        "प्रति न्यूक्लिऑन बंधन ऊर्जा (BE/A) भी तुरंत देखें।",
      ],
      faqs: [
        {
          question: "सबसे अधिक BE/A किस नाभिक की होती है?",
          answer: "Iron-56 (⁵⁶Fe) की (~8.8 MeV), जो इसे सबसे स्थिर बनाती है।",
        },
        {
          question: "1 u कितने MeV के बराबर है?",
          answer: "1 u ≈ 931.5 MeV।",
        },
      ],
    },
  },
  "lab-equipment-log": {
    en: {
      title: "How to Track Issued Lab Components",
      steps: [
        "Enter the Component or Kit name, Lab Name, and Issue Date.",
        "Click Add to save it locally in your browser.",
        "Click Mark Returned once you hand it back to the lab assistant.",
      ],
      faqs: [
        {
          question: "Why keep a personal lab issue log?",
          answer:
            "Before end-semester practical exams, colleges require a Lab No-Dues clearance; tracking items avoids lost-component fines.",
        },
        {
          question: "Is my data stored privately?",
          answer: "Yes, all records stay in your browser's localStorage.",
        },
      ],
    },
    gu: {
      title: "લેબ સાધનોનું રિટર્ન સ્ટેટસ કેવી રીતે ટ્રેક કરવું",
      steps: [
        "સાધન/કિટનું નામ, લેબનું નામ અને ઇશ્યૂ તારીખ નાખો.",
        "Add દબાવીને તમારા બ્રાઉઝરમાં સેવ કરો.",
        "લેબમાં પાછું આપી દો એટલે Mark Returned પર ક્લિક કરો.",
      ],
      faqs: [
        {
          question: "આ લોગ રાખવાનો ફાયદો શું?",
          answer: "સેમેસ્ટરના અંતે Lab No-Dues ક્લિયર કરતી વખતે કોઈ વસ્તુ ભુલાય કે ખોવાય નહીં.",
        },
        {
          question: "શું ડેટા સુરક્ષિત રહે છે?",
          answer: "હા, બધું localStorage માં ઓફલાઇન સેવ રહે છે.",
        },
      ],
    },
    hi: {
      title: "लैब उपकरणों का रिटर्न लॉग कैसे ट्रैक करें",
      steps: [
        "उपकरण/किट का नाम, लैब का नाम और जारी तिथि दर्ज करें।",
        "Add दबाकर अपने ब्राउज़र में सेव करें।",
        "लौटाने के बाद Mark Returned पर क्लिक करें।",
      ],
      faqs: [
        {
          question: "व्यक्तिगत लैब लॉग रखने का क्या फायदा है?",
          answer: "सेमेस्टर के अंत में Lab No-Dues क्लियर करते समय जुर्माने से बचाव होता है।",
        },
        {
          question: "क्या डेटा निजी रहता है?",
          answer: "हाँ, सारा डेटा आपके ब्राउज़र के localStorage में रहता है।",
        },
      ],
    },
  },
  "paper-pattern-planner": {
    en: {
      title: "How to Plan Your Question Paper Target",
      steps: [
        "Customize sections Q1–Q5 to match your University or Board paper blueprint.",
        "Set realistic Target Marks per section based on your strongest units.",
        "Check your Planned Total Score and Target Percentage before revising.",
      ],
      faqs: [
        {
          question: "Is the default template based on GTU 70-mark theory papers?",
          answer: "Yes, the 5-question × 14-mark layout matches standard GTU 70-mark theory papers, and you can edit any row.",
        },
        {
          question: "Can I also plan exam time per question?",
          answer: "Yes, use our Exam Hall Pacing Planner tool.",
        },
      ],
    },
    gu: {
      title: "પરીક્ષા પેપર પેટર્ન અને ટાર્ગેટ માર્ક્સ કેવી રીતે પ્લાન કરવા",
      steps: [
        "તમારી યુનિવર્સિટી કે બોર્ડ મુજબ Q1–Q5 વિભાગો સેટ કરો.",
        "તમારી તૈયારી મુજબ દરેક વિભાગના ટાર્ગેટ ગુણ નાખો.",
        "રિવિઝન પહેલાં કુલ ટાર્ગેટ સ્કોર અને % જુઓ.",
      ],
      faqs: [
        {
          question: "શું ડિફોલ્ટ પેટર્ન GTU 70-માર્ક મુજબ છે?",
          answer: "હા, 5 પ્રશ્નો × 14 ગુણ (70 માર્ક્સ) મુજબ છે, જેને તમે બદલી પણ શકો છો.",
        },
        {
          question: "પ્રશ્ન દીઠ સમય પ્લાન કરવો હોય તો?",
          answer: "અમારો Exam Hall Pacing Planner વાપરો.",
        },
      ],
    },
    hi: {
      title: "प्रश्न पत्र पैटर्न और लक्ष्य अंक कैसे प्लान करें",
      steps: [
        "अपने विश्वविद्यालय या बोर्ड ब्लूप्रिंट के अनुसार Q1–Q5 सेक्शन सेट करें।",
        "अपनी तैयारी के आधार पर प्रत्येक सेक्शन के लक्ष्य अंक दर्ज करें।",
        "रिवीजन से पहले कुल अनुमानित स्कोर और प्रतिशत देखें।",
      ],
      faqs: [
        {
          question: "क्या डिफ़ॉल्ट टेम्पलेट GTU 70-अंक पेपर पर आधारित है?",
          answer: "हाँ, 5 प्रश्न × 14 अंक का पैटर्न है, जिसे आप बदल सकते हैं।",
        },
        {
          question: "परीक्षा समय प्रति प्रश्न प्लान करने के लिए?",
          answer: "हमारा Exam Hall Pacing Planner उपयोग करें।",
        },
      ],
    },
  },
  "faraday-electrolysis-calculator": {
    en: {
      title: "How to Use the Faraday's Electrolysis Calculator",
      steps: [
        "Enter the Molar Mass (e.g. 63.546 for Cu, 107.87 for Ag) and n-factor (electrons per ion).",
        "Enter Current (Amperes) and Time (seconds; 1 min = 60 s).",
        "Read Deposited Mass (g), Charge (Coulombs & Faradays), and STP Gas Volume.",
      ],
      faqs: [
        {
          question: "What is 1 Faraday?",
          answer: "1 Faraday equals the charge of 1 mole of electrons, approximately 96,485 C/mol (often rounded to 96,500 C).",
        },
        {
          question: "How does Faraday's Second Law work?",
          answer: "For the same charge passed, deposited masses are proportional to their Equivalent Weights (M / n).",
        },
      ],
    },
    gu: {
      title: "ફેરાડે ઇલેક્ટ્રોલિસિસ કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "મોલર દળ (દા.ત. Cu = 63.546) અને સંયોજકતા n નાખો.",
        "વિદ્યુતપ્રવાહ I (Ampere) અને સમય t (સેકન્ડ) નાખો.",
        "તરત જ જમા થયેલ દળ (g), ફેરાડે ચાર્જ અને STP ગેસ કદ મેળવો.",
      ],
      faqs: [
        {
          question: "1 ફેરાડે એટલે કેટલો ચાર્જ?",
          answer: "લગભગ 96,485 કુલંબ (96,500 C/mol).",
        },
        {
          question: "ફેરાડેનો બીજો નિયમ શું છે?",
          answer: "સમાન વિદ્યુતપ્રવાહ માટે જમા થતું દળ તેના તુલ્યભાર (M/n) ના સમપ્રમાણમાં હોય છે.",
        },
      ],
    },
    hi: {
      title: "फैराडे विद्युत-अपघटन कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "मोलर द्रव्यमान M और संयोजकता n दर्ज करें।",
        "धारा I (एम्पीयर) और समय t (सेकंड) डालें।",
        "तुरंत जमा द्रव्यमान (g), फैराडे आवेश और STP आयतन देखें।",
      ],
      faqs: [
        {
          question: "1 फैराडे कितना आवेश होता है?",
          answer: "लगभग 96,485 कूलॉम (96,500 C/mol)।",
        },
        {
          question: "फैराडे का दूसरा नियम क्या है?",
          answer: "समान आवेश पर जमा द्रव्यमान तुल्यांकी भार (M/n) के समानुपाती होता है।",
        },
      ],
    },
  },
  "beer-lambert-calculator": {
    en: {
      title: "How to Use the Beer-Lambert Law Calculator",
      steps: [
        "Enter Molar Absorptivity ε (L/(mol·cm)), Concentration c (M), and Cuvette Path Length l (typically 1 cm).",
        "Read Absorbance A and % Transmittance immediately.",
        "Useful for UV-Vis spectroscopy experiments in Chemistry, Biochemistry, and Pharmacy.",
      ],
      faqs: [
        {
          question: "What is the relationship between Absorbance and Transmittance?",
          answer: "A = −log₁₀(T) = 2 − log₁₀(%T).",
        },
        {
          question: "What is the standard cuvette path length?",
          answer: "Most laboratory UV-Vis cuvettes have a standard path length of 1.0 cm.",
        },
      ],
    },
    gu: {
      title: "બીયર-લેમ્બર્ટ કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "મોલર એબ્સોર્પ્ટિવિટી ε, સાંદ્રતા c (M) અને પાથ લંબાઈ l (1 cm) નાખો.",
        "તરત જ Absorbance A અને % Transmittance જુઓ.",
      ],
      faqs: [
        {
          question: "Absorbance અને Transmittance વચ્ચે શું સંબંધ છે?",
          answer: "A = 2 − log₁₀(%T).",
        },
      ],
    },
    hi: {
      title: "बीयर-लैम्बर्ट कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "मोलर अवशोषकता ε, सांद्रता c (M) और पथ लंबाई l (1 cm) दर्ज करें।",
        "तुरंत Absorbance A और % Transmittance देखें।",
      ],
      faqs: [
        {
          question: "Absorbance और Transmittance में क्या संबंध है?",
          answer: "A = 2 − log₁₀(%T)।",
        },
      ],
    },
  },
  "transformer-calculator": {
    en: {
      title: "How to Use the Transformer Turns Ratio Calculator",
      steps: [
        "Enter Primary Voltage V₁, Primary Turns N₁, and Secondary Turns N₂.",
        "Enter Primary Current I₁ and Efficiency % (100% for an ideal transformer).",
        "Read Secondary Voltage V₂, Current I₂, and Power output immediately.",
      ],
      faqs: [
        {
          question: "Does a transformer work on DC supply?",
          answer:
            "No, transformers require alternating current (AC) to produce changing magnetic flux and mutual induction.",
        },
        {
          question: "What is a Step-Down transformer?",
          answer: "When N₂ < N₁, Secondary Voltage V₂ is lower than V₁ and Secondary Current I₂ is higher.",
        },
      ],
    },
    gu: {
      title: "ટ્રાન્સફોર્મર કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "પ્રાઇમરી વોલ્ટેજ V₁, ટર્ન્સ N₁ અને સેકન્ડરી ટર્ન્સ N₂ નાખો.",
        "પ્રાઇમરી કરંટ I₁ અને એફિશિયન્સી % નાખો.",
        "તરત જ V₂, I₂ અને પાવર આઉટપુટ જુઓ.",
      ],
      faqs: [
        {
          question: "શું ટ્રાન્સફોર્મર DC પર ચાલે?",
          answer: "ના, ટ્રાન્સફોર્મર ફક્ત AC સપ્લાય પર જ કામ કરે છે.",
        },
      ],
    },
    hi: {
      title: "ट्रांसफार्मर कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "प्राथमिक वोल्टेज V₁, फेरे N₁ और द्वितीयक फेरे N₂ दर्ज करें।",
        "धारा I₁ और दक्षता % डालकर V₂, I₂ व शक्ति देखें।",
      ],
      faqs: [
        {
          question: "क्या ट्रांसफार्मर DC पर काम करता है?",
          answer: "नहीं, यह केवल AC पर काम करता है।",
        },
      ],
    },
  },
  "circular-motion-calculator": {
    en: {
      title: "How to Use the Circular Motion & Banking Calculator",
      steps: [
        "Enter Mass (kg), Speed (m/s), Turn Radius (m), and Friction Coefficient μ.",
        "Read Centripetal Force, Acceleration, Maximum Safe Speed on a flat road, and Ideal Banking Angle.",
        "Useful for Class 11 Physics Laws of Motion and Civil/Highway Engineering.",
      ],
      faqs: [
        {
          question: "Does the ideal banking angle depend on vehicle mass?",
          answer: "No, tan(θ) = v²/(rg) is independent of the vehicle's mass.",
        },
        {
          question: "How do I convert km/h to m/s?",
          answer: "Divide km/h by 3.6 (e.g. 72 km/h = 20 m/s).",
        },
      ],
    },
    gu: {
      title: "વર્તુળાકાર ગતિ અને રોડ બેન્કિંગ કેવી રીતે ગણવું",
      steps: [
        "દળ (kg), ઝડપ (m/s), વળાંકની ત્રિજ્યા (m) અને ઘર્ષણાંક μ નાખો.",
        "તરત જ કેન્દ્રગામી બળ, સેફ સ્પીડ અને બેન્કિંગ ખૂણો θ મેળવો.",
      ],
      faqs: [
        {
          question: "શું બેન્કિંગ ખૂણો વાહનના દળ પર આધાર રાખે?",
          answer: "ના, tan(θ) = v²/(rg) દળથી સ્વતંત્ર છે.",
        },
      ],
    },
    hi: {
      title: "वृत्तीय गति और रोड बैंकिंग कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "द्रव्यमान (kg), गति (m/s), त्रिज्या (m) और घर्षण गुणांक μ दर्ज करें।",
        "तुरंत अभिकेंद्रीय बल, सुरक्षित गति और आदर्श बैंकिंग कोण देखें।",
      ],
      faqs: [
        {
          question: "क्या बैंकिंग कोण वाहन के द्रव्यमान पर निर्भर करता है?",
          answer: "नहीं, tan(θ) = v²/(rg) द्रव्यमान से स्वतंत्र है।",
        },
      ],
    },
  },
  "blackbody-radiation-calculator": {
    en: {
      title: "How to Use the Stefan & Wien's Law Calculator",
      steps: [
        "Enter Absolute Temperature T in Kelvin (K = °C + 273.15).",
        "Enter Surface Area A (m²) and Emissivity e (1 for ideal blackbody).",
        "Read Peak Emission Wavelength (nm) and Total Radiated Power (Watts).",
      ],
      faqs: [
        {
          question: "What is Stefan-Boltzmann constant σ?",
          answer: "σ ≈ 5.67037 × 10⁻⁸ W/(m²·K⁴).",
        },
        {
          question: "What happens to λ_m as temperature increases?",
          answer: "By Wien's Law (λ_m ∝ 1/T), hotter objects emit peak radiation at shorter wavelengths (bluer).",
        },
      ],
    },
    gu: {
      title: "સ્ટીફન અને વિન રેડિયેશન કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "તાપમાન T (Kelvin માં), ક્ષેત્રફળ A (m²) અને ઉત્સર્જકતા e (0 થી 1) નાખો.",
        "તરત જ પીક તરંગલંબાઈ λ_m (nm) અને પાવર (Watts) મેળવો.",
      ],
      faqs: [
        {
          question: "સ્ટીફન અચળાંક σ ની કિંમત શું છે?",
          answer: "5.67037 × 10⁻⁸ W/(m²·K⁴).",
        },
      ],
    },
    hi: {
      title: "स्टीफन और वीन विकिरण कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "तापमान T (केल्विन), क्षेत्रफल A (m²) और उत्सर्जकता e दर्ज करें।",
        "तुरंत पीक तरंगदैर्घ्य λ_m (nm) और विकिरित शक्ति देखें।",
      ],
      faqs: [
        {
          question: "स्टीफन नियतांक σ का मान क्या है?",
          answer: "5.67037 × 10⁻⁸ W/(m²·K⁴)।",
        },
      ],
    },
  },
  "arrhenius-kinetics-calculator": {
    en: {
      title: "How to Use the Arrhenius Activation Energy Calculator",
      steps: [
        "Enter Rate Constant k₁ at Temperature T₁ (in Kelvin) and k₂ at Temperature T₂ (in Kelvin).",
        "Both k₁ and k₂ must be in the same units.",
        "Read Activation Energy Eₐ in kJ/mol and kcal/mol immediately.",
      ],
      faqs: [
        {
          question: "Why does reaction rate roughly double for every 10°C rise?",
          answer: "Higher temperature increases the fraction of molecules possessing energy ≥ Eₐ exponentially.",
        },
        {
          question: "What value of Gas Constant R is used?",
          answer: "R = 8.31446 J/(mol·K) is used.",
        },
      ],
    },
    gu: {
      title: "આર્હેનિયસ એક્ટિવેશન એનર્જી કેવી રીતે ગણવી",
      steps: [
        "તાપમાન T₁ (Kelvin) પર વેગ અચળાંક k₁ અને T₂ પર k₂ નાખો.",
        "તરત જ સક્રિયકરણ ઊર્જા Eₐ (kJ/mol અને kcal/mol માં) મેળવો.",
      ],
      faqs: [
        {
          question: "ગેસ અચળાંક R ની કિંમત શું વપરાઈ છે?",
          answer: "R = 8.31446 J/(mol·K).",
        },
      ],
    },
    hi: {
      title: "आर्हेनियस सक्रियण ऊर्जा कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "तापमान T₁ (केल्विन) पर वेग स्थिरांक k₁ और T₂ पर k₂ दर्ज करें।",
        "तुरंत सक्रियण ऊर्जा Eₐ (kJ/mol और kcal/mol में) देखें।",
      ],
      faqs: [
        {
          question: "गैस स्थिरांक R का मान क्या है?",
          answer: "R = 8.31446 J/(mol·K)।",
        },
      ],
    },
  },
  "timer-555-calculator": {
    en: {
      title: "How to Use the 555 Timer IC Calculator",
      steps: [
        "Enter R₁ (kΩ), R₂ (kΩ), and Capacitor C (µF).",
        "Read Astable Frequency (Hz), Duty Cycle %, T_high, and T_low immediately.",
        "Monostable output pulse width (1.1 · R₁ · C) is also computed automatically.",
      ],
      faqs: [
        {
          question: "Why is standard 555 astable duty cycle always > 50%?",
          answer: "Because the capacitor charges through (R₁ + R₂) and discharges only through R₂.",
        },
        {
          question: "What formula gives Astable Frequency?",
          answer: "f = 1.44 / ((R₁ + 2R₂) · C).",
        },
      ],
    },
    gu: {
      title: "555 ટાઇમર IC કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "R₁ (kΩ), R₂ (kΩ) અને કેપેસિટર C (µF) નાખો.",
        "તરત જ Astable ફ્રીક્વન્સી, ડ્યુટી સાયકલ % અને Monostable પલ્સ સમય જુઓ.",
      ],
      faqs: [
        {
          question: "Astable ફ્રીક્વન્સીનું સૂત્ર શું છે?",
          answer: "f = 1.44 / ((R₁ + 2R₂) · C).",
        },
      ],
    },
    hi: {
      title: "555 टाइमर IC कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "R₁ (kΩ), R₂ (kΩ) और संधारित्र C (µF) दर्ज करें।",
        "तुरंत Astable आवृत्ति, ड्यूटी साइकिल % और Monostable पल्स देखें।",
      ],
      faqs: [
        {
          question: "Astable आवृत्ति का सूत्र क्या है?",
          answer: "f = 1.44 / ((R₁ + 2R₂) · C)।",
        },
      ],
    },
  },
  "opamp-gain-calculator": {
    en: {
      title: "How to Use the Op-Amp Gain Calculator",
      steps: [
        "Select Inverting (−Rf/Rin) or Non-Inverting (1 + Rf/R1) amplifier mode.",
        "Enter Rin/R1 (kΩ), Feedback Resistor Rf (kΩ), and Input Voltage Vin (V).",
        "Read Closed-Loop Gain, V_out, and dB gain immediately.",
      ],
      faqs: [
        {
          question: "What does the negative sign in Inverting Gain mean?",
          answer: "It indicates a 180° phase inversion between input and output signals.",
        },
        {
          question: "What is a Voltage Follower?",
          answer: "A Non-Inverting Op-Amp with Rf = 0 (gain = +1) used as a high-impedance buffer.",
        },
      ],
    },
    gu: {
      title: "ઓપ-એમ્પ ગેઇન કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: [
        "Inverting કે Non-Inverting મોડ પસંદ કરો.",
        "Rin/R1, Rf (kΩ) અને ઇનપુટ વોલ્ટેજ Vin નાખો.",
        "તરત જ વોલ્ટેજ ગેઇન, V_out અને dB મેળવો.",
      ],
      faqs: [
        {
          question: "Inverting ગેઇનમાં ઋણ નિશાની શું દર્શાવે છે?",
          answer: "તે ઇનપુટ અને આઉટપુટ વચ્ચે 180° ફેઝ તફાવત દર્શાવે છે.",
        },
      ],
    },
    hi: {
      title: "ऑप-एम्प गेन कैलकुलेटर कैसे उपयोग करें",
      steps: [
        "Inverting या Non-Inverting मोड चुनें।",
        "Rin/R1, Rf (kΩ) और Vin दर्ज करें।",
        "तुरंत वोल्टेज गेन, V_out और dB देखें।",
      ],
      faqs: [
        {
          question: "Inverting गेन में ऋण चिन्ह का क्या अर्थ है?",
          answer: "यह 180° फेज इनवर्जन दर्शाता है।",
        },
      ],
    },
  },
  "minterm-helper": {
    en: {
      title: "How to Convert Minterms to SOP",
      steps: [
        "Select 2, 3, or 4 variables (A, B, C, D).",
        "Enter comma-separated Minterm numbers (e.g. 1, 3, 5, 7).",
        "Read each minterm's binary representation and the full Canonical SOP expression.",
      ],
      faqs: [
        {
          question: "How is a binary 0 vs 1 written in SOP?",
          answer: "In Sum-of-Products (SOP), 1 represents the uncomplemented variable (A) and 0 represents the complemented variable (A').",
        },
        {
          question: "Can I also generate Truth Tables?",
          answer: "Yes, use our Boolean Truth Table Generator tool.",
        },
      ],
    },
    gu: {
      title: "મિનટર્મને SOP માં કેવી રીતે ફેરવવું",
      steps: [
        "2, 3, કે 4 વેરિયેબલ પસંદ કરો.",
        "કોમાથી અલગ કરેલા મિનટર્મ નંબરો નાખો.",
        "તરત જ બાયનરી અને Canonical SOP સમીકરણ જુઓ.",
      ],
      faqs: [
        {
          question: "SOP માં 0 અને 1 કેવી રીતે લખાય?",
          answer: "1 એટલે A અને 0 એટલે A'.",
        },
      ],
    },
    hi: {
      title: "मिनटरम को SOP में कैसे बदलें",
      steps: [
        "2, 3, या 4 चर चुनें और कॉमा से अलग मिनटरम संख्याएं दर्ज करें।",
        "तुरंत बाइनरी और Canonical SOP व्यंजक देखें।",
      ],
      faqs: [
        {
          question: "SOP में 0 और 1 कैसे लिखा जाता है?",
          answer: "1 को A और 0 को A' लिखा जाता है।",
        },
      ],
    },
  },
  "ieee754-converter": {
    en: {
      title: "How IEEE-754 Single Precision Works",
      steps: [
        "Enter any positive or negative decimal number (e.g. -13.25 or 0.15625).",
        "Inspect the 1-bit Sign, 8-bit Exponent (bias = 127), and 23-bit Mantissa.",
        "Copy the 32-bit Hexadecimal or full Binary output for COA assignments.",
      ],
      faqs: [
        {
          question: "What is the bias in 32-bit IEEE-754?",
          answer: "Single-precision (32-bit) uses an exponent bias of 127.",
        },
        {
          question: "Can I also convert Binary, Octal, and Hex integers?",
          answer: "Yes, use our Binary / Hex Base Converter.",
        },
      ],
    },
    gu: {
      title: "IEEE-754 32-bit ફ્લોટ કન્વર્ટર કેવી રીતે વાપરવું",
      steps: [
        "કોઈપણ દશાંશ સંખ્યા (ધન કે ઋણ) લખો.",
        "Sign (1-bit), Exponent (8-bit, bias 127) અને Mantissa (23-bit) સાથે Hex જુઓ.",
      ],
      faqs: [
        {
          question: "32-bit IEEE-754 માં બાયસ કેટલો હોય છે?",
          answer: "127.",
        },
      ],
    },
    hi: {
      title: "IEEE-754 कनवर्टर कैसे उपयोग करें",
      steps: [
        "कोई भी दशमलव संख्या दर्ज करें।",
        "Sign, Exponent (bias 127), Mantissa और 32-bit Hex देखें।",
      ],
      faqs: [
        {
          question: "32-bit IEEE-754 में बायस कितना होता है?",
          answer: "127।",
        },
      ],
    },
  },
  "breakeven-calculator": {
    en: {
      title: "How to Calculate Break-Even Point",
      steps: [
        "Enter Total Fixed Cost (rent, salaries), Variable Cost per Unit, and Selling Price per Unit.",
        "Optionally enter Expected Sales Volume to estimate Profit or Loss.",
        "Read Break-Even Units = Fixed Cost / (Selling Price − Variable Cost).",
      ],
      faqs: [
        {
          question: "What is Contribution Margin?",
          answer: "Contribution Margin = Selling Price − Variable Cost per unit.",
        },
        {
          question: "What happens if Selling Price ≤ Variable Cost?",
          answer: "You lose money on every unit sold, so break-even is impossible.",
        },
      ],
    },
    gu: {
      title: "બ્રેક-ઇવન પોઇન્ટ કેવી રીતે ગણવો",
      steps: [
        "કુલ ફિક્સ ખર્ચ, પ્રતિ યુનિટ વેરિયેબલ ખર્ચ અને વેચાણ કિંમત નાખો.",
        "તરત જ Break-Even યુનિટ્સ, રેવન્યુ અને અંદાજિત નફો/નુકસાન જુઓ.",
      ],
      faqs: [
        {
          question: "Contribution Margin શું છે?",
          answer: "વેચાણ કિંમત − વેરિયેબલ ખર્ચ.",
        },
      ],
    },
    hi: {
      title: "ब्रेक-ईवन पॉइंट कैसे निकालें",
      steps: [
        "कुल स्थिर लागत, प्रति यूनिट परिवर्तनीय लागत और विक्रय मूल्य दर्ज करें।",
        "तुरंत Break-Even यूनिट्स, राजस्व और लाभ/हानि देखें।",
      ],
      faqs: [
        {
          question: "Contribution Margin क्या है?",
          answer: "विक्रय मूल्य − प्रति यूनिट परिवर्तनीय लागत।",
        },
      ],
    },
  },
  "depreciation-calculator": {
    en: {
      title: "How to Calculate SLM & WDV Depreciation",
      steps: [
        "Select Straight-Line Method (SLM) or Written Down Value (WDV %).",
        "Enter Asset Cost, Scrap Value (or WDV Rate %), and Useful Life in years.",
        "Inspect the complete year-by-year Opening, Depreciation, and Closing Balance table.",
      ],
      faqs: [
        {
          question: "What is the formula for SLM Depreciation?",
          answer: "Annual Depreciation = (Cost of Asset − Scrap Value) / Useful Life.",
        },
        {
          question: "Why does WDV depreciation decrease every year?",
          answer: "Because WDV applies a fixed percentage to the reducing opening book value each year.",
        },
      ],
    },
    gu: {
      title: "SLM અને WDV ઘસારો કેવી રીતે ગણવો",
      steps: [
        "Straight-Line (SLM) અથવા WDV પદ્ધતિ પસંદ કરો.",
        "મિલકતની કિંમત, ભંગાર કિંમત (કે દર %) અને વર્ષ નાખો.",
        "વર્ષવાર ઘસારાનું સંપૂર્ણ ટેબલ જુઓ.",
      ],
      faqs: [
        {
          question: "SLM ઘસારાનું સૂત્ર શું છે?",
          answer: "(ખરીદ કિંમત − ભંગાર કિંમત) / અંદાજિત આયુષ્ય.",
        },
      ],
    },
    hi: {
      title: "SLM और WDV मूल्यह्रास कैसे निकालें",
      steps: [
        "SLM या WDV विधि चुनें, संपत्ति मूल्य, अवशिष्ट मूल्य (या दर %) और वर्ष दर्ज करें।",
        "वर्षवार मूल्यह्रास तालिका तुरंत देखें।",
      ],
      faqs: [
        {
          question: "SLM मूल्यह्रास का सूत्र क्या है?",
          answer: "(संपत्ति लागत − अवशिष्ट मूल्य) / उपयोगी जीवन।",
        },
      ],
    },
  },
  "gst-calculator": {
    en: {
      title: "How to Calculate GST, CGST & SGST",
      steps: [
        "Choose Add GST (Exclusive) or Remove GST (Inclusive).",
        "Click a standard slab (5%, 12%, 18%, 28%) or enter a custom rate.",
        "View Net Amount, Total GST (IGST), and 50/50 CGST + SGST split.",
      ],
      faqs: [
        {
          question: "How is Inclusive GST extracted from a gross bill?",
          answer: "Base Amount = Gross Amount / (1 + GST% / 100).",
        },
        {
          question: "When does CGST + SGST apply vs IGST?",
          answer: "Intra-state sales split GST equally into CGST + SGST; inter-state sales charge IGST.",
        },
      ],
    },
    gu: {
      title: "GST, CGST અને SGST કેવી રીતે ગણવો",
      steps: [
        "Add GST (Exclusive) અથવા Remove GST (Inclusive) પસંદ કરો.",
        "5%, 12%, 18%, 28% સ્લેબ પસંદ કરો અને રકમ નાખો.",
        "મૂળ રકમ, કુલ GST અને CGST + SGST ભાગલા જુઓ.",
      ],
      faqs: [
        {
          question: "Inclusive GST માંથી મૂળ રકમ કેવી રીતે કાઢવી?",
          answer: "મૂળ રકમ = કુલ રકમ / (1 + GST%/100).",
        },
      ],
    },
    hi: {
      title: "GST, CGST और SGST कैसे निकालें",
      steps: [
        "Add GST या Remove GST चुनें, स्लैब (5%, 12%, 18%, 28%) चुनें और राशि दर्ज करें।",
        "मूल राशि, कुल GST और CGST + SGST विभाजन देखें।",
      ],
      faqs: [
        {
          question: "Inclusive GST से मूल राशि कैसे निकालें?",
          answer: "मूल राशि = कुल राशि / (1 + GST%/100)।",
        },
      ],
    },
  },
  "reimbursement-log": {
    en: {
      title: "How to Prepare a Student Expense Claim",
      steps: [
        "Enter the Event / Trip Title at the top.",
        "Add each bill with Date, Description, and Amount in ₹.",
        "Click Export CSV or Print PDF to attach with your original receipts.",
      ],
      faqs: [
        {
          question: "Is any receipt data uploaded to a server?",
          answer: "No, everything is processed 100% locally in your browser.",
        },
        {
          question: "Need an On-Duty attendance letter too?",
          answer: "Use our Hackathon / NCC / Sports On-Duty (OD) Leave Maker.",
        },
      ],
    },
    gu: {
      title: "સ્ટુડન્ટ ખર્ચ ક્લેમ શીટ કેવી રીતે બનાવવી",
      steps: [
        "ઉપર ઇવેન્ટ કે ટૂરનું નામ લખો.",
        "તારીખ, વિગત અને રકમ (₹) ઉમેરીને Export CSV કે Print PDF કરો.",
      ],
      faqs: [
        {
          question: "શું ડેટા સર્વર પર અપલોડ થાય છે?",
          answer: "ના, બધું તમારા બ્રાઉઝરમાં જ બને છે.",
        },
      ],
    },
    hi: {
      title: "स्टूडेंट खर्च क्लेम शीट कैसे बनाएं",
      steps: [
        "ऊपर इवेंट का नाम और नीचे प्रत्येक बिल की तारीख, विवरण व राशि (₹) जोड़ें।",
        "Export CSV या Print PDF से क्लेम शीट डाउनलोड करें।",
      ],
      faqs: [
        {
          question: "क्या बिल डेटा सर्वर पर अपलोड होता है?",
          answer: "नहीं, सब कुछ आपके ब्राउज़र में लोकली तैयार होता है।",
        },
      ],
    },
  },
  "reading-bookmarks": {
    en: {
      title: "How to Save Book & Thesis Page References",
      steps: [
        "Enter the Book or Research Paper Title and exact Page Number.",
        "Paste the important quote or key point and click Save.",
        "Click Copy All Notes whenever you are ready to cite them in your report.",
      ],
      faqs: [
        {
          question: "Are my saved quotes stored privately?",
          answer: "Yes, everything is saved locally in your browser's localStorage.",
        },
        {
          question: "Need formatted APA/IEEE citations?",
          answer: "Use our APA/IEEE/MLA Citation Generator tool.",
        },
      ],
    },
    gu: {
      title: "બુક અને થીસિસ પેજ રેફરન્સ કેવી રીતે સેવ કરવા",
      steps: [
        "ચોપડી કે રિસર્ચ પેપરનું નામ, પેજ નંબર અને ક્વોટ લખી Save કરો.",
        "જરૂર પડે ત્યારે Copy All Notes વડે બધા રેફરન્સ કોપી કરો.",
      ],
      faqs: [
        {
          question: "શું મારા સેવ કરેલા ક્વોટ્સ ખાનગી રહે છે?",
          answer: "હા, તે ફક્ત તમારા બ્રાઉઝરના localStorage માં સેવ રહે છે.",
        },
      ],
    },
    hi: {
      title: "किताब और थीसिस पेज रेफरेंस कैसे सेव करें",
      steps: [
        "किताब या शोध पत्र का नाम, पेज नंबर और मुख्य वाक्य लिखकर Save करें।",
        "रिपोर्ट लिखते समय Copy All Notes से सभी नोट्स कॉपी करें।",
      ],
      faqs: [
        {
          question: "क्या मेरे सेव किए गए कोट्स निजी रहते हैं?",
          answer: "हाँ, सब कुछ आपके ब्राउज़र के localStorage में सुरक्षित रहता है।",
        },
      ],
    },
  },
  "interference-diffraction-calculator": {
    en: {
      title: "How to Use the Wave Optics Calculator",
      steps: [
        "Enter Wavelength λ (nm), Screen Distance D (m), and Slit Separation d (mm) for YDSE.",
        "Enter Grating Lines per mm and Diffraction Order n for Grating Angle θ.",
        "Read Fringe Width β, Angular Width, and Diffraction Angle instantly.",
      ],
      faqs: [
        {
          question: "How does Fringe Width change if the apparatus is dipped in water?",
          answer: "Wavelength decreases by refractive index n (λ' = λ/n), so Fringe Width β also decreases.",
        },
      ],
    },
    gu: {
      title: "YDSE અને ડિફ્રેક્શન કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: ["તરંગલંબાઈ λ (nm), અંતર D (m) અને સ્લિટ અંતર d (mm) નાખીને ફ્રિન્જ પહોળાઈ β મેળવો."],
      faqs: [{ question: "β નો એકમ શું છે?", answer: "મિલીમીટર (mm)." }],
    },
    hi: {
      title: "YDSE और विवर्तन कैलकुलेटर कैसे उपयोग करें",
      steps: ["तरंगदैर्घ्य λ (nm), दूरी D (m) और स्लिट अंतराल d (mm) डालकर फ्रिंज चौड़ाई β निकालें।"],
      faqs: [{ question: "β की इकाई क्या है?", answer: "मिलीमीटर (mm)।" }],
    },
  },
  "rc-rl-time-constant": {
    en: {
      title: "How to Use the RC & RL Time Constant Calculator",
      steps: [
        "Enter Resistance R (Ω), Capacitance C (µF), and Inductance L (mH).",
        "Enter Supply Voltage V₀ and Elapsed Time t (seconds).",
        "Read τ_RC, τ_RL, Charging Voltage, and Discharging Voltage.",
      ],
      faqs: [
        {
          question: "How much does a capacitor charge in 1 time constant (t = τ)?",
          answer: "In 1τ, a capacitor charges to 63.2% of V₀; in 5τ, it is > 99.3% charged.",
        },
      ],
    },
    gu: {
      title: "RC અને RL ટાઇમ કોન્સ્ટન્ટ કેવી રીતે ગણવો",
      steps: ["R (Ω), C (µF) અને L (mH) નાખીને τ_RC, τ_RL અને V(t) મેળવો."],
      faqs: [{ question: "1τ સમયમાં કેપેસિટર કેટલું ચાર્જ થાય?", answer: "લગભગ 63.2%." }],
    },
    hi: {
      title: "RC और RL समय स्थिरांक कैसे निकालें",
      steps: ["R (Ω), C (µF) और L (mH) दर्ज करके τ_RC, τ_RL और V(t) देखें।"],
      faqs: [{ question: "1τ में संधारित्र कितना चार्ज होता है?", answer: "लगभग 63.2%।" }],
    },
  },
  "thermal-expansion-calculator": {
    en: {
      title: "How to Use the Thermal Expansion Calculator",
      steps: [
        "Select a metal preset (Steel, Aluminium, Copper) or enter custom α (/°C).",
        "Enter Initial Length L (m) and Temperature Change ΔT (°C).",
        "Read ΔL (mm), Final Length, and % Area & Volume expansion.",
      ],
      faqs: [{ question: "How are α, β, and γ related?", answer: "α : β : γ = 1 : 2 : 3." }],
    },
    gu: {
      title: "થર્મલ એક્સપાન્શન કેવી રીતે ગણવું",
      steps: ["ધાતુનો પ્રકાર, મૂળ લંબાઈ L અને તાપમાન ફેરફાર ΔT નાખી ΔL મેળવો."],
      faqs: [{ question: "α, β અને γ નો ગુણોત્તર શું છે?", answer: "1 : 2 : 3." }],
    },
    hi: {
      title: "ऊष्मीय प्रसार कैसे निकालें",
      steps: ["धातु चुनें, लंबाई L और तापमान परिवर्तन ΔT डालकर ΔL देखें।"],
      faqs: [{ question: "α, β और γ का अनुपात क्या है?", answer: "1 : 2 : 3।" }],
    },
  },
  "stokes-reynolds-calculator": {
    en: {
      title: "How to Use the Stokes' Law & Reynolds Number Calculator",
      steps: [
        "Enter Dynamic Viscosity η (0.001 Pa·s for water), Density ρ, Diameter D (m), and Speed v (m/s).",
        "Read Reynolds Number Re, Flow Regime, and Stokes Drag Force.",
      ],
      faqs: [{ question: "When is pipe flow Laminar?", answer: "When Reynolds Number Re < 2000." }],
    },
    gu: {
      title: "સ્ટોક્સ અને રેનોલ્ડ્સ નંબર કેવી રીતે ગણવો",
      steps: ["સ્નિગ્ધતા η, ઘનતા ρ, વ્યાસ D અને ઝડપ v નાખીને Re અને વહન પ્રકાર જુઓ."],
      faqs: [{ question: "Laminar વહન ક્યારે ગણાય?", answer: "Re < 2000 હોય ત્યારે." }],
    },
    hi: {
      title: "स्टोक्स और रेनॉल्ड्स संख्या कैसे निकालें",
      steps: ["श्यानता η, घनत्व ρ, व्यास D और गति v डालकर Re और प्रवाह प्रकार देखें।"],
      faqs: [{ question: "Laminar प्रवाह कब होता है?", answer: "जब Re < 2000 हो।" }],
    },
  },
  "channel-capacity-calculator": {
    en: {
      title: "How to Use the Shannon & Nyquist Bitrate Calculator",
      steps: [
        "Enter Channel Bandwidth in kHz and Signal-to-Noise Ratio in dB.",
        "Enter Signal Levels M (e.g. 2, 4, 8) for Nyquist rate.",
      ],
      faqs: [{ question: "How is SNR in dB converted to linear?", answer: "SNR_linear = 10^(SNR_dB / 10)." }],
    },
    gu: {
      title: "શેનોન અને નાઇક્વિસ્ટ બિટરેટ કેવી રીતે ગણવો",
      steps: ["બેન્ડવિડ્થ (kHz), SNR (dB) અને લેવલ M નાખીને ચેનલ કેપેસિટી મેળવો."],
      faqs: [{ question: "30 dB SNR એટલે કેટલો રેશિયો?", answer: "10^(30/10) = 1000." }],
    },
    hi: {
      title: "शैनन और नाइक्विस्ट बिटरेट कैसे निकालें",
      steps: ["बैंडविड्थ (kHz), SNR (dB) और स्तर M डालकर चैनल क्षमता देखें।"],
      faqs: [{ question: "30 dB SNR का रेखीय मान क्या है?", answer: "1000।" }],
    },
  },
  "hardy-weinberg-calculator": {
    en: {
      title: "How to Use the Hardy-Weinberg Calculator",
      steps: [
        "Enter Dominant Allele Frequency p (between 0 and 1) and Population Size N.",
        "Read Recessive Allele q and exact percentages/counts for AA (p²), Aa (2pq), and aa (q²).",
      ],
      faqs: [{ question: "What does 2pq represent?", answer: "Heterozygous carrier frequency." }],
    },
    gu: {
      title: "હાર્ડી-વેઇનબર્ગ કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: ["પ્રભાવી એલિલ p અને વસ્તી N નાખીને AA, Aa અને aa ની સંખ્યા મેળવો."],
      faqs: [{ question: "2pq શું દર્શાવે છે?", answer: "વિષમયુગ્મી (Heterozygous) વાહકોની આવૃત્તિ." }],
    },
    hi: {
      title: "हार्डी-वेनबर्ग कैलकुलेटर कैसे उपयोग करें",
      steps: ["प्रभावी एलील p और जनसंख्या N डालकर AA, Aa और aa की संख्या देखें।"],
      faqs: [{ question: "2pq क्या दर्शाता है?", answer: "विषमयुग्मजी (Carrier) आवृत्ति।" }],
    },
  },
  "serial-dilution-calculator": {
    en: {
      title: "How to Use the Serial Dilution Calculator",
      steps: [
        "Enter Stock Concentration C₁, desired Target Concentration C₂, and Final Volume V₂ (mL).",
        "Read Stock Volume V₁ and the 5-tube Serial Dilution table.",
      ],
      faqs: [{ question: "How is 1:10 serial dilution done?", answer: "Mix 1 mL of previous tube into 9 mL diluent." }],
    },
    gu: {
      title: "સીરિયલ ડાયલ્યુશન કેવી રીતે ગણવું",
      steps: ["C₁, C₂ અને V₂ નાખીને જરૂરી સ્ટોક વોલ્યુમ V₁ અને 5-ટ્યુબ ટેબલ જુઓ."],
      faqs: [{ question: "1:10 ડાયલ્યુશન કેવી રીતે બને?", answer: "1 mL સેમ્પલમાં 9 mL દ્રાવક ઉમેરીને." }],
    },
    hi: {
      title: "सीरियल डाइल्यूशन कैसे निकालें",
      steps: ["C₁, C₂ और V₂ डालकर आवश्यक स्टॉक आयतन V₁ व 5-ट्यूब तालिका देखें।"],
      faqs: [{ question: "1:10 डाइल्यूशन कैसे बनता है?", answer: "1 mL में 9 mL विलायक मिलाकर।" }],
    },
  },
  "raoults-law-calculator": {
    en: {
      title: "How to Use the Raoult's Law Calculator",
      steps: [
        "Enter Pure Vapor Pressures P°_A and P°_B and Liquid Mole Fraction X_A.",
        "Read Total Pressure, Partial Pressures, and Vapor-Phase Mole Fraction Y_A.",
      ],
      faqs: [{ question: "How is Y_A calculated?", answer: "By Dalton's Law, Y_A = P_A / P_total." }],
    },
    gu: {
      title: "રાઉલ્ટનો નિયમ કેવી રીતે ગણવો",
      steps: ["શુદ્ધ બાષ્પદબાણ P°_A, P°_B અને મોલ અંશ X_A નાખી કુલ દબાણ મેળવો."],
      faqs: [{ question: "Y_A કેવી રીતે મળે?", answer: "Y_A = P_A / P_total." }],
    },
    hi: {
      title: "राउल्ट का नियम कैलकुलेटर कैसे उपयोग करें",
      steps: ["शुद्ध वाष्प दाब P°_A, P°_B और मोल अंश X_A डालकर कुल दाब देखें।"],
      faqs: [{ question: "Y_A कैसे निकाला जाता है?", answer: "Y_A = P_A / P_total।" }],
    },
  },
  "set-theory-calculator": {
    en: {
      title: "How to Use the Set Operations Calculator",
      steps: [
        "Enter elements for Set A and Set B separated by commas.",
        "Read Union, Intersection, Difference, Symmetric Difference, and Power Set size.",
      ],
      faqs: [{ question: "How many subsets are in a Power Set?", answer: "2ⁿ subsets for n elements." }],
    },
    gu: {
      title: "ગણ ક્રિયાઓ કેવી રીતે ગણવી",
      steps: ["ગણ A અને B ના ઘટકો કોમાથી અલગ કરીને નાખો અને યોગ/છેદ/તફાવત જુઓ."],
      faqs: [{ question: "ઘાત ગણમાં કેટલા ઉપગણ હોય?", answer: "n ઘટકો માટે 2ⁿ ઉપગણ." }],
    },
    hi: {
      title: "समुच्चय संक्रियाएं कैसे निकालें",
      steps: ["समुच्चय A और B के अवयव कॉमा से अलग करके डालें और परिणाम देखें।"],
      faqs: [{ question: "घात समुच्चय में कितने उपसमुच्चय होते हैं?", answer: "2ⁿ।" }],
    },
  },
  "zscore-calculator": {
    en: {
      title: "How to Use the Z-Score & Percentile Calculator",
      steps: ["Enter raw score x, Population Mean μ, and Standard Deviation σ to get Z-Score and Percentile."],
      faqs: [{ question: "What does Z = 0 mean?", answer: "The value equals the Mean (50th percentile)." }],
    },
    gu: {
      title: "Z-Score અને પર્સેન્ટાઇલ કેવી રીતે ગણવો",
      steps: ["x, સરેરાશ μ અને પ્રમાણિત વિચલન σ નાખીને Z-Score અને પર્સેન્ટાઇલ મેળવો."],
      faqs: [{ question: "Z = 0 નો અર્થ શું?", answer: "મૂલ્ય સરેરાશ બરાબર (50th પર્સેન્ટાઇલ) છે." }],
    },
    hi: {
      title: "Z-Score और पर्सेंटाइल कैसे निकालें",
      steps: ["x, माध्य μ और मानक विचलन σ डालकर Z-Score और पर्सेंटाइल देखें।"],
      faqs: [{ question: "Z = 0 का क्या अर्थ है?", answer: "मान माध्य के बराबर (50वां पर्सेंटाइल) है।" }],
    },
  },
  "elasticity-demand-calculator": {
    en: {
      title: "How to Calculate Price Elasticity of Demand",
      steps: ["Enter P₁, Q₁, P₂, and Q₂ to compute Midpoint Arc Elasticity and Revenue change."],
      faqs: [{ question: "What does |Ed| > 1 mean?", answer: "Elastic demand." }],
    },
    gu: {
      title: "માંગની મૂલ્ય સાપેક્ષતા કેવી રીતે ગણવી",
      steps: ["P₁, Q₁, P₂ અને Q₂ નાખીને સ્થિતિસ્થાપકતા અંક અને કુલ આવક જુઓ."],
      faqs: [{ question: "|Ed| > 1 નો અર્થ શું?", answer: "માંગ મૂલ્ય સાપેક્ષ (Elastic) છે." }],
    },
    hi: {
      title: "मांग की कीमत लोच कैसे निकालें",
      steps: ["P₁, Q₁, P₂ और Q₂ डालकर लोच और कुल राजस्व परिवर्तन देखें।"],
      faqs: [{ question: "|Ed| > 1 का क्या अर्थ है?", answer: "लोचदार मांग।" }],
    },
  },
  "cagr-roi-calculator": {
    en: {
      title: "How to Calculate CAGR & ROI",
      steps: ["Enter Initial Value, Final Value, and Years to get CAGR %, ROI %, and Rule-of-72 doubling time."],
      faqs: [{ question: "What is the Rule of 72?", answer: "72 / CAGR% ≈ years to double money." }],
    },
    gu: {
      title: "CAGR અને ROI કેવી રીતે ગણવું",
      steps: ["શરૂઆતની રકમ, અંતિમ રકમ અને વર્ષ નાખી CAGR % અને Rule of 72 જુઓ."],
      faqs: [{ question: "Rule of 72 શું છે?", answer: "72 / CAGR% = પૈસા ડબલ થવાના અંદાજિત વર્ષ." }],
    },
    hi: {
      title: "CAGR और ROI कैसे निकालें",
      steps: ["प्रारंभिक मूल्य, अंतिम मूल्य और वर्ष डालकर CAGR % व Rule of 72 देखें।"],
      faqs: [{ question: "Rule of 72 क्या है?", answer: "72 / CAGR% = पैसा दोगुना होने के वर्ष।" }],
    },
  },
  "sleep-cycle-calculator": {
    en: {
      title: "How 90-Minute Sleep Cycles Work",
      steps: ["Set your target wake-up time to see recommended bedtimes (5 cycles = 7.5 hours)."],
      faqs: [{ question: "Why add 15 minutes?", answer: "Average time taken to fall asleep." }],
    },
    gu: {
      title: "સ્લીપ સાયકલ પ્લાનર કેવી રીતે વાપરવું",
      steps: ["તમારો જાગવાનો સમય સેટ કરો અને 7.5 કલાક (5 સાયકલ) મુજબ સૂવાનો સમય જુઓ."],
      faqs: [{ question: "15 મિનિટ કેમ ઉમેરાય છે?", answer: "ઊંઘ આવવામાં લાગતો સરેરાશ સમય." }],
    },
    hi: {
      title: "स्लीप साइकिल प्लानर कैसे उपयोग करें",
      steps: ["जागने का समय सेट करें और 5 साइकिल (7.5 घंटे) के अनुसार सोने का समय देखें।"],
      faqs: [{ question: "15 मिनट क्यों जोड़े जाते हैं?", answer: "नींद आने में लगने वाला औसत समय।" }],
    },
  },
  "offer-compare-calculator": {
    en: {
      title: "How to Compare Two Placement Offers",
      steps: ["Enter Base Pay, Bonus, and Monthly Rent/Commute for Offer A and Offer B."],
      faqs: [{ question: "Why subtract monthly rent?", answer: "Metro cities have higher rent, reducing real savings." }],
    },
    gu: {
      title: "બે જોબ ઓફર કેવી રીતે સરખાવવી",
      steps: ["Offer A અને Offer B નો પગાર, બોનસ અને માસિક ભાડું નાખી નેટ બચત સરખાવો."],
      faqs: [{ question: "માસિક ભાડું કેમ બાદ કરવું?", answer: "મોટા શહેરોમાં વધુ ભાડાને કારણે વાસ્તવિક બચત ઘટી શકે છે." }],
    },
    hi: {
      title: "दो जॉब ऑफर की तुलना कैसे करें",
      steps: ["Offer A और B का वेतन, बोनस व मासिक किराया डालकर शुद्ध बचत तुलना करें।"],
      faqs: [{ question: "मासिक किराया क्यों घटाएं?", answer: "महानगरों में अधिक किराये से वास्तविक बचत कम हो सकती है।" }],
    },
  },
  "kepler-orbit-calculator": {
    en: {
      title: "How to Use Kepler's Third Law Calculator",
      steps: [
        "Choose a preset (Geostationary or 1 AU) or enter Central Mass M (kg) and Orbital Radius r (km).",
        "Read Orbital Period in hours/days and Orbital Speed in km/s.",
      ],
      faqs: [{ question: "What is the period of a Geostationary satellite?", answer: "24 hours (1 sidereal day ~23.93 hrs) at r ≈ 42,164 km from Earth's center." }],
    },
    gu: {
      title: "કેપ્લર ત્રીજો નિયમ કેવી રીતે વાપરવો",
      steps: ["કેન્દ્રીય દળ M (kg) અને ઓર્બિટલ ત્રિજ્યા r (km) નાખીને આવર્તકાળ અને ઝડપ મેળવો."],
      faqs: [{ question: "જીઓસ્ટેશનરી સેટેલાઇટનો આવર્તકાળ કેટલો હોય?", answer: "24 કલાક." }],
    },
    hi: {
      title: "केप्लर का तीसरा नियम कैलकुलेटर कैसे उपयोग करें",
      steps: ["केंद्रीय द्रव्यमान M (kg) और कक्षीय त्रिज्या r (km) डालकर आवर्तकाल व गति देखें।"],
      faqs: [{ question: "भू-स्थिर उपग्रह का आवर्तकाल कितना होता है?", answer: "24 घंटे।" }],
    },
  },
  "ktg-speed-calculator": {
    en: {
      title: "How to Calculate Gas Molecular Speeds",
      steps: [
        "Select a gas preset (H₂, N₂, O₂) or enter Molar Mass in g/mol.",
        "Enter Temperature in Kelvin (K = °C + 273.15).",
        "Read v_rms, v_avg, v_mp, and Translational Kinetic Energy.",
      ],
      faqs: [{ question: "What is the order of gas speeds?", answer: "v_rms > v_avg > v_mp (ratio 1.732 : 1.596 : 1.414)." }],
    },
    gu: {
      title: "વાયુ અણુઓની ઝડપ કેવી રીતે ગણવી",
      steps: ["તાપમાન (Kelvin) અને મોલર દળ (g/mol) નાખીને v_rms, v_avg અને v_mp મેળવો."],
      faqs: [{ question: "ઝડપનો ઉતરતો ક્રમ શું છે?", answer: "v_rms > v_avg > v_mp." }],
    },
    hi: {
      title: "गैस अणुओं की गति कैसे निकालें",
      steps: ["तापमान (केल्विन) और मोलर द्रव्यमान (g/mol) डालकर v_rms, v_avg व v_mp देखें।"],
      faqs: [{ question: "गतियों का क्रम क्या है?", answer: "v_rms > v_avg > v_mp।" }],
    },
  },
  "solenoid-field-calculator": {
    en: {
      title: "How to Calculate Magnetic Field B",
      steps: [
        "Enter Current I (A), Solenoid Turn Density n (turns/meter), and Radius/Distance (cm).",
        "Read Magnetic Field in millitesla (mT) and microtesla (µT).",
      ],
      faqs: [{ question: "What is μ₀?", answer: "Permeability of free space μ₀ = 4π × 10⁻⁷ T·m/A." }],
    },
    gu: {
      title: "ચુંબકીય ક્ષેત્ર B કેવી રીતે ગણવું",
      steps: ["પ્રવાહ I (A), ટર્ન્સ/મીટર n અને અંતર/ત્રિજ્યા (cm) નાખીને B મેળવો."],
      faqs: [{ question: "μ₀ ની કિંમત શું છે?", answer: "4π × 10⁻⁷ T·m/A." }],
    },
    hi: {
      title: "चुंबकीय क्षेत्र B कैसे निकालें",
      steps: ["धारा I (A), फेरे/मीटर n और दूरी/त्रिज्या (cm) डालकर B देखें।"],
      faqs: [{ question: "μ₀ का मान क्या है?", answer: "4π × 10⁻⁷ T·m/A।" }],
    },
  },
  "electric-flux-calculator": {
    en: {
      title: "How to Use the Gauss's Law Calculator",
      steps: [
        "Enter Enclosed Charge q in microcoulombs (µC) and Distance r in meters.",
        "Read Total Electric Flux Φ and Electric Field Strength |E|.",
      ],
      faqs: [{ question: "Does Electric Flux depend on sphere radius?", answer: "No, Φ = q/ε₀ depends only on enclosed charge." }],
    },
    gu: {
      title: "ગૌસનો નિયમ અને ફ્લક્સ કેવી રીતે ગણવો",
      steps: ["ઘેરાયેલ વિદ્યુતભાર q (µC) અને અંતર r (m) નાખીને Φ અને |E| મેળવો."],
      faqs: [{ question: "શું ફ્લક્સ ત્રિજ્યા પર આધાર રાખે?", answer: "ના, Φ = q/ε₀ ફક્ત ચાર્જ પર આધાર રાખે છે." }],
    },
    hi: {
      title: "गॉस का नियम कैलकुलेटर कैसे उपयोग करें",
      steps: ["आवेश q (µC) और दूरी r (m) डालकर कुल फ्लक्स Φ व विद्युत क्षेत्र |E| देखें।"],
      faqs: [{ question: "क्या फ्लक्स त्रिज्या पर निर्भर करता है?", answer: "नहीं, Φ = q/ε₀ केवल आवेश पर निर्भर है।" }],
    },
  },
  "titration-calculator": {
    en: {
      title: "How to Use the Titration Calculator",
      steps: [
        "Enter Known Titrant Normality N₁, Burette Volume V₁ (mL), and Pipette Volume V₂ (mL).",
        "Set Analyte n-factor (1 for HCl/NaOH, 2 for H₂SO₄).",
      ],
      faqs: [{ question: "How are Normality and Molarity related?", answer: "Normality = Molarity × n-factor." }],
    },
    gu: {
      title: "ટાઇટ્રેશન કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: ["જાણીતી નોર્માલિટી N₁, બ્યુરેટ V₁ અને પિપેટ V₂ નાખીને અજ્ઞાત N₂ અને M₂ મેળવો."],
      faqs: [{ question: "નોર્માલિટી અને મોલારિટી વચ્ચે શું સંબંધ છે?", answer: "Normality = Molarity × n-factor." }],
    },
    hi: {
      title: "अनुमापन कैलकुलेटर कैसे उपयोग करें",
      steps: ["ज्ञात नॉर्मलता N₁, ब्यूरेट V₁ और पिपेट V₂ डालकर N₂ व M₂ देखें।"],
      faqs: [{ question: "नॉर्मलता और मोलरता में संबंध?", answer: "Normality = Molarity × n-factor।" }],
    },
  },
  "empirical-formula-calculator": {
    en: {
      title: "How to Find Empirical & Molecular Formula",
      steps: [
        "Enter % composition of C, H, N, and O (leave 0 for absent elements).",
        "Enter Compound Molar Mass (g/mol) to get Empirical and Molecular Formula.",
      ],
      faqs: [{ question: "Example: Glucose (40% C, 6.7% H, 53.3% O, M=180)?", answer: "Empirical CH2O, Molecular C6H12O6." }],
    },
    gu: {
      title: "પ્રમાણસૂચક અને અણુસૂત્ર કેવી રીતે શોધવું",
      steps: ["C, H, N, O ના % અને અણુભાર નાખીને Empirical અને Molecular Formula મેળવો."],
      faqs: [{ question: "ગ્લુકોઝનું પ્રમાણસૂચક સૂત્ર શું છે?", answer: "CH2O (અણુસૂત્ર C6H12O6)." }],
    },
    hi: {
      title: "मूलानुपाती और अणुसूत्र कैसे निकालें",
      steps: ["C, H, N, O का % और मोलर द्रव्यमान डालकर मूलानुपाती व अणुसूत्र देखें।"],
      faqs: [{ question: "ग्लूकोज़ का मूलानुपाती सूत्र?", answer: "CH2O (अणुसूत्र C6H12O6)।" }],
    },
  },
  "led-zener-calculator": {
    en: {
      title: "How to Choose an LED Series Resistor",
      steps: [
        "Enter Supply Voltage (e.g. 5V for Arduino, 3.3V for ESP32), LED V_f, and Current (mA).",
        "Pick the nearest standard resistor value (e.g. 220 Ω or 330 Ω).",
      ],
      faqs: [{ question: "Why use a series resistor with an LED?", answer: "To limit current and prevent burning out the LED or GPIO pin." }],
    },
    gu: {
      title: "LED રઝિસ્ટર કેવી રીતે ગણવો",
      steps: ["સપ્લાય વોલ્ટેજ Vs, LED Vf અને કરંટ (mA) નાખીને જરૂરી ઓહ્મ R મેળવો."],
      faqs: [{ question: "LED સાથે રઝિસ્ટર કેમ લગાવાય છે?", answer: "વધુ કરંટથી LED બળી ન જાય તે માટે." }],
    },
    hi: {
      title: "LED सीरीज रेसिस्टर कैसे चुनें",
      steps: ["सप्लाई वोल्टेज Vs, LED Vf और करंट (mA) डालकर आवश्यक प्रतिरोध देखें।"],
      faqs: [{ question: "LED के साथ रेसिस्टर क्यों लगाते हैं?", answer: "अधिक धारा से LED को जलने से बचाने के लिए।" }],
    },
  },
  "bjt-transistor-calculator": {
    en: {
      title: "How to Use the BJT Transistor Calculator",
      steps: [
        "Enter Current Gain β and Base Current I_b (µA).",
        "Read Collector Current I_c, Emitter Current I_e, and Common-Base Gain α.",
      ],
      faqs: [{ question: "How are α and β related?", answer: "α = β / (β + 1)." }],
    },
    gu: {
      title: "BJT ટ્રાન્ઝિસ્ટર કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: ["ગેઇન β અને બેઝ કરંટ I_b (µA) નાખીને I_c, I_e અને α મેળવો."],
      faqs: [{ question: "α અને β વચ્ચે શું સંબંધ છે?", answer: "α = β / (β + 1)." }],
    },
    hi: {
      title: "BJT ट्रांजिस्टर कैलकुलेटर कैसे उपयोग करें",
      steps: ["गेन β और बेस करंट I_b (µA) डालकर I_c, I_e व α देखें।"],
      faqs: [{ question: "α और β में संबंध?", answer: "α = β / (β + 1)।" }],
    },
  },
  "twos-complement-calculator": {
    en: {
      title: "How 2's Complement Works",
      steps: [
        "Choose 8-bit or 16-bit width and enter any signed integer.",
        "Negative numbers invert all bits (1's complement) and add 1.",
      ],
      faqs: [{ question: "Why do CPUs use 2's complement?", answer: "Single zero representation and unified add/subtract hardware." }],
    },
    gu: {
      title: "2's કોમ્પ્લિમેન્ટ કેવી રીતે ગણાય",
      steps: ["8-bit કે 16-bit પસંદ કરી કોઈપણ પૂર્ણાંક નાખી 1's/2's બાયનરી અને Hex મેળવો."],
      faqs: [{ question: "CPU માં 2's કોમ્પ્લિમેન્ટ કેમ વપરાય છે?", answer: "સરવાળા અને બાદબાકી સરળ બનાવવા માટે." }],
    },
    hi: {
      title: "2's कॉम्प्लीमेंट कैसे काम करता है",
      steps: ["8-bit या 16-bit चुनकर कोई भी पूर्णांक दर्ज करें और बाइनरी/Hex देखें।"],
      faqs: [{ question: "CPU में 2's कॉम्प्लीमेंट क्यों उपयोग होता है?", answer: "जोड़ और घटाव को सरल बनाने के लिए।" }],
    },
  },
  "parity-checksum-calculator": {
    en: {
      title: "How Parity & Hamming Distance Work",
      steps: [
        "Enter Binary Dataword A to see Even and Odd Parity bits.",
        "Enter Codeword B to compute Hamming Distance.",
      ],
      faqs: [{ question: "What does Hamming Distance measure?", answer: "Number of differing bit positions between two binary strings." }],
    },
    gu: {
      title: "પેરિટી અને હેમિંગ ડિસ્ટન્સ કેવી રીતે ગણવું",
      steps: ["બાયનરી ડેટા A અને B નાખીને Even/Odd પેરિટી અને હેમિંગ અંતર મેળવો."],
      faqs: [{ question: "હેમિંગ ડિસ્ટન્સ શું દર્શાવે છે?", answer: "બે બાયનરી શબ્દોમાં અલગ પડતા બિટ્સની સંખ્યા." }],
    },
    hi: {
      title: "पैरिटी और हैमिंग दूरी कैसे निकालें",
      steps: ["बाइनरी शब्द A और B डालकर पैरिटी बिट व हैमिंग दूरी देखें।"],
      faqs: [{ question: "हैमिंग दूरी क्या मापती है?", answer: "दो बाइनरी शब्दों में भिन्न बिट स्थानों की संख्या।" }],
    },
  },
  "ap-gp-calculator": {
    en: {
      title: "How to Use the AP & GP Calculator",
      steps: [
        "Select AP or GP, enter First Term a, Difference d (or Ratio r), and Term Count n.",
        "Read n-th term, Sum Sₙ, and Infinite GP Sum.",
      ],
      faqs: [{ question: "When does an Infinite GP converge?", answer: "When |r| < 1, S_∞ = a / (1 − r)." }],
    },
    gu: {
      title: "AP અને GP કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: ["AP કે GP પસંદ કરી પ્રથમ પદ a, d/r અને n નાખીને aₙ અને સરવાળો Sₙ મેળવો."],
      faqs: [{ question: "અનંત GP નો સરવાળો ક્યારે મળે?", answer: "જ્યારે |r| < 1 હોય ત્યારે." }],
    },
    hi: {
      title: "AP और GP कैलकुलेटर कैसे उपयोग करें",
      steps: ["AP या GP चुनकर प्रथम पद a, d/r और n डालकर aₙ व योग Sₙ देखें।"],
      faqs: [{ question: "अनंत GP का योग कब संभव है?", answer: "जब |r| < 1 हो।" }],
    },
  },
  "npv-pv-calculator": {
    en: {
      title: "How to Calculate NPV",
      steps: [
        "Enter Initial Outlay, Discount Rate %, and Annual Cash Inflows separated by commas.",
        "Read NPV, PV of Inflows, and Profitability Index.",
      ],
      faqs: [{ question: "When should a project be accepted under NPV?", answer: "Accept when NPV ≥ 0." }],
    },
    gu: {
      title: "NPV કેવી રીતે ગણવો",
      steps: ["રોકાણ રકમ, ડિસ્કાઉન્ટ દર % અને વાર્ષિક કેશ ઇનફ્લો નાખીને NPV અને PI મેળવો."],
      faqs: [{ question: "પ્રોજેક્ટ ક્યારે સ્વીકારવો જોઈએ?", answer: "જ્યારે NPV ≥ 0 હોય." }],
    },
    hi: {
      title: "NPV कैसे निकालें",
      steps: ["प्रारंभिक निवेश, छूट दर % और वार्षिक कैश इनफ्लो डालकर NPV व PI देखें।"],
      faqs: [{ question: "प्रोजेक्ट कब स्वीकार करें?", answer: "जब NPV ≥ 0 हो।" }],
    },
  },
  "financial-ratios-calculator": {
    en: {
      title: "How to Interpret Financial Ratios",
      steps: [
        "Enter Current Assets, Inventory, Current Liabilities, Debt, Equity, and Net Income.",
        "Read Current Ratio, Quick Ratio, Debt-to-Equity, and ROE %.",
      ],
      faqs: [{ question: "What is an ideal Current Ratio?", answer: "Typically 2:1 in textbook problems." }],
    },
    gu: {
      title: "એકાઉન્ટિંગ રેશિયો કેવી રીતે ગણવા",
      steps: ["ચાલુ મિલકતો, સ્ટોક, જવાબદારીઓ, દેવું અને નફો નાખીને બધા રેશિયો મેળવો."],
      faqs: [{ question: "આદર્શ Current Ratio કેટલો ગણાય?", answer: "સામાન્ય રીતે 2:1." }],
    },
    hi: {
      title: "लेखांकन अनुपात कैसे निकालें",
      steps: ["चालू संपत्ति, स्टॉक, देनदारियां, ऋण व शुद्ध लाभ डालकर सभी अनुपात देखें।"],
      faqs: [{ question: "आदर्श Current Ratio क्या है?", answer: "सामान्यतः 2:1।" }],
    },
  },
  "exam-scratchpad": {
    en: {
      title: "How to Use the Offline Study Scratchpad",
      steps: [
        "Type rough calculations, formulas, or lecture notes in the pad.",
        "Everything auto-saves in your browser's localStorage.",
      ],
      faqs: [{ question: "Will my rough notes stay if I close the tab?", answer: "Yes, until you click Clear." }],
    },
    gu: {
      title: "ઓફલાઇન સ્ટડી સ્ક્રેચપેડ કેવી રીતે વાપરવું",
      steps: ["રફ ગણતરી કે ફોર્મ્યુલા લખો; બધું તમારા બ્રાઉઝરમાં ઓટો-સેવ રહેશે."],
      faqs: [{ question: "ટેબ બંધ કરવાથી નોટ્સ જતી રહેશે?", answer: "ના, Clear ન કરો ત્યાં સુધી સેવ રહેશે." }],
    },
    hi: {
      title: "ऑफलाइन स्टडी स्क्रैचपैड कैसे उपयोग करें",
      steps: ["रफ गणना या सूत्र लिखें; सब कुछ आपके ब्राउज़र में ऑटो-सेव रहेगा।"],
      faqs: [{ question: "टैब बंद करने पर नोट्स रहेंगे?", answer: "हाँ, Clear करने तक सुरक्षित रहेंगे।" }],
    },
  },
  "vernier-screw-calculator": {
    en: {
      title: "How to Use the Vernier & Screw Gauge Calculator",
      steps: [
        "Enter Main Scale Reading (MSR), Vernier/Circular Coincidence, and Least Count.",
        "Include positive or negative Zero Error to obtain the corrected measurement.",
      ],
      faqs: [{ question: "How is Zero Error applied?", answer: "Corrected Reading = Observed Reading − Zero Error (with sign)." }],
    },
    gu: {
      title: "વર્નિયર અને સ્ક્રૂ ગેજ કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: ["મેઇન સ્કેલ રીડિંગ (MSR), કોઈન્સિડન્સ અને લીસ્ટ કાઉન્ટ દાખલ કરો; ઝીરો એરર મુજબ સાચું માપ મળશે."],
      faqs: [{ question: "ઝીરો એરર કેવી રીતે બાદ થાય?", answer: "સાચું રીડિંગ = મળેલું રીડિંગ − ઝીરો એરર." }],
    },
    hi: {
      title: "वर्नियर और स्क्रू गेज कैलकुलेटर का उपयोग कैसे करें",
      steps: ["मुख्य स्केल रीडिंग (MSR), संपाती भाग और अल्पतमांक दर्ज करें; शून्य त्रुटि के साथ शुद्ध माप मिलेगा।"],
      faqs: [{ question: "शून्य त्रुटि कैसे घटाई जाती है?", answer: "शुद्ध रीडिंग = प्रेक्षित रीडिंग − शून्य त्रुटि।" }],
    },
  },
  "collision-momentum-calculator": {
    en: {
      title: "How to Calculate 1D Collision Velocities",
      steps: [
        "Enter masses m₁, m₂, initial velocities u₁, u₂, and restitution coefficient e (0 to 1).",
        "View final velocities v₁, v₂ and kinetic energy lost during impact.",
      ],
      faqs: [{ question: "What is e for elastic vs inelastic collision?", answer: "e = 1 for perfectly elastic (zero KE loss); e = 0 for perfectly inelastic." }],
    },
    gu: {
      title: "1D કોલિઝન કેલ્ક્યુલેટર કેવી રીતે વાપરવું",
      steps: ["બંને પદાર્થોના દળ, પ્રારંભિક વેગ અને રિસ્ટિટ્યુશન e (0 થી 1) દાખલ કરો."],
      faqs: [{ question: "ઇલાસ્ટિક ટક્કર માટે e કેટલો હોય?", answer: "સંપૂર્ણ ઇલાસ્ટિક ટક્કર માટે e = 1 અને ઇન-ઇલાસ્ટિક માટે e = 0." }],
    },
    hi: {
      title: "1D कोलिजन कैलकुलेटर का उपयोग कैसे करें",
      steps: ["दोनों पिंडों के द्रव्यमान, प्रारंभिक वेग और प्रत्यास्थता गुणांक e (0 से 1) दर्ज करें।"],
      faqs: [{ question: "पूर्णतः प्रत्यास्थ टक्कर के लिए e क्या होता है?", answer: "पूर्णतः प्रत्यास्थ टक्कर के लिए e = 1 और अप्रत्यास्थ के लिए e = 0 होता है।" }],
    },
  },
  "gas-work-calculator": {
    en: {
      title: "How to Calculate Thermodynamic Gas Work",
      steps: [
        "Choose Isobaric or Isothermal process and enter moles n, temperatures, or volume ratio.",
        "Inspect Work Done (W), Internal Energy change (ΔU), and Heat (Q) in Joules.",
      ],
      faqs: [{ question: "What sign convention is used?", answer: "Physics convention: W > 0 means expansion work done by the gas, and Q = ΔU + W." }],
    },
    gu: {
      title: "થર્મોડાયનેમિક ગેસ વર્ક કેવી રીતે ગણવું",
      steps: ["આઇસોબેરિક કે આઇસોથર્મલ પ્રક્રિયા પસંદ કરી મોલ n અને તાપમાન/કદ દાખલ કરો."],
      faqs: [{ question: "Q, ΔU અને W વચ્ચે શું સંબંધ છે?", answer: "ફિઝિક્સ મુજબ Q = ΔU + W." }],
    },
    hi: {
      title: "थर्मोडायनामिक गैस वर्क कैसे निकालें",
      steps: ["प्रक्रिया चुनें और मोल n, तापमान व आयतन दर्ज करें; W, ΔU और Q जूल में मिलेंगे।"],
      faqs: [{ question: "प्रथम नियम का सूत्र क्या है?", answer: "भौतिकी परंपरा के अनुसार Q = ΔU + W।" }],
    },
  },
  "ksp-solubility-calculator": {
    en: {
      title: "How to Calculate Ksp & Molar Solubility",
      steps: [
        "Select the salt formula type (AB, AB₂/A₂B, AB₃, or A₂B₃).",
        "Enter Molar Solubility s to get Ksp, or enter Ksp to solve for s.",
      ],
      faqs: [{ question: "What is Ksp for AB₂ type salt?", answer: "For AB₂, Ksp = 4s³, where s is molar solubility in mol/L." }],
    },
    gu: {
      title: "Ksp અને મોલર સોલ્યુબિલિટી કેવી રીતે ગણવી",
      steps: ["ક્ષારનો પ્રકાર (AB, AB₂, A₂B₃) પસંદ કરી Ksp અથવા દ્રાવ્યતા s દાખલ કરો."],
      faqs: [{ question: "AB₂ ક્ષાર માટે Ksp નું સૂત્ર શું છે?", answer: "AB₂ માટે Ksp = 4s³." }],
    },
    hi: {
      title: "Ksp और मोलर विलेयता की गणना कैसे करें",
      steps: ["लवण का प्रकार (AB, AB₂, A₂B₃) चुनें और Ksp या विलेयता s दर्ज करें।"],
      faqs: [{ question: "AB₂ प्रकार के लवण के लिए Ksp क्या है?", answer: "AB₂ के लिए Ksp = 4s³ होता है।" }],
    },
  },
  "bond-order-calculator": {
    en: {
      title: "How to Calculate Bond Order & Formal Charge",
      steps: [
        "Enter Bonding (Nb) and Antibonding (Na) electrons to find MOT Bond Order.",
        "Enter Valence, Lone-Pair, and Bonding electrons for Lewis Formal Charge.",
      ],
      faqs: [{ question: "What is the Bond Order of N₂?", answer: "N₂ has Nb=10, Na=4, giving Bond Order = (10−4)/2 = 3.0." }],
    },
    gu: {
      title: "બોન્ડ ઓર્ડર અને ફોર્મલ ચાર્જ કેવી રીતે ગણવો",
      steps: ["બોન્ડિંગ (Nb) અને એન્ટિબોન્ડિંગ (Na) ઇલેક્ટ્રોન દાખલ કરી બોન્ડ ઓર્ડર મેળવો."],
      faqs: [{ question: "N₂ નો બોન્ડ ઓર્ડર કેટલો છે?", answer: "N₂ નો બોન્ડ ઓર્ડર 3.0 છે." }],
    },
    hi: {
      title: "बॉन्ड ऑर्डर और फॉर्मल चार्ज कैसे निकालें",
      steps: ["बॉन्डिंग (Nb) और एंटीबॉन्डिंग (Na) इलेक्ट्रॉन दर्ज करके बॉन्ड ऑर्डर निकालें।"],
      faqs: [{ question: "N₂ का बॉन्ड ऑर्डर कितना है?", answer: "N₂ का बॉन्ड ऑर्डर 3.0 होता है।" }],
    },
  },
  "inductor-coupling-calculator": {
    en: {
      title: "How to Calculate Coupled Inductance",
      steps: [
        "Enter L₁, L₂ in mH, coupling factor k (0 to 1), and current I in Amperes.",
        "Compare Series/Parallel Aiding vs Opposing inductance and magnetic energy ½LI².",
      ],
      faqs: [{ question: "What is Mutual Inductance M?", answer: "M = k√(L₁·L₂), where k is the magnetic coupling coefficient." }],
    },
    gu: {
      title: "મ્યુચ્યુઅલ ઇન્ડક્ટન્સ અને ઊર્જા કેવી રીતે ગણવી",
      steps: ["L₁, L₂, કપલિંગ k અને કરંટ I દાખલ કરી સિરીઝ/પેરેલલ ઇન્ડક્ટન્સ મેળવો."],
      faqs: [{ question: "M નું સૂત્ર શું છે?", answer: "M = k√(L₁·L₂)." }],
    },
    hi: {
      title: "म्यूचुअल इंडक्टेंस और ऊर्जा कैसे निकालें",
      steps: ["L₁, L₂, कपलिंग k और करंट I दर्ज करके सीरीज/पैरेलल मान निकालें।"],
      faqs: [{ question: "M का सूत्र क्या है?", answer: "M = k√(L₁·L₂)।" }],
    },
  },
  "cpu-scheduling-calculator": {
    en: {
      title: "How to Solve FCFS & SJF CPU Scheduling",
      steps: [
        "Enter Process ID, Arrival Time, and Burst Time for each process.",
        "Switch between FCFS and Non-Preemptive SJF to inspect Gantt order and average WT.",
      ],
      faqs: [{ question: "How are TAT and WT calculated?", answer: "TAT = Completion − Arrival; WT = TAT − Burst." }],
    },
    gu: {
      title: "FCFS અને SJF CPU શેડ્યુલિંગ કેવી રીતે ગણવું",
      steps: ["દરેક પ્રોસેસનો Arrival અને Burst Time દાખલ કરી ગેન્ટ ચાર્ટ અને એવરેજ WT જુઓ."],
      faqs: [{ question: "TAT અને WT ના સૂત્રો શું છે?", answer: "TAT = CT − AT અને WT = TAT − BT." }],
    },
    hi: {
      title: "FCFS और SJF CPU शेड्यूलिंग कैसे हल करें",
      steps: ["प्रत्येक प्रोसेस का Arrival और Burst Time दर्ज करके गैंट चार्ट व औसत WT देखें।"],
      faqs: [{ question: "TAT और WT के सूत्र क्या हैं?", answer: "TAT = CT − AT और WT = TAT − BT।" }],
    },
  },
  "page-replacement-calculator": {
    en: {
      title: "How to Simulate FIFO & LRU Page Replacement",
      steps: [
        "Enter the space-separated page reference string and number of frames.",
        "Toggle FIFO or LRU to inspect every Hit, Miss, and Hit Ratio.",
      ],
      faqs: [{ question: "Does LRU suffer from Belady's Anomaly?", answer: "No, LRU is a stack algorithm and never exhibits Belady's Anomaly." }],
    },
    gu: {
      title: "FIFO અને LRU પેજ રિપ્લેસમેન્ટ કેવી રીતે ગણવું",
      steps: ["પેજ રેફરન્સ સ્ટ્રિંગ અને ફ્રેમ સંખ્યા દાખલ કરી પેજ ફોલ્ટ્સ અને હિટ રેશિયો જુઓ."],
      faqs: [{ question: "Belady's Anomaly શેમાં જોવા મળે?", answer: "FIFO માં ફ્રેમ વધારતા ક્યારેક પેજ ફોલ્ટ વધી શકે છે, LRU માં નહીં." }],
    },
    hi: {
      title: "FIFO और LRU पेज रिप्लेसमेंट कैसे हल करें",
      steps: ["पेज रेफरेंस स्ट्रिंग और फ्रेम संख्या दर्ज करके पेज फॉल्ट और हिट रेशियो देखें।"],
      faqs: [{ question: "Belady's Anomaly किसमें होती है?", answer: "यह FIFO में हो सकती है, LRU में नहीं।" }],
    },
  },
  "network-delay-calculator": {
    en: {
      title: "How to Calculate Network Delay & BDP",
      steps: [
        "Enter Packet Size in Bytes, Bandwidth in Mbps, Distance in km, and Signal Speed.",
        "Inspect Transmission Delay (L/R), Propagation Delay (d/s), and BDP.",
      ],
      faqs: [{ question: "What is typical fiber signal speed?", answer: "Approximately 2 × 10⁸ m/s (200,000 km/s)." }],
    },
    gu: {
      title: "નેટવર્ક ડિલે અને BDP કેવી રીતે ગણવો",
      steps: ["પેકેટ સાઇઝ, બેન્ડવિડ્થ, અંતર અને સ્પીડ દાખલ કરી કુલ ડિલે અને BDP મેળવો."],
      faqs: [{ question: "ફાઇબર કેબલમાં સિગ્નલની ઝડપ કેટલી હોય?", answer: "લગભગ 2,00,000 km/s." }],
    },
    hi: {
      title: "नेटवर्क डिले और BDP की गणना कैसे करें",
      steps: ["पैकेट साइज, बैंडविड्थ, दूरी और सिग्नल गति दर्ज करके कुल डिले और BDP निकालें।"],
      faqs: [{ question: "फाइबर में सिग्नल की गति कितनी होती है?", answer: "लगभग 2,00,000 km/s।" }],
    },
  },
  "binomial-probability-calculator": {
    en: {
      title: "How to Use the Binomial Probability Calculator",
      steps: [
        "Enter trials n, successes k, and single-trial probability p (0 to 1).",
        "View exact P(X = k), cumulative P(X ≤ k), Mean (np), and Standard Deviation.",
      ],
      faqs: [{ question: "What is the Variance of Binomial Distribution?", answer: "Variance = n · p · (1 − p)." }],
    },
    gu: {
      title: "બાયનોમિયલ પ્રોબેબિલિટી કેવી રીતે ગણવી",
      steps: ["ટ્રાયલ n, સફળતા k અને સંભાવના p દાખલ કરી P(X=k) તથા મીન મેળવો."],
      faqs: [{ question: "વેરિયન્સનું સૂત્ર શું છે?", answer: "Variance = np(1 − p)." }],
    },
    hi: {
      title: "द्विपद प्रायिकता कैसे निकालें",
      steps: ["प्रयास n, सफलता k और प्रायिकता p दर्ज करके P(X=k) और माध्य निकालें।"],
      faqs: [{ question: "प्रसरण (Variance) का सूत्र क्या है?", answer: "Variance = np(1 − p)।" }],
    },
  },
  "numerical-integration-calculator": {
    en: {
      title: "How to Apply Trapezoidal & Simpson's 1/3 Rule",
      steps: [
        "Enter step size h and comma-separated y-values.",
        "Simpson's 1/3 requires an even number of sub-intervals (odd count of y-values).",
      ],
      faqs: [{ question: "When is Simpson's 1/3 unavailable?", answer: "When the number of sub-intervals n is odd." }],
    },
    gu: {
      title: "ટ્રેપેઝોઇડલ અને સિમ્પસન 1/3 નિયમ કેવી રીતે વાપરવો",
      steps: ["સ્ટેપ સાઇઝ h અને y ની કિંમતો દાખલ કરો; સિમ્પસન 1/3 માટે n બેકી હોવો જરૂરી છે."],
      faqs: [{ question: "સિમ્પસન 1/3 ક્યારે લાગુ પડે?", answer: "જ્યારે સબ-ઇન્ટરવલ n બેકી સંખ્યામાં હોય." }],
    },
    hi: {
      title: "ट्रैपेज़ॉइडल व सिम्पसन 1/3 नियम कैसे उपयोग करें",
      steps: ["स्टेप साइज h और y के मान दर्ज करें; सिम्पसन 1/3 के लिए अंतराल n सम होना चाहिए।"],
      faqs: [{ question: "सिम्पसन 1/3 कब लागू होता है?", answer: "जब उप-अंतरालों की संख्या n सम हो।" }],
    },
  },
  "working-capital-calculator": {
    en: {
      title: "How to Calculate Working Capital & CCC",
      steps: [
        "Enter Current Assets, Inventory, and Current Liabilities for Net Working Capital and ratios.",
        "Enter DIO, DSO, and DPO in days to find the Cash Conversion Cycle.",
      ],
      faqs: [{ question: "What is the CCC formula?", answer: "CCC = DIO + DSO − DPO." }],
    },
    gu: {
      title: "વર્કિંગ કેપિટલ અને CCC કેવી રીતે ગણવું",
      steps: ["કરંટ એસેટ્સ, ઇન્વેન્ટરી અને કરંટ લાયાબિલિટી તથા DIO, DSO, DPO દાખલ કરો."],
      faqs: [{ question: "CCC નું સૂત્ર શું છે?", answer: "CCC = DIO + DSO − DPO." }],
    },
    hi: {
      title: "वर्किंग कैपिटल और CCC कैसे निकालें",
      steps: ["चालू संपत्ति, इन्वेंटरी, चालू देनदारियां और DIO, DSO, DPO दर्ज करें।"],
      faqs: [{ question: "CCC का सूत्र क्या है?", answer: "CCC = DIO + DSO − DPO।" }],
    },
  },
  "income-tax-estimator": {
    en: {
      title: "How to Estimate India New-Regime Income Tax",
      steps: [
        "Enter Gross Annual Income in INR and toggle ₹75,000 Standard Deduction if salaried.",
        "View slab tax after Section 87A rebate and 4% Health & Education Cess.",
      ],
      faqs: [{ question: "Up to what taxable income does 87A apply?", answer: "Under FY 2025–26 New Regime slabs, Section 87A rebate reduces tax to zero up to ₹12,00,000 taxable income." }],
    },
    gu: {
      title: "ન્યુ-રિજીમ ઇન્કમ ટેક્સ કેવી રીતે ગણવો",
      steps: ["વાર્ષિક આવક દાખલ કરો અને પગારદાર હોવ તો ₹75,000 સ્ટાન્ડર્ડ ડિડક્શન પસંદ કરો."],
      faqs: [{ question: "87A રિબેટ ક્યાં સુધી મળે?", answer: "FY 2025-26 ન્યુ રિજીમમાં ₹12 લાખ સુધીની કરપાત્ર આવક પર 87A રિબેટ મળે છે." }],
    },
    hi: {
      title: "न्यू-रिजीम इनकम टैक्स कैसे अनुमानित करें",
      steps: ["वार्षिक आय दर्ज करें और वेतनभोगी होने पर ₹75,000 स्टैंडर्ड डिडक्शन चुनें।"],
      faqs: [{ question: "87A रिबेट किस सीमा तक लागू है?", answer: "FY 2025-26 न्यू रिजीम में ₹12 लाख करयोग्य आय तक 87A रिबेट लागू है।" }],
    },
  },
  "topic-confidence-tracker": {
    en: {
      title: "How to Use the Topic Confidence Matrix",
      steps: [
        "Add syllabus chapters with subject names and tag them Weak, Medium, or Strong.",
        "Filter by Weak before exams to focus on high-yield gaps. Data stays in your browser.",
      ],
      faqs: [{ question: "Is my progress saved automatically?", answer: "Yes, all topics and confidence tags are saved locally in localStorage." }],
    },
    gu: {
      title: "ટોપિક કોન્ફિડન્સ મેટ્રિક્સ કેવી રીતે વાપરવું",
      steps: ["વિષય અને ચેપ્ટર ઉમેરી Weak, Medium કે Strong ટેગ કરો અને Weak પર વધુ ધ્યાન આપો."],
      faqs: [{ question: "શું મારો ડેટા સેવ રહેશે?", answer: "હા, તમારા બ્રાઉઝરમાં ઓફલાઇન ઓટો-સેવ રહેશે." }],
    },
    hi: {
      title: "टॉपिक कॉन्फिडेंस मैट्रिक्स का उपयोग कैसे करें",
      steps: ["विषय व अध्याय जोड़कर Weak, Medium या Strong टैग करें और Weak विषयों को पहले दोहराएं।"],
      faqs: [{ question: "क्या डेटा अपने आप सेव रहता है?", answer: "हाँ, यह आपके ब्राउज़र में स्थानीय रूप से सेव रहता है।" }],
    },
  },
  "disk-scheduling-calculator": {
    en: {
      title: "How to Solve Disk Scheduling Problems",
      steps: [
        "Enter the track request queue, initial head position, and max cylinder.",
        "Switch between FCFS, SSTF, and SCAN to compare total head movement.",
      ],
      faqs: [{ question: "Which gives minimum seek movement?", answer: "SSTF and SCAN typically reduce head movement compared to FCFS." }],
    },
    gu: {
      title: "ડિસ્ક શેડ્યુલિંગ કેવી રીતે ગણવું",
      steps: ["ટ્રેક ક્યુ અને ઇનિશિયલ હેડ દાખલ કરી FCFS, SSTF અને SCAN સરખાવો."],
      faqs: [{ question: "કયા અલ્ગોરિધમમાં હેડ મૂવમેન્ટ ઓછી થાય?", answer: "સામાન્ય રીતે SSTF અને SCAN માં." }],
    },
    hi: {
      title: "डिस्क शेड्यूलिंग कैसे हल करें",
      steps: ["ट्रैक क्यू और प्रारंभिक हेड दर्ज करके FCFS, SSTF और SCAN की तुलना करें।"],
      faqs: [{ question: "किसमें हेड मूवमेंट सबसे कम होती है?", answer: "आमतौर पर SSTF और SCAN में।" }],
    },
  },
  "bankers-algorithm-checker": {
    en: {
      title: "How Banker's Algorithm Works",
      steps: [
        "Enter Available vector, Allocation matrix, and Max matrix.",
        "The tool calculates Need = Max − Allocation and finds a Safe Sequence if one exists.",
      ],
      faqs: [{ question: "What is Need Matrix?", answer: "Need[i][j] = Max[i][j] − Allocation[i][j]." }],
    },
    gu: {
      title: "બેન્કર્સ અલ્ગોરિધમ કેવી રીતે કામ કરે છે",
      steps: ["Available, Allocation અને Max મેટ્રિક્સ દાખલ કરી Safe Sequence ચકાસો."],
      faqs: [{ question: "Need મેટ્રિક્સનું સૂત્ર શું છે?", answer: "Need = Max − Allocation." }],
    },
    hi: {
      title: "बैंकर्स एल्गोरिदम कैसे काम करता है",
      steps: ["Available, Allocation और Max मैट्रिक्स दर्ज करके Safe Sequence जांचें।"],
      faqs: [{ question: "Need मैट्रिक्स का सूत्र क्या है?", answer: "Need = Max − Allocation।" }],
    },
  },
  "gray-bcd-converter": {
    en: {
      title: "How to Convert Gray, BCD & Excess-3",
      steps: [
        "Enter a non-negative integer to get Binary, Reflected Gray Code, 8421 BCD, and Excess-3.",
      ],
      faqs: [{ question: "How is Excess-3 formed?", answer: "Add 3 (0011) to each decimal digit before converting to 4-bit binary." }],
    },
    gu: {
      title: "ગ્રે કોડ, BCD અને એક્સેસ-3 કેવી રીતે બદલવું",
      steps: ["કોઈપણ ડેસિમલ નંબર દાખલ કરી બાયનરી, ગ્રે કોડ, BCD અને એક્સેસ-3 મેળવો."],
      faqs: [{ question: "એક્સેસ-3 કોડ કેવી રીતે બને?", answer: "દરેક અંકમાં 3 ઉમેરી 4-બિટ બાયનરી લખવાથી." }],
    },
    hi: {
      title: "ग्रे, BCD और एक्सेस-3 कन्वर्जन कैसे करें",
      steps: ["दशमलव संख्या दर्ज करें और बाइनरी, ग्रे, BCD व एक्सेस-3 कोड प्राप्त करें।"],
      faqs: [{ question: "एक्सेस-3 कोड कैसे बनता है?", answer: "प्रत्येक अंक में 3 जोड़कर 4-बिट बाइनरी लिखने से।" }],
    },
  },
  "chmod-cron-helper": {
    en: {
      title: "How to Use Chmod & Cron Helper",
      steps: [
        "Check Read/Write/Execute boxes for Owner, Group, and Others to generate chmod octal.",
        "Fill the 5 Cron fields (Min, Hour, Day, Month, Weekday) to preview a schedule.",
      ],
      faqs: [{ question: "What is chmod 755?", answer: "rwxr-xr-x (Owner full access, Group & Others read+execute)." }],
    },
    gu: {
      title: "Chmod અને Cron હેલ્પર કેવી રીતે વાપરવું",
      steps: ["Owner, Group અને Others ના Read/Write/Exec બોક્સ ટીક કરી chmod 755 મેળવો."],
      faqs: [{ question: "chmod 755 એટલે શું?", answer: "માલિકને rwx અને બાકી બધાને r-x પરમિશન." }],
    },
    hi: {
      title: "Chmod और Cron हेल्पर का उपयोग कैसे करें",
      steps: ["Owner, Group और Others के लिए परमिशन चुनें और 5-फील्ड Cron एक्सप्रेशन बनाएं।"],
      faqs: [{ question: "chmod 755 क्या है?", answer: "rwxr-xr-x (ओनर को पूर्ण अधिकार, अन्य को रीड+एक्ज़ीक्यूट)।" }],
    },
  },
  "projectile-motion-calculator": {
    en: {
      title: "How to Solve Projectile Motion",
      steps: [
        "Enter initial speed u, launch angle θ, and gravity g.",
        "View Range R, Max Height H, and Time of Flight T.",
      ],
      faqs: [{ question: "Which angle maximizes horizontal range?", answer: "θ = 45° on level ground without air resistance." }],
    },
    gu: {
      title: "પ્રોજેક્ટાઇલ મોશન કેવી રીતે ગણવી",
      steps: ["પ્રારંભિક વેગ u, ખૂણો θ અને g દાખલ કરી રેન્જ, ઊંચાઈ અને સમય મેળવો."],
      faqs: [{ question: "કયા ખૂણે રેન્જ મહત્તમ હોય?", answer: "θ = 45° પર." }],
    },
    hi: {
      title: "प्रक्षेप्य गति की गणना कैसे करें",
      steps: ["वेग u, कोण θ और गुरुत्व g दर्ज करके परास, ऊंचाई और उड्डयन काल निकालें।"],
      faqs: [{ question: "अधिकतम परास किस कोण पर मिलता है?", answer: "θ = 45° पर।" }],
    },
  },
  "calorimetry-conduction-calculator": {
    en: {
      title: "How to Calculate Mixing Temp & Conduction",
      steps: [
        "Enter m, c, T for two substances to find equilibrium mixing temperature.",
        "Enter k, A, ΔT, L to compute steady-state heat conduction rate.",
      ],
      faqs: [{ question: "What is Thermal Resistance?", answer: "R_th = L / (k · A)." }],
    },
    gu: {
      title: "કેલોરીમેટ્રી અને કન્ડક્શન કેવી રીતે ગણવું",
      steps: ["બે પદાર્થના m, c, T દાખલ કરી સમતુલન તાપમાન અને k, A, L પરથી હીટ ફ્લો મેળવો."],
      faqs: [{ question: "થર્મલ રેઝિસ્ટન્સ શું છે?", answer: "R_th = L / (k · A)." }],
    },
    hi: {
      title: "कैलोरीमेट्री और ऊष्मा चालन कैसे निकालें",
      steps: ["दो वस्तुओं के m, c, T से मिश्रण ताप और k, A, ΔT, L से ऊष्मा प्रवाह दर निकालें।"],
      faqs: [{ question: "ऊष्मीय प्रतिरोध क्या है?", answer: "R_th = L / (k · A)।" }],
    },
  },
  "punnett-square-simulator": {
    en: {
      title: "How to Read a Punnett Square",
      steps: [
        "Enter 2-letter genotypes for Parent 1 and Parent 2 (e.g. Tt and Tt).",
        "Inspect the 2×2 grid, genotype split, and dominant:recessive phenotype ratio.",
      ],
      faqs: [{ question: "What is Tt × Tt phenotype ratio?", answer: "3 Dominant : 1 Recessive." }],
    },
    gu: {
      title: "પનેટ સ્ક્વેર કેવી રીતે વાપરવું",
      steps: ["બંને પિતૃઓના જીનોટાઇપ (જેમ કે Tt, Tt) દાખલ કરી 2×2 ગ્રીડ અને રેશિયો જુઓ."],
      faqs: [{ question: "Tt × Tt નો ફીનોટાઇપ રેશિયો શું છે?", answer: "3 : 1." }],
    },
    hi: {
      title: "पनेट स्क्वायर का उपयोग कैसे करें",
      steps: ["दोनों जनकों के जीनोटाइप (जैसे Tt, Tt) दर्ज करके 2×2 ग्रिड और अनुपात देखें।"],
      faqs: [{ question: "Tt × Tt का फीनोटाइप अनुपात क्या है?", answer: "3 : 1।" }],
    },
  },
  "dna-primer-tm-calculator": {
    en: {
      title: "How to Calculate Primer Tm & GC%",
      steps: [
        "Paste your 5'→3' DNA sequence (A, T, G, C).",
        "Read base counts, GC%, Wallace Tm, and long-primer Tm.",
      ],
      faqs: [{ question: "What is ideal primer GC%?", answer: "Usually between 40% and 60%." }],
    },
    gu: {
      title: "DNA પ્રાઇમર Tm અને GC% કેવી રીતે ગણવું",
      steps: ["તમારો 5'→3' DNA સિક્વન્સ પેસ્ટ કરી GC% અને મેલ્ટિંગ ટેમ્પરેચર મેળવો."],
      faqs: [{ question: "આદર્શ GC% કેટલા હોય?", answer: "સામાન્ય રીતે 40% થી 60% વચ્ચે." }],
    },
    hi: {
      title: "DNA प्राइमर Tm और GC% कैसे निकालें",
      steps: ["अपना 5'→3' DNA अनुक्रम दर्ज करके GC% और Tm देखें।"],
      faqs: [{ question: "आदर्श GC% कितना होता है?", answer: "आमतौर पर 40% से 60% के बीच।" }],
    },
  },
  "linear-regression-calculator": {
    en: {
      title: "How to Compute Linear Regression",
      steps: [
        "Enter comma-separated X and Y data lists.",
        "View slope m, intercept c, Pearson r, and R².",
      ],
      faqs: [{ question: "What does r = -1 mean?", answer: "Perfect negative linear correlation." }],
    },
    gu: {
      title: "લિનિયર રિગ્રેશન કેવી રીતે ગણવું",
      steps: ["X અને Y ની કિંમતો દાખલ કરી y = mx + c, r અને R² મેળવો."],
      faqs: [{ question: "r = -1 નો અર્થ શું?", answer: "સંપૂર્ણ નેગેટિવ લિનિયર સંબંધ." }],
    },
    hi: {
      title: "लीनियर रिग्रेशन की गणना कैसे करें",
      steps: ["X और Y मान दर्ज करके y = mx + c, पियर्सन r और R² निकालें।"],
      faqs: [{ question: "r = -1 का क्या अर्थ है?", answer: "पूर्ण ऋणात्मक रैखिक सहसंबंध।" }],
    },
  },
  "poisson-distribution-calculator": {
    en: {
      title: "How to Use Poisson Distribution Calculator",
      steps: [
        "Enter average rate λ and target events k.",
        "Check P(X = k), P(X ≤ k), P(X ≥ k), Mean, and SD.",
      ],
      faqs: [{ question: "What is Poisson SD?", answer: "Standard Deviation = √λ." }],
    },
    gu: {
      title: "પોઇસોન વિતરણ કેવી રીતે ગણવું",
      steps: ["સરેરાશ દર λ અને ઘટના k દાખલ કરી સંભાવના અને SD મેળવો."],
      faqs: [{ question: "પોઇસોન SD નું સૂત્ર શું છે?", answer: "√λ." }],
    },
    hi: {
      title: "पॉइसन बंटन कैसे निकालें",
      steps: ["औसत दर λ और घटना संख्या k दर्ज करके प्रायिकता और SD देखें।"],
      faqs: [{ question: "पॉइसन SD क्या होता है?", answer: "√λ।" }],
    },
  },
  "normal-distribution-calculator": {
    en: {
      title: "How to Find Normal Distribution Area",
      steps: [
        "Enter value x, mean μ, and standard deviation σ.",
        "Read Z-score and left/right/two-tail curve probabilities.",
      ],
      faqs: [{ question: "What is P(Z ≤ 0)?", answer: "Exactly 0.5 (50%)." }],
    },
    gu: {
      title: "નોર્મલ કર્વ એરિયા કેવી રીતે ગણવો",
      steps: ["x, મીન μ અને SD σ દાખલ કરી Z-સ્કોર અને સંભાવના મેળવો."],
      faqs: [{ question: "P(Z ≤ 0) કેટલા થાય?", answer: "બરાબર 0.5 (50%)." }],
    },
    hi: {
      title: "नॉर्मल कर्व एरिया कैसे निकालें",
      steps: ["x, माध्य μ और मानक विचलन σ दर्ज करके Z-स्कोर व क्षेत्रफल देखें।"],
      faqs: [{ question: "P(Z ≤ 0) कितना होता है?", answer: "ठीक 0.5 (50%)।" }],
    },
  },
  "root-finding-calculator": {
    en: {
      title: "How to Use Bisection & Newton-Raphson",
      steps: [
        "Enter polynomial coefficients a, b, c, d.",
        "Select Newton-Raphson or Bisection to view step-by-step iterations.",
      ],
      faqs: [{ question: "When does Bisection fail?", answer: "When f(a) and f(b) have the same sign." }],
    },
    gu: {
      title: "બાઇસેક્શન અને ન્યુટન-રાફ્સન કેવી રીતે વાપરવું",
      steps: ["બહુપદીના સહગુણકો a, b, c, d દાખલ કરી સ્ટેપ-બાય-સ્ટેપ રૂટ મેળવો."],
      faqs: [{ question: "બાઇસેક્શન ક્યારે ન ચાલે?", answer: "જ્યારે f(a) અને f(b) બંનેની નિશાની સરખી હોય." }],
    },
    hi: {
      title: "बाइसेक्शन और न्यूटन-रैफसन का उपयोग कैसे करें",
      steps: ["बहुपद के गुणांक a, b, c, d दर्ज करें और चरण-दर-चरण मूल देखें।"],
      faqs: [{ question: "बाइसेक्शन कब काम नहीं करता?", answer: "जब f(a) और f(b) का चिह्न समान हो।" }],
    },
  },
  "eoq-inventory-calculator": {
    en: {
      title: "How to Calculate EOQ & Reorder Level",
      steps: [
        "Enter Annual Demand D, Ordering Cost S, and Holding Cost H.",
        "Enter Lead Time and Daily Usage to find Reorder Level.",
      ],
      faqs: [{ question: "What is EOQ?", answer: "EOQ = √(2DS / H)." }],
    },
    gu: {
      title: "EOQ અને ROL કેવી રીતે ગણવું",
      steps: ["વાર્ષિક માંગ D, ઓર્ડરિંગ ખર્ચ S અને હોલ્ડિંગ ખર્ચ H દાખલ કરો."],
      faqs: [{ question: "EOQ નું સૂત્ર શું છે?", answer: "EOQ = √(2DS / H)." }],
    },
    hi: {
      title: "EOQ और ROL कैसे निकालें",
      steps: ["वार्षिक मांग D, ऑर्डरिंग लागत S और होल्डिंग लागत H दर्ज करें।"],
      faqs: [{ question: "EOQ का सूत्र क्या है?", answer: "EOQ = √(2DS / H)।" }],
    },
  },
  "ear-compound-calculator": {
    en: {
      title: "How to Compare Nominal Rate vs EAR",
      steps: [
        "Enter Nominal Annual Rate (%) and Principal.",
        "Compare EAR across Annual, Quarterly, Monthly, Daily, and Continuous compounding.",
      ],
      faqs: [{ question: "What is Continuous EAR?", answer: "EAR = eʳ − 1." }],
    },
    gu: {
      title: "નોમિનલ અને ઇફેક્ટિવ રેટ (EAR) કેવી રીતે સરખાવવો",
      steps: ["વ્યાજ દર (%) અને મુદ્દલ દાખલ કરી અલગ-અલગ કમ્પાઉન્ડિંગ EAR જુઓ."],
      faqs: [{ question: "સતત કમ્પાઉન્ડિંગ EAR શું છે?", answer: "EAR = eʳ − 1." }],
    },
    hi: {
      title: "नॉमिनल व इफेक्टिव रेट (EAR) की तुलना कैसे करें",
      steps: ["वार्षिक दर (%) और मूलधन दर्ज करके विभिन्न चक्रवृद्धि EAR देखें।"],
      faqs: [{ question: "सतत चक्रवृद्धि EAR क्या है?", answer: "EAR = eʳ − 1।" }],
    },
  },
  "bond-ytm-calculator": {
    en: {
      title: "How to Estimate Bond YTM",
      steps: [
        "Enter Face Value, Coupon Rate %, Market Price, and Years to Maturity.",
        "Inspect Annual Coupon, Current Yield, and Approximate YTM.",
      ],
      faqs: [{ question: "What if Market Price < Face Value?", answer: "The bond trades at a discount and YTM > Coupon Rate." }],
    },
    gu: {
      title: "બોન્ડ YTM કેવી રીતે ગણવો",
      steps: ["ફેસ વેલ્યુ, કૂપન રેટ, માર્કેટ પ્રાઇસ અને વર્ષ દાખલ કરી YTM મેળવો."],
      faqs: [{ question: "બોન્ડ ડિસ્કાઉન્ટમાં હોય તો શું થાય?", answer: "YTM કૂપન રેટ કરતાં વધુ હોય છે." }],
    },
    hi: {
      title: "बॉन्ड YTM की गणना कैसे करें",
      steps: ["अंकित मूल्य, कूपन दर, बाजार मूल्य और वर्ष दर्ज करके YTM देखें।"],
      faqs: [{ question: "बॉन्ड डिस्काउंट पर हो तो क्या होता है?", answer: "YTM कूपन दर से अधिक होता है।" }],
    },
  },
  "mock-mistake-analyzer": {
    en: {
      title: "How to Use Mock Test Mistake Analyzer",
      steps: [
        "Log each lost-mark question under Silly, Conceptual, Formula, or Time.",
        "Focus on fixing Silly & Formula leaks first for rapid score gains.",
      ],
      faqs: [{ question: "Is my error log saved?", answer: "Yes, saved locally in your browser's localStorage." }],
    },
    gu: {
      title: "મોક ટેસ્ટ મિસ્ટેક એનાલાઇઝર કેવી રીતે વાપરવું",
      steps: ["દરેક ખોટા પ્રશ્નને Silly, Conceptual કે Formula માં નોંધો."],
      faqs: [{ question: "શું ડેટા સેવ રહેશે?", answer: "હા, તમારા બ્રાઉઝરમાં ઓફલાઇન સેવ રહેશે." }],
    },
    hi: {
      title: "मॉक टेस्ट मिस्टेक एनालाइजर का उपयोग कैसे करें",
      steps: ["प्रत्येक गलत प्रश्न को Silly, Conceptual या Formula श्रेणी में दर्ज करें।"],
      faqs: [{ question: "क्या डेटा सेव रहेगा?", answer: "हाँ, ब्राउज़र में स्थानीय रूप से सेव रहेगा।" }],
    },
  },
  "multi-sem-gpa-forecaster": {
    en: {
      title: "How to Forecast Required SGPA",
      steps: [
        "Enter current CGPA, completed credits, remaining credits, and target CGPA.",
        "Check whether your target is feasible and what average SGPA is needed.",
      ],
      faqs: [{ question: "What if required SGPA > 10?", answer: "Your target CGPA cannot be reached within the remaining credits." }],
    },
    gu: {
      title: "મલ્ટી-સેમ GPA પ્લાનર કેવી રીતે વાપરવું",
      steps: ["હાલનો CGPA, પૂર્ણ ક્રેડિટ, બાકી ક્રેડિટ અને ટાર્ગેટ CGPA દાખલ કરો."],
      faqs: [{ question: "જરૂરી SGPA 10 થી વધુ આવે તો?", answer: "બાકી ક્રેડિટમાં તે ટાર્ગેટ શક્ય નથી." }],
    },
    hi: {
      title: "मल्टी-सेम GPA प्लानर का उपयोग कैसे करें",
      steps: ["वर्तमान CGPA, पूर्ण क्रेडिट, शेष क्रेडिट और लक्ष्य CGPA दर्ज करें।"],
      faqs: [{ question: "यदि आवश्यक SGPA > 10 हो तो?", answer: "शेष क्रेडिट में वह लक्ष्य संभव नहीं है।" }],
    },
  },
  "si-prefix-dimension-checker": {
    en: {
      title: "How to Use SI Prefix & Dimension Checker",
      steps: [
        "Enter a value and choose From/To SI prefixes (Tera to Femto).",
        "Check the Physics SI dimensional formula table below.",
      ],
      faqs: [{ question: "What is 1 Micro in Base units?", answer: "10⁻⁶ (0.000001)." }],
    },
    gu: {
      title: "SI પ્રિફિક્સ અને ડાયમેન્શન ચેકર કેવી રીતે વાપરવું",
      steps: ["કિંમત દાખલ કરી From/To પ્રિફિક્સ પસંદ કરો અને નીચે ડાયમેન્શન ટેબલ જુઓ."],
      faqs: [{ question: "1 માઇક્રો એટલે કેટલા?", answer: "10⁻⁶." }],
    },
    hi: {
      title: "SI प्रीफिक्स और विमा चेकर का उपयोग कैसे करें",
      steps: ["मान दर्ज करें और From/To उपसर्ग चुनें, साथ ही नीचे विमीय सूत्र देखें।"],
      faqs: [{ question: "1 माइक्रो कितना होता है?", answer: "10⁻⁶।" }],
    },
  },
  "dbms-closure-finder": {
    en: {
      title: "How to Compute Attribute Closure X⁺",
      steps: [
        "Enter relation attributes and Functional Dependencies (e.g. AB->C).",
        "Enter target set X to see X⁺ and check if X is a Superkey.",
      ],
      faqs: [{ question: "When is X a Superkey?", answer: "When X⁺ contains every attribute of R." }],
    },
    gu: {
      title: "એટ્રિબ્યુટ ક્લોઝર X⁺ કેવી રીતે ગણવું",
      steps: ["રિલેશન એટ્રિબ્યુટ્સ અને FD (જેમ કે AB->C) દાખલ કરી X⁺ મેળવો."],
      faqs: [{ question: "X સુપરકી ક્યારે કહેવાય?", answer: "જ્યારે X⁺ માં રિલેશનના બધા એટ્રિબ્યુટ્સ આવી જાય." }],
    },
    hi: {
      title: "एट्रिब्यूट क्लोजर X⁺ कैसे निकालें",
      steps: ["रिलेशन एट्रिब्यूट्स और FD (जैसे AB->C) दर्ज करके X⁺ व सुपरकी जांचें।"],
      faqs: [{ question: "X सुपरकी कब होता है?", answer: "जब X⁺ में R के सभी एट्रिब्यूट्स शामिल हों।" }],
    },
  },
  "cache-mapping-calculator": {
    en: {
      title: "How Cache Address Bits Are Split",
      steps: [
        "Enter Main Memory (MB), Cache Size (KB), Block Size (Bytes), and Associativity.",
        "Read Tag, Index, and Block Offset bit counts.",
      ],
      faqs: [{ question: "What is Offset bit formula?", answer: "log₂(Block Size in Bytes)." }],
    },
    gu: {
      title: "કેશ એડ્રેસ બિટ્સ કેવી રીતે ગણવા",
      steps: ["મેમરી, કેશ સાઇઝ, બ્લોક સાઇઝ અને એસોસિએટિવિટી દાખલ કરી Tag, Index, Offset મેળવો."],
      faqs: [{ question: "ઓફસેટ બિટ્સનું સૂત્ર શું છે?", answer: "log₂(બ્લોક સાઇઝ)." }],
    },
    hi: {
      title: "कैश एड्रेस बिट्स कैसे निकालें",
      steps: ["मेमोरी, कैश साइज, ब्लॉक साइज व एसोसिएटिविटी दर्ज करके Tag, Index, Offset देखें।"],
      faqs: [{ question: "ऑफसेट बिट्स का सूत्र क्या है?", answer: "log₂(ब्लॉक साइज)।" }],
    },
  },
  "crc-frame-calculator": {
    en: {
      title: "How to Generate a CRC Frame",
      steps: [
        "Enter binary Data Bits and Generator Polynomial bits.",
        "The tool performs Modulo-2 XOR division and appends the CRC remainder.",
      ],
      faqs: [{ question: "What operation does Modulo-2 division use?", answer: "Bitwise XOR without carries or borrows." }],
    },
    gu: {
      title: "CRC ફ્રેમ કેવી રીતે બનાવવી",
      steps: ["ડેટા બિટ્સ અને જનરેટર પોલિનોમિયલ બિટ્સ દાખલ કરી CRC રિમેઇન્ડર મેળવો."],
      faqs: [{ question: "મોડ્યુલો-2 ભાગાકારમાં શું વપરાય?", answer: "XOR ઓપરેશન." }],
    },
    hi: {
      title: "CRC फ्रेम कैसे बनाएं",
      steps: ["डेटा बिट्स और जनरेटर पॉलीनोमियल बिट्स दर्ज करके CRC रिमाइंडर देखें।"],
      faqs: [{ question: "मॉड्यूलो-2 विभाजन में क्या उपयोग होता है?", answer: "XOR ऑपरेशन।" }],
    },
  },
  "bigo-tle-estimator": {
    en: {
      title: "How to Estimate TLE from Constraints",
      steps: [
        "Enter the maximum input size N from your coding problem.",
        "Pick a time complexity whose operation count stays well below 10⁸.",
      ],
      faqs: [{ question: "What is the standard 1-second limit?", answer: "Roughly 10⁸ simple operations in C++/Java." }],
    },
    gu: {
      title: "TLE અંદાજ કેવી રીતે લગાવવો",
      steps: ["પ્રોબ્લેમની મહત્તમ N કિંમત દાખલ કરી કઈ Big-O કોમ્પ્લેક્સિટી ચાલશે તે જુઓ."],
      faqs: [{ question: "1 સેકન્ડમાં કેટલા ઓપરેશન્સ થાય?", answer: "લગભગ 10⁸ ઓપરેશન્સ." }],
    },
    hi: {
      title: "TLE का अनुमान कैसे लगाएं",
      steps: ["समस्या की अधिकतम N सीमा दर्ज करें और 10⁸ ops सीमा के भीतर जटिलता चुनें।"],
      faqs: [{ question: "1 सेकंड की मानक सीमा क्या है?", answer: "लगभग 10⁸ सरल ऑपरेशंस।" }],
    },
  },
  "x86-address-calculator": {
    en: {
      title: "How 8086 Calculates Physical Address",
      steps: [
        "Enter 16-bit Segment and Offset registers in Hexadecimal.",
        "Physical Address = (Segment × 16) + Offset.",
      ],
      faqs: [{ question: "How wide is the 8086 address bus?", answer: "20 bits (1 MB address space)." }],
    },
    gu: {
      title: "8086 ફિઝિકલ એડ્રેસ કેવી રીતે ગણે છે",
      steps: ["16-બિટ Segment અને Offset હેક્સમાં દાખલ કરી 20-બિટ એડ્રેસ મેળવો."],
      faqs: [{ question: "8086 એડ્રેસ બસ કેટલા બિટની છે?", answer: "20 બિટ (1 MB)." }],
    },
    hi: {
      title: "8086 फिजिकल एड्रेस कैसे निकालता है",
      steps: ["16-बिट Segment और Offset हेक्स में दर्ज करके 20-बिट एड्रेस पाएं।"],
      faqs: [{ question: "8086 एड्रेस बस कितने बिट की होती है?", answer: "20 बिट (1 MB)।" }],
    },
  },
  "rlc-resonance-calculator": {
    en: {
      title: "How to Solve Series RLC Resonance",
      steps: [
        "Enter R (Ω), L (mH), and C (μF).",
        "View Resonant Frequency f₀, Quality Factor Q, and Bandwidth.",
      ],
      faqs: [{ question: "What is Q-Factor?", answer: "Q = (1/R)√(L/C), measuring selectivity." }],
    },
    gu: {
      title: "RLC રેઝોનન્સ કેવી રીતે ગણવું",
      steps: ["R, L અને C ની કિંમત દાખલ કરી f₀, Q-ફેક્ટર અને બેન્ડવિડ્થ મેળવો."],
      faqs: [{ question: "Q-ફેક્ટરનું સૂત્ર શું છે?", answer: "Q = (1/R)√(L/C)." }],
    },
    hi: {
      title: "RLC रेजोनेंस कैसे हल करें",
      steps: ["R, L और C मान दर्ज करके f₀, Q-फैक्टर और बैंडविड्थ निकालें।"],
      faqs: [{ question: "Q-फैक्टर क्या है?", answer: "Q = (1/R)√(L/C)।" }],
    },
  },
  "three-phase-power-calculator": {
    en: {
      title: "How to Compute 3-Phase Power & Star-Delta",
      steps: [
        "Enter Line Voltage, Line Current, and Power Factor cos φ.",
        "Use the Delta-to-Star converter for balanced 3-phase networks.",
      ],
      faqs: [{ question: "What is R_Y from R_Δ?", answer: "R_Y = R_Δ / 3 for balanced impedances." }],
    },
    gu: {
      title: "3-ફેઝ પાવર અને સ્ટાર-ડેલ્ટા કેવી રીતે ગણવું",
      steps: ["લાઇન વોલ્ટેજ, કરંટ અને પાવર ફેક્ટર દાખલ કરી kW, kVA, kVAR મેળવો."],
      faqs: [{ question: "R_Δ પરથી R_Y કેવી રીતે મળે?", answer: "R_Y = R_Δ / 3." }],
    },
    hi: {
      title: "3-फेज पावर व स्टार-डेल्टा कैसे निकालें",
      steps: ["लाइन वोल्टेज, करंट और पावर फैक्टर दर्ज करके kW, kVA, kVAR देखें।"],
      faqs: [{ question: "R_Δ से R_Y कैसे निकलता है?", answer: "R_Y = R_Δ / 3।" }],
    },
  },
  "beam-bending-calculator": {
    en: {
      title: "How to Find Max Shear & Bending Moment",
      steps: [
        "Select Simply Supported or Cantilever beam with Point Load or UDL.",
        "Enter span L and load to read Reactions, V_max, and M_max.",
      ],
      faqs: [{ question: "What is M_max for Cantilever with end load W?", answer: "M_max = W · L at the fixed support." }],
    },
    gu: {
      title: "બીમ બેન્ડિંગ મોમેન્ટ અને શીયર ફોર્સ કેવી રીતે ગણવો",
      steps: ["બીમનો પ્રકાર, લંબાઈ L અને લોડ દાખલ કરી V_max તથા M_max મેળવો."],
      faqs: [{ question: "કેન્ટીલીવર એન્ડ લોડમાં M_max કેટલું?", answer: "M_max = W · L." }],
    },
    hi: {
      title: "बीम शियर व बेंडिंग मोमेंट कैसे निकालें",
      steps: ["बीम प्रकार, लंबाई L और भार दर्ज करके V_max व M_max प्राप्त करें।"],
      faqs: [{ question: "कैंटीलीवर एंड लोड में M_max क्या है?", answer: "M_max = W · L।" }],
    },
  },
  "rydberg-spectrum-calculator": {
    en: {
      title: "How to Use the Rydberg Formula",
      steps: [
        "Enter lower shell n₁, upper shell n₂, and atomic number Z.",
        "Read the spectral series, wavelength (nm), and energy (eV).",
      ],
      faqs: [{ question: "Which series is UV?", answer: "Lyman series (n₁ = 1)." }],
    },
    gu: {
      title: "રાઇડબર્ગ સૂત્ર કેવી રીતે વાપરવું",
      steps: ["n₁, n₂ અને પરમાણુ ક્રમાંક Z દાખલ કરી તરંગલંબાઈ અને ઊર્જા મેળવો."],
      faqs: [{ question: "UV વિસ્તારમાં કઈ શ્રેણી આવે?", answer: "લાઇમન શ્રેણી (n₁ = 1)." }],
    },
    hi: {
      title: "राइडबर्ग सूत्र का उपयोग कैसे करें",
      steps: ["n₁, n₂ और परमाणु क्रमांक Z दर्ज करके तरंगदैर्ध्य व ऊर्जा देखें।"],
      faqs: [{ question: "UV क्षेत्र में कौन सी श्रेणी आती है?", answer: "लाइमन श्रेणी (n₁ = 1)।" }],
    },
  },
  "nernst-equation-calculator": {
    en: {
      title: "How to Use the Nernst Equation Calculator",
      steps: [
        "Enter Standard Potential E°, electron count n, and quotient Q.",
        "View E_cell at 298 K and ΔG in kJ/mol.",
      ],
      faqs: [{ question: "What is 2.303RT/F at 298 K?", answer: "Approximately 0.0591 V." }],
    },
    gu: {
      title: "નેર્ન્સ્ટ સમીકરણ કેવી રીતે વાપરવું",
      steps: ["E°, ઇલેક્ટ્રોન n અને Q દાખલ કરી E_cell અને ΔG મેળવો."],
      faqs: [{ question: "298 K પર 2.303RT/F કેટલા થાય?", answer: "લગભગ 0.0591 V." }],
    },
    hi: {
      title: "नेर्न्स्ट समीकरण कैसे उपयोग करें",
      steps: ["E°, इलेक्ट्रॉन n और Q दर्ज करके E_cell व ΔG निकालें।"],
      faqs: [{ question: "298 K पर 2.303RT/F क्या होता है?", answer: "लगभग 0.0591 V।" }],
    },
  },
  "lens-maker-calculator": {
    en: {
      title: "How to Use Lens Maker's Formula",
      steps: [
        "Enter refractive index n and signed radii R₁, R₂ in cm.",
        "Inspect Focal Length (cm) and Optical Power (Dioptres).",
      ],
      faqs: [{ question: "How is Dioptre Power calculated?", answer: "P = 100 / f(cm)." }],
    },
    gu: {
      title: "લેન્સ મેકર્સ ફોર્મ્યુલા કેવી રીતે વાપરવું",
      steps: ["વક્રીભવનાંક n અને R₁, R₂ (cm) દાખલ કરી ફોકલ લેન્થ અને પાવર મેળવો."],
      faqs: [{ question: "ડાયોપ્ટર પાવરનું સૂત્ર શું છે?", answer: "P = 100 / f(cm)." }],
    },
    hi: {
      title: "लेंस मेकर सूत्र का उपयोग कैसे करें",
      steps: ["अपवर्तनांक n और R₁, R₂ (cm) दर्ज करके फोकस दूरी व क्षमता देखें।"],
      faqs: [{ question: "डायोप्टर क्षमता कैसे निकलती है?", answer: "P = 100 / f(cm)।" }],
    },
  },
  "enzyme-kinetics-calculator": {
    en: {
      title: "How to Calculate Enzyme Velocity",
      steps: [
        "Enter V_max, K_m, and substrate concentration [S].",
        "Inspect velocity v and Lineweaver-Burk x/y intercepts.",
      ],
      faqs: [{ question: "When does v = V_max / 2?", answer: "When [S] = K_m." }],
    },
    gu: {
      title: "એન્ઝાઇમ વેગ કેવી રીતે ગણવો",
      steps: ["V_max, K_m અને [S] દાખલ કરી પ્રક્રિયા વેગ v મેળવો."],
      faqs: [{ question: "v = V_max/2 ક્યારે થાય?", answer: "જ્યારે [S] = K_m હોય." }],
    },
    hi: {
      title: "एंजाइम वेग कैसे निकालें",
      steps: ["V_max, K_m और [S] दर्ज करके वेग v और इंटरसेप्ट देखें।"],
      faqs: [{ question: "v = V_max/2 कब होता है?", answer: "जब [S] = K_m हो।" }],
    },
  },
  "eigenvalue-matrix-calculator": {
    en: {
      title: "How to Find 2×2 Eigenvalues",
      steps: [
        "Enter the four matrix entries a, b, c, d.",
        "Read Trace, Determinant, Characteristic Equation, and Eigenvalues.",
      ],
      faqs: [{ question: "Can eigenvalues be complex?", answer: "Yes, when Trace² − 4·Det < 0." }],
    },
    gu: {
      title: "2×2 મેટ્રિક્સની આઇગનવેલ્યુ કેવી રીતે શોધવી",
      steps: ["મેટ્રિક્સના 4 અંકો દાખલ કરી ટ્રેસ, ડિટર્મિનન્ટ અને λ₁, λ₂ મેળવો."],
      faqs: [{ question: "શું આઇગનવેલ્યુ કોમ્પ્લેક્સ હોઈ શકે?", answer: "હા, જ્યારે Trace² − 4·Det < 0 હોય." }],
    },
    hi: {
      title: "2×2 आव्यूह के आइगेनमान कैसे निकालें",
      steps: ["आव्यूह के चारों मान दर्ज करें और ट्रेस, सारणिक व λ₁, λ₂ देखें।"],
      faqs: [{ question: "क्या आइगेनमान सम्मिश्र हो सकते हैं?", answer: "हाँ, जब Trace² − 4·Det < 0 हो।" }],
    },
  },
  "de-moivre-roots-calculator": {
    en: {
      title: "How to Use De Moivre's Theorem",
      steps: [
        "Enter Real part a, Imaginary part b, and order n.",
        "View Polar Form, zⁿ, and all n-th roots.",
      ],
      faqs: [{ question: "How are n-th roots spaced?", answer: "Uniformly by 360° / n around the origin." }],
    },
    gu: {
      title: "ડી મોઇવર પ્રમેય કેવી રીતે વાપરવો",
      steps: ["a, b અને n દાખલ કરી પોલર ફોર્મ, zⁿ અને n-th મૂળ મેળવો."],
      faqs: [{ question: "બધા n-th મૂળ વચ્ચે કેટલો ખૂણો હોય?", answer: "360° / n." }],
    },
    hi: {
      title: "डी मॉइवर प्रमेय कैसे उपयोग करें",
      steps: ["a, b और n दर्ज करके ध्रुवीय रूप, zⁿ और सभी n-वें मूल देखें।"],
      faqs: [{ question: "n-वें मूलों के बीच कोण कितना होता है?", answer: "360° / n।" }],
    },
  },
  "taylor-series-calculator": {
    en: {
      title: "How to Check Maclaurin Truncation Error",
      steps: [
        "Choose e^x, sin(x), cos(x), or ln(1+x), enter x, and set terms N.",
        "Compare the polynomial approximation against the exact value.",
      ],
      faqs: [{ question: "Where is Maclaurin series most accurate?", answer: "Near x = 0." }],
    },
    gu: {
      title: "મેક્લોરિન સિરીઝ એરર કેવી રીતે તપાસવી",
      steps: ["ફંક્શન, x અને ટર્મ્સ N પસંદ કરી અંદાજિત અને સાચી કિંમત સરખાવો."],
      faqs: [{ question: "મેક્લોરિન સિરીઝ ક્યાં સૌથી સચોટ હોય?", answer: "x = 0 ની નજીક." }],
    },
    hi: {
      title: "मैकलॉरिन श्रेणी त्रुटि कैसे जांचें",
      steps: ["फलन, x और पदों की संख्या N चुनकर सन्निकटन व सटीक मान तुलना करें।"],
      faqs: [{ question: "मैकलॉरिन श्रेणी कहाँ सबसे सटीक होती है?", answer: "x = 0 के पास।" }],
    },
  },
  "annuity-pv-fv-calculator": {
    en: {
      title: "How to Compute Annuity PV & FV",
      steps: [
        "Enter periodic payment PMT, rate per period %, and periods n.",
        "Compare Ordinary Annuity vs Annuity Due PV and FV.",
      ],
      faqs: [{ question: "How do Ordinary and Due differ?", answer: "Annuity Due payments occur at the start of each period." }],
    },
    gu: {
      title: "એન્યુઇટી PV અને FV કેવી રીતે ગણવું",
      steps: ["PMT, વ્યાજ દર % અને સમયગાળો n દાખલ કરી PV અને FV મેળવો."],
      faqs: [{ question: "ઓર્ડિનરી અને ડ્યુ વચ્ચે શું ફેર?", answer: "એન્યુઇટી ડ્યુમાં ચુકવણી સમયગાળાની શરૂઆતમાં થાય છે." }],
    },
    hi: {
      title: "एन्युइटी PV और FV कैसे निकालें",
      steps: ["PMT, ब्याज दर % और अवधि n दर्ज करके दोनों प्रकार के PV व FV देखें।"],
      faqs: [{ question: "ऑर्डिनरी और ड्यू में क्या अंतर है?", answer: "एन्युइटी ड्यू में भुगतान अवधि के आरंभ में होता है।" }],
    },
  },
  "cost-sheet-builder": {
    en: {
      title: "How to Build a Cost Sheet",
      steps: [
        "Enter Direct Materials, Direct Labor, and Factory/Admin/Selling Overheads.",
        "Inspect Prime Cost, Works Cost, Cost of Production, and Selling Price.",
      ],
      faqs: [{ question: "What equals Works Cost?", answer: "Prime Cost + Factory Overheads." }],
    },
    gu: {
      title: "કોસ્ટ શીટ કેવી રીતે બનાવવી",
      steps: ["ડાયરેક્ટ મટીરિયલ, લેબર અને ઓવરહેડ્સ દાખલ કરી પ્રાઇમ/વર્ક્સ કોસ્ટ મેળવો."],
      faqs: [{ question: "વર્ક્સ કોસ્ટ એટલે શું?", answer: "પ્રાઇમ કોસ્ટ + ફેક્ટરી ઓવરહેડ્સ." }],
    },
    hi: {
      title: "कॉस्ट शीट कैसे बनाएं",
      steps: ["प्रत्यक्ष सामग्री, श्रम और उपरिव्यय दर्ज करके प्राइम व वर्क्स कॉस्ट देखें।"],
      faqs: [{ question: "वर्क्स कॉस्ट क्या होती है?", answer: "प्राइम कॉस्ट + फैक्ट्री उपरिव्यय।" }],
    },
  },
  "market-surplus-calculator": {
    en: {
      title: "How to Compute Consumer & Producer Surplus",
      steps: [
        "Enter linear Demand (P = a − bQ) and Supply (P = c + dQ) constants.",
        "Read Equilibrium (P*, Q*), Consumer Surplus, and Producer Surplus.",
      ],
      faqs: [{ question: "What is Consumer Surplus?", answer: "Area between the Demand curve and Equilibrium price P*." }],
    },
    gu: {
      title: "કન્ઝ્યુમર અને પ્રોડ્યુસર સરપ્લસ કેવી રીતે ગણવો",
      steps: ["ડિમાન્ડ અને સપ્લાય સમીકરણના અચળાંકો દાખલ કરી સંતુલન અને સરપ્લસ મેળવો."],
      faqs: [{ question: "કન્ઝ્યુમર સરપ્લસ એટલે શું?", answer: "ડિમાન્ડ કર્વ અને સંતુલન કિંમત P* વચ્ચેનો વિસ્તાર." }],
    },
    hi: {
      title: "उपभोक्ता व उत्पादक अधिशेष कैसे निकालें",
      steps: ["मांग व आपूर्ति समीकरणों के मान दर्ज करके संतुलन व अधिशेष देखें।"],
      faqs: [{ question: "उपभोक्ता अधिशेष क्या है?", answer: "मांग वक्र और संतुलन मूल्य P* के बीच का क्षेत्रफल।" }],
    },
  },
  "weekly-study-goal-tracker": {
    en: {
      title: "How to Use Weekly Study Goal Tracker",
      steps: [
        "Add subjects with target weekly hours and tap +1h as you finish sessions.",
        "Progress saves locally in your browser.",
      ],
      faqs: [{ question: "Is my study log saved?", answer: "Yes, in browser localStorage." }],
    },
    gu: {
      title: "વીકલી સ્ટડી ગોલ ટ્રેકર કેવી રીતે વાપરવું",
      steps: ["વિષય અને ટાર્ગેટ કલાકો ઉમેરી સેશન પૂર્ણ થયે +1h દબાવો."],
      faqs: [{ question: "શું ડેટા સેવ રહેશે?", answer: "હા, બ્રાઉઝરમાં ઓફલાઇન સેવ રહેશે." }],
    },
    hi: {
      title: "साप्ताहिक अध्ययन लक्ष्य ट्रैकर कैसे उपयोग करें",
      steps: ["विषय व लक्ष्य घंटे जोड़ें और पढ़ाई पूरी होने पर +1h दबाएं।"],
      faqs: [{ question: "क्या डेटा सेव रहेगा?", answer: "हाँ, ब्राउज़र में स्थानीय रूप से सेव रहेगा।" }],
    },
  },
  "attempt-accuracy-simulator": {
    en: {
      title: "How to Simulate Exam Score Scenarios",
      steps: [
        "Enter total questions and +/− marking scheme.",
        "Adjust Attempt % and Accuracy % to inspect net score.",
      ],
      faqs: [{ question: "How is net score computed?", answer: "(Correct × Plus) − (Wrong × Penalty)." }],
    },
    gu: {
      title: "એટેમ્પ્ટ vs એક્યુરસી સિમ્યુલેટર કેવી રીતે વાપરવું",
      steps: ["કુલ પ્રશ્નો અને માર્કિંગ સ્કીમ દાખલ કરી એટેમ્પ્ટ % અને એક્યુરસી % સેટ કરો."],
      faqs: [{ question: "નેટ સ્કોર કેવી રીતે ગણાય?", answer: "(સાચા × પ્લસ) − (ખોટા × માઇનસ)." }],
    },
    hi: {
      title: "अटेम्प्ट बनाम एक्यूरेसी सिम्युलेटर कैसे उपयोग करें",
      steps: ["कुल प्रश्न और अंकन योजना दर्ज करके अटेम्प्ट % व एक्यूरेसी % बदलें।"],
      faqs: [{ question: "शुद्ध स्कोर कैसे निकलता है?", answer: "(सही × प्लस) − (गलत × माइनस)।" }],
    },
  },
  "confusion-matrix-calculator": {
    en: {
      title: "How Confusion Matrix Metrics Work",
      steps: ["Enter TP, FP, FN, and TN counts.", "Inspect Accuracy, Precision, Recall, and F1-Score."],
      faqs: [{ question: "What is F1-Score?", answer: "Harmonic mean of Precision and Recall: 2PR / (P + R)." }],
    },
    gu: {
      title: "કન્ફ્યુઝન મેટ્રિક્સ કેવી રીતે ગણવું",
      steps: ["TP, FP, FN, TN દાખલ કરી Precision, Recall અને F1-Score જુઓ."],
      faqs: [{ question: "F1-Score એટલે શું?", answer: "Precision અને Recall નો હાર્મોનિક મીન." }],
    },
    hi: {
      title: "कन्फ्यूजन मैट्रिक्स कैसे निकालें",
      steps: ["TP, FP, FN, TN दर्ज करके Precision, Recall और F1-Score देखें।"],
      faqs: [{ question: "F1-Score क्या है?", answer: "Precision और Recall का हरात्मक माध्य।" }],
    },
  },
  "shannon-entropy-calculator": {
    en: {
      title: "How to Calculate Shannon Entropy",
      steps: ["Enter symbol probabilities or counts.", "Read H(X) in bits/symbol and source efficiency %."],
      faqs: [{ question: "What unit is H(X) in?", answer: "Bits per symbol (when using log base 2)." }],
    },
    gu: {
      title: "શેનોન એન્ટ્રોપી કેવી રીતે ગણવી",
      steps: ["સંભાવનાઓ દાખલ કરી H(X) bits/symbol માં મેળવો."],
      faqs: [{ question: "H(X) નો એકમ શું છે?", answer: "Bits per symbol." }],
    },
    hi: {
      title: "शैनन एन्ट्रॉपी कैसे निकालें",
      steps: ["प्रायिकताएं दर्ज करके bits/symbol में H(X) देखें।"],
      faqs: [{ question: "H(X) की इकाई क्या है?", answer: "Bits per symbol।" }],
    },
  },
  "ipv4-class-checker": {
    en: {
      title: "How to Inspect IPv4 Class & Scope",
      steps: ["Enter a dotted IPv4 address.", "View its class (A–E), RFC 1918 scope, and 32-bit binary form."],
      faqs: [{ question: "What is Class C range?", answer: "First octet 192 to 223." }],
    },
    gu: {
      title: "IPv4 ક્લાસ કેવી રીતે ચેક કરવો",
      steps: ["IPv4 એડ્રેસ દાખલ કરી ક્લાસ, પ્રાઇવેટ/પબ્લિક અને બાયનરી જુઓ."],
      faqs: [{ question: "Class C ની રેન્જ શું છે?", answer: "192 થી 223." }],
    },
    hi: {
      title: "IPv4 क्लास कैसे जांचें",
      steps: ["IPv4 पता दर्ज करके क्लास, स्कोप और बाइनरी रूप देखें।"],
      faqs: [{ question: "Class C की सीमा क्या है?", answer: "192 से 223।" }],
    },
  },
  "postfix-stack-evaluator": {
    en: {
      title: "How to Evaluate Postfix Expressions",
      steps: ["Enter space-separated numbers and operators.", "Follow the stack trace table from left to right."],
      faqs: [{ question: "What is another name for Postfix?", answer: "Reverse Polish Notation (RPN)." }],
    },
    gu: {
      title: "પોસ્ટફિક્સ એક્સપ્રેશન કેવી રીતે ઉકેલવું",
      steps: ["સ્પેસ-સેપરેટેડ અંકો અને ઓપરેટર્સ દાખલ કરી સ્ટેક ટ્રેસ જુઓ."],
      faqs: [{ question: "પોસ્ટફિક્સનું બીજું નામ શું?", answer: "Reverse Polish Notation (RPN)." }],
    },
    hi: {
      title: "पोस्टफिक्स व्यंजक कैसे हल करें",
      steps: ["स्पेस से अलग संख्याएं व ऑपरेटर दर्ज कर स्टैक ट्रेस देखें।"],
      faqs: [{ question: "पोस्टफिक्स का दूसरा नाम क्या है?", answer: "रिवर्स पोलिश नोटेशन (RPN)।" }],
    },
  },
  "control-system-damping": {
    en: {
      title: "How to Compute 2nd-Order Step Metrics",
      steps: ["Enter damping ratio ζ and natural frequency ωₙ.", "Inspect % Overshoot, Peak Time, and 2% Settling Time."],
      faqs: [{ question: "What is 2% settling time?", answer: "T_s ≈ 4 / (ζωₙ)." }],
    },
    gu: {
      title: "2nd-ઓર્ડર કંટ્રોલ સિસ્ટમ કેવી રીતે ગણવી",
      steps: ["ζ અને ωₙ દાખલ કરી % ઓવરશૂટ અને સેટલિંગ ટાઇમ મેળવો."],
      faqs: [{ question: "2% સેટલિંગ ટાઇમનું સૂત્ર?", answer: "T_s ≈ 4 / (ζωₙ)." }],
    },
    hi: {
      title: "2nd-ऑर्डर कंट्रोल सिस्टम कैसे हल करें",
      steps: ["ζ और ωₙ दर्ज करके % ओवरशूट व सेटलिंग टाइम देखें।"],
      faqs: [{ question: "2% सेटलिंग टाइम का सूत्र?", answer: "T_s ≈ 4 / (ζωₙ)।" }],
    },
  },
  "concrete-mix-estimator": {
    en: {
      title: "How to Estimate Concrete Quantities",
      steps: ["Select M15, M20, or M25 mix and enter wet volume in m³.", "Read 50 kg cement bags, sand, and coarse aggregate volumes."],
      faqs: [{ question: "Why multiply wet volume by 1.54?", answer: "To account for voids and shrinkage in dry materials." }],
    },
    gu: {
      title: "કોંક્રિટ મિક્સ જથ્થો કેવી રીતે ગણવો",
      steps: ["M15/M20/M25 પસંદ કરી વેટ વોલ્યુમ (m³) દાખલ કરો."],
      faqs: [{ question: "1.54 વડે કેમ ગુણાય છે?", answer: "ડ્રાય મટીરિયલમાં રહેલા ખાલી અવકાશ (voids) માટે." }],
    },
    hi: {
      title: "कंक्रीट मात्रा का अनुमान कैसे लगाएं",
      steps: ["M15/M20/M25 चुनें और गीला आयतन (m³) दर्ज करें।"],
      faqs: [{ question: "1.54 से गुणा क्यों करते हैं?", answer: "सूखी सामग्री के रिक्त स्थान की पूर्ति के लिए।" }],
    },
  },
  "dew-point-calculator": {
    en: {
      title: "How to Find Dew Point & Vapor Pressure",
      steps: ["Enter Dry-Bulb Temperature (°C) and Relative Humidity (%).", "Read Dew Point °C and Saturation/Actual Vapor Pressure."],
      faqs: [{ question: "What formula is used?", answer: "The Magnus-Tetens approximation." }],
    },
    gu: {
      title: "ડ્યુ પોઇન્ટ કેવી રીતે ગણવો",
      steps: ["તાપમાન (°C) અને ભેજ (%) દાખલ કરી ડ્યુ પોઇન્ટ મેળવો."],
      faqs: [{ question: "કયું સૂત્ર વપરાય છે?", answer: "મેગ્નસ-ટેટેન્સ સૂત્ર." }],
    },
    hi: {
      title: "ओसांक (Dew Point) कैसे निकालें",
      steps: ["तापमान (°C) और सापेक्ष आर्द्रता (%) दर्ज करें।"],
      faqs: [{ question: "कौन सा सूत्र उपयोग होता है?", answer: "मैग्नस-टेटेंस सूत्र।" }],
    },
  },
  "pump-power-calculator": {
    en: {
      title: "How to Calculate Pump Power",
      steps: ["Enter flow rate Q (L/s), head H (m), efficiency %, and density.", "Read Hydraulic Power and required Shaft Power (kW and HP)."],
      faqs: [{ question: "What is 1 HP in kW?", answer: "0.7457 kW." }],
    },
    gu: {
      title: "પંપ પાવર કેવી રીતે ગણવો",
      steps: ["ફ્લો Q (L/s), હેડ H (m) અને કાર્યક્ષમતા % દાખલ કરો."],
      faqs: [{ question: "1 HP બરાબર કેટલા kW?", answer: "0.7457 kW." }],
    },
    hi: {
      title: "पंप पावर कैसे निकालें",
      steps: ["प्रवाह दर Q (L/s), हेड H (m) और दक्षता % दर्ज करें।"],
      faqs: [{ question: "1 HP कितने kW होता है?", answer: "0.7457 kW।" }],
    },
  },
  "molarity-molality-converter": {
    en: {
      title: "How to Convert % w/w to M, m & N",
      steps: ["Enter Mass %, Density (g/mL), Molar Mass, and n-factor.", "Inspect Molarity, Normality, and Molality."],
      faqs: [{ question: "How does Normality relate to Molarity?", answer: "Normality = Molarity × n-factor." }],
    },
    gu: {
      title: "M, m અને N કેવી રીતે ગણવા",
      steps: ["માસ %, ઘનતા, મોલર માસ અને n-ફેક્ટર દાખલ કરો."],
      faqs: [{ question: "નોર્માલિટી અને મોલારિટીનો સંબંધ?", answer: "N = M × n-ફેક્ટર." }],
    },
    hi: {
      title: "M, m और N कैसे निकालें",
      steps: ["द्रव्यमान %, घनत्व, मोलर द्रव्यमान व n-कारक दर्ज करें।"],
      faqs: [{ question: "नॉर्मलता व मोलरता में संबंध?", answer: "N = M × n-कारक।" }],
    },
  },
  "vant-hoff-osmotic-calculator": {
    en: {
      title: "How to Compute Van 't Hoff Factor & π",
      steps: ["Enter ions per formula n, dissociation α, Molarity M, and Temp T (K).", "View i and Osmotic Pressure in atm and kPa."],
      faqs: [{ question: "What is i for 100% dissociated CaCl₂?", answer: "i = 3." }],
    },
    gu: {
      title: "વાન ટ હોફ અવયવ i અને π કેવી રીતે ગણવું",
      steps: ["આયનો n, વિયોજન α, મોલારિટી M અને તાપમાન T (K) દાખલ કરો."],
      faqs: [{ question: "100% વિયોજિત CaCl₂ માટે i કેટલો?", answer: "i = 3." }],
    },
    hi: {
      title: "वान्ट हॉफ गुणांक i व π कैसे निकालें",
      steps: ["आयनों n, वियोजन α, मोलरता M और ताप T (K) दर्ज करें।"],
      faqs: [{ question: "पूर्ण वियोजित CaCl₂ के लिए i?", answer: "i = 3।" }],
    },
  },
  "braggs-law-calculator": {
    en: {
      title: "How to Solve Bragg's Law",
      steps: ["Enter lattice spacing d (Å), wavelength λ (Å), and order n.", "Read Bragg angle θ, 2θ, and max order."],
      faqs: [{ question: "What is Bragg's equation?", answer: "2d sinθ = nλ." }],
    },
    gu: {
      title: "બ્રેગનો નિયમ કેવી રીતે વાપરવો",
      steps: ["d (Å), λ (Å) અને ક્રમ n દાખલ કરી ખૂણો θ મેળવો."],
      faqs: [{ question: "બ્રેગનું સમીકરણ શું છે?", answer: "2d sinθ = nλ." }],
    },
    hi: {
      title: "ब्रैग का नियम कैसे उपयोग करें",
      steps: ["d (Å), λ (Å) और क्रम n दर्ज करके कोण θ देखें।"],
      faqs: [{ question: "ब्रैग का समीकरण क्या है?", answer: "2d sinθ = nλ।" }],
    },
  },
  "student-bmr-protein-calculator": {
    en: {
      title: "How to Estimate Student BMR & Protein",
      steps: ["Enter weight, height, age, gender, and activity.", "Read BMI, BMR, TDEE calories, and daily protein range."],
      faqs: [{ question: "Which equation computes BMR?", answer: "Mifflin-St Jeor equation." }],
    },
    gu: {
      title: "BMR, કેલરી અને પ્રોટીન કેવી રીતે ગણવું",
      steps: ["વજન, ઊંચાઈ, ઉંમર અને એક્ટિવિટી પસંદ કરી દૈનિક કેલરી અને પ્રોટીન જુઓ."],
      faqs: [{ question: "BMR માટે કયું સૂત્ર વપરાય છે?", answer: "મિફ્લિન-સેન્ટ જ્યોર સૂત્ર." }],
    },
    hi: {
      title: "BMR, कैलोरी व प्रोटीन कैसे निकालें",
      steps: ["वजन, ऊंचाई, आयु व गतिविधि स्तर चुनकर दैनिक लक्ष्य देखें।"],
      faqs: [{ question: "BMR के लिए कौन सा सूत्र है?", answer: "मिफ्लिन-सेंट ज्योर सूत्र।" }],
    },
  },
  "matrix-3x3-determinant": {
    en: {
      title: "How to Compute a 3×3 Determinant",
      steps: ["Enter all 9 elements of the 3×3 matrix.", "Check Determinant |A|, Trace, and Invertibility."],
      faqs: [{ question: "When is a matrix Singular?", answer: "When its determinant equals 0." }],
    },
    gu: {
      title: "3×3 નિશ્ચાયક કેવી રીતે ગણવો",
      steps: ["3×3 મેટ્રિક્સના 9 અંકો દાખલ કરી |A| અને ટ્રેસ જુઓ."],
      faqs: [{ question: "મેટ્રિક્સ સિંગ્યુલર ક્યારે કહેવાય?", answer: "જ્યારે નિશ્ચાયક |A| = 0 હોય." }],
    },
    hi: {
      title: "3×3 सारणिक कैसे निकालें",
      steps: ["3×3 आव्यूह के सभी 9 मान दर्ज करके |A| व ट्रेस देखें।"],
      faqs: [{ question: "आव्यूह सिंगुलर कब होता है?", answer: "जब सारणिक 0 हो।" }],
    },
  },
  "vector-cross-area-calculator": {
    en: {
      title: "How to Compute Vector Cross Product",
      steps: ["Enter (x, y, z) components of vectors a and b.", "Inspect a × b, Parallelogram/Triangle Area, and Dot Product."],
      faqs: [{ question: "What is Triangle Area?", answer: "Half the magnitude of the cross product: ½|a × b|." }],
    },
    gu: {
      title: "વેક્ટર ક્રોસ પ્રોડક્ટ કેવી રીતે ગણવું",
      steps: ["સદિશ a અને b ના ઘટકો દાખલ કરી a × b અને ત્રિકોણનું ક્ષેત્રફળ મેળવો."],
      faqs: [{ question: "ત્રિકોણનું ક્ષેત્રફળ શું થાય?", answer: "½|a × b|." }],
    },
    hi: {
      title: "सदिश क्रॉस गुणन कैसे निकालें",
      steps: ["सदिश a और b के घटक दर्ज करके a × b व क्षेत्रफल देखें।"],
      faqs: [{ question: "त्रिभुज का क्षेत्रफल क्या होता है?", answer: "½|a × b|।" }],
    },
  },
  "partial-fractions-calculator": {
    en: {
      title: "How to Split Partial Fractions",
      steps: ["Enter numerator (px + q) and distinct roots a, b.", "Read coefficients A and B instantly."],
      faqs: [{ question: "Why must a ≠ b?", answer: "Repeated roots require a B/(x − a)² term instead." }],
    },
    gu: {
      title: "પાર્શિયલ ફ્રેક્શન્સ કેવી રીતે ગણવા",
      steps: ["p, q અને અલગ-અલગ મૂળ a, b દાખલ કરી A અને B મેળવો."],
      faqs: [{ question: "a ≠ b કેમ જરૂરી છે?", answer: "સમાન મૂળ માટે B/(x−a)² પદ આવે છે." }],
    },
    hi: {
      title: "आंशिक भिन्न कैसे हल करें",
      steps: ["p, q और भिन्न मूल a, b दर्ज करके A व B पाएं।"],
      faqs: [{ question: "a ≠ b क्यों आवश्यक है?", answer: "समान मूल के लिए B/(x−a)² पद आता है।" }],
    },
  },
  "payback-arr-calculator": {
    en: {
      title: "How to Calculate Payback Period & ARR",
      steps: ["Enter Initial Investment and comma-separated annual cash inflows.", "View fractional Payback Period and ARR %."],
      faqs: [{ question: "How is ARR computed?", answer: "(Average Annual Profit / Initial Investment) × 100." }],
    },
    gu: {
      title: "પેબેક પીરિયડ અને ARR કેવી રીતે ગણવું",
      steps: ["શરૂઆતનું રોકાણ અને વાર્ષિક કેશ ઇનફ્લો દાખલ કરો."],
      faqs: [{ question: "ARR કેવી રીતે ગણાય?", answer: "(સરેરાશ વાર્ષિક નફો / મૂળ રોકાણ) × 100." }],
    },
    hi: {
      title: "पेबैक पीरियड व ARR कैसे निकालें",
      steps: ["प्रारंभिक निवेश और वार्षिक नकदी प्रवाह दर्ज करें।"],
      faqs: [{ question: "ARR कैसे निकलता है?", answer: "(औसत वार्षिक लाभ / प्रारंभिक निवेश) × 100।" }],
    },
  },
  "markup-margin-discount-calc": {
    en: {
      title: "How to Compare Markup, Margin & Discounts",
      steps: ["Enter List Price and two successive discounts for Net Price.", "Enter Cost & Selling Price to compare Markup % vs Margin %."],
      faqs: [{ question: "Which is always larger for profitable sales: Markup or Margin?", answer: "Markup % (since Cost < Selling Price)." }],
    },
    gu: {
      title: "માર્કઅપ, માર્જિન અને ડિસ્કાઉન્ટ કેવી રીતે ગણવું",
      steps: ["લિસ્ટ પ્રાઇસ અને સતત ડિસ્કાઉન્ટ દાખલ કરી નેટ પ્રાઇસ મેળવો."],
      faqs: [{ question: "નફાકારક વેચાણમાં કયું વધારે હોય?", answer: "માર્કઅપ % હંમેશા માર્જિન % કરતાં વધુ હોય છે." }],
    },
    hi: {
      title: "मार्कअप, मार्जिन व छूट कैसे निकालें",
      steps: ["सूची मूल्य व क्रमिक छूट दर्ज कर शुद्ध मूल्य देखें।"],
      faqs: [{ question: "लाभ में कौन हमेशा अधिक होता है?", answer: "मार्कअप % (क्योंकि क्रय मूल्य < विक्रय मूल्य)।" }],
    },
  },
  "step-up-sip-calculator": {
    en: {
      title: "How Step-Up SIP Works",
      steps: ["Enter starting SIP, annual step-up %, expected CAGR %, and duration.", "Inspect Total Invested vs Projected Final Corpus."],
      faqs: [{ question: "When does the step-up apply?", answer: "Once every 12 months." }],
    },
    gu: {
      title: "સ્ટેપ-અપ SIP કેવી રીતે કામ કરે છે",
      steps: ["માસિક SIP, વાર્ષિક વધારો % અને વ્યાજ દર દાખલ કરી કુલ કોર્પસ જુઓ."],
      faqs: [{ question: "વધારો ક્યારે લાગુ પડે?", answer: "દર 12 મહિને એકવાર." }],
    },
    hi: {
      title: "स्टेप-अप SIP कैसे काम करता है",
      steps: ["मासिक SIP, वार्षिक वृद्धि % और अवधि दर्ज कर कुल कोष देखें।"],
      faqs: [{ question: "वृद्धि कब लागू होती है?", answer: "हर 12 महीने में एक बार।" }],
    },
  },
  "playback-speed-calculator": {
    en: {
      title: "How to Calculate Lecture Speed Savings",
      steps: ["Enter total video hours and minutes.", "Compare finish time and time saved from 1.25× to 2×."],
      faqs: [{ question: "How much time does 2× save?", answer: "Exactly 50% of the original duration." }],
    },
    gu: {
      title: "પ્લેબેક સ્પીડ સમય કેવી રીતે ગણવો",
      steps: ["વિડિયોના કલાક અને મિનિટ દાખલ કરી 1.25× થી 2× સ્પીડનો સમય જુઓ."],
      faqs: [{ question: "2× સ્પીડથી કેટલો સમય બચે?", answer: "બરાબર 50% સમય." }],
    },
    hi: {
      title: "प्लेबैक स्पीड समय कैसे निकालें",
      steps: ["वीडियो के घंटे और मिनट दर्ज कर 1.25× से 2× गति पर समय देखें।"],
      faqs: [{ question: "2× गति से कितना समय बचता है?", answer: "ठीक 50% समय।" }],
    },
  },
  "assignment-deadline-tracker": {
    en: {
      title: "How to Track Submission Deadlines",
      steps: ["Add subject, task title, and due date.", "Tasks auto-sort by urgency and save offline in your browser."],
      faqs: [{ question: "Will deadlines stay after closing the browser?", answer: "Yes, stored locally in localStorage." }],
    },
    gu: {
      title: "અસાઇનમેન્ટ ડેડલાઇન કેવી રીતે ટ્રેક કરવી",
      steps: ["વિષય, ટાસ્ક અને તારીખ ઉમેરી કાઉન્ટડાઉન જુઓ."],
      faqs: [{ question: "બ્રાઉઝર બંધ કરવાથી ડેટા રહેશે?", answer: "હા, ઓફલાઇન સેવ રહેશે." }],
    },
    hi: {
      title: "असाइनमेंट डेडलाइन कैसे ट्रैक करें",
      steps: ["विषय, कार्य और अंतिम तिथि जोड़ें; यह ऑफलाइन सहेजा जाएगा।"],
      faqs: [{ question: "क्या ब्राउज़र बंद करने पर डेटा रहेगा?", answer: "हाँ, localStorage में सुरक्षित रहेगा।" }],
    },
  },
  "sql-join-visualizer": {
    en: {
      title: "How SQL JOIN Types Differ",
      steps: ["Select INNER, LEFT, RIGHT, or FULL JOIN.", "Inspect matched rows, NULL padding, and generated SQL."],
      faqs: [{ question: "What does LEFT JOIN keep?", answer: "All rows from the left table, even if no right-table match exists." }],
    },
    gu: {
      title: "SQL JOIN કેવી રીતે કામ કરે છે",
      steps: ["INNER, LEFT, RIGHT કે FULL JOIN પસંદ કરી લાઇવ ટેબલ રિઝલ્ટ જુઓ."],
      faqs: [{ question: "LEFT JOIN માં શું રહે?", answer: "ડાબા ટેબલની બધી જ રો (rows)." }],
    },
    hi: {
      title: "SQL JOIN कैसे काम करता है",
      steps: ["INNER, LEFT, RIGHT या FULL JOIN चुनकर लाइव परिणाम देखें।"],
      faqs: [{ question: "LEFT JOIN क्या रखता है?", answer: "बाईं तालिका की सभी पंक्तियाँ।" }],
    },
  },
  "jwt-decoder-checker": {
    en: {
      title: "How to Decode JWT Safely Offline",
      steps: ["Paste a 3-part JWT token.", "Header and Payload JSON decode locally in your browser."],
      faqs: [{ question: "Is my token sent to any server?", answer: "Never — decoding happens 100% in browser memory." }],
    },
    gu: {
      title: "JWT ઓફલાઇન કેવી રીતે ડિકોડ કરવો",
      steps: ["JWT ટોકન પેસ્ટ કરી Header, Payload અને Expiry તપાસો."],
      faqs: [{ question: "શું ટોકન કોઈ સર્વર પર જાય છે?", answer: "ના, બધું બ્રાઉઝરમાં જ થાય છે." }],
    },
    hi: {
      title: "JWT ऑफलाइन कैसे डिकोड करें",
      steps: ["JWT टोकन पेस्ट करें और Header, Payload व समय सीमा देखें।"],
      faqs: [{ question: "क्या टोकन किसी सर्वर पर जाता है?", answer: "नहीं, सब कुछ ब्राउज़र में ही होता है।" }],
    },
  },
  "hamming-code-calculator": {
    en: {
      title: "How Hamming (7,4) Corrects Errors",
      steps: ["Enter 4 data bits to generate a 7-bit codeword.", "Enter a 7-bit received word to locate any single-bit flip."],
      faqs: [{ question: "What does syndrome 000 mean?", answer: "No single-bit error detected." }],
    },
    gu: {
      title: "હેમિંગ (7,4) કોડ કેવી રીતે એરર સુધારે છે",
      steps: ["4 ડેટા બિટ્સ પરથી 7-બિટ કોડ બનાવો અથવા 7-બિટ વર્ડમાં એરર શોધો."],
      faqs: [{ question: "સિન્ડ્રોમ 000 નો અર્થ શું?", answer: "કોઈ એરર નથી." }],
    },
    hi: {
      title: "हैमिंग (7,4) त्रुटि कैसे ठीक करता है",
      steps: ["4 डेटा बिट्स से 7-बिट कोड बनाएं या प्राप्त कोड में त्रुटि खोजें।"],
      faqs: [{ question: "सिंड्रोम 000 का अर्थ क्या है?", answer: "कोई त्रुटि नहीं है।" }],
    },
  },
  "uuid-dummy-json-generator": {
    en: {
      title: "How to Generate Mock UUIDs & JSON",
      steps: ["Set record count (1–25) and click Regenerate.", "Copy UUIDs or placeholder JSON into your project."],
      faqs: [{ question: "Which UUID version is generated?", answer: "RFC 4122 UUID v4." }],
    },
    gu: {
      title: "UUID અને ડમી JSON કેવી રીતે બનાવવા",
      steps: ["સંખ્યા પસંદ કરી Regenerate દબાવો અને JSON કોપી કરો."],
      faqs: [{ question: "કયું UUID વર્ઝન બને છે?", answer: "UUID v4." }],
    },
    hi: {
      title: "UUID व डमी JSON कैसे बनाएं",
      steps: ["संख्या चुनें और Regenerate पर क्लिक करके डेटा कॉपी करें।"],
      faqs: [{ question: "कौन सा UUID वर्जन बनता है?", answer: "UUID v4।" }],
    },
  },
  "decibel-cutoff-calculator": {
    en: {
      title: "How to Compute dB Gain & RC Cutoff",
      steps: ["Enter gain ratio for 20·log₁₀ (voltage) and 10·log₁₀ (power).", "Enter R and C for −3 dB cutoff frequency."],
      faqs: [{ question: "What is fc at R=1kΩ, C=0.1μF?", answer: "≈ 1591.55 Hz." }],
    },
    gu: {
      title: "dB ગેઇન અને RC કટઓફ કેવી રીતે ગણવું",
      steps: ["ગેઇન રેશિયો અથવા R અને C દાખલ કરી dB અને f_c મેળવો."],
      faqs: [{ question: "R=1kΩ, C=0.1μF પર f_c કેટલું?", answer: "લગભગ 1591.55 Hz." }],
    },
    hi: {
      title: "dB गेन व RC कटऑफ कैसे निकालें",
      steps: ["गेन अनुपात या R व C दर्ज करके dB और f_c देखें।"],
      faqs: [{ question: "R=1kΩ, C=0.1μF पर f_c क्या होगा?", answer: "लगभग 1591.55 Hz।" }],
    },
  },
  "gear-ratio-torque-calculator": {
    en: {
      title: "How Gear Ratio Affects RPM & Torque",
      steps: ["Enter teeth Z₁, Z₂, input RPM, input torque, and efficiency.", "Inspect Gear Ratio, Output RPM, and Output Torque."],
      faqs: [{ question: "What is Gear Ratio formula?", answer: "Driven teeth Z₂ / Driver teeth Z₁." }],
    },
    gu: {
      title: "ગિયર રેશિયો કેવી રીતે ગણવો",
      steps: ["Z₁, Z₂, RPM અને ટોર્ક દાખલ કરી આઉટપુટ RPM અને ટોર્ક મેળવો."],
      faqs: [{ question: "ગિયર રેશિયોનું સૂત્ર?", answer: "Z₂ / Z₁." }],
    },
    hi: {
      title: "गियर अनुपात कैसे निकालें",
      steps: ["Z₁, Z₂, RPM और टॉर्क दर्ज करके आउटपुट मान देखें।"],
      faqs: [{ question: "गियर अनुपात का सूत्र?", answer: "Z₂ / Z₁।" }],
    },
  },
  "surveying-rl-level-calculator": {
    en: {
      title: "How to Compute Surveying Reduced Levels",
      steps: ["Enter Benchmark RL, BS, IS readings, and FS.", "Verify HI, station RLs, and ΣBS − ΣFS check."],
      faqs: [{ question: "What is HI?", answer: "Height of Instrument = Benchmark RL + Backsight." }],
    },
    gu: {
      title: "સર્વેઇંગ RL કેવી રીતે ગણવું",
      steps: ["BM RL, BS, IS અને FS દાખલ કરી HI અને સ્ટેશન RL મેળવો."],
      faqs: [{ question: "HI એટલે શું?", answer: "Height of Instrument = BM + BS." }],
    },
    hi: {
      title: "सर्वेइंग RL कैसे निकालें",
      steps: ["BM RL, BS, IS और FS दर्ज करके HI व स्टेशन RL देखें।"],
      faqs: [{ question: "HI क्या होता है?", answer: "Height of Instrument = BM + BS।" }],
    },
  },
  "compton-scattering-calculator": {
    en: {
      title: "How Compton Shift Is Calculated",
      steps: ["Enter incident wavelength λ₀ (pm) and scattering angle θ.", "Read Δλ, scattered λ', and recoil electron energy."],
      faqs: [{ question: "What is Compton wavelength of an electron?", answer: "≈ 2.4263 pm." }],
    },
    gu: {
      title: "કોમ્પ્ટન શિફ્ટ Δλ કેવી રીતે ગણવો",
      steps: ["λ₀ (pm) અને ખૂણો θ દાખલ કરી Δλ અને λ' મેળવો."],
      faqs: [{ question: "ઇલેક્ટ્રોનની કોમ્પ્ટન તરંગલંબાઈ?", answer: "≈ 2.4263 pm." }],
    },
    hi: {
      title: "कॉम्पटन शिफ्ट Δλ कैसे निकालें",
      steps: ["λ₀ (pm) और कोण θ दर्ज करके Δλ व प्रकीर्णित λ' देखें।"],
      faqs: [{ question: "इलेक्ट्रॉन की कॉम्पटन तरंगदैर्ध्य?", answer: "≈ 2.4263 pm।" }],
    },
  },
  "isoelectric-point-calculator": {
    en: {
      title: "How to Find Isoelectric Point pI",
      steps: ["Enter pKₐ₁, pKₐ₂, and solution pH.", "Check pI and whether the amino acid carries +, 0, or − charge."],
      faqs: [{ question: "What is pI formula for neutral amino acids?", answer: "pI = (pKₐ₁ + pKₐ₂) / 2." }],
    },
    gu: {
      title: "આઇસોઇલેક્ટ્રિક પોઇન્ટ pI કેવી રીતે ગણવો",
      steps: ["pKₐ₁, pKₐ₂ અને દ્રાવણનો pH દાખલ કરી pI અને ચાર્જ જુઓ."],
      faqs: [{ question: "તટસ્થ એમિનો એસિડ માટે pI નું સૂત્ર?", answer: "(pKₐ₁ + pKₐ₂) / 2." }],
    },
    hi: {
      title: "समविभव बिंदु pI कैसे निकालें",
      steps: ["pKₐ₁, pKₐ₂ और विलयन का pH दर्ज करके pI व आवेश देखें।"],
      faqs: [{ question: "उदासीन अमीनो अम्ल के लिए pI?", answer: "(pKₐ₁ + pKₐ₂) / 2।" }],
    },
  },
  "faraday-emf-calculator": {
    en: {
      title: "How to Compute Induced EMF & Charge",
      steps: ["Enter turns N, flux change ΔΦ, time Δt, and resistance R.", "Read Induced EMF, Current, and Total Charge Flown."],
      faqs: [{ question: "Does total charge ΔQ depend on time Δt?", answer: "No, ΔQ = N·ΔΦ / R." }],
    },
    gu: {
      title: "ઇન્ડ્યુસ્ડ EMF અને ચાર્જ કેવી રીતે ગણવો",
      steps: ["N, ΔΦ, Δt અને R દાખલ કરી EMF, કરંટ અને ΔQ મેળવો."],
      faqs: [{ question: "શું ΔQ સમય Δt પર આધાર રાખે?", answer: "ના, ΔQ = N·ΔΦ / R." }],
    },
    hi: {
      title: "प्रेरित EMF व आवेश कैसे निकालें",
      steps: ["N, ΔΦ, Δt और R दर्ज करके EMF, धारा व ΔQ देखें।"],
      faqs: [{ question: "क्या ΔQ समय Δt पर निर्भर है?", answer: "नहीं, ΔQ = N·ΔΦ / R।" }],
    },
  },
  "geometry-3d-direction-cosines": {
    en: {
      title: "How to Compute 3D Distance & Direction Cosines",
      steps: ["Enter coordinates of P₁ and P₂ plus ratio m:n.", "Read Euclidean distance, section point, and (l, m, n)."],
      faqs: [{ question: "What is l² + m² + n²?", answer: "Always 1." }],
    },
    gu: {
      title: "3D અંતર અને ડાયરેક્શન કોસાઇન કેવી રીતે ગણવા",
      steps: ["P₁, P₂ અને ગુણોત્તર m:n દાખલ કરી અંતર અને (l, m, n) મેળવો."],
      faqs: [{ question: "l² + m² + n² બરાબર કેટલા?", answer: "હંમેશા 1." }],
    },
    hi: {
      title: "3D दूरी व दिक्-कोसाइन कैसे निकालें",
      steps: ["P₁, P₂ और अनुपात m:n दर्ज करके दूरी व (l, m, n) देखें।"],
      faqs: [{ question: "l² + m² + n² कितना होता है?", answer: "सदैव 1।" }],
    },
  },
  "word-anagram-circular-perm": {
    en: {
      title: "How to Count Word & Circular Permutations",
      steps: ["Type any word to count unique anagrams.", "Enter n for circular table (n−1)! and necklace (n−1)!/2 counts."],
      faqs: [{ question: "How many arrangements for MISSISSIPPI?", answer: "34,650." }],
    },
    gu: {
      title: "વર્ડ એનાગ્રામ અને સર્ક્યુલર ક્રમચય કેવી રીતે ગણવા",
      steps: ["શબ્દ લખી અનન્ય ગોઠવણીઓ અને ગોળાકાર ક્રમચયો જુઓ."],
      faqs: [{ question: "MISSISSIPPI ની કુલ ગોઠવણીઓ?", answer: "34,650." }],
    },
    hi: {
      title: "शब्द एनाग्राम व वृत्तीय क्रमचय कैसे निकालें",
      steps: ["कोई शब्द लिखें या n दर्ज करके वृत्तीय व्यवस्था देखें।"],
      faqs: [{ question: "MISSISSIPPI के कुल क्रमचय?", answer: "34,650।" }],
    },
  },
  "prime-totient-calculator": {
    en: {
      title: "How to Factorize & Compute Euler's Totient",
      steps: ["Enter any integer n ≥ 2.", "Inspect prime power factors, divisor count τ(n), and φ(n)."],
      faqs: [{ question: "What is φ(n)?", answer: "Count of integers 1..n coprime to n." }],
    },
    gu: {
      title: "પ્રાઇમ ફેક્ટર્સ અને φ(n) કેવી રીતે ગણવા",
      steps: ["n ≥ 2 પૂર્ણાંક દાખલ કરી અવિભાજ્ય અવયવો અને φ(n) મેળવો."],
      faqs: [{ question: "φ(n) શું દર્શાવે છે?", answer: "1 થી n માં n સાથે સહ-અવિભાજ્ય સંખ્યાઓની ગણતરી." }],
    },
    hi: {
      title: "अभाज्य गुणनखंड व φ(n) कैसे निकालें",
      steps: ["कोई पूर्णांक n ≥ 2 दर्ज करके गुणनखंड व φ(n) देखें।"],
      faqs: [{ question: "φ(n) क्या बताता है?", answer: "1 से n तक n के सह-अभाज्य पूर्णांकों की संख्या।" }],
    },
  },
  "inflation-real-return-calculator": {
    en: {
      title: "How to Compute Inflation-Adjusted Real Return",
      steps: ["Enter principal, nominal return %, inflation %, and years.", "Inspect real rate via Fisher's equation and today's value of corpus."],
      faqs: [{ question: "What is Fisher's exact formula?", answer: "Real Rate = (1 + r) / (1 + i) − 1." }],
    },
    gu: {
      title: "રિયલ રિટર્ન કેવી રીતે ગણવો",
      steps: ["નોમિનલ રિટર્ન %, મોંઘવારી % અને વર્ષો દાખલ કરો."],
      faqs: [{ question: "ફિશરનું ચોક્કસ સૂત્ર શું છે?", answer: "(1 + r) / (1 + i) − 1." }],
    },
    hi: {
      title: "वास्तविक प्रतिफल (Real Return) कैसे निकालें",
      steps: ["नॉमिनल दर %, मुद्रास्फीति % और वर्ष दर्ज करें।"],
      faqs: [{ question: "फिशर का सटीक सूत्र?", answer: "(1 + r) / (1 + i) − 1।" }],
    },
  },
  "si-ci-rule72-calculator": {
    en: {
      title: "How to Compare SI, CI & Rule of 72",
      steps: ["Enter Principal, Rate %, and Time (years).", "Compare CI vs SI interest and Rule of 72 doubling years."],
      faqs: [{ question: "How accurate is Rule of 72?", answer: "Very close to exact doubling time for rates between 5% and 12%." }],
    },
    gu: {
      title: "SI, CI અને રૂલ ઓફ 72 કેવી રીતે સરખાવવા",
      steps: ["મુદ્દલ, વ્યાજ દર % અને વર્ષો દાખલ કરો."],
      faqs: [{ question: "રૂલ ઓફ 72 કેટલો સચોટ છે?", answer: "5% થી 12% વ્યાજ દરે ખૂબ જ સચોટ અંદાજ આપે છે." }],
    },
    hi: {
      title: "SI, CI व रूल ऑफ 72 की तुलना कैसे करें",
      steps: ["मूलधन, दर % और समय (वर्ष) दर्ज करें।"],
      faqs: [{ question: "रूल ऑफ 72 कितना सटीक है?", answer: "5% से 12% ब्याज दरों के लिए बहुत सटीक अनुमान देता है।" }],
    },
  },
  "composite-breakeven-calculator": {
    en: {
      title: "How Composite Break-Even Works",
      steps: ["Enter Fixed Cost, Selling Price, Variable Cost, and Sales Mix %.", "Inspect Weighted Contribution and Composite Break-Even Units."],
      faqs: [{ question: "What is Weighted Contribution?", answer: "(Mix₁ × CM₁) + (Mix₂ × CM₂)." }],
    },
    gu: {
      title: "કમ્પોઝિટ બ્રેક-ઇવન કેવી રીતે ગણવું",
      steps: ["ફિક્સ્ડ કોસ્ટ, બંને પ્રોડક્ટના SP, VC અને મિક્સ % દાખલ કરો."],
      faqs: [{ question: "વેઇટેડ કન્ટ્રિબ્યુશન એટલે શું?", answer: "(Mix₁ × CM₁) + (Mix₂ × CM₂)." }],
    },
    hi: {
      title: "कम्पोजिट ब्रेक-ईवन कैसे निकालें",
      steps: ["निश्चित लागत, दोनों उत्पादों के SP, VC और मिक्स % दर्ज करें।"],
      faqs: [{ question: "भारित अंशदान क्या है?", answer: "(Mix₁ × CM₁) + (Mix₂ × CM₂)।" }],
    },
  },
  "essay-word-budget-planner": {
    en: {
      title: "How to Budget Essay Word Counts",
      steps: ["Enter target word count and number of body paragraphs.", "Follow the 12% Intro / 75% Body / 13% Conclusion split."],
      faqs: [{ question: "Why budget per paragraph?", answer: "It prevents running out of space or time before the conclusion." }],
    },
    gu: {
      title: "નિબંધ વર્ડ-બજેટ કેવી રીતે બનાવવું",
      steps: ["કુલ શબ્દ મર્યાદા અને ફકરાની સંખ્યા દાખલ કરો."],
      faqs: [{ question: "ફકરા મુજબ બજેટ કેમ જરૂરી?", answer: "જેથી સમય કે જગ્યા ખૂટે નહીં અને નિબંધ સંતુલિત રહે." }],
    },
    hi: {
      title: "निबंध वर्ड-बजट कैसे बनाएं",
      steps: ["लक्ष्य शब्द संख्या और मुख्य अनुच्छेदों की संख्या दर्ज करें।"],
      faqs: [{ question: "अनुच्छेद बजट क्यों उपयोगी है?", answer: "इससे समय और शब्द सीमा का संतुलन बना रहता है।" }],
    },
  },
  "presentation-time-splitter": {
    en: {
      title: "How to Split Group Seminar Time",
      steps: ["Enter total presentation minutes, Q&A buffer, and team size.", "Read fair speaking time and word budget per member."],
      faqs: [{ question: "What speaking pace is assumed?", answer: "~130 words per minute." }],
    },
    gu: {
      title: "ગ્રુપ પ્રેઝન્ટેશન ટાઇમ કેવી રીતે વહેંચવો",
      steps: ["કુલ મિનિટ, Q&A બફર અને સભ્યોની સંખ્યા દાખલ કરો."],
      faqs: [{ question: "બોલવાની ઝડપ કેટલી ગણાય છે?", answer: "મિનિટ દીઠ આશરે 130 શબ્દો." }],
    },
    hi: {
      title: "ग्रुप प्रेजेंटेशन समय कैसे बांटें",
      steps: ["कुल मिनट, Q&A बफर और टीम के सदस्यों की संख्या दर्ज करें।"],
      faqs: [{ question: "बोलने की गति कितनी मानी जाती है?", answer: "लगभग 130 शब्द प्रति मिनट।" }],
    },
  },
  "gold-jewellery-bill-calculator": {
    en: {
      title: "How to Estimate a Gold Jewellery Bill",
      steps: [
        "Select 22K, 24K, or 18K purity and confirm or edit today's per-10g gold rate.",
        "Enter jewellery weight in grams, making charges (% or ₹), and optional old gold exchange.",
        "Review the itemized 3% GST and final estimated payable amount.",
      ],
      faqs: [
        {
          question: "How is 3% GST applied on gold jewellery?",
          answer: "In India, 3% GST applies to the sum of Gold Value + Making Charges.",
        },
      ],
    },
    gu: {
      title: "ગોલ્ડ જ્વેલરી બિલનો અંદાજ કેવી રીતે મેળવવો",
      steps: [
        "22K, 24K કે 18K શુદ્ધતા પસંદ કરી આજનો 10 ગ્રામનો ભાવ તપાસો અથવા દાખલ કરો.",
        "વજન (ગ્રામ), મેકિંગ ચાર્જ (% કે ₹) અને જરૂર હોય તો જૂના સોનાનું એક્સચેન્જ ઉમેરો.",
      ],
      faqs: [
        {
          question: "સોનાના દાગીના પર કેટલો GST લાગે છે?",
          answer: "ભારતમાં સોનાની કિંમત અને મેકિંગ ચાર્જ બંનેના સરવાળા પર 3% GST લાગે છે.",
        },
      ],
    },
    hi: {
      title: "गोल्ड ज्वेलरी बिल का अनुमान कैसे लगाएं",
      steps: [
        "22K, 24K या 18K शुद्धता चुनें और आज का प्रति 10 ग्राम भाव जांचें या दर्ज करें।",
        "वजन (ग्राम), मेकिंग चार्ज (% या ₹) और वैकल्पिक पुराना सोना एक्सचेंज जोड़ें।",
      ],
      faqs: [
        {
          question: "सोने के गहनों पर कितना GST लगता है?",
          answer: "भारत में सोने के मूल्य और मेकिंग चार्ज के योग पर 3% GST लगता है।",
        },
      ],
    },
  },
};
