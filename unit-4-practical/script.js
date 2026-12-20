// Unit 4: Formal Student Marks & Grade Evaluation System

const MAX_MARKS_PER_SUBJECT = 100;
const PASS_MARK_PER_SUBJECT = 35;

const SUBJECTS = [
  { id: "subject-html", label: "HTML & Web Fundamentals" },
  { id: "subject-css", label: "CSS & Responsive Design" },
  { id: "subject-js", label: "JavaScript Programming" },
  { id: "subject-dbms", label: "Database Management Systems" },
  { id: "subject-cn", label: "Computer Networks" },
];

const form = document.getElementById("marks-form");
const studentNameInput = document.getElementById("student-name");
const calculateBtn = document.getElementById("calculate-btn");
const resetBtn = document.getElementById("reset-btn");
const printBtn = document.getElementById("print-btn");
const formErrorBanner = document.getElementById("form-error-banner");

const resultPlaceholder = document.getElementById("result-placeholder");
const resultContent = document.getElementById("result-content");
const outName = document.getElementById("out-name");
const outStatus = document.getElementById("out-status");
const outDivision = document.getElementById("out-division");
const outTimestamp = document.getElementById("out-timestamp");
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
 * Validates candidate name and all five subject mark entries.
 */
function validateInputs() {
  clearErrors();
  let isValid = true;
  const scores = [];

  const trimmedName = studentNameInput.value.trim();
  if (trimmedName.length < 2) {
    studentNameInput.classList.add("is-invalid");
    document.getElementById("error-student-name").textContent =
      "Required: Enter a valid candidate name (minimum 2 characters).";
    isValid = false;
  }

  SUBJECTS.forEach((subject) => {
    const input = document.getElementById(subject.id);
    const errorEl = document.getElementById(`error-${subject.id}`);
    const rawValue = input.value.trim();
    const numericValue = Number(rawValue);

    if (rawValue === "") {
      input.classList.add("is-invalid");
      errorEl.textContent = "Required field.";
      isValid = false;
    } else if (
      Number.isNaN(numericValue) ||
      numericValue < 0 ||
      numericValue > MAX_MARKS_PER_SUBJECT
    ) {
      input.classList.add("is-invalid");
      errorEl.textContent = `Invalid value. Permitted range: 0 to ${MAX_MARKS_PER_SUBJECT}.`;
      isValid = false;
    } else {
      scores.push({ label: subject.label, mark: numericValue });
    }
  });

  if (!isValid) {
    formErrorBanner.textContent =
      "Validation Error: Correct all highlighted entries before generating the statement.";
    formErrorBanner.hidden = false;
  }

  return { valid: isValid, name: trimmedName, scores };
}

/**
 * Calculates aggregate marks and overall percentage.
 */
function calculateTotalAndPercentage(scores) {
  const total = scores.reduce((sum, item) => sum + item.mark, 0);
  const maxTotal = scores.length * MAX_MARKS_PER_SUBJECT;
  const percentage = (total / maxTotal) * 100;
  return { total, maxTotal, percentage };
}

/**
 * Assigns letter grade, classification, and formal remark via conditional statements.
 */
function assignGrade(percentage, hasFailedSubject) {
  if (hasFailedSubject || percentage < 40) {
    return {
      grade: "F",
      status: "Fail",
      division: "Not Qualified",
      remark: hasFailedSubject
        ? "Remarks: Candidate did not meet the minimum passing threshold (35/100) in one or more subjects."
        : "Remarks: Aggregate percentage is below the minimum passing threshold of 40.00%.",
    };
  } else if (percentage >= 90) {
    return {
      grade: "A+",
      status: "Pass",
      division: "First Division with Distinction",
      remark: "Remarks: Exemplary academic performance across all evaluated subjects.",
    };
  } else if (percentage >= 80) {
    return {
      grade: "A",
      status: "Pass",
      division: "First Division with Distinction",
      remark: "Remarks: Very good academic performance with distinction.",
    };
  } else if (percentage >= 70) {
    return {
      grade: "B+",
      status: "Pass",
      division: "First Division",
      remark: "Remarks: Above-average performance satisfying First Division criteria.",
    };
  } else if (percentage >= 60) {
    return {
      grade: "B",
      status: "Pass",
      division: "First Division",
      remark: "Remarks: Satisfactory performance satisfying First Division criteria.",
    };
  } else if (percentage >= 50) {
    return {
      grade: "C",
      status: "Pass",
      division: "Second Division",
      remark: "Remarks: Passed with Second Division standing.",
    };
  } else {
    return {
      grade: "D",
      status: "Pass",
      division: "Third Division (Pass)",
      remark: "Remarks: Passed with minimum qualifying marks.",
    };
  }
}

/**
 * Updates the Statement of Marks dynamically using DOM manipulation.
 */
function renderResult(name, scores, summary, evaluation) {
  outName.textContent = name;
  outDivision.textContent = evaluation.division;
  outTimestamp.textContent = new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
  outTotal.textContent = `${formatNumber(summary.total)} / ${summary.maxTotal}`;
  outPercentage.textContent = `${summary.percentage.toFixed(2)}%`;
  outGrade.textContent = evaluation.grade;
  outRemark.textContent = evaluation.remark;

  outStatus.textContent = evaluation.status;
  outStatus.classList.remove("status-pass", "status-fail");
  outStatus.classList.add(evaluation.status === "Pass" ? "status-pass" : "status-fail");

  outBreakdownBody.innerHTML = "";
  scores.forEach((item) => {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = item.label;

    const markCell = document.createElement("td");
    markCell.className = "num";
    markCell.textContent = formatNumber(item.mark);

    const maxCell = document.createElement("td");
    maxCell.className = "num";
    maxCell.textContent = String(MAX_MARKS_PER_SUBJECT);

    const statusCell = document.createElement("td");
    const passedSubject = item.mark >= PASS_MARK_PER_SUBJECT;
    statusCell.textContent = passedSubject ? "PASS" : "FAIL";
    statusCell.className = passedSubject ? "sub-pass" : "sub-fail";

    row.append(nameCell, markCell, maxCell, statusCell);
    outBreakdownBody.appendChild(row);
  });

  resultPlaceholder.hidden = true;
  resultContent.hidden = false;
}

function formatNumber(num) {
  return Number.isInteger(num) ? String(num) : num.toFixed(1);
}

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
if (printBtn) {
  printBtn.addEventListener("click", () => window.print());
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  handleCalculate();
});
