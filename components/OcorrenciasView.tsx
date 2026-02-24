'use client';

import React, { useState } from 'react';
import { useAppContext } from '@/lib/context';
import { TopBar } from './TopBar';
import { AlertTriangle, Plus, Edit, Check } from 'lucide-react';
import { Modal } from './Modal';

export function OcorrenciasView() {
  const { user, ocorrencias, setOcorrencias } = useAppContext();
  const isAdmin = user?.perfil === 'admin';

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const listaOcc = isAdmin ? ocorrencias : ocorrencias.filter((o) => o.loteAbertura === user?.lote);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const titulo = formData.get('titulo') as string;
    const desc = formData.get('desc') as string;

    const novaOcorrencia = {
      id: Date.now(),
      titulo,
      desc,
      data: new Date().toLocaleDateString(),
      status: 'pendente',
      abertura: new Date().toLocaleDateString(),
      loteAbertura: user?.lote || 0,
    };

    setOcorrencias([...ocorrencias, novaOcorrencia as any]);
    setIsAddModalOpen(false);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const titulo = formData.get('titulo') as string;
    const desc = formData.get('desc') as string;
    const status = formData.get('status') as string;

    const updated = ocorrencias.map((o) => {
      if (o.id === selectedItem.id) {
        return { ...o, titulo, desc, status };
      }
      return o;
    });

    setOcorrencias(updated as any);
    setIsEditModalOpen(false);
    setSelectedItem(null);
  };

  const concluirOcorrencia = (id: number) => {
    const updated = ocorrencias.map((o) => {
      if (o.id === id) {
        return { ...o, status: 'resolvido' };
      }
      return o;
    });
    setOcorrencias(updated as any);
  };

  return (
    <div className="p-4 md:p-8 pb-28 md:pb-20">
      <TopBar
        title="Ocorrências"
        icon={<AlertTriangle size={32} />}
        actions={
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-[#1d6e8f] text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 shadow-[0_6px_14px_rgba(0,110,140,0.4)] hover:bg-[#145c7a] transition-colors"
          >
            <Plus size={20} /> nova ocorrência
          </button>
        }
      />

      <div className="bg-white rounded-[24px] md:rounded-[32px] p-4 md:p-8 mb-6 md:mb-10 shadow-[0_12px_25px_-10px_rgba(0,55,80,0.15)] border border-[#daeaf3]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {listaOcc.map((o) => (
            <div
              key={o.id}
              className="bg-[#fafdff] rounded-[26px] p-6 border-l-[6px] border-[#e68a4d] shadow-sm"
            >
              <span
                className={`inline-block px-4 py-1 rounded-full text-xs font-bold mb-3 ${
                  o.status === 'resolvido'
                    ? 'bg-[#c0e0cf] text-[#0f6444]'
                    : o.status === 'andamento'
                    ? 'bg-[#c7e3f0] text-[#1c6180]'
                    : 'bg-[#fee7c2] text-[#a55d0e]'
                }`}
              >
                {o.status.toUpperCase()}
              </span>
              <h4 className="font-bold text-[#154154] text-lg mb-2">{o.titulo}</h4>
              <p className="text-[#2c4d5e] text-sm mb-4">{o.desc}</p>
              <small className="block text-[#5f7d8f] mb-4">
                Aberto: {o.abertura} · Lote {o.loteAbertura}
              </small>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setSelectedItem(o);
                    setIsEditModalOpen(true);
                  }}
                  className="flex items-center gap-2 text-sm font-semibold text-[#1b5e7a] border-2 border-[#197494] px-4 py-1.5 rounded-full hover:bg-[#e0f0f8] transition-colors"
                >
                  <Edit size={16} /> Editar
                </button>
                {isAdmin && o.status !== 'resolvido' && (
                  <button
                    onClick={() => concluirOcorrencia(o.id)}
                    className="flex items-center gap-2 text-sm font-semibold text-[#1b5e7a] border-2 border-[#197494] px-4 py-1.5 rounded-full hover:bg-[#e0f0f8] transition-colors"
                  >
                    <Check size={16} /> Concluir
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Nova ocorrência"
        hideDefaultActions
      >
        <form onSubmit={handleAddSubmit} className="space-y-4">
          <input
            type="text"
            name="titulo"
            placeholder="Título"
            className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
            required
          />
          <textarea
            name="desc"
            placeholder="Descrição"
            rows={3}
            className="w-full p-4 border-2 border-[#cbe0ed] rounded-[24px] text-base focus:outline-none focus:border-[#1d6e94]"
            required
          ></textarea>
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
        title="Editar ocorrência"
        hideDefaultActions
      >
        {selectedItem && (
          <form onSubmit={handleEditSubmit} className="space-y-4">
            <input
              type="text"
              name="titulo"
              defaultValue={selectedItem.titulo}
              className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
              required
            />
            <textarea
              name="desc"
              defaultValue={selectedItem.desc}
              rows={3}
              className="w-full p-4 border-2 border-[#cbe0ed] rounded-[24px] text-base focus:outline-none focus:border-[#1d6e94]"
              required
            ></textarea>
            <select
              name="status"
              defaultValue={selectedItem.status}
              className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
              required
            >
              <option value="pendente">Pendente</option>
              <option value="andamento">Em andamento</option>
              <option value="resolvido">Resolvido</option>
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
