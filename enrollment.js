// Shared by the enrollment and contact forms
function showError(field) {
  const label = field.closest("label");
  if (!label) return;
  let note = label.querySelector(".err");
  if (!note) { note = document.createElement("small"); note.className = "err"; label.append(note); }
  const v = field.validity;
  note.textContent = v.valid ? "" : v.valueMissing ? "This field is required." : field.type === "email" ? "Enter a valid email, e.g. name@example.com" : field.type === "tel" ? "Enter 10 to 17 digits, e.g. 03001234567" : "Please check this value.";
}
function connect(form, type) {
  const btn = form.querySelector("button"), status = form.querySelector(".status");
  let requestId = crypto.randomUUID();
  form.addEventListener("invalid", e => { form.classList.add("tried"); showError(e.target); }, true);
  form.addEventListener("input", e => { if (form.classList.contains("tried")) showError(e.target); });
  form.onsubmit = async e => {
    e.preventDefault();
    status.className = "status wide";
    const data = Object.fromEntries(new FormData(form));
    if (type === "enroll" && !(data.age >= 3)) return status.textContent = "Please check the date of birth (minimum age 3).";
    if (!CONFIG.scriptUrl) return status.textContent = "Online form is not connected yet. Please contact us on WhatsApp.";
    btn.disabled = true; status.textContent = "Sending…";
    try {
      const res = await fetch(CONFIG.scriptUrl, { method: "POST", body: JSON.stringify({ ...data, type, requestId }) });
      const out = await res.json();
      if (!out.ok) throw new Error(out.error);
      status.textContent = "Received successfully. Reference: " + out.id;
      status.classList.add("good");
      form.reset(); form.classList.remove("tried"); requestId = crypto.randomUUID();
    } catch (err) { status.textContent = "Could not send. Check your internet and try again, or WhatsApp 0307 4700942."; }
    btn.disabled = false;
  };
}

const dob = $("[name=dob]");
dob.max = new Date().toISOString().slice(0, 10);
dob.onchange = () => $("[name=age]").value = dob.value ? Math.floor((Date.now() - new Date(dob.value)) / 31557600000) : "";
connect($("#enrollForm"), "enroll");
