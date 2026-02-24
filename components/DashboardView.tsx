'use client';

import React from 'react';
import { useAppContext } from '@/lib/context';
import { TopBar } from './TopBar';
import { PieChart as PieChartIcon, Users, AlertCircle, Wallet, Megaphone, ArrowUp, ArrowDown } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export function DashboardView() {
  const { moradores, financeiro, despesas, ocorrencias } = useAppContext();

  const totalMoradores = moradores.length;
  const inadimplentes = moradores.filter((m) => !m.adimplente).length;
  const adimplentes = totalMoradores - inadimplentes;

  const totalEntradas = financeiro
    .filter((f) => f.status === 'pago')
    .reduce((acc, f) => acc + f.valor, 0);

  const totalSaidas = despesas.reduce((acc, d) => acc + d.valor, 0);
  const saldoTotal = totalEntradas - totalSaidas;

  const ocorAbertas = ocorrencias.filter((o) => o.status !== 'resolvido').length;

  const inadData = [
    { name: 'Adimplentes', value: adimplentes },
    { name: 'Inadimplentes', value: inadimplentes },
  ];
  const inadColors = ['#3299bb', '#e67e4a'];

  const pend = ocorrencias.filter((o) => o.status === 'pendente').length;
  const andamento = ocorrencias.filter((o) => o.status === 'andamento').length;
  const resolv = ocorrencias.filter((o) => o.status === 'resolvido').length;

  const occData = [
    { name: 'Pendente', value: pend },
    { name: 'Andamento', value: andamento },
    { name: 'Resolvido', value: resolv },
  ];

  return (
    <div className="p-4 md:p-8 pb-28 md:pb-20">
      <TopBar title="Dashboard" icon={<PieChartIcon size={32} />} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-7 mb-6 md:mb-10">
        <StatCard icon={<Users size={32} />} title="Moradores" value={totalMoradores} />
        <StatCard icon={<AlertCircle size={32} />} title="Inadimplentes" value={inadimplentes} />
        <StatCard icon={<Wallet size={32} />} title="Saldo Total" value={`R$ ${saldoTotal.toFixed(2)}`} />
        <StatCard icon={<Megaphone size={32} />} title="Ocorrências abertas" value={ocorAbertas} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-7 mb-6 md:mb-10">
        <StatCard icon={<ArrowUp size={32} className="text-[#28a745]" />} title="Total Entradas" value={`R$ ${totalEntradas.toFixed(2)}`} />
        <StatCard icon={<ArrowDown size={32} className="text-[#dc3545]" />} title="Total Despesas" value={`R$ ${totalSaidas.toFixed(2)}`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-7 mb-6 md:mb-10">
        <div className="bg-white rounded-[24px] md:rounded-[28px] p-4 md:p-6 shadow-[0_12px_25px_-10px_rgba(0,55,80,0.15)]">
          <h3 className="text-[#0c3f53] font-semibold text-lg mb-4">📊 Inadimplência</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={inadData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                  {inadData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={inadColors[index % inadColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-[24px] md:rounded-[28px] p-4 md:p-6 shadow-[0_12px_25px_-10px_rgba(0,55,80,0.15)]">
          <h3 className="text-[#0c3f53] font-semibold text-lg mb-4">📊 Ocorrências por status</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={occData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#67b5d4" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value }: { icon: React.ReactNode; title: string; value: string | number }) {
  return (
    <div className="bg-white rounded-[24px] md:rounded-[28px] p-4 md:p-6 shadow-[0_18px_30px_-12px_rgba(0,50,70,0.2)] flex items-center gap-4 md:gap-5">
      <div className="w-14 h-14 bg-[#def0f9] rounded-[18px] flex items-center justify-center text-[#217a9c] shrink-0">
        {icon}
      </div>
      <div>
        <h4 className="text-[#4f7588] font-medium text-sm">{title}</h4>
        <div className="text-2xl md:text-[2.1rem] font-bold text-[#073f54] leading-tight">{value}</div>
      </div>
    </div>
  );
}
