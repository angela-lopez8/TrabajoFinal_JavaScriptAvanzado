
if (document.getElementById("map")) {

    let map = L.map('map').setView([-37.8112114, 144.9648829], 14);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: 'OpenStreetMap'
    }).addTo(map);

    L.marker([-37.8112114, 144.9648829]).addTo(map)
        .bindPopup("Tienda Aesop")
        .openPopup();

    let options = {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0
    };

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(success, error, options);
    } else {
        alert("Geolocalización no disponible");
    }

    function success(position) {
        let latitude = position.coords.latitude;
        let longitude = position.coords.longitude;

        L.marker([latitude, longitude])
            .addTo(map)
            .bindPopup("Tu ubicación");

        L.Routing.control({
            waypoints: [
                L.latLng(38.8739,-6.9708),
                L.latLng(-37.8112114, 144.9648829)
            ],
            language: 'es'
        }).addTo(map);
    }

    function error() {
        alert("No se pudo obtener tu ubicación");
    }
}

function cargar() {
    let xhttp = new XMLHttpRequest();

    xhttp.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {
            mostrar(this);
        }
    };

    xhttp.open("GET", "noticias.xml", true);
    xhttp.send();
}

function mostrar(xml) {
    let objHttp = xml.responseXML;
    let cadena = "";

    let fichas = objHttp.getElementsByTagName("ficha");

    for (let i = 0; i < fichas.length; i++) {

        let nombre = fichas[i].getElementsByTagName("nombre")[0].textContent;
        let texto = fichas[i].getElementsByTagName("texto")[0].textContent;
        let ciudad = fichas[i].getElementsByTagName("ciudad")[0].textContent;

        let año = fichas[i].getElementsByTagName("año");
        let añoTexto = año.length > 0 ? año[0].textContent : "";

        cadena += `
            <div class="noticia">
                <h3>${nombre}</h3>
                <p>${texto}</p>
                <p><strong>Ciudad:</strong> ${ciudad}</p>
                <p><strong>Año:</strong> ${añoTexto}</p>
                <hr>
            </div>
        `;
    }

    document.getElementById("noticias").innerHTML = 
    cadena;
    
}

cargar();

// cargar();

function validarFormulario(event){

    event.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let apellidos = document.getElementById("apellidos").value.trim();
    let telefono = document.getElementById("telefono").value.trim();
    let email = document.getElementById("email").value.trim();

    let regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{1,15}$/;
    let regexApellidos = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{1,40}$/;
    let regexTelefono = /^[0-9]{9}$/;
    let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!regexNombre.test(nombre)){
        alert("Nombre incorrecto");
        return;
    }

    if(!regexApellidos.test(apellidos)){
        alert("Apellidos incorrectos");
        return;
    }

    if(!regexTelefono.test(telefono)){
        return;
    }

    if(!regexEmail.test(email)){
        alert("Email incorrecto");
        return;
    }

  document.getElementById("errorPrivacidad").textContent = "";

    let privacidad = document.getElementById("privacidad").checked;

    if(!privacidad){
    document.getElementById("errorPrivacidad").textContent =
    "Debes aceptar la política de privacidad";

    return;

        
    }

    alert("Formulario enviado correctamente");
}

    document.querySelector("form").addEventListener("submit", validarFormulario);


    let producto = document.getElementById("producto");
    let plazo = document.getElementById("plazo");
    let extras = document.querySelectorAll(".extras");

    producto.addEventListener("change", calcularPresupuesto);
    plazo.addEventListener("input", calcularPresupuesto);

    extras.forEach(extra => {
    extra.addEventListener("change", calcularPresupuesto);
    });

    function calcularPresupuesto(){

    let precioBase = parseInt(producto.value);

    let dias = parseInt(plazo.value) || 0;

    let totalExtras = 0;

    extras.forEach(extra => {
        if(extra.checked){
            totalExtras += parseInt(extra.value);
        }
    });

    let descuento = 0;


    if(dias > 30){
        descuento = 10;
    }

    let total = precioBase + totalExtras - descuento;

    document.getElementById("presupuesto").textContent = total;
}