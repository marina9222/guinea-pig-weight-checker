"use strict";

// Elements
const form = document.getElementById("pigForm");
const resultBox = document.getElementById("result");
const weightError = document.getElementById("weightError");

function babyClassification(ageMonths, weight) {
  const ageWeeks = ageMonths * 4.3;
  const expected = 100 + 25 * ageWeeks; // newborn 100g, +25g per week

  const lower = expected * 0.8; // 20% below expected
  const upper = expected * 1.2; // 20% above expected

  // Classification
  if (weight < lower) {
    return {
      status: "underweight for age",
      cssClass: "underweight",
      details:
        "This is below the expected range for a baby of this age. Watch weight gain closely and consider seeing a vet.",
    };
  } else if (weight > upper) {
    return {
      status: "above average for age",
      cssClass: "obese",
      details:
        "This is above the expected range for a baby of this age. Babies mostly need steady growth; check diet and activity.",
    };
  } else {
    return {
      status: "normal for age",
      cssClass: "normal",
      details:
        "Within the expected range for a baby of this age. Most important is that the guinea pig is active, eating, and not losing weight.",
    };
  }
}

// Adult classification
function adultClassification(weight) {
  if (weight < 800) {
    return {
      status: "underweight",
      cssClass: "underweight",
      details:
        "Below the generally accepted adult range of 800–1500 g. Monitor food intake and consider a health check.",
    };
  } else if (weight <= 1500) {
    let extra =
      weight >= 900 && weight <= 1300
        ? "This is within the typical average band of 900–1300 g."
        : "Within the broad normal range of 800–1500 g, though slightly outside the 900–1300 g average band.";
    return {
      status: "normal weight",
      cssClass: "normal",
      details: extra,
    };
  } else {
    return {
      status: "obese",
      cssClass: "obese",
      details:
        "Above the generally accepted adult range of 800–1500 g. Discuss diet and exercise with a vet to avoid health issues.",
    };
  }
}
// Form submission handler
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const ageMonths = parseFloat(document.getElementById("ageMonths").value);
  const weight = parseFloat(document.getElementById("weight").value);

  weightError.textContent = "";
  resultBox.style.display = "none";
  resultBox.textContent = "";
  resultBox.className = "result";

  // Input validation
  if (isNaN(ageMonths) || ageMonths < 0) {
    weightError.textContent = "Please enter a valid age in months.";
    return;
  }

  if (isNaN(weight) || weight <= 0) {
    weightError.textContent = "Please enter a valid weight greater than 0.";
    return;
  }

  let result;
  if (ageMonths < 6) {
    result = babyClassification(ageMonths, weight);
  } else {
    result = adultClassification(weight);
  }

  const displayName = name || "Your guinea pig";
  const ageText = ageMonths.toFixed(1).replace(/\.0$/, "");
  // Display result
  resultBox.innerHTML =
    "<strong>" +
    displayName +
    "</strong> (" +
    ageText +
    " months, " +
    weight +
    " g) is <strong>" +
    result.status +
    "</strong>.<br>" +
    "<span>" +
    result.details +
    "</span>";

  resultBox.classList.add(result.cssClass);
  resultBox.style.display = "block";
});
