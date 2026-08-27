const respuesta = await fetch("http://localhost:3000/api/auth/login", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        email: "admin@gmail.com",
        password: "123456"
    })
});

const datos = await respuesta.json();

console.log("ESTADO LOGIN:", respuesta.status);
console.log("LOGIN:", datos);

if (datos.token) {

    const respuestaFichas = await fetch("http://localhost:3000/api/fichas", {
        headers: {
            "Authorization": `Bearer ${datos.token}`
        }
    });

    const fichas = await respuestaFichas.text();

    console.log("ESTADO FICHAS:", respuestaFichas.status);
    console.log("FICHAS:", fichas);

}