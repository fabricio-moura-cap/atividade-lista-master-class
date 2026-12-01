let numeros = [7, 3, 9, 2, 5];

for (let i = 0; i < numeros.length - 1; i++) {
    let indiceMenor = i;
    for (let j = i + 1; j < numeros.length; j++) {
        if (numeros[j] < numeros[indiceMenor]) {
            indiceMenor = j;
        }
    }
    if (indiceMenor !== i) {
        let temp = numeros[i];          // variável de troca
        numeros[i] = numeros[indiceMenor];
        numeros[indiceMenor] = temp;
    }
}
console.log(numeros); // [2, 3, 5, 7, 9]

/*
i: percorre o array.
j: compara os elementos à frente.
indiceMenor: guarda o menor encontrado.
temp: auxilia na troca de valores.
*/