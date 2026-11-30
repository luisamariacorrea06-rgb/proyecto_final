const boton = document.getElementById("boton-tema");
 
boton.addEventListener("click", () => {
    const oscuro = document.body.classList.toggle("oscuro");
    boton.textContent = oscuro ? "Modo claro" : "Modo oscuro";
});
 
// Filtro de productos por categoría
const filtros = document.querySelectorAll(".filtro");
const productos = document.querySelectorAll(".producto");
 
filtros.forEach((filtro) => {
    filtro.addEventListener("click", () => {
        const categoria = filtro.dataset.filtro;
 
        filtros.forEach((f) => f.classList.remove("activo"));
        filtro.classList.add("activo");
 
        productos.forEach((p) => {
            p.hidden = !(categoria === "todos" || p.dataset.cat === categoria);
        });
    });
});