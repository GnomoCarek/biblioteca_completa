// Exemplo uso biblioteca
import { adcionarLivro, emprestimo, devolucao, livros } from '../src/app/services/script.js';

console.log('=== SISTEMA DE BIBLIOTECA - EXEMPLOS DE USO ===\n');

// --- Exemplos de Adição de Livros ---
console.log('TESTANDO ADIÇÃO DE LIVROS:\n');

// Caso 1: Adição bem-sucedida
console.log('1. Adicionando livro válido:');
let resultado = adcionarLivro('Dom Casmurro', 'Machado de Assis', 5);
console.log(`   Resultado: ${resultado.success ? 'SUCESSO' : 'ERRO'}`);
if (!resultado.success) console.log(`   Mensagem: ${resultado.message}`);
console.log();

// Caso 2: Título muito curto
console.log('2. Testando título muito curto:');
resultado = adcionarLivro('1984', 'George Orwell', 3);
console.log(`   Resultado: ${resultado.success ? 'SUCESSO' : 'ERRO'}`);
if (!resultado.success) console.log(`   Mensagem: ${resultado.message}`);
console.log();

// Caso 3: Título com caracteres especiais (vai falhar com a nova validação)
console.log('3. Testando título com caracteres especiais:');
resultado = adcionarLivro('O Cortiço', 'Aluísio Azevedo', 2);
console.log(`   Resultado: ${resultado.success ? 'SUCESSO' : 'ERRO'}`);
if (!resultado.success) console.log(`   Mensagem: ${resultado.message}`);
console.log();

// Caso 4: Autor com caracteres especiais (vai falhar)
console.log('4. Testando autor com acentos:');
resultado = adcionarLivro('Capitaes da Areia', 'Jorge Amado', 4);
console.log(`   Resultado: ${resultado.success ? 'SUCESSO' : 'ERRO'}`);
if (!resultado.success) console.log(`   Mensagem: ${resultado.message}`);
console.log();

// Caso 5: Livro com título e autor válidos (apenas letras, números e espaços)
console.log('5. Testando com caracteres permitidos apenas:');
resultado = adcionarLivro('Harry Potter', 'JK Rowling', 8);
console.log(`   Resultado: ${resultado.success ? 'SUCESSO' : 'ERRO'}`);
if (!resultado.success) console.log(`   Mensagem: ${resultado.message}`);
console.log();

// Caso 6: Título com números (permitido)
console.log('6. Testando título com números:');
resultado = adcionarLivro('Fahrenheit 451', 'Ray Bradbury', 3);
console.log(`   Resultado: ${resultado.success ? 'SUCESSO' : 'ERRO'}`);
if (!resultado.success) console.log(`   Mensagem: ${resultado.message}`);
console.log();

// Caso 7: Quantidade inválida
console.log('7. Testando quantidade inválida:');
resultado = adcionarLivro('Animal Farm', 'George Orwell', 0);
console.log(`   Resultado: ${resultado.success ? 'SUCESSO' : 'ERRO'}`);
if (!resultado.success) console.log(`   Mensagem: ${resultado.message}`);
console.log();

// Caso 8: Quantidade acima do limite
console.log('8. Testando quantidade acima do limite (>40):');
resultado = adcionarLivro('The Hobbit', 'JRR Tolkien', 45);
console.log(`   Resultado: ${resultado.success ? 'SUCESSO' : 'ERRO'}`);
if (!resultado.success) console.log(`   Mensagem: ${resultado.message}`);
console.log();

// Caso 9: Adicionando ao livro existente
console.log('9. Adicionando mais exemplares de um livro existente:');
resultado = adcionarLivro('Harry Potter', 'JK Rowling', 5);
console.log(`   Resultado: ${resultado.success ? 'SUCESSO' : 'ERRO'}`);
if (!resultado.success) console.log(`   Mensagem: ${resultado.message}`);
console.log();

// --- Exemplos de Empréstimo ---
console.log('TESTANDO EMPRÉSTIMOS:\n');

// Caso 10: Empréstimo bem-sucedido
console.log('10. Realizando empréstimo de livro disponível:');
resultado = emprestimo('Harry Potter');
console.log(`    Resultado: ${resultado.success ? 'SUCESSO' : 'ERRO'}`);
if (!resultado.success) console.log(`    Mensagem: ${resultado.message}`);
console.log();

// Caso 11: Empréstimo de livro inexistente
console.log('11. Tentando emprestar livro inexistente:');
resultado = emprestimo('Livro que nao existe');
console.log(`    Resultado: ${resultado.success ? 'SUCESSO' : 'ERRO'}`);
if (!resultado.success) console.log(`    Mensagem: ${resultado.message}`);
console.log();

// --- Exemplos de Devolução ---
console.log('TESTANDO DEVOLUÇÕES:\n');

// Caso 12: Devolução bem-sucedida
console.log('12. Realizando devolução:');
resultado = devolucao('Harry Potter');
console.log(`    Resultado: ${resultado.success ? 'SUCESSO' : 'ERRO'}`);
if (!resultado.success) console.log(`    Mensagem: ${resultado.message}`);
console.log();

// Caso 13: Devolução de livro inexistente
console.log('13. Tentando devolver livro inexistente:');
resultado = devolucao('Livro Fantasma');
console.log(`    Resultado: ${resultado.success ? 'SUCESSO' : 'ERRO'}`);
if (!resultado.success) console.log(`    Mensagem: ${resultado.message}`);
console.log();

// --- Demonstração dos efeitos das validações ---
console.log('DEMONSTRANDO OS EFEITOS DAS VALIDAÇÕES:\n');

console.log('14. Caracteres que PASSAM na validação:');
const caracteresValidos = [
  'Livro Simples',
  'Historia 123',
  'ABC DEF',
  'Test Book 2024'
];

caracteresValidos.forEach((titulo, index) => {
  resultado = adcionarLivro(titulo, 'Autor Teste', 1);
  console.log(`    "${titulo}": ${resultado.success ? 'VÁLIDO' : 'INVÁLIDO'}`);
});
console.log();

console.log('15. Caracteres que FALHAM na validação:');
const caracteresInvalidos = [
  'Dom Casmurro',           // acento
  'O Cortiço',              // acento
  'Harry Potter!',          // exclamação
  'Teste@email.com',        // @ e ponto
  'Livro-com-hífen',        // hífen
  'Título, com vírgula',    // vírgula e acento
  'Ação & Drama'            // acento e &
];

caracteresInvalidos.forEach((titulo, index) => {
  resultado = adcionarLivro(titulo, 'Autor Teste', 1);
  console.log(`    "${titulo}": ${resultado.success ? 'VÁLIDO' : 'INVÁLIDO'}`);
  if (!resultado.success && resultado.message.includes('caracteres')) {
    console.log(`        Motivo: Contém caracteres não permitidos`);
  }
});
console.log();

// --- Estado Final do Acervo ---
console.log('ESTADO ATUAL DO ACERVO:\n');
if (livros.length > 0) {
  livros.forEach((livro, index) => {
    console.log(`${index + 1}. "${livro.titulo}" - ${livro.autor} (${livro.quantidade} exemplares)`);
  });
} else {
  console.log('   Nenhum livro no acervo.');
}
console.log();