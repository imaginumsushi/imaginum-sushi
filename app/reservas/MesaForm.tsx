'use client';

// Reserva de mesa (cardápio normal). Usa o mesmo motor da promoção: /api/reserva?tipo=mesa → planilha.
import { useCallback, useEffect, useMemo, useState } from 'react';
import s from '../reserva/reserva.module.css';

type Dia = { data: string; dia: string; horarios: string[]; vagas: Record<string, number | null> };
type Calendario = {
  ok: boolean; erro?: string; ativo?: boolean; datas: Dia[];
  max_pessoas_reserva?: number; whatsapp_restaurante?: string;
};
type Confirmacao = { ok: true; codigo: string; data: string; dia: string; chegada: string; pessoas: number };
type Utm = Record<string, string>;

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

const WHATS_PADRAO = '554130823093';
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'];

const ERROS: Record<string, string> = {
  sem_vagas: 'Esse horário acabou de lotar para essa quantidade de pessoas. Escolha outro horário.',
  duplicada: 'Você já tem uma reserva de mesa nesse dia.',
  data_indisponivel: 'Essa data não está mais disponível. Escolha outra.',
  horario_indisponivel: 'Esse horário não está mais disponível. Escolha outro.',
  nome_invalido: 'Informe seu nome.',
  whatsapp_invalido: 'Informe um WhatsApp válido com DDD.',
  pessoas_invalido: 'Quantidade de pessoas inválida.',
  nao_configurado: 'Reservas online em configuração. Fale conosco pelo WhatsApp.',
};

const ddmm = (ymd: string) => `${ymd.slice(8, 10)}/${ymd.slice(5, 7)}`;
const curto = (dia: string) => dia.slice(0, 3);
const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const nomeMes = (ym: string) => MESES[Number(ym.slice(5, 7)) - 1];
const mascaraFone = (v: string) => {
  const d = v.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
};
const somaHoras = (hm: string, h: number) => {
  const [a, b] = hm.split(':').map(Number);
  const t = a * 60 + b + h * 60;
  return `${String(Math.floor(t / 60) % 24).padStart(2, '0')}${String(t % 60).padStart(2, '0')}00`;
};

function capturaUtm(): Utm {
  const out: Utm = {};
  try {
    const q = new URLSearchParams(window.location.search);
    UTM_KEYS.forEach((k) => { const v = q.get(k); if (v) out[k] = v; });
    out.landing = window.location.pathname + window.location.search;
    out.referrer = document.referrer || '';
    const salvo = sessionStorage.getItem('imaginum_utm');
    if (salvo) {
      const prev = JSON.parse(salvo) as Utm;
      if (prev.utm_source || prev.fbclid || prev.gclid) return prev;
    }
    sessionStorage.setItem('imaginum_utm', JSON.stringify(out));
  } catch { /* sem storage */ }
  return out;
}

function gaIds(): { ga_client_id: string; ga_session_id: string } {
  try {
    const ck = document.cookie;
    const c = ck.match(/(?:^|; )_ga=GA\d\.\d\.(\d+\.\d+)/);
    const g = ck.match(/(?:^|; )_ga_9Z1G7EWZZX=GS\d\.\d\.s?(\d+)/);
    return { ga_client_id: c ? c[1] : '', ga_session_id: g ? g[1] : '' };
  } catch {
    return { ga_client_id: '', ga_session_id: '' };
  }
}

function track(evento: string, params: Record<string, unknown>, eventID?: string) {
  try { if (window.fbq) window.fbq('track', evento, params, eventID ? { eventID } : undefined); } catch { /* noop */ }
}

