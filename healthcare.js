const form = document.getElementById("healthForm");
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const data = {
    name: document.getElementById("patientname").value,
    dob: document.getElementById("dob").value,
    gender: document.querySelector('input[name="gender"]:checked')?.value || "Not specified",
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    description: document.getElementById("desp").value
  };

  console.log(data);


  const response = getAutoResponse(data.description);
  alert(response);
});


function getAutoResponse(text) {
  const msg = text.toLowerCase();
  if (msg.includes("fever")) {
    return "Your request is marked for general physician consultation.";

  }
  if (msg.includes("diabetes")) {
    return "A specialist consultation is recommended.";
  }
  if (msg.includes("emergency")) {
    return "High priority case. Our team will contact you immediately.";

  }
  if (msg.includes("cough")) {
    return "Your request is marked for general physician consultation.";
  }
  return "Thank you. Your appointment request has been received.";
}


