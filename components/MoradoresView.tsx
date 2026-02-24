'use client';

import React, { useState } from 'react';
import { useAppContext } from '@/lib/context';
import { TopBar } from './TopBar';
import { Users, UserPlus, Edit } from 'lucide-react';
import { Modal } from './Modal';

export function MoradoresView() {
  const { user, moradores, setMoradores } = useAppContext();
  const isAdmin = user?.perfil === 'admin';

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  if (!isAdmin) {
    return <div className="p-8 text-center text-[#1e5c74]">Acesso negado.</div>;
  }

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const nome = formData.get('nome') as string;
    const lote = parseInt(formData.get('lote') as string);
    const fone = formData.get('fone') as string;

    const novoMorador = {
      id: Date.now(),
      nome,
      lote,
      fone,
      email: '',
      adimplente: true,
    };

    setMoradores([...moradores, novoMorador]);
    setIsAddModalOpen(false);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const nome = formData.get('nome') as string;
    const lote = parseInt(formData.get('lote') as string);
    const fone = formData.get('fone') as string;
    const adimplente = formData.get('adimplente') === 'true';

    const updated = moradores.map((m) => {
      if (m.id === selectedItem.id) {
        return { ...m, nome, lote, fone, adimplente };
      }
      return m;
    });

    setMoradores(updated);
    setIsEditModalOpen(false);
    setSelectedItem(null);
  };

  return (
    <div className="p-4 md:p-8 pb-28 md:pb-20">
      <TopBar
        title="Moradores"
        icon={<Users size={32} />}
        actions={
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-[#1d6e8f] text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 shadow-[0_6px_14px_rgba(0,110,140,0.4)] hover:bg-[#145c7a] transition-colors"
          >
            <UserPlus size={20} /> adicionar
          </button>
        }
      />

      <div className="bg-white rounded-[24px] md:rounded-[32px] p-4 md:p-8 mb-6 md:mb-10 shadow-[0_12px_25px_-10px_rgba(0,55,80,0.15)] border border-[#daeaf3] overflow-x-auto">
        <table className="w-full border-collapse min-w-[600px]">
          <thead>
            <tr>
              <th className="text-left p-4 text-[#1f576d] border-b-2 border-[#c7deec]">Nome</th>
              <th className="text-left p-4 text-[#1f576d] border-b-2 border-[#c7deec]">Lote</th>
              <th className="text-left p-4 text-[#1f576d] border-b-2 border-[#c7deec]">Telefone</th>
              <th className="text-left p-4 text-[#1f576d] border-b-2 border-[#c7deec]">Status</th>
              <th className="text-left p-4 text-[#1f576d] border-b-2 border-[#c7deec]">Ações</th>
            </tr>
          </thead>
          <tbody>
            {moradores.map((m) => (
              <tr key={m.id} className="hover:bg-[#f9fcff] transition-colors">
                <td className="p-4 border-b border-[#d9eaf5] text-[#113946] font-medium">{m.nome}</td>
                <td className="p-4 border-b border-[#d9eaf5] text-[#5f7d8f]">{m.lote}</td>
                <td className="p-4 border-b border-[#d9eaf5] text-[#5f7d8f]">{m.fone}</td>
                <td className="p-4 border-b border-[#d9eaf5]">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      m.adimplente ? 'bg-[#c8eedb] text-[#0a6140]' : 'bg-[#f8d7da] text-[#9e2b2b]'
                    }`}
                  >
                    {m.adimplente ? '✅ Em dia' : '🔴 Inadimplente'}
                  </span>
                </td>
                <td className="p-4 border-b border-[#d9eaf5]">
                  <button
                    onClick={() => {
                      setSelectedItem(m);
                      setIsEditModalOpen(true);
                    }}
                    className="p-2 border border-[#aacadd] rounded-full text-[#1b5e7a] hover:bg-[#e0f0f8] transition-colors"
                  >
                    <Edit size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Adicionar Morador"
        hideDefaultActions
      >
        <form onSubmit={handleAddSubmit} className="space-y-4">
          <input
            type="text"
            name="nome"
            placeholder="Nome completo"
            className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
            required
          />
          <input
            type="number"
            name="lote"
            placeholder="Número do lote"
            className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
            required
          />
          <input
            type="text"
            name="fone"
            placeholder="Telefone"
            className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
            required
          />
          <div className="flex flex-col gap-3 mt-8">
            <button
              type="submit"
              className="w-full bg-[#1d6f8f] text-white py-4 rounded-full font-bold hover:bg-[#145c7a] transition-colors"
            >
              Confirmar
            </button>
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="w-full bg-[#c1d5e4] text-[#1a3e4e] py-4 rounded-full font-bold hover:bg-[#a8c3d6] transition-colors"
            >
              Cancelar
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedItem(null);
        }}
        title="Editar Morador"
        hideDefaultActions
      >
        {selectedItem && (
          <form onSubmit={handleEditSubmit} className="space-y-4">
            <input
              type="text"
              name="nome"
              defaultValue={selectedItem.nome}
              className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
              required
            />
            <input
              type="number"
              name="lote"
              defaultValue={selectedItem.lote}
              className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
              required
            />
            <input
              type="text"
              name="fone"
              defaultValue={selectedItem.fone}
              className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
              required
            />
            <select
              name="adimplente"
              defaultValue={selectedItem.adimplente.toString()}
              className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
              required
            >
              <option value="true">Adimplente</option>
              <option value="false">Inadimplente</option>
            </select>
            <div className="flex flex-col gap-3 mt-8">
              <button
                type="submit"
                className="w-full bg-[#1d6f8f] text-white py-4 rounded-full font-bold hover:bg-[#145c7a] transition-colors"
              >
                Confirmar
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsEditModalOpen(false);
                  setSelectedItem(null);
                }}
                className="w-full bg-[#c1d5e4] text-[#1a3e4e] py-4 rounded-full font-bold hover:bg-[#a8c3d6] transition-colors"
              >
                Cancelar
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
