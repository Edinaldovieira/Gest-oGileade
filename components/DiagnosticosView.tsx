'use client';

import React, { useState } from 'react';
import { useAppContext } from '@/lib/context';
import { TopBar } from './TopBar';
import { ClipboardList, FileText, Smile, Meh, Frown, Shield, Users, ChevronRight } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Modal } from './Modal';

export function DiagnosticosView() {
  const { diagnosticos } = useAppContext();
  const [selectedDiag, setSelectedDiag] = useState<any>(null);

  const satisfeitos = diagnosticos.filter((d) => d.satisfacao.includes('Sim')).length;
  const insatisfeitos = diagnosticos.filter((d) => d.satisfacao.includes('Não')).length;
  const regulares = diagnosticos.filter((d) => d.satisfacao.includes('Mais ou menos')).length;

  const segurancaRuim = diagnosticos.filter((d) => d.seguranca === 'Ruim').length;
  const segurancaRegular = diagnosticos.filter((d) => d.seguranca === 'Regular').length;
  const segurancaBoa = diagnosticos.filter((d) => d.seguranca === 'Boa').length;

  const lazerCount: Record<string, number> = {};
  diagnosticos.forEach((d) => {
    if (d.areaLazer && d.areaLazer !== 'Nenhuma das acima.') {
      const itens = d.areaLazer.split(',').map((i) => i.trim());
      itens.forEach((item) => {
        lazerCount[item] = (lazerCount[item] || 0) + 1;
      });
    }
  });
  const topLazer = Object.entries(lazerCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, value]) => ({ name: name.substring(0, 20), value }));

  const satData = [
    { name: 'Satisfeitos', value: satisfeitos },
    { name: 'Regulares', value: regulares },
    { name: 'Insatisfeitos', value: insatisfeitos },
  ];
  const satColors = ['#28a745', '#ffc107', '#dc3545'];

  const segData = [
    { name: 'Ruim', value: segurancaRuim },
    { name: 'Regular', value: segurancaRegular },
    { name: 'Boa', value: segurancaBoa },
  ];

  return (
    <div className="p-4 md:p-8 pb-28 md:pb-20">
      <TopBar title="Diagnóstico e Sugestões" icon={<ClipboardList size={32} />} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-7 mb-6 md:mb-10">
        <StatCard icon={<FileText size={32} />} title="Total Respostas" value={diagnosticos.length} />
        <StatCard icon={<Smile size={32} className="text-[#28a745]" />} title="Satisfeitos" value={satisfeitos} />
        <StatCard icon={<Meh size={32} className="text-[#ffc107]" />} title="Regulares" value={regulares} />
        <StatCard icon={<Frown size={32} className="text-[#dc3545]" />} title="Insatisfeitos" value={insatisfeitos} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-7 mb-6 md:mb-10">
        <div className="bg-white rounded-[24px] md:rounded-[28px] p-4 md:p-6 shadow-[0_12px_25px_-10px_rgba(0,55,80,0.15)]">
          <h3 className="text-[#0c3f53] font-semibold text-lg mb-4">📊 Satisfação</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={satData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                  {satData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={satColors[index % satColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-[24px] md:rounded-[28px] p-4 md:p-6 shadow-[0_12px_25px_-10px_rgba(0,55,80,0.15)]">
          <h3 className="text-[#0c3f53] font-semibold text-lg mb-4">📊 Segurança</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={segData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#dc3545" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[24px] md:rounded-[32px] p-4 md:p-8 mb-6 md:mb-10 shadow-[0_12px_25px_-10px_rgba(0,55,80,0.15)] border border-[#daeaf3]">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <h2 className="text-xl md:text-2xl font-bold text-[#0c3f53]">💬 Sugestões dos Moradores</h2>
          <span className="bg-[#e1eef7] text-[#135e7a] px-5 py-1.5 rounded-full font-semibold text-sm">
            {diagnosticos.length} respostas
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {diagnosticos.map((d, i) => {
            const isSatisfeito = d.satisfacao.includes('Sim');
            const isInsatisfeito = d.satisfacao.includes('Não');
            const borderColor = isSatisfeito ? 'border-l-[#28a745]' : isInsatisfeito ? 'border-l-[#dc3545]' : 'border-l-[#ffc107]';
            const previewText = d.melhorias || d.sugestaoLivre || d.comentario || 'Sem sugestão específica';

            return (
              <div key={i} className={`bg-[#fafdff] rounded-[26px] p-6 border-l-[6px] ${borderColor} shadow-sm`}>
                <div className="flex justify-between items-center mb-3">
                  <span className="font-bold text-[#154154]">{d.nome.split(' ')[0]} {d.nome.split(' ')[1] || ''}</span>
                  <span className="bg-[#dbeef6] px-3 py-1 rounded-full text-xs font-semibold text-[#135e7a]">Lote {d.lote}</span>
                </div>
                <div className="text-[#2c4d5e] italic mb-3 line-clamp-3 text-sm h-[60px]">
                  {previewText}
                </div>
                <div className="flex gap-3 mt-3 text-xs text-[#5f7d8f]">
                  <span className="bg-[#e1eef7] px-2 py-1 rounded-full flex items-center gap-1">
                    <Users size={12} /> {d.moradores}
                  </span>
                  <span className="flex items-center gap-1">
                    <Shield size={12} /> {d.seguranca}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedDiag(d)}
                  className="mt-4 flex items-center gap-1 text-xs text-[#266481] border border-[#bdd6e3] rounded-full px-4 py-1.5 hover:bg-[#daeaf3] transition-colors"
                >
                  <ChevronRight size={14} /> Ver detalhes
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <Modal
        isOpen={!!selectedDiag}
        onClose={() => setSelectedDiag(null)}
        title={`Sugestão de ${selectedDiag?.nome.split(' ')[0]}`}
        cancelText="Fechar"
      >
        {selectedDiag && (
          <div className="space-y-4 text-[#2c4d5e]">
            <div><strong className="text-[#1e5c74] block mb-1">👤 Nome:</strong> {selectedDiag.nome}</div>
            <div><strong className="text-[#1e5c74] block mb-1">📌 Lote:</strong> {selectedDiag.lote}</div>
            <div><strong className="text-[#1e5c74] block mb-1">👪 Moradores:</strong> {selectedDiag.moradores} ({selectedDiag.grupos})</div>
            <div><strong className="text-[#1e5c74] block mb-1">📊 Satisfação:</strong> {selectedDiag.satisfacao}</div>
            <div><strong className="text-[#1e5c74] block mb-1">🔐 Segurança:</strong> {selectedDiag.seguranca}</div>
            <div><strong className="text-[#1e5c74] block mb-1">📢 Transparência:</strong> {selectedDiag.transparencia}</div>
            <div><strong className="text-[#1e5c74] block mb-1">🛠️ Melhorias urgentes:</strong> {selectedDiag.melhorias || 'Não informado'}</div>
            <div><strong className="text-[#1e5c74] block mb-1">🏊 Áreas de lazer desejadas:</strong> {selectedDiag.areaLazer || 'Não informado'}</div>
            <div><strong className="text-[#1e5c74] block mb-1">💡 Sugestão livre:</strong> {selectedDiag.sugestaoLivre || 'Não informado'}</div>
            <div><strong className="text-[#1e5c74] block mb-1">📝 Comentário final:</strong> {selectedDiag.comentario || 'Não informado'}</div>
          </div>
        )}
      </Modal>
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
