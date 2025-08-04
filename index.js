function calcularPartidas(vitorias, derrotas){
    let rankeada
    let saldo = vitorias - derrotas
    if(saldo <= 10){
        rankeada = "ferro"
    }
    else if(saldo <= 20){
        rankeada = "bronze"
    }
    else if(saldo <= 50){
        rankeada = "prata"
    }
    else if(saldo <= 80){
        rankeada = "ouro"
    }
    else if(saldo <= 90){
        rankeada = "diamante"
    }
    else if(saldo <= 100){
        rankeada = "lendário"
    }
    else{
        rankeada = "imortal"
    }
    console.log("O herói tem de saldo de " + saldo + " e está no nível de " + rankeada)
}


let jogadas = [
    {win:33, lose:27},
    {win:43, lose:30},
    {win:55, lose:8},
    {win:83, lose:15},
    {win:94, lose:7},
    {win:97, lose:2},
    {win:122, lose:2}
]
for(let play of jogadas){
    calcularPartidas(play.win, play.lose)
}