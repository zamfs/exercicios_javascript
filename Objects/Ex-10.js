/*
Você está finalizando o back-end de uma plataforma de cursos online. Cada curso possui uma lista de estudantes com seus respectivos dados de progresso. Sua tarefa é construir um relatório que mostre o desempenho geral da turma.

Você deve escrever um programa que:

Crie um objeto chamado curso, com as seguintes propriedades:

titulo: string com o nome do curso;
estudantes: um array de objetos, cada um com nome e progresso (número de 0 a 100);
Um método interno chamado gerarRelatorio.
O método gerarRelatorio deve:

Percorrer o array de estudantes;
Exibir no console o nome de cada estudante e sua situação:
Se o progresso for igual ou maior que 70, mostrar "Aprovado";
Senão, mostrar "Em andamento";
Ao final, mostrar:
A quantidade total de estudantes;
A média geral de progresso da turma.
*/

const curso = {
  titulo: "JavaScript Intermediário",
  estudantes: [
    { nome: "Ana", progresso: 85 },
    { nome: "Carlos", progresso: 40 },
    { nome: "Juliana", progresso: 72 },
    { nome: "Pedro", progresso: 60 }
  ],
  gerarRelatorio: function () {
    quantidadeAlunos = 0;
    somaProgressos = 0;
    mediaProgressos = 0;
    for (aluno of this.estudantes) {
        if (aluno.progresso >= 70) {
            console.log(`Estudante: ${aluno.nome} | Progresso: ${aluno.progresso} | Situação: Aprovado`);
        } else {
            console.log(`Estudante: ${aluno.nome} | Progresso: ${aluno.progresso} | Situação: Em andamento`);
        }
        quantidadeAlunos ++;
        somaProgressos += aluno.progresso;
    }

    mediaProgressos = somaProgressos/quantidadeAlunos

    console.log(`\nTotal de estudantes: ${quantidadeAlunos}`);
    console.log(`Média geral da turma: ${mediaProgressos.toFixed(2)}%`);
    
    
  }
};

curso.gerarRelatorio();