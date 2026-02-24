'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import {
  User,
  Morador,
  Financeiro,
  Despesa,
  Ocorrencia,
  Reserva,
  Documento,
  Diagnostico,
  initialMoradores,
  initialFinanceiro,
  initialDespesas,
  initialOcorrencias,
  initialReservas,
  initialDocumentos,
  initialDiagnosticos,
} from './data';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  moradores: Morador[];
  setMoradores: (m: Morador[]) => void;
  financeiro: Financeiro[];
  setFinanceiro: (f: Financeiro[]) => void;
  despesas: Despesa[];
  setDespesas: (d: Despesa[]) => void;
  ocorrencias: Ocorrencia[];
  setOcorrencias: (o: Ocorrencia[]) => void;
  reservas: Reserva[];
  setReservas: (r: Reserva[]) => void;
  documentos: Documento[];
  setDocumentos: (d: Documento[]) => void;
  diagnosticos: Diagnostico[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [moradores, setMoradores] = useState<Morador[]>(initialMoradores);
  const [financeiro, setFinanceiro] = useState<Financeiro[]>(initialFinanceiro);
  const [despesas, setDespesas] = useState<Despesa[]>(initialDespesas);
  const [ocorrencias, setOcorrencias] = useState<Ocorrencia[]>(initialOcorrencias);
  const [reservas, setReservas] = useState<Reserva[]>(initialReservas);
  const [documentos, setDocumentos] = useState<Documento[]>(initialDocumentos);

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        moradores,
        setMoradores,
        financeiro,
        setFinanceiro,
        despesas,
        setDespesas,
        ocorrencias,
        setOcorrencias,
        reservas,
        setReservas,
        documentos,
        setDocumentos,
        diagnosticos: initialDiagnosticos,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
