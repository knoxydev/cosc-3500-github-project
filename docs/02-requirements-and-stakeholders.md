# Requirements and Stakeholders - CampusHelp

Task: T02 - Gather stakeholder requirements
Milestone: M1 - Project Initiation
Author: Kamronbek Norkuziev (Business Analyst)
Date: 29 Nov 2026

## 1. Stakeholders

| Stakeholder | What they need | Interest | Influence |
|---|---|---|---|
| Students | Send a request quickly and see its status | High | Medium |
| IT support staff | Get clear IT requests with priority | High | Medium |
| Maintenance staff | Know which room has a problem | Medium | Low |
| Library staff | Get library help requests in one place | Medium | Low |
| Administrators | Assign requests and see all requests on one dashboard | High | High |
| University Administration (sponsor) | Less paper work, better service for students | Medium | High |

## 2. How I collected the requirements

- I read the project scenario from the assignment.
- I thought about my own experience as a student when I needed IT help or a classroom fix.
- I wrote the needs of each stakeholder in the table above.

## 3. Functional requirements

| ID | Requirement | Feature | Priority |
|---|---|---|---|
| FR1 | A student can submit a request with Student ID, category, priority and description | 1. Request submission | High |
| FR2 | The system shows an error if a required field is empty | 1. Request submission | High |
| FR3 | The student can choose a category: IT Support, Classroom Maintenance, Library Assistance, Administrative Services | 2. Categories and priority | High |
| FR4 | The student can choose a priority: Low, Medium, High | 2. Categories and priority | High |
| FR5 | After submit, the system shows a confirmation with a unique request ID (for example CH-1006) | 3. Tracking with request ID | High |
| FR6 | The student can enter the request ID and see the current status | 3. Tracking with request ID | Medium |
| FR7 | The administrator can assign a request to a staff member | 4. Admin assignment | High |
| FR8 | The administrator can change the status: Open, In Progress, Completed | 5. Status updates | High |
| FR9 | The dashboard shows the number of open, in progress and completed requests | 6. Dashboard | High |

## 4. Non-functional requirements

| ID | Requirement |
|---|---|
| NFR1 | The screens must be simple and easy to use for first-year students |
| NFR2 | The pages must work in Chrome and Edge, also on a phone screen |
| NFR3 | The prototype must not use paid services |
| NFR4 | Only the Student ID is collected, no passwords or personal documents |

## 5. Feature coverage check

All 6 features from the scenario are covered (success criterion 1):

| Feature | Requirements | Screen |
|---|---|---|
| 1. Request submission | FR1, FR2 | Student request page |
| 2. Categories and priority | FR3, FR4 | Student request page |
| 3. Tracking with request ID | FR5, FR6 | Confirmation and "Track my request" |
| 4. Admin assignment | FR7 | Admin dashboard |
| 5. Status updates | FR8 | Admin dashboard |
| 6. Dashboard | FR9 | Admin dashboard |
