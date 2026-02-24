'use client';

import React from 'react';
import { useAppContext } from '@/lib/context';
import { PieChart, ClipboardList, Coins, ArrowDownCircle, AlertTriangle, Umbrella, Users, FolderOpen } from 'lucide-react';

interface BottomNavProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

export function BottomNav({ activePage, setActivePage }: BottomNavProps) {
  const { user } = useAppContext();
  const isAdmin = user?.perfil === 'admin';

  const items = isAdmin
    ? [
        { id: 'dashboard', label: 'Início', icon: PieChart },
        { id: 'diagnosticos', label: 'Diagnóstico', icon: ClipboardList },
        { id: 'financeiro', label: 'Finanças', icon: Coins },
        { id: 'despesas', label: 'Despesas', icon: ArrowDownCircle },
        { id: 'ocorrencias', label: 'Avisos', icon: AlertTriangle },
        { id: 'lazer', label: 'Lazer', icon: Umbrella },
        { id: 'moradores', label: 'Moradores', icon: Users },
        { id: 'documentos', label: 'Docs', icon: FolderOpen },
      ]
    : [
        { id: 'dashboard', label: 'Início', icon: PieChart },
        { id: 'diagnosticos', label: 'Diagnóstico', icon: ClipboardList },
        { id: 'financeiro', label: 'Finanças', icon: Coins },
        { id: 'ocorrencias', label: 'Avisos', icon: AlertTriangle },
        { id: 'lazer', label: 'Lazer', icon: Umbrella },
        { id: 'documentos', label: 'Docs', icon: FolderOpen },
      ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#daeaf3] flex overflow-x-auto z-50 shadow-[0_-5px_15px_rgba(0,0,0,0.05)] hide-scrollbar pb-safe">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activePage === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={`flex flex-col items-center justify-center p-3 min-w-[76px] flex-1 gap-1 transition-colors ${
              isActive ? 'text-[#1d6e8f]' : 'text-[#5f7d8f] hover:text-[#1d6e8f]'
            }`}
          >
            <Icon size={22} className={isActive ? 'fill-[#1d6e8f]/10' : ''} />
            <span className={`text-[10px] font-medium ${isActive ? 'font-bold' : ''}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
