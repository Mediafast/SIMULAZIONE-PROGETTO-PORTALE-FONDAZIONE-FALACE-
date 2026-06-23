/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Compass, ShieldCheck, Layers, Award, Sparkles, BookOpen } from 'lucide-react';

export default function IlProgetto() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn" id="il-progetto-page-container">
      {/* Editorial Page Header */}
      <div className="text-center space-y-3">
        <span className="px-3 py-1 bg-yellow-50 text-yellow-700 border border-yellow-200 text-[10px] rounded-full font-mono uppercase tracking-widest font-bold inline-block">
          Ecosistema Istituzionale Falace
        </span>
        <h1 className="text-2xl sm:text-3.5xl font-display font-black tracking-tight text-slate-950">
          Il Progetto: Digitalizzazione dei Servizi Culturali della FONDAZIONE FALACE
        </h1>
        <p className="text-slate-500 text-xs sm:text-sm max-w-xl mx-auto font-sans">
          Estensione digitale dello Statuto della Fondazione Falace per la tutela e promozione internazionale del genio umano.
        </p>
      </div>

      {/* Main Content Card styled with high-fidelity editorial design */}
      <div className="bg-white border-2 border-slate-200 rounded-[2.5rem] p-6 sm:p-10 shadow-xs space-y-8">
        
        {/* Intro sentence highlighted */}
        <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl">
          <p className="text-sm sm:text-base text-slate-800 font-sans leading-relaxed font-semibold italic text-center">
            "HUMANA HUB AIC non è un social network, ma il primo portale al mondo che integra in un unico ecosistema digitale l'intera filiera delle Attività Intellettive Creative (AIC)."
          </p>
        </div>

        {/* Bullet points styled as polished bento-style highlights */}
        <div className="grid gap-6 sm:grid-cols-2">
          
          {/* Card 1 */}
          <div className="p-6 bg-white border border-slate-200 rounded-2xl space-y-3 hover:border-blue-400 transition-all">
            <div className="p-2.5 bg-slate-100 text-slate-800 rounded-xl border border-slate-200 w-fit">
              <Layers size={18} />
            </div>
            <h3 className="text-sm font-display font-bold text-slate-900 uppercase tracking-wider">
              Digitalizzazione Totale
            </h3>
            <p className="text-xs text-slate-650 leading-relaxed font-sans">
              Il portale è l'estensione digitale dello Statuto della Fondazione Falace.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 bg-white border border-slate-200 rounded-2xl space-y-3 hover:border-yellow-500 transition-all">
            <div className="p-2.5 bg-yellow-50 text-yellow-600 rounded-xl border border-yellow-100 w-fit">
              <ShieldCheck size={18} />
            </div>
            <h3 className="text-sm font-display font-bold text-slate-900 uppercase tracking-wider">
              Data Certa e Copyright
            </h3>
            <p className="text-xs text-slate-655 leading-relaxed font-sans">
              Ogni opera, brevetto o ricerca riceve una marcatura temporale certificata e un codice di registrazione univoco.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 bg-white border border-slate-200 rounded-2xl space-y-3 hover:border-emerald-500 transition-all">
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100 w-fit">
              <Compass size={18} />
            </div>
            <h3 className="text-sm font-display font-bold text-slate-900 uppercase tracking-wider">
              Ecosistema di Interazione Selettiva
            </h3>
            <p className="text-xs text-slate-655 leading-relaxed font-sans">
              Spazio dedicato esclusivamente ad artisti e scienziati per esporre, promuovere e vendere le proprie opere, connettendosi solo con le sezioni di interesse.
            </p>
          </div>

          {/* Card 4 */}
          <div className="p-6 bg-white border border-slate-200 rounded-2xl space-y-3 hover:border-purple-500 transition-all">
            <div className="p-2.5 bg-purple-50 text-purple-600 rounded-xl border border-purple-100 w-fit">
              <Award size={18} />
            </div>
            <h3 className="text-sm font-display font-bold text-slate-900 uppercase tracking-wider">
              Vetrine di Valorizzazione
            </h3>
            <p className="text-xs text-slate-655 leading-relaxed font-sans">
              Il marchio AIC funge da garante di autenticità per la promozione e lo scambio professionale.
            </p>
          </div>

        </div>

        {/* Informative institutional closing badge */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <Sparkles className="text-yellow-600 shrink-0" size={18} />
            <div className="space-y-0.5">
              <h4 className="text-xs font-mono font-bold text-slate-800 uppercase">Garante Istituzionale</h4>
              <p className="text-[11px] text-slate-500 font-sans">Inquadrato secondo la doppia missione di tutela della Fondazione Falace.</p>
            </div>
          </div>
          <span className="text-[9px] font-mono bg-slate-100 text-slate-600 border border-slate-200 px-3 py-1 rounded-full uppercase font-bold tracking-wider">
            Sincronismo Creativo 1998-2026
          </span>
        </div>

      </div>
    </div>
  );
}
