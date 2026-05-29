const cidades = [
    { nome: "São Paulo", populacao: 12000000 },
    { nome: "Rio de Janeiro", populacao: 6000000 },
    { nome: "Belo Horizonte", populacao: 2500000 }
];

const nomesCidades = cidades.map(cidade => cidade.nome);
console.log(nomesCidades);