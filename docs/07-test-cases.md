# Prototype Test Cases - CampusHelp

Task: T09 - Prepare and execute prototype test cases
Milestone: M3 - Project Execution
Tester: Kamronbek Norkuziev (Quality & Risk Coordinator)
Date: 29 Nov 2026
Browser: Google Chrome
What was tested: prototype/student-request.html and prototype/admin-dashboard.html

Before testing I clicked "Reset demo data" on the admin dashboard, so the prototype starts with 5 sample requests (CH-1001 to CH-1005).

## Test cases

| Test ID | What is tested | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| TC01 | Required fields | 1. Open the student request page. 2. Leave all fields empty. 3. Click Submit | An error message is shown under each empty field and the request is not saved | 4 error messages are shown (Student ID, category, priority, description). No confirmation, nothing saved | Pass |
| TC02 | Request category selection | 1. Open the category dropdown. 2. Choose "Library Assistance" | The list has 4 categories and the chosen one is selected | The list shows IT Support, Classroom Maintenance, Library Assistance, Administrative Services. "Library Assistance" is selected | Pass |
| TC03 | Request priority selection | 1. Click the "High" priority option | Only one priority can be selected and "High" is selected | "High" is selected. Low and Medium are not selected | Pass |
| TC04 | Confirmation after submission | 1. Enter Student ID 4247060. 2. Choose a category and priority. 3. Write a description. 4. Click Submit | A confirmation with a new request ID is shown and the request is saved | Confirmation "Your request was submitted. Request ID: CH-1006" is shown. The request is saved with category Library Assistance and priority High | Pass |
| TC05 | Request status visibility | 1. In "Track my request" enter CH-1006 and click Check status. 2. On the admin dashboard change CH-1006 to "In Progress" and assign "Library staff". 3. Check the status again. 4. Enter a wrong ID (CH-9999) | Status shows "Open", then "In Progress" with the staff name. A wrong ID shows "not found" | First "Open", after the change "In Progress, Assigned to: Library staff". CH-9999 shows "Request not found" | Pass |
| TC06 | Administrator dashboard information | 1. Open the admin dashboard after TC05 | The dashboard shows the number of Open, In Progress and Completed requests and a table with all requests | Boxes show Open 2, In Progress 2, Completed 2. The table has 6 rows with ID, Student ID, Category, Priority, Description, Assigned to and Status | Pass |

## Summary

- Test cases executed: 6
- Passed: 6
- Failed: 0

The target from the quality plan (at least 5 of 6 passed) is reached.

## What is simulated (not real)

- Data is saved only in the browser (localStorage). There is no real database or server.
- There is no login for students or administrators.
- No email or SMS is sent after a request is submitted.

## Screenshots

Errors when the form is empty (TC01):

![Required field errors](images/proto-errors.png)

Filled form and confirmation (TC04):

![Confirmation](images/proto-confirmation.png)

Admin dashboard (TC06):

![Admin dashboard](images/proto-admin.png)
