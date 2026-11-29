
document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const user = {
    fullName: document.getElementById("fullName").value,
    email: document.getElementById("email").value,
    enrolleeType: document.getElementById("enrolleeType").value
  };
  console.log("Registered:", user);
  alert("Registered as: " + user.enrolleeType);
});
