const nomes = ["ana", "joao", "maria", "carlos"];
const nomesFormatados = nomes.map(
    nome => nome.charAt(0).toUpperCase() + nome.slice(1)
);
console.log(nomesFormatados);