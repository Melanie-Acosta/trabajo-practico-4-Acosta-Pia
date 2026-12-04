enum EstadoPedido {
    Pendiente = "Pendiente",
    Enviado = "Enviado",
    Entregado = "Entregado"
}

let estadoActual: EstadoPedido = EstadoPedido.Pendiente;

type DiaSemana = "Lunes" | "Martes" | "Miércoles" | "Jueves" | "Viernes";

let dia: DiaSemana = "Lunes";

console.log("Estado del pedido:", estadoActual);
console.log("Día de la semana:", dia);

estadoActual = EstadoPedido.Enviado;
dia = "Viernes";

console.log("Nuevo estado del pedido:", estadoActual);
console.log("Nuevo día de la semana:", dia);