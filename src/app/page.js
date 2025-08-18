"use client";
import { useState } from 'react';
import { adcionarLivro, emprestimo, devolucao, livros as livrosService } from './services/script.js';
import FormularioAdicionar from './componentes/FormularioAdicionar/FormularioAdicionar';
import FormularioUsuario from './componentes/FormularioUsuario/FormularioUsuario';
import ListaLivros from './componentes/ListaLivros/ListaLivros';
import Header from "./componentes/Header/Header";
import Footer from "./componentes/Footer/Footer";

export default function Home() {
  const [livros, setLivros] = useState(livrosService);
  const [errorMessage, setErrorMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [inputValue, setInputValue] = useState("");

  const handleAdicionar = (titulo, autor, quantidade) => {
    const resultado = adcionarLivro(titulo, autor, quantidade);
    if (resultado.success) {
      setLivros([...livrosService]);
      setErrorMessage("");
    } else {
      setErrorMessage(resultado.message);
    }
    return resultado.success;
  };

  const handleEmprestimo = (titulo) => {
    const resultado = emprestimo(titulo);
    if (resultado.success) {
      setLivros([...livrosService]);
      setErrorMessage("");
    } else {
      setErrorMessage(resultado.message);
    }
  };

  const handleDevolucao = (titulo) => {
    const resultado = devolucao(titulo);
    if (resultado.success) {
      setLivros([...livrosService]);
      setErrorMessage("");
    } else {
      setErrorMessage(resultado.message);
    }
  };

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  const handleSearchClick = () => {
    setSearchTerm(inputValue);
  };

  const filteredLivros = livros.filter(livro =>
    livro.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    livro.autor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
    <Header />
      <FormularioUsuario />
      <FormularioAdicionar 
        handleAdicionar={handleAdicionar} 
        errorMessage={errorMessage} 
      />
      <ListaLivros 
        livros={filteredLivros}
        inputValue={inputValue}
        handleInputChange={handleInputChange}
        handleSearchClick={handleSearchClick}
        handleEmprestimo={handleEmprestimo} 
        handleDevolucao={handleDevolucao} 
      />
      <Footer />
    </>
  );
}