const boton = document.getElementById("boton-tema");
 
boton.addEventListener("click", () => {
    const oscuro = document.body.classList.toggle("oscuro");
    boton.textContent = oscuro ? "Modo claro" : "Modo oscuro";
});
 