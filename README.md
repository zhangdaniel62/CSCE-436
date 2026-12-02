# CSCE 436 Degree Planner

A class-selection prototype for Spring 2027 CSCE 221. Compare the lecture and lab schedules, instructor ratings, and historical grade distributions for two sections at a time. Add a section to a sample semester plan and see how it fulfills the Computer Science BS core requirement.

## Run locally

Open `index.html` in a browser. For consistent browser storage, serve the repository from a local HTTP origin:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then visit <http://127.0.0.1:8000>. The app has no build step or runtime dependencies.

## Study task

> You need to take CSCE 221 and already have CSCE 222 in your plan. Compare two sections, pick one that fits, and explain your choice.

Record whether the student finds a section without a lecture or lab conflict, what they look at when comparing, and where they hesitate. Use **Reset study session** between participants. The sample student is based in College Station, is in the regular track, and has completed CSCE 120. The CSCE 222 time block is part of the study scenario. Plans are saved in local browser storage.

## Source snapshot

- **Schedule.** [Howdy Public Class Search](https://howdy.tamu.edu/main/home/class-search-ui), Spring 2027 – College Station term, CSCE subject and 221 course-number filter. Verified all 14 returned rows on December 1, 2026. The result includes the Galveston section. Section numbers, CRNs, instructors, campus, and lecture and lab times and rooms are recorded in `data.js`.
- **Degree requirement and prerequisites.** [Computer Science BS catalog](https://catalog.tamu.edu/undergraduate/engineering/computer-science/bs/) and [CSCE course descriptions](https://catalog.tamu.edu/undergraduate/course-descriptions/csce/).
- **Ratings.** The overall quality and reported rating count from each linked Rate My Professors profile, reviewed December 1, 2026. These scores are instructor-wide.
- **Grades.** The archived [ANEX CSCE 221 lookup](https://anex.us/grades/) captured for the project on October 8, 2026 provided Leyk’s Summer 2026 row. ANEX timed out during the December check, so Pearce’s Spring 2026 rows and Goktas’s Fall 2025 row came directly from the linked Texas A&M Registrar reports. Compare cards show the term, historical section numbers, source, and A–F denominator. Charts use the letter-grade counts only. A history appears only when matching CSCE 221 grades were verified in the source snapshot.

This study tool saves choices locally. Register through Howdy.
