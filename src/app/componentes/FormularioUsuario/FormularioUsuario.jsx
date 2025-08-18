import React from 'react';
import styles from './FormularioUsuario.module.css';

const FormularioUsuario = () => {
  return (
    <div className={styles.formContainer}>
      <h2>Cadastro de Usuário</h2>
      <form>
        <input type="text" placeholder="Nome" />
        <input type="email" placeholder="Email" />
        <input type="tel" placeholder="Telefone" />
        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
};

export default FormularioUsuario;