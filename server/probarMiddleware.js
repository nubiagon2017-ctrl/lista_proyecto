const login = await fetch("http://localhost:3000/api/auth/login", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        email: "admin@gmail.com",
        password: "123456"
    })
});

const datosLogin = await login.json();

console.log("Login:", datosLogin.mensaje);

const token = datosLogin.token;

const respuesta = await fetch("http://localhost:3000/api/fichas", {
    headers: {
        Authorization: `Bearer ${token}`
    }
});

const datosFichas = await respuesta.json();

console.log("Código fichas:", respuesta.status);
console.log("Respuesta fichas:", datosFichas);