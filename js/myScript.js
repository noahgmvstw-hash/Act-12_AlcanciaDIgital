//Garcia Mendez Eric Noe Act-12 Alcancia digital

// Cargar datos desde LocalStorage
let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];
let total = Number(localStorage.getItem("total")) || 0;

const monto = document.getElementById("monto");
const retiro = document.getElementById("retiro");
const btnGuardar = document.getElementById("btnGuardar");
const btnRetirar = document.getElementById("btnRetirar");
const totalTexto = document.getElementById("total");
const lista = document.getElementById("lista");

// Mostrar información actual
function actualizarPantalla(){
    totalTexto.textContent = "$" + total;
    lista.innerHTML = "";
    
    movimientos.forEach(m => {
        let p = document.createElement("p");
        p.textContent = m;
        lista.appendChild(p);
    });
}

actualizarPantalla();

// Guardar dinero
btnGuardar.addEventListener("click", function(){
    let cantidad = Number(monto.value);
    total += cantidad;
    movimientos.push("Ahorraste: $" + cantidad);

    localStorage.setItem("total", total);
    localStorage.setItem("movimientos", JSON.stringify(movimientos));

    actualizarPantalla();
});

// Retirar dinero
btnRetirar.addEventListener("click", function(){
    let cantidad = Number(retiro.value);

    if(cantidad <= 0 || retiro.value === ""){
        alert("Ingresa una cantidad válida.");
        return;
    }

    if(cantidad > total){
        alert("No puedes retirar más de lo que tienes ahorrado.");
        return;
    }

    total -= cantidad;
    movimientos.push("Retiraste: $" + cantidad);

    localStorage.setItem("total", total);
    localStorage.setItem("movimientos", JSON.stringify(movimientos));

    retiro.value = "";
    actualizarPantalla();
});