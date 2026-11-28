# Initial Wireframes - CampusHelp

Task: T05 - Design initial wireframes
Milestone: M2 - Project Planning
Author: Kamronbek Norkuziev (Designer)
Date: 29 Nov 2026

I made two simple wireframes. They show the layout only, without colors. The prototype (T07 and T08) is made from these wireframes.

## 1. Student request page

![Student request wireframe](images/wireframe-student.png)

Fields on the form:

| Field | Type | Required |
|---|---|---|
| Student ID | Text (7 digits) | Yes |
| Request category | Dropdown: IT Support, Classroom Maintenance, Library Assistance, Administrative Services | Yes |
| Priority | Radio buttons: Low, Medium, High | Yes |
| Description | Text area | Yes |
| Submit | Button | |

After the student clicks Submit, the page shows a confirmation message with the request ID (for example CH-1006).
Below the form there is a small "Track my request" box. The student types the request ID and sees the status.

## 2. Administrator dashboard

![Admin dashboard wireframe](images/wireframe-admin.png)

Parts of the dashboard:

- Three boxes at the top: number of Open, In Progress and Completed requests.
- A table with all requests: Request ID, Student ID, Category, Priority, Assigned to, Status.
- In each row the admin can choose a staff member (Assigned to) and change the status.

## 3. Screen flow

1. Student opens the request page and fills in the form.
2. Student submits and gets a request ID.
3. Admin opens the dashboard, assigns the request and changes the status.
4. Student checks the status with the request ID.

## 4. Requirements covered

| Requirement | Where |
|---|---|
| FR1, FR2, FR3, FR4 | Student request form |
| FR5, FR6 | Confirmation and Track my request box |
| FR7, FR8, FR9 | Admin dashboard |
