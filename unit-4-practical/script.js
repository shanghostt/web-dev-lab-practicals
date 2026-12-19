// Unit 4: Interactive Student Marks Calculator

const MAX_MARKS_PER_SUBJECT = 100;
const PASS_MARK_PER_SUBJECT = 35;

const SUBJECTS = [
  { id: "subject-html", label: "HTML & Web Fundamentals" },
  { id: "subject-css", label: "CSS & Responsive Design" },
  { id: "subject-js", label: "JavaScript Programming" },
  { id: "subject-dbms", label: "Database Management (DBMS)" },
  { id: "subject-cn", label: "Computer Networks" },
];

const form = document.getElementById("marks-form");
const studentNameInput = document.getElementById("student-name");
const calculateBtn = document.getElementById("calculate-btn");
const resetBtn = document.getElementById("reset-btn");
const formErrorBanner = document.getElementById("form-error-banner");

const resultPlaceholder = document.getElementById("result-placeholder");
const resultContent = document.getElementById("result-content");
const outName = document.getElementById("out-name");
const outStatus = document.getElementById("out-status");
const outTotal = document.getElementById("out-total");
const outPercentage = document.getElementById("out-percentage");
const outGrade = document.getElementById("out-grade");
const outRemark = document.getElementById("out-remark");
const outBreakdownBody = document.getElementById("out-breakdown-body");

/**
 * Clears all previous inline validation errors.
 */
function clearErrors() {
  formErrorBanner.hidden = true;
  formErrorBanner.textContent = "";

  studentNameInput.classList.remove("is-invalid");
  document.getElementById("error-student-name").textContent = "";

  SUBJECTS.forEach((subject) => {
    const input = document.getElementById(subject.id);
    const errorEl = document.getElementById(`error-${subject.id}`);
    input.classList.remove("is-invalid");
    errorEl.textContent = "";
  });
}

/**
 * Validates student name and all five subject mark inputs.
 * Returns { valid, name, scores } where scores is an array of { label, mark }.
 */
function validateInputs() {
  clearErrors();
  let isValid = true;
  const scores = [];

  const trimmedName = studentNameInput.value.trim();
  if (trimmedName.length < 2) {
    studentNameInput.classList.add("is-invalid");
    document.getElementById("error-student-name").textContent =
      "Please enter a valid student name (at least 2 characters).";
    isValid = false;
  }

  SUBJECTS.forEach((subject) => {
    const input = document.getElementById(subject.id);
    const errorEl = document.getElementById(`error-${subject.id}`);
    const rawValue = input.value.trim();
    const numericValue = Number(rawValue);

    if (rawValue === "") {
      input.classList.add("is-invalid");
      errorEl.textContent = "Marks are required.";
      isValid = false;
    } else if (Number.isNaN(numericValue) || numericValue < 0 || numericValue > MAX_MARKS_PER_SUBJECT) {
      input.classList.add("is-invalid");
      errorEl.textContent = `Enter a value between 0 and ${MAX_MARKS_PER_SUBJECT}.`;
      isValid = false;
    } else {
      scores.push({ label: subject.label, mark: numericValue });
    }
  });

  if (!isValid) {
    formErrorBanner.textContent =
      "Hold up — fix the highlighted fields first (no sneaky 150/100 marks allowed).";
    formErrorBanner.hidden = false;
    formErrorBanner.classList.remove("shake-error");
    void formErrorBanner.offsetWidth;
    formErrorBanner.classList.add("shake-error");
  }

  return { valid: isValid, name: trimmedName, scores };
}

/**
 * Calculates total marks and percentage from the validated scores array.
 */
function calculateTotalAndPercentage(scores) {
  const total = scores.reduce((sum, item) => sum + item.mark, 0);
  const maxTotal = scores.length * MAX_MARKS_PER_SUBJECT;
  const percentage = (total / maxTotal) * 100;
  return { total, maxTotal, percentage };
}

/**
 * Uses conditional statements to assign a grade and remark based on percentage
 * and whether the student passed all individual subjects.
 */
