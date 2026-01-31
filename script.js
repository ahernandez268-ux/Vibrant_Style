function irContacto() {
  document.getElementById("contacto")
    .scrollIntoView({ behavior: "smooth" });
}

document.getElementById("formulario").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("✨ Gracias por reservar con Vibrant Style. Te contactaremos pronto.");
  this.reset();
});
