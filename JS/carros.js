// =====================================
// 1. CONEXION CON SUPABASE
// =====================================

const SUPABASE_URL = "https://mghqlwwkvfdfkmdzkvxx.supabase.co";

const SUPABASE_CLAVE = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1naHFsd3drdmZkZmttZHprdnh4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxNzEzMTQsImV4cCI6MjExMTc0NzMxNH0.G6y1FMRjL6t8uXrs813ZXtBIShwWP7aP0wpYxHQvSlg";

const { createClient } = window.supabase;

const clienteDB = createClient(
    SUPABASE_URL,
    SUPABASE_CLAVE
);


// =====================================
// 2. ELEMENTOS DEL HTML
// =====================================

const formulario = document.getElementById("formulario");
const buscador = document.getElementById("buscador");
const listaCarros = document.getElementById("listaCarros");


// =====================================
// 3. MOSTRAR CARROS
// =====================================

async function mostrarCarros(filtro = "") {

    listaCarros.innerHTML = "Cargando carros...";

    let consulta = clienteDB
        .from("carros")
        .select("*");

    if (filtro !== "") {
        consulta = consulta.ilike("nombre", `%${filtro}%`);
    }

    const { data, error } = await consulta;

    if (error) {
        listaCarros.innerHTML = "Error al cargar carros: " + error.message;
        console.log(error);
        return;
    }

    listaCarros.innerHTML = "";

    if (data.length === 0) {
        listaCarros.innerHTML = "No hay carros disponibles.";
        return;
    }

    data.forEach((carro) => {

        const tarjeta = document.createElement("div");

        tarjeta.className = "carro";

        tarjeta.innerHTML = `
            <h3>${carro.nombre}</h3>
            <p>${carro.descripcion || "Sin descripción"}</p>
            <p><strong>Precio:</strong> $${carro.precio}</p>
        `;

        if (carro.imagen) {
            const img = document.createElement("img");
            img.src = carro.imagen;
            img.alt = carro.nombre;
            img.style.width = "200px";
            tarjeta.appendChild(img);
        }

        listaCarros.appendChild(tarjeta);

    });
}


// =====================================
// 4. GUARDAR CARRO
// =====================================

formulario.addEventListener("submit", async (e) => {

    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const descripcion = document.getElementById("descripcion").value;
    const precio = document.getElementById("precio").value;
    const imagen = document.getElementById("imagen").value;

    const nuevoCarro = {
        nombre: nombre,
        descripcion: descripcion,
        precio: Number(precio),
        imagen: imagen
    };

    const { error } = await clienteDB
        .from("carros")
        .insert([nuevoCarro]);

    if (error) {
        alert("Error al guardar el carro");
        console.log(error);
        return;
    }

    alert("¡Carro guardado correctamente!");

    formulario.reset();

    mostrarCarros();

});


// =====================================
// 5. BUSCADOR DE CARROS
// =====================================

buscador.addEventListener("input", () => {

    mostrarCarros(buscador.value);

});


// =====================================
// 6. CARGAR CARROS AL INICIAR
// =====================================

mostrarCarros();