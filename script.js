
// STUDYSPACE - JavaScript

// 1. Get the HTML elements we need
const assignmentForm = document.getElementById("assignment-form");
const assignmentTitle = document.getElementById("assignment-title");
const assignmentDue = document.getElementById("assignment-due");
const assignmentPriority = document.getElementById("assignment-priority");
const assignmentList = document.getElementById("assignment-list");
const calendarList = document.getElementById("calendar-list");
const notesText = document.getElementById("notes-text");

// 2. Load saved assignments from localStorage
let assignments = JSON.parse(
  localStorage.getItem("assignments")
) || [];

// 3. Save assignments to localStorage
function saveAssignments() {
  localStorage.setItem(
    "assignments",
    JSON.stringify(assignments)
  );
}

// 4. Display assignments on the website
function displayAssignments() {
  assignmentList.innerHTML = "";
  calendarList.innerHTML = "";

  // Sort assignments by due date
  const sortedAssignments = [...assignments].sort(
    (a, b) => a.due.localeCompare(b.due)
  );

  sortedAssignments.forEach(function(assignment) {
    const item = document.createElement("li");

    // Display assignment name and due date
    const details = document.createElement("span");
    details.textContent =
      assignment.title + " - Due: " + assignment.due;

    if (assignment.completed) {
      details.style.textDecoration = "line-through";
    }

    item.appendChild(details);

    // Create a completion button
    const completeButton = document.createElement("button");
    completeButton.textContent = assignment.completed
      ? "Undo"
      : "Complete";

    completeButton.addEventListener("click", function() {
      assignment.completed = !assignment.completed;
      saveAssignments();
      displayAssignments();
    });

    item.appendChild(completeButton);

    // Create a delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function() {
      assignments = assignments.filter(function(a) {
        return a !== assignment;
      });

      saveAssignments();
      displayAssignments();
    });

    item.appendChild(deleteButton);
    assignmentList.appendChild(item);

    // Add upcoming assignments to the calendar
    if (!assignment.completed) {
      const calendarItem = document.createElement("li");
      calendarItem.textContent =
        assignment.title + " - " + assignment.due;
      calendarList.appendChild(calendarItem);
    }
  });

  // 5. Calculate assignment progress
  const total = assignments.length;

  const completed = assignments.filter(function(a) {
    return a.completed;
  }).length;

  const percentage = total === 0
    ? 0
    : Math.round((completed / total) * 100);

  document.getElementById("total-count").textContent = total;
  document.getElementById("completed-count").textContent = completed;
  document.getElementById("progress-percent").textContent =
    percentage + "%";
}

// 6. Add a new assignment
assignmentForm.addEventListener("submit", function(event) {
  event.preventDefault();

 const newAssignment = {
    title: assignmentTitle.value,
    due: assignmentDue.value,
    priority: assignmentPriority.value,
    completed: false
};

  if (!newAssignment.title || !newAssignment.due) {
    return;
  }

  assignments.push(newAssignment);

  saveAssignments();
  displayAssignments();

  assignmentForm.reset();
});

// 7. Load saved study notes
notesText.value = localStorage.getItem("studyNotes") || "";

// Save notes whenever the user types
notesText.addEventListener("input", function() {
  localStorage.setItem("studyNotes", notesText.value);
});

// 8. Display saved assignments when the page opens
displayAssignments();
