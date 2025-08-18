import { useState } from 'react';
import styles from './FormularioAdicionar.module.css';

export default function FormularioAdicionar({ handleAdicionar, errorMessage }) {
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [quantidade, setQuantidade] = useState(1);

  const onSubmit = (e) => {
    e.preventDefault();
    const sucesso = handleAdicionar(titulo, autor, quantidade);
    if (sucesso) {
      setTitulo("");
      setAutor("");
      setQuantidade(1);
    }
  };

  return (
    <div className={styles.formContainer}>
      <h2>Adicionar Novo Livro</h2>
      <form onSubmit={onSubmit}>
        <input
          type="text"
          placeholder="Título do Livro"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />
        <input
          type="text"
          placeholder="Autor do Livro"
          value={autor}
          onChange={(e) => setAutor(e.target.value)}
        />
        <input
          type="number"
          placeholder="Quantidade"
          value={quantidade}
          onChange={(e) => setQuantidade(e.target.value)}
          min="1"
        />
        <button type="submit">Adicionar</button>
      </form>
      {errorMessage && <p className={styles.error}>{errorMessage}</p>}
    </div>
  );
}
