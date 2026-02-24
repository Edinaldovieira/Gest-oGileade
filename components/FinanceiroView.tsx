'use client';

import React, { useState } from 'react';
import { useAppContext } from '@/lib/context';
import { TopBar } from './TopBar';
import { Coins, Upload, PlusCircle, Paperclip, Edit, Copy } from 'lucide-react';
import { Modal } from './Modal';

export function FinanceiroView() {
  const { user, financeiro, setFinanceiro, moradores } = useAppContext();
  const isAdmin = user?.perfil === 'admin';

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const financeiroFiltrado = isAdmin ? financeiro : financeiro.filter((f) => f.lote === user?.lote);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const valor = parseFloat(formData.get('valor') as string);
    const data = formData.get('data') as string;
    const lote = isAdmin ? parseInt(formData.get('lote') as string) : user?.lote;
    const file = formData.get('comprovante') as File;
    const nomeArquivo = file?.name || (isAdmin ? null : `comprovante_${Date.now()}.pdf`);

    const novoItem = {
      id: `f${Date.now()}`,
      mes: 'Out/2025',
      lote: lote!,
      valor,
      status: isAdmin ? 'pago' : 'pendente',
      dataPag: isAdmin ? data.split('-').reverse().join('/') : null,
      comprovante: nomeArquivo,
    };

    setFinanceiro([...financeiro, novoItem as any]);
    setIsAddModalOpen(false);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const valor = parseFloat(formData.get('valor') as string);
    const status = formData.get('status') as string;
    const comprovante = formData.get('comprovante') as string;

    const updated = financeiro.map((f) => {
      if (f.id === selectedItem.id) {
        return { ...f, valor, status, comprovante: comprovante || null };
      }
      return f;
    });

    setFinanceiro(updated as any);
    setIsEditModalOpen(false);
    setSelectedItem(null);
  };

  return (
    <div className="p-4 md:p-8 pb-28 md:pb-20">
      <TopBar
        title="Financeiro"
        icon={<Coins size={32} />}
        actions={
          !isAdmin ? (
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="bg-[#1d6e8f] text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 shadow-[0_6px_14px_rgba(0,110,140,0.4)] hover:bg-[#145c7a] transition-colors"
            >
              <Upload size={20} /> Informar pagamento
            </button>
          ) : (
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="bg-[#1d6e8f] text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 shadow-[0_6px_14px_rgba(0,110,140,0.4)] hover:bg-[#145c7a] transition-colors"
            >
              <PlusCircle size={20} /> Registrar entrada
            </button>
          )
        }
      />

      <div className="bg-white rounded-[24px] md:rounded-[32px] p-4 md:p-8 mb-6 md:mb-10 shadow-[0_12px_25px_-10px_rgba(0,55,80,0.15)] border border-[#daeaf3]">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
          <h2 className="text-xl md:text-2xl font-bold text-[#0c3f53]">Outubro/2025</h2>
          <div className="bg-[#f0f9ff] border border-[#bbe0f0] px-4 py-3 rounded-2xl flex items-center gap-4">
            <div className="text-sm">
              <p className="text-[#5f7d8f] mb-0.5">Pagamento via PIX</p>
              <p className="font-bold text-[#113946] tracking-wide">54.688.674/001-50</p>
              <p className="text-xs text-[#5f7d8f]">Banco Sicredi (Gileade II)</p>
            </div>
            <button
              onClick={() => {
                navigator.clipboard.writeText('54.688.674/001-50');
                alert('Chave PIX copiada!');
              }}
              className="bg-[#1d6e8f] text-white p-2.5 rounded-xl hover:bg-[#145c7a] transition-colors shadow-sm"
              title="Copiar PIX"
            >
              <Copy size={18} />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {financeiroFiltrado.map((f) => (
            <div
              key={f.id}
              className="bg-[#f3faff] p-4 md:px-7 rounded-[24px] md:rounded-full flex flex-col md:flex-row md:items-center justify-between border border-[#bfddef] gap-4"
            >
              <span className="text-[#113946] text-center md:text-left">
                <strong>Lote {f.lote}</strong> · R$ {f.valor}
              </span>
              <div className="flex items-center justify-center md:justify-end gap-3 flex-wrap">
                <span
                  className={`px-6 py-1.5 rounded-full font-semibold text-sm ${
                    f.status === 'pago' ? 'bg-[#c8eedb] text-[#0a6140]' : 'bg-[#fee7c2] text-[#a55d0e]'
                  }`}
                >
                  {f.status === 'pago' ? `Pago ${f.dataPag || ''}` : 'Pendente'}
                </span>
                {f.comprovante && (
                  <button
                    onClick={() => alert(`Visualizar comprovante: ${f.comprovante}`)}
                    className="text-[#1d6e8f] hover:text-[#145c7a] transition-colors"
                    title={`Ver comprovante: ${f.comprovante}`}
                  >
                    <Paperclip size={20} />
                  </button>
                )}
                {isAdmin && (
                  <button
                    onClick={() => {
                      setSelectedItem(f);
                      setIsEditModalOpen(true);
                    }}
                    className="p-1.5 border border-[#aacadd] rounded-full text-[#1b5e7a] hover:bg-[#e0f0f8] transition-colors"
                  >
                    <Edit size={16} />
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
        title={isAdmin ? 'Registrar entrada' : 'Informar pagamento'}
        hideDefaultActions
      >
        <form id="addFinanceiroForm" onSubmit={handleAddSubmit} className="space-y-4">
          {!isAdmin && <p className="text-[#1e5c74] font-semibold mb-4">Lote {user?.lote}</p>}
          {isAdmin && (
            <select
              name="lote"
              className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
              required
            >
              {moradores.map((m) => (
                <option key={m.id} value={m.lote}>
                  Lote {m.lote} - {m.nome}
                </option>
              ))}
            </select>
          )}
          <input
            type="number"
            name="valor"
            defaultValue="180"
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
        title="Editar entrada"
        hideDefaultActions
      >
        {selectedItem && (
          <form id="editFinanceiroForm" onSubmit={handleEditSubmit} className="space-y-4">
            <input
              type="number"
              name="valor"
              defaultValue={selectedItem.valor}
              className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
              required
            />
            <select
              name="status"
              defaultValue={selectedItem.status}
              className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
              required
            >
              <option value="pago">Pago</option>
              <option value="pendente">Pendente</option>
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
