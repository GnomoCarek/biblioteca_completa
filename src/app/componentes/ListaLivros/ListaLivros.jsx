import LivroCard from '../LivroCard/LivroCard';
import styles from './ListaLivros.module.css';

export default function ListaLivros({ livros, inputValue, handleInputChange, handleSearchClick, handleEmprestimo, handleDevolucao }) {
  return (
    <div className={styles.livrosContainer}>
      <h2>Livros no Acervo</h2>
      <div className={styles.searchContainer}>
        <input
          type="text"
          placeholder="Buscar por título ou autor..."
          value={inputValue}
          onChange={handleInputChange}
          className={styles.searchInput}
        />
        <button onClick={handleSearchClick} className={styles.searchButton}>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        </button>
      </div>
      <div className={styles.livrosGrid}>
        {livros.map((livro, index) => (
          <LivroCard 
            key={index} 
            livro={livro} 
            handleEmprestimo={handleEmprestimo} 
            handleDevolucao={handleDevolucao} 
          />
        ))}
      </div>
    </div>
  );
}