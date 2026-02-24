'use client';

import React, { useState } from 'react';
import { useAppContext } from '@/lib/context';
import { Login } from '@/components/Login';
import { Sidebar } from '@/components/Sidebar';
import { BottomNav } from '@/components/BottomNav';
import { DashboardView } from '@/components/DashboardView';
import { DiagnosticosView } from '@/components/DiagnosticosView';
import { FinanceiroView } from '@/components/FinanceiroView';
import { DespesasView } from '@/components/DespesasView';
import { OcorrenciasView } from '@/components/OcorrenciasView';
import { LazerView } from '@/components/LazerView';
import { MoradoresView } from '@/components/MoradoresView';
import { DocumentosView } from '@/components/DocumentosView';

export default function Home() {
  const { user } = useAppContext();
  const [activePage, setActivePage] = useState('dashboard');

  if (!user) {
    return <Login />;
  }

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardView />;
      case 'diagnosticos':
        return <DiagnosticosView />;
      case 'financeiro':
        return <FinanceiroView />;
      case 'despesas':
        return <DespesasView />;
      case 'ocorrencias':
        return <OcorrenciasView />;
      case 'lazer':
        return <LazerView />;
      case 'moradores':
        return <MoradoresView />;
      case 'documentos':
        return <DocumentosView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#eef5f9]">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main className="flex-1 overflow-y-auto max-h-screen">
        {renderPage()}
      </main>
      <BottomNav activePage={activePage} setActivePage={setActivePage} />
    </div>
  );
}
