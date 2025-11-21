// Año automático en el footer
document.getElementById("year").textContent = new Date().getFullYear();

// Formulario (simulación de envío)
const form = document.getElementById("contactForm");

form.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value;

  alert(`¡Gracias ${name}! Tu mensaje ha sido enviado exitosamente.`);
  form.reset();
});
