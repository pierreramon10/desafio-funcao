//Desafio função
let saldoVitorias = ranking(200, 1)
let nivel = ""

function ranking(vitorias, derrotas){
    let totalVitorias = vitorias - derrotas
    return totalVitorias
}

if (saldoVitorias < 10){
    nivel = "Ferro"
}else if (saldoVitorias >= 10 && saldoVitorias < 20){
    nivel = "Bronze"
}else if (saldoVitorias >= 20 && saldoVitorias < 50){
    nivel = "Prata"
}else if (saldoVitorias >= 50 && saldoVitorias < 90){
    nivel = "Ouro"
}else if (saldoVitorias >= 90){
    nivel = "Diamante"
}

console.log("O herói tem saldo de", saldoVitorias, "e está no nível de", nivel)






