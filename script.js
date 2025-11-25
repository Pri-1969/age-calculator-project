document.getElementById("calculate").addEventListener("click", function () {
  // Reset errors
  document.getElementById("dayError").innerText = "";
  document.getElementById("monthError").innerText = "";
  document.getElementById("yearError").innerText = "";

  // Get values
  let day = document.getElementById("day").value;
  let month = document.getElementById("month").value;
  let year = document.getElementById("year").value;

  let valid = true;

  // Basic validation: empty inputs
  if (!day) {
    document.getElementById("dayError").innerText = "Required";
    valid = false;
  }
  if (!month) {
    document.getElementById("monthError").innerText = "Required";
    valid = false;
  }
  if (!year) {
    document.getElementById("yearError").innerText = "Required";
    valid = false;
  }

  if (!valid) return;

  // Convert inputs to numbers
  day = Number(day);
  month = Number(month);
  year = Number(year);

  // Validate day & month ranges
  if (day < 1 || day > 31) {
    document.getElementById("dayError").innerText = "Invalid day";
    return;
  }
  if (month < 1 || month > 12) {
    document.getElementById("monthError").innerText = "Invalid month";
    return;
  }

  // Create birthdate
  const birthDate = new Date(year, month - 1, day);
  const today = new Date();

  // Check if date is real (e.g. 31/04 invalid)
  if (
    birthDate.getDate() !== day ||
    birthDate.getMonth() !== month - 1 ||
    birthDate.getFullYear() !== year
  ) {
    document.getElementById("dayError").innerText = "Enter valid date";
    return;
  }

  // Check if date is in the future
  if (birthDate > today) {
    document.getElementById("yearError").innerText = "Date is in the future";
    return;
  }

  // Age calculation
  let ageYears = today.getFullYear() - birthDate.getFullYear();
  let ageMonths = today.getMonth() - birthDate.getMonth();
  let ageDays = today.getDate() - birthDate.getDate();

  // Fix negative days
  if (ageDays < 0) {
    ageMonths--;
    let prevMonthDays = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    ageDays += prevMonthDays;
  }

  // Fix negative months
  if (ageMonths < 0) {
    ageYears--;
    ageMonths += 12;
  }

  // Display results
  document.getElementById("years").innerText = ageYears;
  document.getElementById("months").innerText = ageMonths;
  document.getElementById("days").innerText = ageDays;
});
