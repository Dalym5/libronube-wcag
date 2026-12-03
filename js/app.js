/* ===== Modo claro / oscuro ===== */
const botonTema = document.getElementById('tema');

function aplicarTema(tema) {
  document.documentElement.dataset.tema = tema;
  if (botonTema) {
    const oscuro = tema === 'oscuro';
    botonTema.setAttribute('aria-pressed', String(oscuro));
    botonTema.textContent = oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
  }
}

let temaGuardado = 'claro';
try {
  temaGuardado = localStorage.getItem('tema') || 'claro';
} catch (e) { /* sin almacenamiento: usamos claro */ }
aplicarTema(temaGuardado);

if (botonTema) {
  botonTema.addEventListener('click', () => {
    const nuevo = document.documentElement.dataset.tema === 'oscuro' ? 'claro' : 'oscuro';
    aplicarTema(nuevo);
    try { localStorage.setItem('tema', nuevo); } catch (e) {}
  });
}

/* ===== Validación del formulario de login ===== */
const formLogin = document.getElementById('form-login');

if (formLogin) {
  const correo = document.getElementById('correo');
  const clave = document.getElementById('clave');
  const resumen = document.getElementById('resumen-errores');
  const estado = document.getElementById('estado');
  const verClave = document.getElementById('ver-clave');

  verClave.addEventListener('change', () => {
    clave.type = verClave.checked ? 'text' : 'password';
  });

  function mostrarError(campo, mensaje) {
    campo.setAttribute('aria-invalid', 'true');
    document.getElementById(campo.id + '-error').textContent = mensaje;
  }

  function limpiarError(campo) {
    campo.removeAttribute('aria-invalid');
    document.getElementById(campo.id + '-error').textContent = '';
  }

  formLogin.addEventListener('submit', (e) => {
    e.preventDefault();
    estado.textContent = '';
    [correo, clave].forEach(limpiarError);

    const errores = [];

    if (correo.value.trim() === '') {
      errores.push([correo, 'El correo es obligatorio. Escribe tu correo electrónico.']);
    } else if (!/^\S+@\S+\.\S+$/.test(correo.value.trim())) {
      errores.push([correo, 'El correo no es válido. Usa un formato como nombre@correo.com.']);
    }

    if (clave.value === '') {
      errores.push([clave, 'La contraseña es obligatoria. Escribe tu contraseña.']);
    } else if (clave.value.length < 8) {
      errores.push([clave, 'La contraseña es muy corta. Debe tener al menos 8 caracteres.']);
    } else if (!/\d/.test(clave.value)) {
      errores.push([clave, 'La contraseña debe incluir al menos un número.']);
    }

    if (errores.length > 0) {
      errores.forEach(([campo, msg]) => mostrarError(campo, msg));
      resumen.hidden = false;
      resumen.textContent = errores.length === 1
        ? 'Hay 1 error en el formulario. Corrígelo para continuar.'
        : 'Hay ' + errores.length + ' errores en el formulario. Corrígelos para continuar.';
      errores[0][0].focus();
    } else {
      resumen.hidden = true;
      resumen.textContent = '';
      estado.textContent = 'Ingreso exitoso. Redirigiendo a tu biblioteca...';
      setTimeout(() => { window.location.href = 'biblioteca.html'; }, 1500);
    }
  });
}

/* ===== Biblioteca ===== */
const formLibro = document.getElementById('form-libro');

