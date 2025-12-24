'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://yzbbfnvrsynqhdnssigr.supabase.co'
const SUPABASE_KEY = 'sb_publishable_nvnadr_-WfvGmua_mQ3vQQ_WLZe8KUz'
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)

export default function Home() {
  const [abaGlobal, setAbaGlobal] = useState<'inicio' | 'concursos' | 'questoes'>('questoes')
  const [questao, setQuestao] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  
  const [filtroPalavra, setFiltroPalavra] = useState('')
  const [filtroAssunto, setFiltroAssunto] = useState('')
  const [filtroBanca, setFiltroBanca] = useState('')
  const [filtroAno, setFiltroAno] = useState('')
  const [filtroStatus, setFiltroStatus] = useState('TODAS')
  const [filtroExcluir, setFiltroExcluir] = useState<string[]>([])
  const [filtroVisivel, setFiltroVisivel] = useState(true)
  const [salvando, setSalvando] = useState(false)

  const nomesExcluir: Record<string, string> = {
    cadernos: 'Dos cadernos',
    simulados: 'Dos simulados',
    ineditas: 'Inéditas',
    anuladas: 'Anuladas',
    desatualizadas: 'Desatualizadas'
  }

  const salvarFiltrosNoNavegador = () => {
    setSalvando(true)
    const configuracao = { filtroPalavra, filtroAssunto, filtroBanca, filtroAno, filtroStatus, filtroExcluir }
    localStorage.setItem('config_estudo_enfermagem', JSON.stringify(configuracao))
    setTimeout(() => { setSalvando(false); alert("Configuração salva!"); }, 600)
  }

  const aplicarUltimoFiltro = () => {
    const salvo = localStorage.getItem('config_estudo_enfermagem')
    if (salvo) {
      const config = JSON.parse(salvo)
      setFiltroPalavra(config.filtroPalavra || ''); setFiltroAssunto(config.filtroAssunto || '')
      setFiltroBanca(config.filtroBanca || ''); setFiltroAno(config.filtroAno || '')
      setFiltroStatus(config.filtroStatus || 'TODAS'); setFiltroExcluir(config.filtroExcluir || [])
    }
  }

  async function carregarQuestao() {
    setLoading(true)
    let query = supabase.from('questoes_enfermagem').select('*')
    if (filtroPalavra) query = query.ilike('enunciado', `%${filtroPalavra}%`)
    const { data } = await query
    if (data && data.length > 0) setQuestao(data[Math.floor(Math.random() * data.length)])
    setLoading(false)
  }

  const toggleExcluir = (id: string) => {
    setFiltroExcluir(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])
  }

  const limparFiltros = () => {
    setFiltroPalavra(''); setFiltroAssunto(''); setFiltroBanca(''); setFiltroAno(''); setFiltroStatus('TODAS'); setFiltroExcluir([])
  }

  useEffect(() => { carregarQuestao() }, [])

  return (
    <div className="min-h-screen bg-[#F1F5F9] font-sans antialiased text-slate-900 selection:bg-blue-100 transition-all">
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap" rel="stylesheet" />

      {/* --- HEADER --- */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16 font-inter">
          <div onClick={() => setAbaGlobal('inicio')} className="flex items-center gap-3 cursor-pointer">
            <div className="bg-[#004691] text-white w-10 h-10 rounded-xl flex items-center justify-center font-black text-2xl shadow-lg">Q</div>
            <div className="flex flex-col leading-tight">
              <span className="text-[#004691] font-[900] text-xl uppercase italic">Enfermagem</span>
              <span className="text-slate-500 text-[9px] font-bold uppercase tracking-[2px]">Elite</span>
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-1">
            {['inicio', 'concursos', 'questoes'].map((aba) => (
              <button key={aba} onClick={() => setAbaGlobal(aba as any)} className={`px-6 py-2 rounded-xl text-sm font-bold transition-all capitalize ${abaGlobal === aba ? 'text-[#004691] bg-blue-50' : 'text-slate-400 hover:text-slate-600'}`}>
                {aba === 'inicio' ? 'Início' : aba}
              </button>
            ))}
          </div>
          <button className="bg-[#FFB800] text-[#002D5E] px-5 py-2 rounded-xl font-black text-[10px] uppercase shadow-md hover:scale-105 transition-all">Assine Agora</button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-4 font-inter">
        {abaGlobal === 'questoes' && (
          <div className="animate-in fade-in duration-500">
            
            {/* PAINEL DE FILTRO */}
            <section className="bg-slate-100 rounded-[28px] shadow-xl border border-slate-200 overflow-hidden mb-6">
              
              {/* CABEÇALHO */}
              <div className="px-8 py-5 flex items-center justify-between border-b border-slate-200 bg-white/60 backdrop-blur-sm">
                <h2 className="text-xl font-[900] text-slate-800 tracking-tighter uppercase italic">Questões de Concurso</h2>
                <div className="flex items-center gap-3">
                  <button onClick={aplicarUltimoFiltro} className="px-5 py-2.5 rounded-xl bg-white text-slate-500 font-bold text-[11px] uppercase border border-slate-200 hover:bg-slate-50 transition-all shadow-sm italic">Aplicar último filtro</button>
                  <button onClick={() => setFiltroVisivel(!filtroVisivel)} className={`px-5 py-2.5 rounded-xl font-black text-[11px] uppercase border transition-all shadow-sm ${filtroVisivel ? 'bg-rose-50 text-rose-600 border-rose-200' : 'bg-emerald-50 text-emerald-600 border-emerald-200'}`}>
                    {filtroVisivel ? 'Fechar filtro' : 'Abrir filtro'}
                  </button>
                </div>
              </div>

              {/* CORPO DO FILTRO */}
              <div className={`${filtroVisivel ? 'block' : 'hidden'} p-8 flex flex-col gap-8`}>
                
                {/* 1. SELETORES TÉCNICOS */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="relative group">
                    <label className="absolute -top-2.5 left-4 bg-slate-100 px-2 text-[10px] font-black text-blue-600 uppercase tracking-widest z-10">Palavra-Chave</label>
                    <input value={filtroPalavra} onChange={(e) => setFiltroPalavra(e.target.value)} type="text" placeholder="Pesquise..." className="w-full bg-white border-2 border-slate-200 rounded-2xl px-5 py-4 text-[15px] font-bold text-slate-700 outline-none focus:border-blue-500 shadow-inner" />
                  </div>
                  <div className="relative group">
                    <label className="absolute -top-2.5 left-4 bg-slate-100 px-2 text-[10px] font-black text-slate-400 uppercase tracking-widest z-10">Assuntos</label>
                    <select value={filtroAssunto} onChange={(e) => setFiltroAssunto(e.target.value)} className="w-full bg-white border-2 border-slate-200 rounded-2xl px-5 py-4 text-[15px] font-bold text-slate-700 outline-none cursor-pointer appearance-none shadow-inner">
                      <option value="">Todos os Assuntos</option>
                      <option value="Ética Profissional">Ética Profissional</option>
                    </select>
                  </div>
                  <div className="relative group">
                    <label className="absolute -top-2.5 left-4 bg-slate-100 px-2 text-[10px] font-black text-slate-400 uppercase tracking-widest z-10">Bancas</label>
                    <select value={filtroBanca} onChange={(e) => setFiltroBanca(e.target.value)} className="w-full bg-white border-2 border-slate-200 rounded-2xl px-5 py-4 text-[15px] font-bold text-slate-700 outline-none appearance-none shadow-inner">
                      <option value="">Todas as Bancas</option>
                      <option value="FGV">FGV</option>
                    </select>
                  </div>
                  <div className="relative group">
                    <label className="absolute -top-2.5 left-4 bg-slate-100 px-2 text-[10px] font-black text-slate-400 uppercase tracking-widest z-10">Ano</label>
                    <select value={filtroAno} onChange={(e) => setFiltroAno(e.target.value)} className="w-full bg-white border-2 border-slate-200 rounded-2xl px-5 py-4 text-[15px] font-bold text-slate-700 outline-none appearance-none shadow-inner">
                      <option value="">Todos os Anos</option>
                      <option value="2025">2025</option>
                    </select>
                  </div>
                </div>

                {/* 2. MINHAS QUESTÕES - PRETO E EXPANDIDO */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 justify-center">
                    <div className="h-px w-8 bg-slate-300"></div>
                    <span className="text-[11px] font-[900] text-slate-500 uppercase tracking-[3px] italic">Minhas Questões</span>
                    <div className="h-px w-8 bg-slate-300"></div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    {['TODAS', 'RESOLVIDAS', 'NÃO RESOLVIDAS', 'ACERTEI', 'ERREI'].map((s) => (
                      <button 
                        key={s} 
                        onClick={() => setFiltroStatus(s)} 
                        className={`py-4 rounded-xl text-xs font-black transition-all border-2 ${
                          filtroStatus === s ? 'bg-slate-900 border-slate-900 text-white shadow-xl' : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. EXCLUIR QUESTÕES - PRETO E EXPANDIDO */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 justify-center">
                    <div className="h-px w-8 bg-slate-300"></div>
                    <span className="text-[11px] font-[900] text-slate-500 uppercase tracking-[3px] italic">Excluir Questões</span>
                    <div className="h-px w-8 bg-slate-300"></div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                    {Object.entries(nomesExcluir).map(([id, label]) => (
                      <button 
                        key={id} 
                        onClick={() => toggleExcluir(id)} 
                        className={`py-4 rounded-xl text-xs font-black transition-all border-2 ${
                          filtroExcluir.includes(id) ? 'bg-slate-900 border-slate-900 text-white shadow-xl' : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. FILTROS ATIVOS - REESTILIZADO */}
                <div className="bg-white/60 rounded-2xl p-6 border-2 border-slate-200 shadow-sm transition-all">
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <span className="text-sm font-black text-[#004691] uppercase tracking-[2px] mr-2 italic">Filtros Ativos:</span>
                    
                    {/* Chips Ativos com Botão de Remover */}
                    {filtroPalavra && <Chip label={`Palavra: ${filtroPalavra}`} onRemove={() => setFiltroPalavra('')} />}
                    {filtroAssunto && <Chip label={`Assunto: ${filtroAssunto}`} onRemove={() => setFiltroAssunto('')} />}
                    {filtroBanca && <Chip label={`Banca: ${filtroBanca}`} onRemove={() => setFiltroBanca('')} />}
                    {filtroAno && <Chip label={`Ano: ${filtroAno}`} onRemove={() => setFiltroAno('')} />}
                    {filtroStatus !== 'TODAS' && <Chip label={`Status: ${filtroStatus}`} onRemove={() => setFiltroStatus('TODAS')} />}
                    {filtroExcluir.map(id => <Chip key={id} label={nomesExcluir[id]} onRemove={() => toggleExcluir(id)} color="slate" />)}

                    {!filtroPalavra && !filtroAssunto && !filtroBanca && !filtroAno && filtroStatus === 'TODAS' && filtroExcluir.length === 0 && (
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest italic">Nenhum filtro aplicado</span>
                    )}
                  </div>
                </div>

                {/* 5. AÇÕES CENTRAIS */}
                <div className="flex flex-wrap justify-center gap-4 pt-4">
                  <button onClick={carregarQuestao} className="w-full md:w-80 bg-[#004691] text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl hover:bg-blue-800 transition-all hover:scale-[1.02]">Filtrar Agora ➔</button>
                  <button onClick={limparFiltros} className="w-full md:w-80 bg-white text-slate-500 py-5 rounded-2xl font-black text-sm uppercase tracking-widest border-2 border-slate-200 hover:bg-slate-50 transition-all">Limpar Tudo</button>
                  <button onClick={salvarFiltrosNoNavegador} className={`w-full md:w-80 py-5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl transition-all ${salvando ? 'bg-emerald-500 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-[1.02]'}`}>
                    {salvando ? '✓ Filtros Salvos' : 'Salvar Filtros'}
                  </button>
                </div>

              </div>
            </section>

            {/* CARD DE RESULTADO */}
            <div className="bg-white rounded-[32px] shadow-sm p-16 flex flex-col items-center justify-center border border-slate-200 min-h-[400px]">
               <div className="w-12 h-12 border-4 border-slate-100 border-t-blue-600 rounded-full animate-spin mb-4"></div>
               <p className="text-slate-400 font-black uppercase text-[10px] tracking-[8px] italic animate-pulse">Aguardando seu comando</p>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

// COMPONENTE DE CHIP PARA OS FILTROS ATIVOS
function Chip({ label, onRemove, color = 'blue' }: { label: string, onRemove: () => void, color?: 'blue' | 'slate' }) {
  return (
    <span className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-tight shadow-sm border-2 animate-in zoom-in-50 transition-all ${
      color === 'blue' ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-slate-50 border-slate-200 text-slate-600'
    }`}>
      {label}
      <button onClick={onRemove} className="hover:text-red-500 transition-colors font-black ml-1 text-xs">✕</button>
    </span>
  )
}