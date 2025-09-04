function Calcular(){
    let n1 = parseFloat(document.getElementById("n1").value);
    let n2 = parseFloat(document.getElementById("n2").value);
    let operacion = document.getElementById("operacion").value;
    const resultado = document.getElementById("resultado");

    switch (operacion){
        case "suma":
            resultado.innerHTML = n1 + n2;
            break;
        case "resta":
            resultado.innerHTML = n1 - n2;
            break;
        case "multiplicacion":
            resultado.innerHTML = n1 * n2;
            break;
        case "division":
            if (n2 == 0){
                resultado.innerHTML = "Error";
            }
            else{
                resultado.innerHTML = n1 / n2;
            }
            break;
    }
}