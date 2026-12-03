"use strict";

(() => {
  const form = document.querySelector("#event-poll");
  if (!form) return;

  const button = document.querySelector("#poll-submit");
  const status = document.querySelector("#poll-status");
  const storageNote = document.querySelector("#storage-note");
  const thoughts = document.querySelector("#event-thoughts");
  const groups = [...form.querySelectorAll(".poll-field")];
  const endpoint = (window.POLL_CONFIG?.endpoint || "").trim();
  const storageKey = "ufc250-poll-response";
  const buttonLabel = endpoint ? "Submit response" : "Save response";
  let attempted = false;
  let saving = false;

  // Without JavaScript, controls stay disabled rather than appearing to submit.
  form.noValidate = true;
  button.disabled = false;
  button.textContent = buttonLabel;
  storageNote.textContent = endpoint
    ? "Your response will be sent to this website's configured poll service."
    : "This poll currently saves only your latest response on this device. It is not sent to a shared database.";

  function validateGroup(group) {
    const controls = [...group.querySelectorAll("input, select, textarea")];
    const error = group.querySelector(".field-error");
    if (controls.includes(thoughts)) {
      thoughts.setCustomValidity(thoughts.value.trim().length < 10
        ? "Enter at least 10 characters, excluding surrounding spaces."
        : "");
    }
    const invalid = controls.find(control => !control.validity.valid);
    controls.forEach(control => {
      if (invalid) control.setAttribute("aria-invalid", "true");
      else control.removeAttribute("aria-invalid");
    });
    error.hidden = !invalid;
    error.textContent = invalid ? invalid.validationMessage : "";
    return invalid;
  }

  // After the first attempt, correct error messages as the visitor edits.
  ["input", "change"].forEach(eventName => {
    form.addEventListener(eventName, event => {
      if (!attempted || saving) return;
      const group = event.target.closest(".poll-field");
      if (group) validateGroup(group);
      status.textContent = "";
    });
  });

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (saving) return;
    attempted = true;
    const errors = groups.map(validateGroup).filter(Boolean);
    if (errors.length) {
      status.textContent = `Please complete the ${errors.length} highlighted ${errors.length === 1 ? "field" : "fields"}.`;
      errors[0].focus();
      return;
    }

    const data = new FormData(form);
    const response = {
      favoriteFight: data.get("favoriteFight"),
      favoriteFighter: data.get("favoriteFighter"),
      favoriteMoment: data.get("favoriteMoment"),
      thoughts: data.get("thoughts").trim(),
      rating: Number(data.get("rating")),
      consent: data.get("consent") === "on",
      submittedAt: new Date().toISOString()
    };
    saving = true;
    button.disabled = true;
    button.textContent = "Saving…";
    status.textContent = "Saving your response…";

    try {
      if (endpoint) {
        const url = new URL(endpoint, window.location.href);
        if (url.protocol !== "https:") throw new Error("Use an HTTPS poll endpoint.");
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 15000);
        try {
          const result = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response),
            signal: controller.signal
          });
          if (!result.ok) throw new Error("The poll service did not accept the response.");
        } finally {
          clearTimeout(timeout);
        }
        status.textContent = "Thank you! Your response was sent successfully.";
      } else {
        // Store one response only; a successful write is required for success.
        localStorage.setItem(storageKey, JSON.stringify(response));
        status.textContent = "Thank you! Your response was saved on this device only. It was not sent to a shared database.";
      }
      form.reset();
      thoughts.setCustomValidity("");
      attempted = false;
      status.focus();
    } catch (error) {
      status.textContent = endpoint
        ? "We could not confirm your submission. Your answers are still here. Check your connection before trying again."
        : "Your browser could not save the response. Your answers are still here. Check that browser storage is allowed and try again.";
      status.focus();
    } finally {
      saving = false;
      button.disabled = false;
      button.textContent = buttonLabel;
    }
  });
})();
