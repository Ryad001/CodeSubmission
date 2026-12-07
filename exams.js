const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxxoI8VBse400Q4Pcww5iJUXNRDMgOUldTdazaB56YA4KSLHljUrIafmcUpQ9Y5HtWt/exec";

/* ============================================================
   STEP 1: paste your three existing constants from the old
   index.html right here, unchanged:
     const CPP_CODE_1 = `...`;
     const CPP_CODE_2 = `...`;
     const GRADE8_EXAM_CODE = `...`;
   ============================================================ */


/* ============================================================
   STEP 2: set the access code for each grade (change them
   before every exam). Students type this on the portal page.
   ============================================================ */
const EXAMS = {
  7: {
    accessCode: "G7123",
    page: "exam.html",   // Grade 7: code submission page (one box to paste code, no questions)
    info: "Paste your code in the box below, then press Submit code.",
    copy: []
  },
  8: {
    accessCode: "G8456",
    page: "exam.html",   // Grade 8: code submission page (one box to paste code, no questions)
    info: "Paste your code in the box below, then press Submit code.",
    copy: []
  },
  9: {
    accessCode: "G9789",
    page: "quiz.html",   // Grade 9 now opens the MCQ quiz (questions live in quizzes.js)
    copy: [
      // Add starter code for Grade 9 when ready:
      // { label: "Copy Exam Code", text: () => GRADE9_EXAM_CODE }
    ]
  },
  10: {
    accessCode: "G10234",
    page: "quiz.html",   // Grade 9 now opens the MCQ quiz (questions live in quizzes.js)
    copy: [
      // Add starter code for Grade 9 when ready:
      // { label: "Copy Exam Code", text: () => GRADE9_EXAM_CODE }
    ]
  },
11: {
    accessCode: "G11234",
    page: "quiz.html",   // Grade 9 now opens the MCQ quiz (questions live in quizzes.js)
    copy: [
      // Add starter code for Grade 9 when ready:
      // { label: "Copy Exam Code", text: () => GRADE9_EXAM_CODE }
    ]
  },
  12: {
    accessCode: "G12345",
    page: "quiz.html",   // Grade 9 now opens the MCQ quiz (questions live in quizzes.js)
    copy: [
      // Add starter code for Grade 9 when ready:
      // { label: "Copy Exam Code", text: () => GRADE9_EXAM_CODE }
    ]
  }
};
