// CampusHelp prototype - shared data functions
// The data is saved only in the browser (localStorage). There is no real server.

var STORAGE_KEY = "campushelp_requests";

var SAMPLE_REQUESTS = [
  { id: "CH-1001", studentId: "4247011", category: "IT Support", priority: "High",
    description: "Wi-Fi does not work in room 204", assignedTo: "IT Support team", status: "In Progress" },
  { id: "CH-1002", studentId: "4247023", category: "Classroom Maintenance", priority: "Medium",
    description: "Projector in room 105 is broken", assignedTo: "Maintenance staff", status: "Open" },
  { id: "CH-1003", studentId: "4247035", category: "Library Assistance", priority: "Low",
    description: "I need help to find a book for my course", assignedTo: "Library staff", status: "Completed" },
  { id: "CH-1004", studentId: "4247047", category: "Administrative Services", priority: "Medium",
    description: "I need a copy of my student ID card", assignedTo: "Not assigned", status: "Open" },
  { id: "CH-1005", studentId: "4247052", category: "IT Support", priority: "High",
    description: "I cannot log in to Canvas", assignedTo: "IT Support team", status: "Completed" }
];

var STAFF = ["Not assigned", "IT Support team", "Maintenance staff", "Library staff", "Admin office"];
var STATUSES = ["Open", "In Progress", "Completed"];

function loadRequests() {
  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { saved = null; }
  if (saved) {
    return JSON.parse(saved);
  }
  return SAMPLE_REQUESTS.slice();
}

function saveRequests(list) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch (e) { /* ignore */ }
}

function nextRequestId(list) {
  var max = 1000;
  for (var i = 0; i < list.length; i++) {
    var n = parseInt(list[i].id.replace("CH-", ""), 10);
    if (n > max) { max = n; }
  }
  return "CH-" + (max + 1);
}

function resetDemoData() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
}
