/**
 * Funções para gerenciar uma biblioteca municipal.
 */

import { livros as livrosData } from '../../data/livros.js';

/**
 * Lista de livros da biblioteca (mantida em memória).
 * @type {{ titulo: string, autor: string, quantidade: number }[]}
 */
export let livros = JSON.parse(JSON.stringify(livrosData));

/**
 * Quantidade máxima permitida por título de livro no estoque.
 * @type {number}
 */
const quantidadeMaximaPorLivro = 40;

// --- Funções Auxiliares ---

/**
 * Valida se o texto possui mais de 4 caracteres.
 * @param {string} texto - Texto a ser validado.
 * @returns {boolean} Verdadeiro se o texto for válido.
 */
function validarTexto(texto) {
  return texto && texto.length > 4;
}

/**
 * Valida se o texto contém apenas caracteres permitidos (letras, números e espaços).
 * @param {string} texto - Texto a ser validado.
 * @returns {boolean} Verdadeiro se o texto for válido.
 */
function validarCaracteresPermitidos(texto) {
  return /^[a-zA-Z0-9\s]+$/.test(texto);
}

/**
 * Valida se a quantidade informada é um número positivo.
 * @param {number|string} quantidade - Quantidade a ser validada.
 * @returns {boolean} Verdadeiro se a quantidade for válida.
 */
function validarQuantidade(quantidade) {
  const num = Number(quantidade);
  return !isNaN(num) && num > 0;
}

// --- Funções Principais ---

/**
 * Adiciona um novo livro à biblioteca ou incrementa a quantidade de um livro existente.
 *
 * @param {string} tituloLivro - Título do livro.
 * @param {string} autorLivro - Nome do autor do livro.
 * @param {number|string} quantidadeLivro - Quantidade de exemplares a adicionar.
 * @returns {{success: boolean, message?: string}} Resultado da operação.
 */
export function adcionarLivro(tituloLivro, autorLivro, quantidadeLivro) {
  const tituloValido = validarTexto(tituloLivro);
  const autorValido = validarTexto(autorLivro);
  const quantidadeNum = parseInt(quantidadeLivro, 10);
  const quantidadeValida = validarQuantidade(quantidadeNum);
  
  // Validações de caracteres especiais
  const tituloCaracteresValidos = validarCaracteresPermitidos(tituloLivro);
  const autorCaracteresValidos = validarCaracteresPermitidos(autorLivro);

  if (!tituloValido || !autorValido || !quantidadeValida) {
    return { success: false, message: "Erro de validação: Verifique os dados do livro." };
  }
  
  if (!tituloCaracteresValidos) {
    return { success: false, message: "Erro: O título deve conter apenas letras, números e espaços." };
  }
  
  if (!autorCaracteresValidos) {
    return { success: false, message: "Erro: O nome do autor deve conter apenas letras, números e espaços." };
  }

  const livroExistente = livros.find(livro => livro.titulo.toLowerCase() === tituloLivro.toLowerCase());

  if (livroExistente) {
    if (livroExistente.quantidade + quantidadeNum > quantidadeMaximaPorLivro) {
      return { success: false, message: `Erro: A quantidade para o livro "${tituloLivro}" não pode exceder ${quantidadeMaximaPorLivro}.` };
    }
    livroExistente.quantidade += quantidadeNum;
  } else {
    if (quantidadeNum > quantidadeMaximaPorLivro) {
      return { success: false, message: `Erro: A quantidade para um novo livro não pode exceder ${quantidadeMaximaPorLivro}.` };
    }
    const novoLivro = {
      titulo: tituloLivro,
      autor: autorLivro,
      quantidade: quantidadeNum
    };
    livros.push(novoLivro);
  }

  return { success: true };
}

/**
 * Realiza o empréstimo de um livro, reduzindo sua quantidade em estoque.
 *
 * @param {string} titulo - Título do livro a ser emprestado.
 * @returns {{success: boolean, message?: string}} Resultado da operação.
 */
export function emprestimo(titulo) {
  const livro = livros.find(l => l.titulo === titulo);

  if (livro) {
    if (livro.quantidade > 0) {
      livro.quantidade--;
      return { success: true };
    } else {
      return { success: false, message: `Não há estoque disponível para o livro "${titulo}".` };
    }
  } else {
    return { success: false, message: `Livro "${titulo}" não encontrado no acervo.` };
  }
}

/**
 * Registra a devolução de um livro, aumentando sua quantidade em estoque.
 *
 * @param {string} titulo - Título do livro a ser devolvido.
 * @returns {{success: boolean, message?: string}} Resultado da operação.
 */
export function devolucao(titulo) {
  const livro = livros.find(l => l.titulo === titulo);

  if (!livro) {
    return { success: false, message: `Tentativa de devolver um livro não existente: "${titulo}".` };
  }

  if (livro.quantidade >= quantidadeMaximaPorLivro) {
    return { success: false, message: `Erro: O livro "${titulo}" já atingiu a quantidade máxima em estoque (${quantidadeMaximaPorLivro}).` };
  }

  livro.quantidade++;
  return { success: true };
}

