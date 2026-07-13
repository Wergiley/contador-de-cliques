import React, { useState } from 'react';

const Contador = () => {
  // Inicializa o estado 'count' com o valor 0
  const [count, setCount] = useState(0);

  // Função responsável por atualizar o estado somando +1
  const incrementarContador = () => {
    setCount(count + 1);
  };

  return (
    <div style={estiloContainer}>
      <h1>Contador: {count}</h1>
      <button onClick={incrementarContador} style={estiloBotao}>
        Clique aqui
      </button>
    </div>
  );
};

// Um toque rápido de CSS inline apenas para deixar o visual mais limpo
const estiloContainer = {
  textAlign: 'center',
  marginTop: '50px',
  fontFamily: 'Arial, sans-serif'
};

const estiloBotao = {
  padding: '10px 20px',
  fontSize: '16px',
  cursor: 'pointer',
  backgroundColor: '#007BFF',
  color: 'white',
  border: 'none',
  borderRadius: '5px'
};

export default Contador;