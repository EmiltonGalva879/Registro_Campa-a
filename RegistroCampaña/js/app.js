const SUPABASE_URL = "https://iixeseszyofzykocodlm.supabase.co";
const SUPABASE_KEY = "sb_publishable_XgjoFs5fvWxEPnRJBwtJJA_Jod7v4f2";

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Registrar Iglesia
async function registrar() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password
    });

    if (error) alert(error.message);
    else alert("Iglesia registrada correctamente");
}

// Login
async function login() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) alert(error.message);
    else window.location.href = "dashboard.html";
}

// Guardar Registro
async function guardarRegistro() {
    const nombre = document.getElementById("nombrePersona").value;
    const direccion = document.getElementById("direccion").value;
    const telefono = document.getElementById("telefono").value;
    const tipo = document.getElementById("tipo").value;
    const acompanante = document.getElementById("acompanante").value;

    const { error } = await supabase
        .from("registros")
        .insert([{ nombre, direccion, telefono, tipo_asistencia: tipo, acompanante }]);

    if (error) alert(error.message);
    else {
        alert("Registro guardado");
        window.location.href = "dashboard.html";
    }
}

// Mostrar registros
async function cargarRegistros() {
    const { data, error } = await supabase
        .from("registros")
        .select("*");

    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    data.forEach(r => {
        lista.innerHTML += `<p>${r.nombre} - ${r.tipo_asistencia}</p>`;
    });
}

// Funciones extras
function toggleAcompanante() {
    const tipo = document.getElementById("tipo").value;
    const campo = document.getElementById("acompanante");
    campo.disabled = tipo === "Asistió solo";
}

function irRegistro() {
    window.location.href = "registro.html";
}

function volver() {
    window.location.href = "dashboard.html";
}

async function logout() {
    await supabase.auth.signOut();
    window.location.href = "index.html";
}