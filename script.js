function updateJson() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  let jsonData = {
    nombre: name,
    correo: email,
    mensaje: message
  };

  let jsonString = JSON.stringify(jsonData, null, 2);

  document.getElementById("jsonData").textContent = jsonString;
}