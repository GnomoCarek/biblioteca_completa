# README do Grupo – Atividade: Auditoria e Refatoração (Sistema da Biblioteca)

1) Identificação
- Turma/UC: G91254
- Professor: Aislan Souza  
- Integrantes: (Ivan, Renan)

2) Linguagem e Ambiente
- Linguagem escolhida: ( ) PHP  (x) JavaScript (Node.js)
- Versão:Node `22.15.0`
- Como instalar dependências:  
  ```bash

   npm install

  ```
3) Como Executar

  ```bash

   npm run dev
   
   O servidor inicia em http://localhost:3000
  ```

4) Estrutura do Projeto (após refatoração)
.
├── README-ALUNO.md                   # README principal com instruções e estrutura.
├── checklist.xlsx                    # Checklist de testes preenchida.
├── biblioteca_completa/              # Lógica de negócio completa.
├── src/                              # Código-fonte principal de domínio sem I/O.
│   └── app/                          # Interface para entrada e saída.
│       ├── componentes/              # Componentes reutilizáveis.
│       │   ├── footer/               # Rodapé da interface.
│       │   ├── FormularioAdicionar/  # Formulário para adicionar itens.
│       │   ├── FormularioUsuario/    # Formulário para usuários.
│       │   ├── header/               # Cabeçalho da interface.
│       │   ├── ListaLivros/          # Lista de livros.
│       │   └── LivroCard/            # Card de livro individual.
│       ├── services/                 # Logica da aplicação.
│       └── data/                     # Dados estáticos .
└── test/                             # Testes manuais do projeto.

5) Principais Melhorias Realizadas (resumo)
- [ x ] Nomenclatura de arquivos/classes/funções corrigida
- [ x ] Documentação adicionada (PHPDoc/JSDoc)
- [ X ] Validações de entrada (vazios, tipos, negativos)
- [ x ] Tratamento de erros com exceções/mensagens claras
- [ x ] Separação de **regra de negócio** e **I/O**
- [ x ] Funções novas: **devolver** e **listarDisponiveis**
- [   ] (Opcional) Persistência em JSON / Modo CLI / Relatórios

 6) Checklist – Evidências por item



 7) Antes x Depois (trechos representativos)
   
  1- Tratamento de erro

    - if (l.quantidade < 0) { console.log("Erro"); }
    + if (livroExistente.quantidade + quantidadeNum > quantidadeMaximaPorLivro) {
      return { success: false, message: `Erro: A quantidade para o livro "${tituloLivro}" não pode exceder ${quantidadeMaximaPorLivro}.` };
    }

  2- Documentação (PHPDoc/JSDoc)
 
  /**
  * Valida se o texto contém apenas caracteres permitidos (letras, números e espaços).
  * @param {string} texto - Texto a ser validado.
  * @returns {boolean} Verdadeiro se o texto for válido.
  */
  function validarCaracteresPermitidos(texto) {
    return /^[a-zA-Z0-9\s]+$/.test(texto);
  }

   8) Testes Manuais

-  Casos cobertos: emprestar quando há estoque, emprestar sem estoque, devolver, listar disponíveis, entradas inválidas.

- Executar o arquivo "../test/exemplo_de_uso.js"

  9) Limitações conhecidas e Próximos Passos

- Adcionar um banco de dados mysql; criar um sistema de sessão/role(Admin/user); melhorar interface

 10) Créditos

- Renan (Desenvolvedor).
- Ivan (Tester).
