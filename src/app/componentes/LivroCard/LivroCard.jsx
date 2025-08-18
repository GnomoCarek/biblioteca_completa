import styles from './LivroCard.module.css';

export default function LivroCard({ livro, handleEmprestimo, handleDevolucao }) {
  return (
    <div className={styles.livroCard}>
      <h3>{livro.titulo}</h3>
      <p>Autor: {livro.autor}</p>
      <p>Quantidade: {livro.quantidade}</p>
      <div className={styles.cardActions}>
        <button onClick={() => handleEmprestimo(livro.titulo)}>Pegar Emprestado</button>
        <button onClick={() => handleDevolucao(livro.titulo)}>Devolver</button>
      </div>
    </div>
  );
}
