'use client';

import React, { useState } from 'react';
import { useAppContext } from '@/lib/context';
import { TopBar } from './TopBar';
import { ArrowDownCircle, PlusCircle, Paperclip, Edit, Upload } from 'lucide-react';
import { Modal } from './Modal';

export function DespesasView() {
  const { user, despesas, setDespesas } = useAppContext();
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
    const descricao = formData.get('descricao') as string;
    const valor = parseFloat(formData.get('valor') as string);
    const data = formData.get('data') as string;
    const categoria = formData.get('categoria') as string;
    const file = formData.get('comprovante') as File;
    const nomeArquivo = file?.name || null;

    const novaDespesa = {
      id: `d${Date.now()}`,
      descricao,
      valor,
      data: data.split('-').reverse().join('/'),
      categoria,
      comprovante: nomeArquivo,
    };

    setDespesas([...despesas, novaDespesa]);
    setIsAddModalOpen(false);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const descricao = formData.get('descricao') as string;
    const valor = parseFloat(formData.get('valor') as string);
    const data = formData.get('data') as string;
    const categoria = formData.get('categoria') as string;
    const comprovante = formData.get('comprovante') as string;

    const updated = despesas.map((d) => {
      if (d.id === selectedItem.id) {
        return {
          ...d,
          descricao,
          valor,
          data: data.split('-').reverse().join('/'),
          categoria,
          comprovante: comprovante || null,
        };
      }
      return d;
    });

    setDespesas(updated);
    setIsEditModalOpen(false);
    setSelectedItem(null);
  };

  return (
    <div className="p-4 md:p-8 pb-28 md:pb-20">
      <TopBar
        title="Despesas"
        icon={<ArrowDownCircle size={32} />}
        actions={
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-[#1d6e8f] text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 shadow-[0_6px_14px_rgba(0,110,140,0.4)] hover:bg-[#145c7a] transition-colors"
          >
            <PlusCircle size={20} /> Registrar despesa
          </button>
        }
      />

      <div className="bg-white rounded-[24px] md:rounded-[32px] p-4 md:p-8 mb-6 md:mb-10 shadow-[0_12px_25px_-10px_rgba(0,55,80,0.15)] border border-[#daeaf3]">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-[#0c3f53]">Histórico de despesas</h2>
        </div>

        <div className="flex flex-col gap-3">
          {despesas.map((d) => (
            <div
              key={d.id}
              className="bg-[#f3faff] p-4 md:px-7 rounded-[24px] md:rounded-full flex flex-col md:flex-row md:items-center justify-between border border-[#bfddef] gap-4"
            >
              <div className="text-center md:text-left">
                <strong className="text-[#113946] block md:inline">{d.descricao}</strong>{' '}
                <span className="text-[#5f7d8f] text-sm">({d.categoria})</span>
              </div>
              <div className="flex items-center justify-center md:justify-end gap-3 flex-wrap">
                <span className="bg-[#f8d7da] text-[#9e2b2b] px-6 py-1.5 rounded-full font-semibold text-sm">
                  R$ {d.valor}
                </span>
                <span className="text-[#3d667a]">{d.data}</span>
                {d.comprovante && (
                  <button
                    onClick={() => alert(`Visualizar comprovante: ${d.comprovante}`)}
                    className="text-[#1d6e8f] hover:text-[#145c7a] transition-colors"
                    title={`Ver comprovante: ${d.comprovante}`}
                  >
                    <Paperclip size={20} />
                  </button>
                )}
                <button
                  onClick={() => {
                    setSelectedItem(d);
                    setIsEditModalOpen(true);
                  }}
                  className="p-1.5 border border-[#aacadd] rounded-full text-[#1b5e7a] hover:bg-[#e0f0f8] transition-colors"
                >
                  <Edit size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Registrar despesa"
        hideDefaultActions
      >
        <form onSubmit={handleAddSubmit} className="space-y-4">
          <input
            type="text"
            name="descricao"
            placeholder="Descrição da despesa"
            className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
            required
          />
          <input
            type="number"
            name="valor"
            placeholder="Valor (R$)"
            className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
            required
          />
          <input
            type="date"
            name="data"
            defaultValue={new Date().toISOString().split('T')[0]}
            className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
            required
          />
          <select
            name="categoria"
            className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
            required
          >
            <option value="Manutenção">Manutenção</option>
            <option value="Utilidades">Utilidades (água/luz)</option>
            <option value="Limpeza">Limpeza</option>
            <option value="Obras">Obras</option>
            <option value="Outros">Outros</option>
          </select>
          <div className="mt-4">
            <label className="bg-[#d1e6f2] px-5 py-3 rounded-full inline-flex items-center gap-2 cursor-pointer text-[#1d6e8f] font-semibold hover:bg-[#cbe0ed] transition-colors">
              <Upload size={18} /> Anexar comprovante
              <input type="file" name="comprovante" accept=".pdf,.jpg,.png" className="hidden" />
            </label>
          </div>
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
        title="Editar despesa"
        hideDefaultActions
      >
        {selectedItem && (
          <form onSubmit={handleEditSubmit} className="space-y-4">
            <input
              type="text"
              name="descricao"
              defaultValue={selectedItem.descricao}
              className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
              required
            />
            <input
              type="number"
              name="valor"
              defaultValue={selectedItem.valor}
              className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
              required
            />
            <input
              type="date"
              name="data"
              defaultValue={selectedItem.data.split('/').reverse().join('-')}
              className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
              required
            />
            <select
              name="categoria"
              defaultValue={selectedItem.categoria}
              className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
              required
            >
              <option value="Manutenção">Manutenção</option>
              <option value="Utilidades">Utilidades (água/luz)</option>
              <option value="Limpeza">Limpeza</option>
              <option value="Obras">Obras</option>
              <option value="Outros">Outros</option>
            </select>
            <input
              type="text"
              name="comprovante"
              defaultValue={selectedItem.comprovante || ''}
              placeholder="Nome do comprovante"
              className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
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