export default function MesaForm() {
  const [cal, setCal] = useState<Calendario | null>(null);
  const [erroCal, setErroCal] = useState('');
  const [data, setData] = useState('');
  const [mes, setMes] = useState('');
  const [chegada, setChegada] = useState('');
  const [pessoas, setPessoas] = useState(2);
  const [nome, setNome] = useState('');
  const [fone, setFone] = useState('');
  const [email, setEmail] = useState('');
  const [obs, setObs] = useState('');
  const [aceite, setAceite] = useState(false);
  const [armadilha, setArmadilha] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');
  const [ok, setOk] = useState<Confirmacao | null>(null);
  const [utm, setUtm] = useState<Utm>({});

  const carregar = useCallback(async () => {
    setErroCal('');
    try {
      const r = await fetch('/api/reserva?tipo=mesa', { cache: 'no-store' });
      const j = (await r.json()) as Calendario;
      if (!j.ok) throw new Error(j.erro || 'erro');
      setCal(j);
    } catch (e) {
      const cod = e instanceof Error ? e.message : '';
      setErroCal(ERROS[cod] || 'Não conseguimos carregar os horários agora. Tente novamente em instantes.');
    }
  }, []);

  useEffect(() => { setUtm(capturaUtm()); carregar(); }, [carregar]);

  const dia = useMemo(() => cal?.datas.find((d) => d.data === data), [cal, data]);
  const meses = useMemo(() => Array.from(new Set((cal?.datas || []).map((d) => d.data.slice(0, 7)))), [cal]);
  const mesAtivo = meses.includes(mes) ? mes : meses[0] || '';
  const datasDoMes = useMemo(() => (cal?.datas || []).filter((d) => d.data.startsWith(mesAtivo)), [cal, mesAtivo]);
  const maxPorReserva = cal?.max_pessoas_reserva ?? 20;
  const whats = cal?.whatsapp_restaurante || WHATS_PADRAO;
  const vagasHora = dia && chegada ? dia.vagas[chegada] : null;
  const maxPessoas = Math.max(1, Math.min(maxPorReserva, vagasHora ?? maxPorReserva));

  useEffect(() => { if (pessoas > maxPessoas) setPessoas(maxPessoas); }, [maxPessoas, pessoas]);

  const escolherData = (d: string) => {
    setData(d); setChegada(''); setErro('');
    track('InitiateCheckout', { content_name: 'Reserva de mesa', content_category: 'reserva_mesa' });
  };

  const podeEnviar = !!(data && chegada && pessoas >= 1 && nome.trim().length >= 2 &&
    fone.replace(/\D/g, '').length >= 10 && aceite && !enviando);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (!podeEnviar) return;
    setEnviando(true); setErro('');
    try {
      const r = await fetch('/api/reserva', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tipo: 'mesa', data, turno: 'MESA', chegada, pessoas, nome, whatsapp: fone, email, obs, utm, site: armadilha, ...gaIds() }),
      });
      const j = await r.json();
      if (!j.ok) {
        setErro(ERROS[j.erro] ? ERROS[j.erro] + (j.codigo ? ` (código ${j.codigo})` : '') : 'Não foi possível concluir. Tente de novo ou chame no WhatsApp.');
        if (['sem_vagas', 'data_indisponivel', 'horario_indisponivel'].includes(j.erro)) carregar();
        return;
      }
      const conf = j as Confirmacao;
      setOk(conf);
      track('Schedule', { content_name: 'Reserva de mesa', content_category: 'reserva_mesa', num_items: conf.pessoas }, conf.codigo);
      try {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'reserva_mesa_confirmada', reserva_id: conf.codigo, pessoas: conf.pessoas, data_reserva: conf.data });
      } catch { /* noop */ }
      document.getElementById('reservar-mesa')?.scrollIntoView({ behavior: 'smooth' });
    } catch {
      setErro('Falha de conexão. Verifique a internet e tente de novo.');
    } finally {
      setEnviando(false);
    }
  }

  if (ok) {
    const ymd = ok.data.replace(/-/g, '');
    const gcal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('Imaginum Sushi — reserva de mesa')}&dates=${ymd}T${ok.chegada.replace(':', '')}00/${ymd}T${somaHoras(ok.chegada, 2)}&ctz=America/Sao_Paulo&details=${encodeURIComponent(`Reserva ${ok.codigo} · ${ok.pessoas} pessoa(s) · Rua Tabajaras, 714 — Vila Izabel`)}`;
    return (
      <section id="reservar-mesa" className={s.page} style={{ minHeight: 'auto' }}>
        <div className={s.card}>
          <p className={s.kicker}>Reserva confirmada</p>
          <h2 className={s.titulo}>Te esperamos! 🍣</h2>
          <p className={s.codigo}>{ok.codigo}</p>
          <ul className={s.resumo}>
            <li><span>Data</span><b>{ok.dia}, {ddmm(ok.data)}</b></li>
            <li><span>Chegada</span><b>{ok.chegada}</b></li>
            <li><span>Pessoas</span><b>{ok.pessoas}</b></li>
          </ul>
          <a className={s.btn} href={gcal} target="_blank" rel="noopener noreferrer">Adicionar à minha agenda</a>
          <p className={s.nota}>Apresente o código <b>{ok.codigo}</b> ao chegar. Para cancelar ou alterar, fale conosco pelo WhatsApp.</p>
        </div>
      </section>
    );
  }

  return (
    <section id="reservar-mesa" className={s.page} style={{ minHeight: 'auto' }}>
      <header className={s.hero}>
        <p className={s.kicker}>Reserve online em 1 minuto</p>
        <h1 className={s.titulo}>Reserve sua mesa</h1>
        <p className={s.regras} style={{ marginTop: 12 }}>Seg a qui: chegada até 20h · sex, sáb e feriados: até 19h30 · confirmação na hora</p>
      </header>

      {erroCal && (
        <div className={s.alerta}>
          {erroCal}{' '}
          <button type="button" className={s.link} onClick={carregar}>Tentar de novo</button> ou{' '}
          <a className={s.link} href={`https://wa.me/${whats}`} target="_blank" rel="noopener noreferrer">chame no WhatsApp</a>.
        </div>
      )}
      {!cal && !erroCal && <p className={s.carregando}>Carregando horários disponíveis…</p>}
      {cal && cal.ativo === false && (
        <div className={s.alerta}>No momento as reservas são feitas pelo WhatsApp ou telefone. Veja os contatos abaixo.</div>
      )}

      {cal && cal.ativo !== false && (
        <form className={s.card} onSubmit={enviar} noValidate>
          <fieldset className={s.bloco}>
            <legend><span className={s.num}>1</span> Escolha o dia</legend>
            {cal.datas.length === 0 ? (
              <p className={s.vazio}>Sem datas disponíveis no momento. Fale com a gente pelo WhatsApp.</p>
            ) : (
              <>
              {meses.length > 1 && (
                <div className={s.chips} role="tablist" aria-label="Mês" style={{ marginBottom: 12 }}>
                  {meses.map((m) => (
                    <button key={m} type="button" role="tab" aria-selected={mesAtivo === m}
                      className={`${s.chipHora} ${mesAtivo === m ? s.ativo : ''}`} onClick={() => setMes(m)}>
                      {nomeMes(m)}
                    </button>
                  ))}
                </div>
              )}
              <div className={s.chips} role="listbox" aria-label="Datas">
                {datasDoMes.map((d) => (
                  <button key={d.data} type="button" role="option" aria-selected={data === d.data}
                    className={`${s.chipData} ${data === d.data ? s.ativo : ''}`} onClick={() => escolherData(d.data)}>
                    <small>{curto(d.dia)}</small>
                    <b>{ddmm(d.data)}</b>
                  </button>
                ))}
              </div>
              </>
            )}
          </fieldset>

          {dia && (
            <fieldset className={s.bloco}>
              <legend><span className={s.num}>2</span> Horário de chegada e pessoas</legend>
              <div className={s.chips}>
                {dia.horarios.map((h) => {
                  const v = dia.vagas[h];
                  return (
                    <button key={h} type="button" className={`${s.chipHora} ${chegada === h ? s.ativo : ''}`}
                      onClick={() => { setChegada(h); setErro(''); }} title={v !== null && v <= 8 ? `Últimos ${v} lugares` : undefined}>
                      {h}
                    </button>
                  );
                })}
              </div>
              {chegada && vagasHora !== null && vagasHora <= 8 && (
                <p className={s.urgente} style={{ marginTop: 10 }}>Últimos {vagasHora} lugares nesse horário</p>
              )}
              <div className={s.pessoas}>
                <span>Pessoas</span>
                <div className={s.stepper}>
                  <button type="button" aria-label="Menos" onClick={() => setPessoas((p) => Math.max(1, p - 1))} disabled={pessoas <= 1}>−</button>
                  <output aria-live="polite">{pessoas}</output>
                  <button type="button" aria-label="Mais" onClick={() => setPessoas((p) => Math.min(maxPessoas, p + 1))} disabled={pessoas >= maxPessoas}>+</button>
                </div>
              </div>
              {pessoas >= maxPorReserva && (
                <p className={s.nota}>Grupo maior que {maxPorReserva}? <a className={s.link} href={`https://wa.me/${whats}?text=${encodeURIComponent('Olá! Quero reservar uma mesa para um grupo grande.')}`} target="_blank" rel="noopener noreferrer">Fale com a gente no WhatsApp</a>.</p>
              )}
            </fieldset>
          )}

          {dia && chegada && (
            <fieldset className={s.bloco}>
              <legend><span className={s.num}>3</span> Seus dados</legend>
              <label className={s.campo}>Nome completo
                <input value={nome} onChange={(e) => setNome(e.target.value)} autoComplete="name" required maxLength={80} />
              </label>
              <label className={s.campo}>WhatsApp com DDD
                <input value={fone} onChange={(e) => setFone(mascaraFone(e.target.value))} inputMode="tel" autoComplete="tel" placeholder="(41) 99999-9999" required />
              </label>
              <label className={s.campo}>E-mail <small>(opcional)</small>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" maxLength={120} />
              </label>
              <label className={s.campo}>Observações <small>(aniversário, cadeirinha, restrição alimentar…)</small>
                <textarea value={obs} onChange={(e) => setObs(e.target.value)} rows={2} maxLength={300} />
              </label>
              <input className={s.hp} tabIndex={-1} autoComplete="off" value={armadilha} onChange={(e) => setArmadilha(e.target.value)} name="site" aria-hidden="true" />
              <label className={s.aceite}>
                <input type="checkbox" checked={aceite} onChange={(e) => setAceite(e.target.checked)} />
                <span>Concordo em receber a confirmação da reserva pelo WhatsApp e com o uso dos meus dados para esta reserva (LGPD).</span>
              </label>
            </fieldset>
          )}

          {erro && <div className={s.alerta} role="alert">{erro}</div>}

          {dia && chegada && (
            <button type="submit" className={s.btn} disabled={!podeEnviar}>
              {enviando ? 'Reservando…' : `Reservar mesa para ${pessoas} · ${curto(dia.dia)} ${ddmm(dia.data)} às ${chegada}`}
            </button>
          )}
        </form>
      )}

      <p className={s.rodape}>Prefere falar com a gente? Reservas também pelo WhatsApp e telefone (41) 3082-3093.</p>
    </section>
  );
}
