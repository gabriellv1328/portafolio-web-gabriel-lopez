// ---------- MENÚ DEL CELULAR ----------
// el botón ☰ muestra y esconde el menú
var botonMenu = document.getElementById("boton-menu");
var menu = document.getElementById("menu");

botonMenu.onclick = function () {
  menu.classList.toggle("abierto");
};

// cuando se da clic en un link del menú, se cierra solo
var linksMenu = document.querySelectorAll("#menu a");
for (var i = 0; i < linksMenu.length; i++) {
  linksMenu[i].onclick = function () {
    menu.classList.remove("abierto");
  };
}


// ---------- FILTROS DE LA GALERÍA ----------
// recibe la categoría (todos, social, editorial, packaging, campana)
function filtrar(categoria) {
  var botones = document.querySelectorAll(".filtro");
  var trabajos = document.querySelectorAll(".trabajo");

  // pinta de azul solo el botón de la categoría que se eligió
  for (var i = 0; i < botones.length; i++) {
    botones[i].classList.remove("activo");
    if (botones[i].getAttribute("data-categoria") == categoria) {
      botones[i].classList.add("activo");
    }
  }

  // muestra los trabajos de esa categoría y esconde los demás
  for (var j = 0; j < trabajos.length; j++) {
    if (categoria == "todos" || trabajos[j].getAttribute("data-categoria") == categoria) {
      trabajos[j].style.display = "block";
    } else {
      trabajos[j].style.display = "none";
    }
  }
}


// ---------- IMAGEN GRANDE ----------
var ventana = document.getElementById("ventana");
var ventanaImagen = document.getElementById("ventana-imagen");
var ventanaTexto = document.getElementById("ventana-texto");
var todosLosTrabajos = document.querySelectorAll(".trabajo");

// al hacer clic en una imagen de la galería se abre la ventana
for (var k = 0; k < todosLosTrabajos.length; k++) {
  todosLosTrabajos[k].onclick = function () {
    var imagen = this.querySelector("img");
    ventanaImagen.src = imagen.src;
    ventanaTexto.innerHTML = imagen.alt; // el texto sale del alt de la imagen
    ventana.style.display = "flex";
  };
}

// se cierra con la X o haciendo clic en el fondo negro
ventana.onclick = function () {
  ventana.style.display = "none";
};


// ---------- AÑO DEL FOOTER ----------
document.getElementById("anio").innerHTML = new Date().getFullYear();



// ---------- BOTÓN DE VOLVER ARRIBA ----------
// aparece cuando se baja más allá del header y se esconde arriba del todo
var botonSubir = document.getElementById("boton-subir");

window.onscroll = function () {
  if (window.scrollY > 150) {
    botonSubir.classList.add("visible");
  } else {
    botonSubir.classList.remove("visible");
  }
};
