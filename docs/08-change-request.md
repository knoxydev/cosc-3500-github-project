# Change Request CR-01 - Email Acknowledgment

Task: T10 - Evaluate and document change request
Milestone: M4 - Monitoring and Closure
Author: Kamronbek Norkuziev (Project Manager)

## 1. Request

| Item | Information |
|---|---|
| Change ID | CR-01 |
| Date received | 29 Nov 2026 (simulated, in the plan the request comes on Day 6, 4 Dec 2026) |
| Requested by | University Administration (simulated client, given by the lecturer) |
| Request | Students should receive an automatic email acknowledgment every time they submit a service request |
| GitHub Issue | Change request issue with the change-request label, linked to T10 |

## 2. Is it inside the original scope?

No. The project charter says that live SMS or email services are **out of scope**. Right now the student gets a confirmation on the screen with the request ID, but no email.

## 3. Effort and cost

The provisional estimate was 3 hours. I checked it:

| Work | Hours |
|---|---|
| Write the new requirement and update the wireframe | 1 |
| Add a simulated "email sent" message to the prototype | 1 |
| Add and run a new test case | 1 |
| **Total (simulated email only)** | **3** |

3 hours x 50,000 UZS = **150,000 UZS**. The budget would grow from 2,250,000 to 2,400,000 UZS.

This estimate is only for a simulated email. A real email needs a server and an email service. This is much more work than 3 hours and it can cost money, which breaks the constraint "no paid external services".

## 4. Affected tasks and milestones

- T02 Requirements (new requirement FR10)
- T05 Wireframes (email message on the confirmation)
- T07 Student interface (prototype change)
- T09 Testing (one more test case)
- T11 and T12 (verification and final report)
- In the plan, M3 is due on 5 Dec, only one day after the request

## 5. Impact on schedule and risks

- I work alone. In the plan, 3 extra hours on Day 6 or Day 7 would most likely make M3 one day late.
- Risk R1 (only one person) and R2 (design delay) become higher.
- If we promise real emails, students may expect a feature that the prototype cannot really do.

## 6. Options

| Option | Good | Bad |
|---|---|---|
| Approve | Client gets what they asked | Out of scope, +150,000 UZS, M3 late, still only a fake email |
| Reject | No impact on the plan | The client need is ignored |
| Defer | No impact now, the idea is saved for later | The client waits for the next phase |

## 7. Decision

**Decision: Defer.**

Reasons:
1. The change is outside the agreed scope.
2. A real email needs an external service, which is against our constraints.
3. There is not enough time before M3, because the project has only one person.
4. Students already get an acknowledgment on the screen with their request ID.

The email acknowledgment is recommended for the next phase, when the system has a real server.

| Decided by | Date |
|---|---|
| Kamronbek Norkuziev (Project Manager), agreed with the sponsor (simulated) | 29 Nov 2026 |

## 8. Baseline revision

No change. The schedule, budget (2,250,000 UZS) and milestones stay the same. CR-01 is written in the closure report as deferred work.
