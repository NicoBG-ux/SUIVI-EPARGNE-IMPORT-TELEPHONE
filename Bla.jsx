import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function SuiviEpargne() {
  const [goal, setGoal] = useState(10000);
  const [months, setMonths] = useState(36);
  const [start, setStart] = useState('2025-09');
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('');

  // Formatage monétaire
  const fmt = (n) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0
    }).format(n || 0);
  };

  // Construction du planning
  const buildSchedule = () => {
    const newItems = [];
    for (let i = 0; i < months; i++) {
      if (items[i]) {
        newItems.push(items[i]);
      } else {
        newItems.push({ paid: 0 });
      }
    }
    setItems(newItems);
  };

  // Label du mois
  const monthLabel = (startYM, i) => {
    const [y, m] = startYM.split('-').map(Number);
    const d = new Date(y, (m - 1) + i, 1);
    return d.toLocaleDateString('fr-FR', { month: 'short', year: '2-digit' });
  };

  // Calculs pour le graphique
  const getChartData = () => {
    const monthlyTarget = goal / months;
    const data = [];
    let cumReal = 0;
    
    for (let i = 0; i < months; i++) {
      cumReal += Number(items[i]?.paid || 0);
      const cumTarget = monthlyTarget * (i + 1);
      
      data.push({
        month: monthLabel(start, i),
        objectif: Math.round(cumTarget),
        reel: Math.round(cumReal)
      });
    }
    return data;
  };

  // Calcul du total et pourcentage
  const getStats = () => {
    const total = items.reduce((a, b) => a + Number(b.paid || 0), 0);
    const pct = Math.min(100, (total / goal) * 100);
    return { total, pct };
  };

  // Mise à jour des paramètres
  const updateSettings = () => {
    buildSchedule();
    const monthlyTarget = goal / months;
    setStatus(`Objectif mis à jour. Cible mensuelle ≈ ${fmt(monthlyTarget)}`);
    setTimeout(() => setStatus(''), 3000);
  };

  // Réinitialisation
  const resetAmounts = () => {
    if (window.confirm('Voulez-vous remettre tous les montants à zéro ?')) {
      const newItems = items.map(() => ({ paid: 0 }));
      setItems(newItems);
      setStatus('Tous les montants ont été remis à 0.');
      setTimeout(() => setStatus(''), 3000);
    }
  };

  // Mise à jour d'un montant
  const updateAmount = (index, value) => {
    const newItems = [...items];
    newItems[index] = { paid: Number(value) || 0 };
    setItems(newItems);
  };

  useEffect(() => {
    buildSchedule();
  }, [months]);

  const { total, pct } = getStats();
  const monthlyTarget = goal / months;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <div className="max-w-md mx-auto p-4">
        
        {/* Header */}
        <div className="text-center mb-6 pt-8">
          <h1 className="text-2xl font-bold mb-2">📈 Suivi d'épargne</h1>
          <p className="text-slate-400">
            Objectif : <span className="font-semibold">{fmt(goal)}</span> en{' '}
            <span className="font-semibold">{months} mois</span>
          </p>
        </div>

        {/* Graphique */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 mb-4 shadow-lg">
          <h2 className="text-lg font-semibold mb-4">Évolution</h2>
          <div className="bg-slate-900 rounded-lg p-4 overflow-hidden">
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={getChartData()}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis 
                  dataKey="month" 
                  tick={{ fill: '#9CA3AF', fontSize: 12 }}
                  tickLine={{ stroke: '#374151' }}
                />
                <YAxis 
                  tick={{ fill: '#9CA3AF', fontSize: 12 }}
                  tickLine={{ stroke: '#374151' }}
                  tickFormatter={(value) => `${Math.round(value/1000)}k€`}
                />
                <Tooltip 
                  formatter={(value, name) => [fmt(value), name]}
                  labelStyle={{ color: '#374151' }}
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="objectif"
                  stroke="#9CA3AF"
                  strokeDasharray="5 5"
                  dot={false}
                  name="Objectif"
                />
                <Line
                  type="monotone"
                  dataKey="reel"
                  stroke="#5CC8FF"
                  strokeWidth={2}
                  dot={false}
                  name="Réel"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Paramètres */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 mb-4 shadow-lg">
          <h2 className="text-lg font-semibold mb-4">Paramètres</h2>
          
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">Objectif (€)</label>
              <input
                type="number"
                value={goal}
                onChange={(e) => setGoal(Number(e.target.value) || 0)}
                className="w-full p-3 bg-slate-900 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-white mb-2">Durée (mois)</label>
              <input
                type="number"
                value={months}
                onChange={(e) => setMonths(Math.max(1, Number(e.target.value) || 1))}
                className="w-full p-3 bg-slate-900 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-white mb-2">Date de départ</label>
            <input
              type="text"
              value={start}
              onChange={(e) => setStart(e.target.value)}
              placeholder="2025-09"
              className="w-full p-3 bg-slate-900 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex gap-2">
            <button 
              onClick={updateSettings}
              className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-cyan-600 transition-all"
            >
              Mettre à jour
            </button>
            
            <button 
              onClick={resetAmounts}
              className="flex-1 bg-transparent border border-dashed border-slate-500 text-white px-4 py-3 rounded-lg font-semibold hover:border-slate-400 transition-all"
            >
              Réinitialiser
            </button>
          </div>

          {status && (
            <div className="mt-3 text-center text-sm text-slate-400">{status}</div>
          )}
        </div>

        {/* Statistiques */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 mb-4 shadow-lg">
          <h2 className="text-lg font-semibold mb-4">Progression</h2>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-400">Total épargné :</span>
              <span className="font-semibold">{fmt(total)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Objectif :</span>
              <span className="font-semibold">{fmt(goal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Progression :</span>
              <span className="font-semibold text-blue-400">{pct.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Cible mensuelle :</span>
              <span className="font-semibold text-cyan-400">{fmt(monthlyTarget)}</span>
            </div>
          </div>
        </div>

        {/* Saisie mensuelle */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 mb-6 shadow-lg">
          <h2 className="text-lg font-semibold mb-4">Saisie mensuelle</h2>
          
          <div className="space-y-3">
            {items.map((item, index) => {
              let cumReal = 0;
              for (let i = 0; i <= index; i++) {
                cumReal += Number(items[i]?.paid || 0);
              }
              const cumTarget = monthlyTarget * (index + 1);
              const gap = cumReal - cumTarget;
              
              return (
                <div key={index} className="bg-slate-900 rounded-lg p-3">
                  <div className="flex justify-between items-center mb-2">
                    <div>
                      <div className="font-medium">{monthLabel(start, index)}</div>
                      <div className="text-xs text-slate-400">Cible: {fmt(monthlyTarget)}</div>
                    </div>
                  </div>
                  
                  <div className="mb-2">
                    <label className="block text-xs font-medium text-slate-300 mb-1">Versé (€)</label>
                    <input
                      type="number"
                      value={(item.paid || 0).toString()}
                      onChange={(e) => updateAmount(index, e.target.value)}
                      className="w-full p-2 bg-slate-800 border border-slate-600 rounded text-white text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Cumul: {fmt(cumReal)}</span>
                    <span className={`px-2 py-1 rounded-full font-medium ${
                      gap >= 0 
                        ? 'bg-green-500/20 text-green-300' 
                        : 'bg-yellow-500/20 text-yellow-300'
                    }`}>
                      {gap >= 0 ? '+' : ''}{fmt(Math.abs(gap))}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}