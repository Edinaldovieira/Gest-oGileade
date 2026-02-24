'use client';

import React, { useState } from 'react';
import { useAppContext } from '@/lib/context';
import { motion } from 'motion/react';
import { Castle, LogIn } from 'lucide-react';

export function Login() {
  const { setUser } = useAppContext();
  const [perfil, setPerfil] = useState('admin');
  const [senha, setSenha] = useState('123');

  const handleLogin = () => {
    if (perfil === 'admin') {
      setUser({ perfil: 'admin', nome: 'Administrador', lote: null });
    } else if (perfil === 'morador1') {
      setUser({ perfil: 'morador', nome: 'Rosineide Souza', lote: 37 });
    } else if (perfil === 'morador2') {
      setUser({ perfil: 'morador', nome: 'Edinaldo Vieira', lote: 57 });
    } else if (perfil === 'morador3') {
      setUser({ perfil: 'morador', nome: 'Rodolfo Costa', lote: 73 });
    }
  };

  return (
    <div className="fixed inset-0 z-[3000] flex items-center justify-center bg-gradient-to-br from-[#0b3849] to-[#0a2f3f]">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white w-[90%] max-w-[420px] rounded-[40px] md:rounded-[50px] p-8 md:p-11 shadow-[0_30px_60px_rgba(0,25,35,0.8)] text-center"
      >
        <div className="text-[#1d6e94] flex justify-center mb-2">
          <Castle size={56} />
        </div>
        <h2 className="text-[#0e3f54] text-2xl font-bold mb-8">Acesso Gileade II</h2>
        
        <select
          value={perfil}
          onChange={(e) => setPerfil(e.target.value)}
          className="w-full p-4 my-3 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
        >
          <option value="admin">Administrador</option>
          <option value="morador1">Morador - Rosineide (Lote 37)</option>
          <option value="morador2">Morador - Edinaldo (Lote 57)</option>
          <option value="morador3">Morador - Rodolfo (Lote 73)</option>
        </select>
        
        <input
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          placeholder="Senha (qualquer uma)"
          className="w-full p-4 my-3 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
        />
        
        <button
          onClick={handleLogin}
          className="w-full bg-[#1b6f90] text-white py-4 rounded-full font-bold text-lg mt-5 hover:bg-[#125a78] transition-colors flex items-center justify-center gap-2"
        >
          <LogIn size={20} /> Entrar
        </button>
      </motion.div>
    </div>
  );
}