if (formLibro) {
  const lista = document.getElementById('lista-libros');
  const sinLibros = document.getElementById('sin-libros');
  const estadoLibro = document.getElementById('estado-libro');
  const resumenLibro = document.getElementById('resumen-errores');
  const encabezadoLista = document.getElementById('mis-libros');
  const titulo = document.getElementById('titulo');
  const autor = document.getElementById('autor');
  const genero = document.getElementById('genero');
  const errorEstado = document.getElementById('estado-lectura-error');

  let libros = [
    { titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', genero: 'Novela', estado: 'Leído' },
    { titulo: 'Dune', autor: 'Frank Herbert', genero: 'Ciencia ficción', estado: 'Leyendo' },
    { titulo: 'El Hobbit', autor: 'J. R. R. Tolkien', genero: 'Fantasía', estado: 'Por leer' }
  ];

  function dibujarLibros() {
    lista.innerHTML = '';
    sinLibros.hidden = libros.length > 0;

    libros.forEach((libro, i) => {
      const li = document.createElement('li');
      li.className = 'tarjeta';

      const cuerpo = document.createElement('div');
      cuerpo.className = 'cuerpo';

      const h3 = document.createElement('h3');
      h3.textContent = libro.titulo;

      const pAutor = document.createElement('p');
      pAutor.textContent = libro.autor + ' · ' + libro.genero;

      const pEstado = document.createElement('p');
      const etiqueta = document.createElement('span');
      etiqueta.className = 'etiqueta-estado';
      etiqueta.textContent = 'Estado: ' + libro.estado;
      pEstado.appendChild(etiqueta);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-eliminar';
      btn.textContent = 'Eliminar';
      btn.setAttribute('aria-label', 'Eliminar el libro ' + libro.titulo);
      btn.addEventListener('click', () => {
        const nombre = libros[i].titulo;
        libros.splice(i, 1);
        dibujarLibros();
        estadoLibro.textContent = 'Se eliminó el libro ' + nombre + '.';
        encabezadoLista.focus();
      });

      cuerpo.append(h3, pAutor, pEstado, btn);
      li.appendChild(cuerpo);
      lista.appendChild(li);
    });
  }

  function marcarError(campo, mensaje) {
    campo.setAttribute('aria-invalid', 'true');
    document.getElementById(campo.id + '-error').textContent = mensaje;
  }

  function quitarError(campo) {
    campo.removeAttribute('aria-invalid');
    document.getElementById(campo.id + '-error').textContent = '';
  }

  formLibro.addEventListener('submit', (e) => {
    e.preventDefault();
    estadoLibro.textContent = '';
    [titulo, autor, genero].forEach(quitarError);
    errorEstado.textContent = '';

    const elegido = formLibro.querySelector('input[name="estado"]:checked');
    const errores = [];

    if (titulo.value.trim().length < 2) {
      errores.push([titulo, 'El título es obligatorio y debe tener al menos 2 caracteres.']);
    }
    if (autor.value.trim().length < 3) {
      errores.push([autor, 'El autor es obligatorio y debe tener al menos 3 caracteres.']);
    }
    if (genero.value === '') {
      errores.push([genero, 'Selecciona un género de la lista.']);
    }
    if (!elegido) {
      errores.push([formLibro.querySelector('input[name="estado"]'), 'Selecciona el estado de lectura.']);
      errorEstado.textContent = 'Selecciona el estado de lectura: por leer, leyendo o leído.';
    }

    if (errores.length > 0) {
      errores.forEach(([campo, msg]) => {
        if (campo.name !== 'estado') marcarError(campo, msg);
      });
      resumenLibro.hidden = false;
      resumenLibro.textContent = errores.length === 1
        ? 'Hay 1 error en el formulario. Corrígelo para continuar.'
        : 'Hay ' + errores.length + ' errores en el formulario. Corrígelos para continuar.';
      errores[0][0].focus();
      return;
    }

    resumenLibro.hidden = true;
    resumenLibro.textContent = '';
    libros.push({
      titulo: titulo.value.trim(),
      autor: autor.value.trim(),
      genero: genero.value,
      estado: elegido.value
    });
    dibujarLibros();
    estadoLibro.textContent = 'Libro agregado correctamente: ' + titulo.value.trim() + '.';
    formLibro.reset();
    titulo.focus();
  });

  dibujarLibros();
}