'use client';

import React, { useState } from 'react';
import { useAppContext } from '@/lib/context';
import { TopBar } from './TopBar';
import { Umbrella, CalendarPlus, CalendarCheck, Edit } from 'lucide-react';
import { Modal } from './Modal';

export function LazerView() {
  const { user, reservas, setReservas } = useAppContext();
  const isAdmin = user?.perfil === 'admin';

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const espaco = formData.get('espaco') as string;
    const data = formData.get('data') as string;

    const novaReserva = {
      id: Date.now(),
      espaco,
      data: data.split('-').reverse().join('/'),
      morador: user?.nome || '',
      lote: user?.lote || 0,
    };

    setReservas([...reservas, novaReserva]);
    setIsAddModalOpen(false);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const espaco = formData.get('espaco') as string;
    const data = formData.get('data') as string;

    const updated = reservas.map((r) => {
      if (r.id === selectedItem.id) {
        return { ...r, espaco, data: data.split('-').reverse().join('/') };
      }
      return r;
    });

    setReservas(updated);
    setIsEditModalOpen(false);
    setSelectedItem(null);
  };

  return (
    <div className="p-4 md:p-8 pb-28 md:pb-20">
      <TopBar
        title="Lazer & Reservas"
        icon={<Umbrella size={32} />}
        actions={
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-[#1d6e8f] text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 shadow-[0_6px_14px_rgba(0,110,140,0.4)] hover:bg-[#145c7a] transition-colors"
          >
            <CalendarPlus size={20} /> nova reserva
          </button>
        }
      />

      <div className="bg-white rounded-[24px] md:rounded-[32px] p-4 md:p-8 mb-6 md:mb-10 shadow-[0_12px_25px_-10px_rgba(0,55,80,0.15)] border border-[#daeaf3]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {reservas.map((r) => (
            <div
              key={r.id}
              className="bg-gradient-to-br from-[#f0f9ff] to-white rounded-[26px] p-6 text-center border border-[#bbe0f0] shadow-sm flex flex-col items-center justify-center gap-4"
            >
              <CalendarCheck size={48} className="text-[#247396]" />
              <h3 className="text-xl font-bold text-[#0c3f53]">{r.espaco}</h3>
              <p className="text-[#5f7d8f] text-sm">
                {r.data}
                <br />
                Lote {r.lote} · {r.morador}
              </p>
              {(isAdmin || user?.lote === r.lote) && (
                <button
                  onClick={() => {
                    setSelectedItem(r);
                    setIsEditModalOpen(true);
                  }}
                  className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#1b5e7a] border-2 border-[#197494] px-4 py-1.5 rounded-full hover:bg-[#e0f0f8] transition-colors"
                >
                  <Edit size={16} /> Editar
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Nova reserva"
        hideDefaultActions
      >
        <form onSubmit={handleAddSubmit} className="space-y-4">
          <select
            name="espaco"
            className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
            required
          >
            <option value="Quiosque 1">Quiosque 1</option>
            <option value="Quiosque 2">Quiosque 2</option>
            <option value="Salão de Festas">Salão de Festas</option>
          </select>
          <input
            type="date"
            name="data"
            defaultValue={new Date().toISOString().split('T')[0]}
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
        title="Editar reserva"
        hideDefaultActions
      >
        {selectedItem && (
          <form onSubmit={handleEditSubmit} className="space-y-4">
            <select
              name="espaco"
              defaultValue={selectedItem.espaco}
              className="w-full p-4 border-2 border-[#cbe0ed] rounded-full text-base focus:outline-none focus:border-[#1d6e94]"
              required
            >
              <option value="Quiosque 1">Quiosque 1</option>
              <option value="Quiosque 2">Quiosque 2</option>
              <option value="Salão de Festas">Salão de Festas</option>
            </select>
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
