import './style.css';
import axios from 'axios';

async function cargarTareas() {
  try {
    console.log('CARGANDO TAREAS...');

    const respuesta = await axios.get(
      'http://localhost:3000/api/tareas'
    );

    const tareas = respuesta.data;

    console.log('TAREAS RECIBIDAS:', tareas);

    const app = document.querySelector('#app');

    if (!app) {
      console.error('NO SE ENCONTRO #app');
      return;
    }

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
              type="button"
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

                <div class="flex gap-2">

                  <button
                    class="btn-completar bg-green-500 text-white px-2 rounded"
                    data-id="${tarea.id}"
                    type="button"
                  >
                    ✓
                  </button>

                  <button
                    class="btn-eliminar bg-red-500 text-white px-2 rounded"
                    data-id="${tarea.id}"
                    type="button"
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

    // =====================================
    // AGREGAR TAREA - POST
    // =====================================

    const botonAgregar = document.querySelector('#btnAgregar');

    botonAgregar?.addEventListener('click', async () => {

      console.log('SE PRESIONÓ EL BOTÓN +');

      const input = document.querySelector('#nuevaTarea');

      if (!input || input.value.trim() === '') {
        console.log('EL CAMPO ESTA VACIO');
        return;
      }

      try {

        const respuesta = await axios.post(
          'http://localhost:3000/api/tarea',
          {
            titulo: input.value.trim()
          }
        );

        console.log('POST REALIZADO:', respuesta.data);

        input.value = '';

        await cargarTareas();

      } catch (error) {

        console.error(
          'ERROR AL AGREGAR LA TAREA:',
          error
        );

      }

    });

    // =====================================
    // COMPLETAR TAREA - PUT
    // =====================================

    document
      .querySelectorAll('.btn-completar')
      .forEach(boton => {

        boton.addEventListener('click', async () => {

          const id = Number(boton.dataset.id);

          console.log('SE PRESIONÓ ✓ PARA ID:', id);

          try {

            const respuesta = await axios.put(
              `http://localhost:3000/api/tarea/${id}`,
              {
                completada: true
              }
            );

            console.log(
              'PUT REALIZADO:',
              respuesta.data
            );

            await cargarTareas();

          } catch (error) {

            console.error(
              'ERROR AL COMPLETAR LA TAREA:',
              error
            );

          }

        });

      });

    // =====================================
    // ELIMINAR TAREA - DELETE
    // =====================================

    document
      .querySelectorAll('.btn-eliminar')
      .forEach(boton => {

        boton.addEventListener('click', async () => {

          const id = Number(boton.dataset.id);

          console.log(
            'SE PRESIONÓ X PARA ID:',
            id
          );

          try {

            const respuesta = await axios.delete(
              `http://localhost:3000/api/tarea/${id}`
            );

            console.log(
              'DELETE REALIZADO:',
              respuesta.data
            );

            await cargarTareas();

          } catch (error) {

            console.error(
              'ERROR AL ELIMINAR LA TAREA:',
              error
            );

          }

        });

      });

  } catch (error) {

    console.error(
      'ERROR AL CONECTAR CON EL SERVIDOR:',
      error
    );

  }
}

console.log('MAIN.JS DEL CLIENTE CARGADO');

cargarTareas();