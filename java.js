document.getElementById("btnCalcular").addEventListener("click", () => {

    let monto = Number(document.getElementById("monto").value);
   let tasa = Number(document.getElementById("tasa").value);
    let tiempo = Number(document.getElementById("tiempo").value);

    let alerta = document.getElementById("alertaResultado");


    let tasaMensual = tasa / 12 / 100;

    let cuota =
        (monto * tasaMensual * Math.pow(1 + tasaMensual, tiempo)) /
        (Math.pow(1 + tasaMensual, tiempo) - 1);

    let totalPagado = cuota * tiempo;
    let interesTotal = totalPagado - monto;

    alerta.classList.remove("d-none");
alerta.innerHTML = `
    <strong>Cuota mensual:</strong> DOP ${cuota.toLocaleString("es-DO", { minimumFractionDigits: 2 })} <br>
    <strong>Total de intereses:</strong> DOP ${interesTotal.toLocaleString("es-DO", { minimumFractionDigits: 2 })}
`;
});
