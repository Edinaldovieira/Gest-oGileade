'use client';

import React, { useState } from 'react';
import { useAppContext } from '@/lib/context';
import { TopBar } from './TopBar';
import { FolderOpen, UploadCloud, FileText, Download, Edit } from 'lucide-react';
import { Modal } from './Modal';

export function DocumentosView() {
  const { user, documentos, setDocumentos } = useAppContext();
  const isAdmin = user?.perfil === 'admin';

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const nome = formData.get('nome') as string;
    const data = formData.get('data') as string;

    const novoDocumento = {
      nome: nome.endsWith('.pdf') ? nome : `${nome}.pdf`,
      data: data.split('-').reverse().join('/'),
      url: '#',
      conteudo: 'Conteúdo do documento...',
    };

    setDocumentos([...documentos, novoDocumento]);
    setIsAddModalOpen(false);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const nome = formData.get('nome') as string;
    const data = formData.get('data') as string;

    const updated = documentos.map((d) => {
      if (d.nome === selectedItem.nome) {
        return { ...d, nome, data: data.split('-').reverse().join('/') };
      }
      return d;
    });

    setDocumentos(updated);
    setIsEditModalOpen(false);
    setSelectedItem(null);
  };

  return (
    <div className="p-4 md:p-8 pb-28 md:pb-20">
      <TopBar
        title="Documentos"
        icon={<FolderOpen size={32} />}
        actions={
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-[#1d6e8f] text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 shadow-[0_6px_14px_rgba(0,110,140,0.4)] hover:bg-[#145c7a] transition-colors"
          >
            <UploadCloud size={20} /> enviar documento
          </button>
        }
      />

      <div className="bg-white rounded-[24px] md:rounded-[32px] p-4 md:p-8 mb-6 md:mb-10 shadow-[0_12px_25px_-10px_rgba(0,55,80,0.15)] border border-[#daeaf3]">
        <div className="flex flex-col gap-3">
          {documentos.map((d, index) => (
            <div
              key={index}
              className="bg-[#f4faff] p-4 md:px-7 rounded-[24px] md:rounded-full flex flex-col md:flex-row md:items-center justify-between border border-[#bfddef] gap-4"
            >
              <span className="flex items-center justify-center md:justify-start gap-3 text-[#113946] font-medium text-center md:text-left">
                <FileText
                  size={24}
                  className="text-[#c54444] cursor-pointer"
                  onClick={() => alert(`Visualizar: ${d.nome}`)}
                />
                {d.nome}
              </span>
              <div className="flex items-center justify-center md:justify-end gap-4 md:gap-6 flex-wrap">
                <span className="text-[#5f7d8f] text-sm md:text-base">{d.data}</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => alert(`Baixar: ${d.nome}`)}
                    className="text-[#1f799b] hover:text-[#145c7a] transition-colors"
                  >
                    <Download size={20} />
                  </button>
                  {isAdmin && (
                    <button
                      onClick={() => {
                        setSelectedItem(d);
                        setIsEditModalOpen(true);
                      }}
                      className="text-[#1f799b] hover:text-[#145c7a] transition-colors"
                    >
                      <Edit size={20} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Enviar documento"
        hideDefaultActions
      >
        <form onSubmit={handleAddSubmit} className="space-y-4">
          <input
            type="text"
            name="nome"
            placeholder="Nome do arquivo"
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
              <UploadCloud size={18} /> Selecionar arquivo
              <input type="file" name="arquivo" className="hidden" />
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
        title="Editar documento"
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
              type="date"
              name="data"
              defaultValue={selectedItem.data.split('/').reverse().join('-')}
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
