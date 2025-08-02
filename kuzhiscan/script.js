function scanHoles() {
  const fileInput = document.getElementById("appamInput");
  const result = document.getElementById("result");
  const image = document.getElementById("appamImage");

  if (!fileInput.files[0]) {
    result.textContent = "Please upload an appam image.";
    return;
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    image.src = e.target.result;
    const holes = Math.floor(Math.random() * 30) + 1;
    const msg = holes > 15 ? "Holy appam! 🍩" : "Needs more holes 🕳️";
    result.innerHTML = `<strong>Detected Holes:</strong> ${holes}<br/><em>${msg}</em>`;
  };
  reader.readAsDataURL(fileInput.files[0]);
}
