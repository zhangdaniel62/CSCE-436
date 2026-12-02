"use strict";

const course = {
  code: "CSCE 221",
  credits: 4,
  term: "Spring 2027",
};

const studyPlan = {
  campus: "College Station",
  honors: false,
  courses: [{
    code: "CSCE 222",
    credits: 3,
    meetings: [{ days: "MWF", start: "08:00", end: "08:50" }],
  }],
};

const instructors = {
  chen: { name: "Jianer Chen", rating: 2.9, reviews: 13, rmpId: 2347359 },
  leyk: { name: "Teresa Leyk", rating: 3.1, reviews: 156, rmpId: 609101 },
  pearce: { name: "Roger A. Pearce", rating: 4.0, reviews: 2, rmpId: 2802744 },
  merchant: { name: "Amit Merchant", rating: 4.9, reviews: 58, rmpId: 3035399 },
  goktas: { name: "Unal Goktas", rating: 4.0, reviews: 2, rmpId: 2926373 },
};

function meeting(type, days, start, end, room) {
  return { type, days, start, end, room };
}

const lecture = (...args) => meeting("Lecture", ...args);
const lab = (...args) => meeting("Lab", ...args);
const sections = [
  ["200", "43689", "chen", lecture("TR", "09:35", "10:50", "HRBB 126"), lab("TR", "12:45", "13:35", "ZACH 584"), "College Station", true],
  ["500", "41799", "leyk", lecture("MWF", "08:00", "08:50", "ZACH 244"), lab("TR", "08:25", "09:15", "ZACH 160")],
  ["501", "12343", "leyk", lecture("MWF", "08:00", "08:50", "ZACH 244"), lab("TR", "09:35", "10:25", "ZACH 596")],
  ["502", "54805", "leyk", lecture("MWF", "09:10", "10:00", "ZACH 244"), lab("TR", "11:35", "12:25", "ZACH 596")],
  ["503", "12347", "leyk", lecture("MWF", "09:10", "10:00", "ZACH 244"), lab("TR", "12:45", "13:35", "ZACH 596")],
  ["504", "12349", "leyk", lecture("MWF", "10:20", "11:10", "ZACH 244"), lab("TR", "15:55", "17:10", "ZACH 362")],
  ["505", "12350", "leyk", lecture("MWF", "10:20", "11:10", "ZACH 244"), lab("TR", "17:30", "18:45", "ZACH 362")],
  ["506", "12352", "pearce", lecture("MWF", "09:10", "10:00", "ZACH 350"), lab("TR", "08:25", "09:15", "ZACH 582")],
  ["507", "16242", "pearce", lecture("MWF", "09:10", "10:00", "ZACH 350"), lab("TR", "09:35", "10:25", "ZACH 582")],
  ["508", "22284", "pearce", lecture("MWF", "09:10", "10:00", "ZACH 350"), lab("TR", "11:35", "12:25", "ZACH 582")],
  ["509", "17004", "merchant", lecture("MWF", "09:10", "10:00", "HEB 110"), lab("MW", "08:00", "08:50", "ZACH 362")],
  ["510", "14872", "merchant", lecture("MWF", "09:10", "10:00", "HEB 110"), lab("MW", "10:20", "11:10", "ZACH 362")],
  ["511", "51406", "merchant", lecture("MWF", "09:10", "10:00", "HEB 110"), lab("MW", "12:40", "13:30", "ZACH 362")],
  ["551", "46291", "goktas", lecture("MW", "08:45", "10:00", "ECRB 211"), lab("MW", "12:40", "13:30", "ECRB 207"), "Galveston"],
].map(([number, crn, instructor, lectureMeeting, labMeeting, campus = "College Station", honors = false]) => ({
  number, crn, instructor, campus, honors, meetings: [lectureMeeting, labMeeting],
}));

// A–F counts from published historical CSCE 221 records, grouped by instructor and term.
const gradeHistory = {
  leyk: {
    term: "Summer 2026",
    sections: ["700"],
    counts: [5, 19, 6, 0, 1],
    source: "ANEX",
    url: "https://anex.us/grades/",
  },
  pearce: {
    term: "Spring 2026",
    sections: ["506", "507", "508"],
    counts: [41, 36, 9, 0, 1],
    source: "Texas A&M Registrar",
    url: "https://web-as.tamu.edu/gradereports/Report?college=EN&term=SPRING&year=2026#page=73",
  },
  goktas: {
    term: "Fall 2025",
    sections: ["550"],
    counts: [4, 1, 1, 0, 0],
    source: "Texas A&M Registrar",
    url: "https://web-as.tamu.edu/gradereports/Report?college=EN&term=FALL&year=2025#page=77",
  },
};
