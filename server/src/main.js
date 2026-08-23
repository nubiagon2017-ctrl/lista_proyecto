console.log("ESTOY EN EL MAIN.JS DE CLIENTE");

import './style.css';
import axios from 'axios';

async function cargarTareas() {
  try {
    const respuesta = await axios.get('http://localhost:3000/api/tareas');
    const tareas = respuesta.data;

    const app = document.querySelector('#app');

    if (!app) return;

    app.innerHTML = `
      <div class="min-h-screen bg-gray-100 p-8 flex flex-col items-center">

        <h1 class="text-4xl font-bold text-blue-600 mb-6">
          Mis Tareas desde Express
        </h1>

        <div class="bg-white p-6 rounded-lg shadow-md w-full max-w-md">

          <div class="flex gap-2 mb-5">

            <input
              id="nuevaTarea"
              class="border p-2 rounded flex-1"
              placeholder="Nueva tarea"
            >

            <button
              id="btnAgregar"
              class="bg-blue-500 text-white px-3 rounded"
            >
              +
            </button>

          </div>

          <ul class="space-y-3">

            ${tareas.map(tarea => `
              <li class="flex items-center justify-between p-3 rounded border">

                <span class="${
                  tarea.completada
                    ? 'line-through text-gray-400'
                    : ''
                }">
                  ${tarea.titulo}
                </span>

                <div>

                  <button
                    class="btn-completar"
                    data-id="${tarea.id}"
                  >
                    ✓
                  </button>

                  <button
                    class="btn-eliminar"
                    data-id="${tarea.id}"
                  >
                    X
                  </button>

                </div>

              </li>
            `).join('')}

          </ul>

        </div>

      </div>
    `;

    // AGREGAR TAREA
    const botonAgregar = document.querySelector('#btnAgregar');

    botonAgregar?.addEventListener('click', async () => {

      alert("EL BOTÓN FUNCIONA");

      const input = document.querySelector('#nuevaTarea');

      if (!input || input.value.trim() === '') {
        alert("ESCRIBE UNA TAREA");
        return;
      }

      try {

        await axios.post(
          'http://localhost:3000/api/tarea',
          {
            titulo: input.value
          }
        );

        cargarTareas();

      } catch (error) {

        console.error('Error al agregar la tarea:', error);
        alert("ERROR AL AGREGAR LA TAREA");

      }
    });


    // COMPLETAR TAREA
    document
      .querySelectorAll('.btn-completar')
      .forEach(boton => {

        boton.addEventListener('click', async () => {

          const id = Number(boton.dataset.id);

          try {

            await axios.put(
              `http://localhost:3000/api/tarea/${id}`,
              {
                completada: true
              }
            );

            cargarTareas();

          } catch (error) {

            console.error(
              'Error al completar la tarea:',
              error
            );

          }

        });

      });


    // ELIMINAR TAREA
    document
      .querySelectorAll('.btn-eliminar')
      .forEach(boton => {

        boton.addEventListener('click', async () => {

          const id = Number(boton.dataset.id);

          try {

            await axios.delete(
              `http://localhost:3000/api/tarea/${id}`
            );

            cargarTareas();

          } catch (error) {

            console.error(
              'Error al eliminar la tarea:',
              error
            );

          }

        });

      });

  } catch (error) {

    console.error(
      'Error al conectar con el servidor:',
      error
    );

  }
}

console.log("MAIN.JS SE CARGÓ CORRECTAMENTE");

cargarTareas();