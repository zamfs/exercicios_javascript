/**
 Imagine que você está desenvolvendo uma funcionalidade de importação de dados para uma empresa. 
 Os dados chegam como um array de pares, onde cada par representa uma chave e seu respectivo valor, 
 e você precisa transformar isso em um objeto estruturado, que será usado pelo sistema para preencher os campos automaticamente.
 */

function montarObjeto(listaDados) {
    const dados = {};
    
    listaDados.forEach(item => {
        dados[item[0]] = item[1]
    });

    return dados
};

dadosEmLista = [
  ['nome', 'João'],
  ['idade', 30],
  ['cidade', 'Curitiba']
];

dadosObj = montarObjeto(dadosEmLista)

console.log(dadosObj);