function assignGrade(percentage, hasFailedSubject) {
  if (hasFailedSubject || percentage < 40) {
    return {
      grade: "F",
      status: "Fail",
      remark: hasFailedSubject
        ? "Chat, one or more subjects dipped below 35 — time to start the comeback arc."
        : "Slightly cooked this round (< 40%). Lock in, reset, and run it back.",
    };
  } else if (percentage >= 90) {
    return {
      grade: "A+",
      status: "Pass",
      remark: "Absolute academic weapon. Unreal aura — frame this screenshot.",
    };
  } else if (percentage >= 80) {
    return {
      grade: "A",
      status: "Pass",
      remark: "Locked in and thriving. Clean W across the board.",
    };
  } else if (percentage >= 70) {
    return {
      grade: "B+",
      status: "Pass",
      remark: "Solid W. Parents are smiling and the Wi-Fi gods approve.",
    };
  } else if (percentage >= 60) {
    return {
      grade: "B",
      status: "Pass",
      remark: "Respectable score — just one focused study night away from A-tier.",
    };
  } else if (percentage >= 50) {
    return {
      grade: "C",
      status: "Pass",
      remark: "Safe zone unlocked. 'C' stands for 'Completely fine, trust.'",
    };
  } else {
    return {
      grade: "D",
      status: "Pass",
      remark: "Clutched it right at the buzzer. Respect the survival instinct.",
    };
  }
}

/**
 * Renders the calculated report dynamically using DOM manipulation.
 */
function renderResult(name, scores, summary, evaluation) {
  outName.textContent = name;
  outTotal.textContent = `${formatNumber(summary.total)} / ${summary.maxTotal}`;
  outPercentage.textContent = `${summary.percentage.toFixed(2)}%`;
  outGrade.textContent = evaluation.grade;
  outRemark.textContent = evaluation.remark;

  outStatus.textContent = evaluation.status;
  outStatus.classList.remove("status-pass", "status-fail");
  outStatus.classList.add(evaluation.status === "Pass" ? "status-pass" : "status-fail");

  // Clear previous breakdown rows
  outBreakdownBody.innerHTML = "";
  scores.forEach((item) => {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = item.label;

    const markCell = document.createElement("td");
    markCell.textContent = formatNumber(item.mark);

    const maxCell = document.createElement("td");
    maxCell.textContent = String(MAX_MARKS_PER_SUBJECT);

    const statusCell = document.createElement("td");
    const passedSubject = item.mark >= PASS_MARK_PER_SUBJECT;
    statusCell.textContent = passedSubject ? "Pass" : "Fail";
    statusCell.className = passedSubject ? "sub-pass" : "sub-fail";

    row.append(nameCell, markCell, maxCell, statusCell);
    outBreakdownBody.appendChild(row);
  });

  resultPlaceholder.hidden = true;
  resultContent.hidden = false;
  resultContent.classList.remove("result-animate");
  void resultContent.offsetWidth;
  resultContent.classList.add("result-animate");
}

function formatNumber(num) {
  return Number.isInteger(num) ? String(num) : num.toFixed(1);
}

/**
 * Main click handler attached via addEventListener().
 */
function handleCalculate() {
  const { valid, name, scores } = validateInputs();
  if (!valid) {
    return;
  }

  const summary = calculateTotalAndPercentage(scores);
  const hasFailedSubject = scores.some((item) => item.mark < PASS_MARK_PER_SUBJECT);
  const evaluation = assignGrade(summary.percentage, hasFailedSubject);

  renderResult(name, scores, summary, evaluation);
}

function handleReset() {
  form.reset();
  clearErrors();
  outBreakdownBody.innerHTML = "";
  resultContent.hidden = true;
  resultPlaceholder.hidden = false;
  studentNameInput.focus();
}

calculateBtn.addEventListener("click", handleCalculate);
resetBtn.addEventListener("click", handleReset);

// Also support pressing Enter inside the form
form.addEventListener("submit", (event) => {
  event.preventDefault();
  handleCalculate();
});
