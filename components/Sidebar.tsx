'use client';

import React from 'react';
import { useAppContext } from '@/lib/context';
import { motion } from 'motion/react';
import {
  Castle,
  PieChart,
  ClipboardList,
  Coins,
  ArrowDownCircle,
  AlertTriangle,
  Umbrella,
  Users,
  FolderOpen,
  LogOut
} from 'lucide-react';

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

export function Sidebar({ activePage, setActivePage }: SidebarProps) {
  const { user, setUser } = useAppContext();
  const isAdmin = user?.perfil === 'admin';

  const items = isAdmin
    ? [
        { id: 'dashboard', label: 'Dashboard', icon: PieChart },
        { id: 'diagnosticos', label: 'Diagnóstico', icon: ClipboardList },
        { id: 'financeiro', label: 'Financeiro', icon: Coins },
        { id: 'despesas', label: 'Despesas', icon: ArrowDownCircle },
        { id: 'ocorrencias', label: 'Ocorrências', icon: AlertTriangle },
        { id: 'lazer', label: 'Lazer', icon: Umbrella },
        { id: 'moradores', label: 'Moradores', icon: Users },
        { id: 'documentos', label: 'Documentos', icon: FolderOpen },
      ]
    : [
        { id: 'dashboard', label: 'Dashboard', icon: PieChart },
        { id: 'diagnosticos', label: 'Diagnóstico', icon: ClipboardList },
        { id: 'financeiro', label: 'Financeiro', icon: Coins },
        { id: 'ocorrencias', label: 'Ocorrências', icon: AlertTriangle },
        { id: 'lazer', label: 'Lazer', icon: Umbrella },
        { id: 'documentos', label: 'Documentos', icon: FolderOpen },
      ];

  return (
    <aside className="hidden md:flex w-[280px] bg-[#0b2b38] text-[#d6e9f3] flex-col shadow-[5px_0_25px_rgba(0,30,45,0.3)] h-screen sticky top-0">
      <div className="flex items-center gap-4 p-8 pb-6 border-b border-[#214e60]">
        <div className="bg-[#3088aa] w-12 h-12 rounded-[18px] flex items-center justify-center text-white">
          <Castle size={24} />
        </div>
        <div>
          <h2 className="font-semibold text-xl text-white">Gileade II</h2>
          <span className="text-xs text-[#98bccc]">
            {isAdmin ? 'Administrador' : `Morador · Lote ${user?.lote}`}
          </span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`w-[calc(100%-1.6rem)] mx-auto flex items-center gap-4 px-6 py-4 my-1 rounded-[14px] font-medium transition-colors ${
                isActive
                  ? 'bg-[#1f5065] text-white shadow-[0_10px_15px_-8px_#06212b]'
                  : 'text-[#cde1ec] hover:bg-[#1e4456] hover:text-white'
              }`}
            >
              <Icon size={20} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <button
        onClick={() => setUser(null)}
        className="mt-auto p-8 text-sm text-[#699eb5] hover:text-white flex items-center gap-2 transition-colors"
      >
        <LogOut size={16} /> Sair
      </button>
    </aside>
  );
}
