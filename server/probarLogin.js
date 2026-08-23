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

console.log(datos);