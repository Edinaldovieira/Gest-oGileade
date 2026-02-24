'use client';

import React from 'react';
import { useAppContext } from '@/lib/context';
import { UserCircle, LogOut } from 'lucide-react';

interface TopBarProps {
  title: string;
  icon: React.ReactNode;
  actions?: React.ReactNode;
}

export function TopBar({ title, icon, actions }: TopBarProps) {
  const { user, setUser } = useAppContext();

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 md:mb-9 gap-4">
      <h1 className="text-2xl md:text-3xl font-bold text-[#113946] flex items-center gap-3">
        {icon}
        {title}
      </h1>
      <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0 hide-scrollbar">
        {actions}
        <div className="flex items-center gap-2 ml-auto sm:ml-0">
          <div className="bg-white px-4 md:px-6 py-2 md:py-2.5 rounded-full flex items-center gap-2 md:gap-3 border border-[#c2ddec] shadow-sm whitespace-nowrap">
            <UserCircle size={20} className="text-[#1d6e8f]" />
            <span className="font-medium text-[#113946] text-sm md:text-base">{user?.nome}</span>
          </div>
          <button
            onClick={() => setUser(null)}
            className="md:hidden bg-white p-2 md:p-2.5 rounded-full border border-[#c2ddec] shadow-sm text-[#dc3545] hover:bg-[#ffebeb] transition-colors flex-shrink-0"
            title="Sair"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
