import React from 'react';

const AuthDivider: React.FC = () => {
  return (
   
    <div className="flex items-center my-6">
      
      {/* 1. Linha Esquerda: Cresce para ocupar o espaço restante (flex-grow) */}
      <div className="grow border-t border-neutral-300"></div>
      
      {/* 2. Texto Central: Garante espaçamento horizontal (mx-4) e cor/tamanho */}
      <span className="shrink mx-4 text-neutral-500 text-sm font-medium">
        Ou Entre com
        {/* Ou use: "Or Sign Up with" se for em inglês */}
      </span>
      
      {/* 3. Linha Direita: Semelhante à esquerda, garantindo simetria */}
      <div className="grow border-t border-neutral-300"></div>
      
    </div>
  );
};

export default AuthDivider;