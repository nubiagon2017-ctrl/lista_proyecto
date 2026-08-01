import './style.css';

async function cargarTareas() {
  try {
    const respuesta = await fetch('http://localhost:3000/api/tareas');
    const tareas = await respuesta.json();

    const app = document.querySelector<HTMLDivElement>('#app');
    if (!app) return;

    app.innerHTML = `
      <div class="min-h-screen bg-gray-100 p-8 flex flex-col items-center">
        <h1 class="text-4xl font-bold text-blue-600 mb-6">
          Mis Tareas desde Express
        </h1>

        <div class="bg-white p-6 rounded-lg shadow-md w-full max-w-md">

          <div class="flex gap-2 mb-5">
            <input id="nuevaTarea" class="border p-2 rounded flex-1" placeholder="Nueva tarea">

            <button id="btnAgregar" class="bg-blue-500 text-white px-3 rounded">
              +
            </button>
          </div>

          <ul class="space-y-3">
            ${tareas.map((tarea:any) => `
              <li class="flex items-center justify-between p-3 rounded border">

                <span class="${tarea.completada ? 'line-through text-gray-400' : ''}">
                  ${tarea.titulo}
                </span>

                <div>
                <button 
  class="btn-completar"
  data-id="${tarea.id}">
  ✓
</button>

<button 
  class="btn-eliminar"
  data-id="${tarea.id}">
  X
</button>
                  
                </div>

              </li>
            `).join('')}
          </ul>

        </div>
      </div>
    `;


    document.querySelector('#btnAgregar')?.addEventListener('click', async () => {

      const input = document.querySelector<HTMLInputElement>('#nuevaTarea');

      if (!input || input.value.trim() === '') return;

      await fetch('http://localhost:3000/api/tarea', {
        method:'POST',
        headers:{
          'Content-Type':'application/json'
        },
        body: JSON.stringify({
          titulo: input.value
        })
      });

      cargarTareas();
    });


    document.querySelectorAll('.btn-completar').forEach((boton)=>{

      boton.addEventListener('click', async ()=>{

        const id = Number((boton as HTMLElement).dataset.id);

        await fetch(`http://localhost:3000/api/tarea/${id}`,{
          method:'PUT',
          headers:{
            'Content-Type':'application/json'
          },
          body: JSON.stringify({
            completada:true
          })
        });

        cargarTareas();

      });

    });


    document.querySelectorAll('.btn-eliminar').forEach((boton)=>{

      boton.addEventListener('click', async ()=>{

        const id = Number((boton as HTMLElement).dataset.id);

        await fetch(`http://localhost:3000/api/tarea/${id}`,{
          method:'DELETE'
        });

        cargarTareas();

      });

    });


  } catch(error){
    console.error("Error al conectar con el servidor:", error);
  }
}


cargarTareas();