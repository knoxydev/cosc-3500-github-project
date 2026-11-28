# Schedule, Dependencies and Budget - CampusHelp

Task: T04 - Prepare schedule, dependencies and budget
Milestone: M2 - Project Planning
Author: Kamronbek Norkuziev (Project Manager)
Date: 29 Nov 2026

## 1. Project days

| Day | Date | What happens |
|---|---|---|
| Day 1 | Sun 29 Nov 2026 | Project start, GitHub setup |
| Day 2 | Mon 30 Nov 2026 | M1 due, checkpoint 1 |
| Day 3 | Tue 1 Dec 2026 | |
| Day 4 | Wed 2 Dec 2026 | M2 due |
| Day 5 | Thu 3 Dec 2026 | Checkpoint 2 |
| Day 6 | Fri 4 Dec 2026 | Change request from the client |
| Day 7 | Sat 5 Dec 2026 | M3 due |
| Day 8 | Sun 6 Dec 2026 | Checkpoint 3 |
| Day 9 | Mon 7 Dec 2026 | |
| Day 10 | Tue 8 Dec 2026 | M4 due, final submission |

## 2. Task schedule

| ID | Task | Role | Hours | Start | Due | Predecessor | Priority | Milestone |
|---|---|---|---|---|---|---|---|---|
| T01 | Develop project charter | A | 4 | 29 Nov | 29 Nov | None | High | M1 |
| T02 | Gather stakeholder requirements | B | 4 | 29 Nov | 30 Nov | None | High | M1 |
| T03 | Prepare scope and WBS | C | 4 | 30 Nov | 30 Nov | T01 | Medium | M1 |
| T04 | Prepare schedule, dependencies and budget | A | 4 | 1 Dec | 1 Dec | T03 | High | M2 |
| T05 | Design initial wireframes | B | 4 | 1 Dec | 2 Dec | T02 | Medium | M2 |
| T06 | Develop risk register and quality plan | C | 4 | 2 Dec | 2 Dec | None | Medium | M2 |
| T07 | Create student request interface prototype | B | 4 | 3 Dec | 3 Dec | T05 | High | M3 |
| T08 | Create administrator dashboard prototype | A | 4 | 4 Dec | 4 Dec | T05 | High | M3 |
| T09 | Prepare and execute prototype test cases | C | 4 | 5 Dec | 5 Dec | T07, T08 | High | M3 |
| T10 | Evaluate and document change request | A | 3 | 4 Dec | 6 Dec | Change request (Day 6) | Medium | M4 |
| T11 | Perform final verification and issue review | C | 3 | 7 Dec | 7 Dec | T09, T10 | High | M4 |
| T12 | Consolidate final report and closure documents | B | 3 | 7 Dec | 8 Dec | T11 | Medium | M4 |
| | **Total** | | **45** | | | | | |

All dependencies are Finish-to-Start. This means the next task starts only when the task before it is finished.

## 3. Dependency diagram

![Dependency diagram](images/dependencies.png)

Blue boxes show the longest chain of tasks (critical path): T02, T05, T07, T08, T09, T11, T12. T06 has no predecessor, so it can be done any time before M2.

## 4. Timeline (Gantt chart)

![Gantt chart](images/gantt.png)

## 5. Tasks that can delay the whole project

1. **T05 - Wireframes.** Both prototype tasks (T07 and T08) wait for the wireframes. If T05 is late, M3 will be late too.
2. **T09 - Testing.** It needs both prototypes to be finished. If tests find defects, I need extra time to fix them before M3.
3. **T11 - Final verification.** It needs T09 and the change request decision (T10). The final report (T12) cannot start before T11, and there is no extra time after Day 10.

Also, because I work alone, I cannot do two tasks at the same time. So T07 and T08 are done one after another, not in parallel.

## 6. Budget

Rate: 50,000 UZS per person-hour (simulated, not a real payment).

| Role | Tasks | Hours | Cost (UZS) |
|---|---|---|---|
| A - Project Manager | T01, T04, T08, T10 | 15 | 750,000 |
| B - Business Analyst & Designer | T02, T05, T07, T12 | 15 | 750,000 |
| C - Quality & Risk Coordinator | T03, T06, T09, T11 | 15 | 750,000 |
| **Total** | 12 tasks | **45** | **2,250,000** |

All 45 hours are done by me, because I have all three roles.

If a change request is approved, its extra hours will be added to this budget (3 hours = 150,000 UZS).
