
import React, { useMemo, useState, useEffect } from "react";

const formatKz = (v:number) => new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(v || 0);

export default function Simulador(){
  const [valorImovel, setValorImovel] = useState<number | "">("");
  const [salario, setSalario] = useState<number | "">("");
  const [porcentagemBanco, setPorcentagemBanco] = useState<number>(15);
  const [anos, setAnos] = useState<number | "">("");
  const [mensal, setMensal] = useState<number>(0);
  const [parcelas, setParcelas] = useState<number>(0);
  const [viavel, setViavel] = useState<boolean | null>(null);
  const [totalPago, setTotalPago] = useState<number>(0);
  const [juros, setJuros] = useState<number>(0);

  useEffect(()=> {
    if(!valorImovel || !salario) {
      setMensal(0); setParcelas(0); setViavel(null); setTotalPago(0); setJuros(0);
      return;
    }

    const taxa = porcentagemBanco / 100 / 12;
    const n = (anos && Number(anos)) ? Number(anos) * 12 : 20 * 12;
    const principal = Number(valorImovel);

    let m = 0;
    if(taxa === 0) m = principal / n;
    else {
      const fator = Math.pow(1+taxa, n);
      m = principal * (taxa * fator) / (fator - 1);
    }

    const total = m * n;
    const totalJ = total - principal;

    setMensal(Number(m));
    setParcelas(n);
    setTotalPago(total);
    setJuros(totalJ);
    const comprometido = (m / Number(salario)) * 100;
    setViavel(comprometido <= 30);
  }, [valorImovel, salario, porcentagemBanco, anos]);

  return (
    <div className="container">
      <div className="hero">
        <h1>Simulador de Crédito</h1>
        <p>Preencha os campos abaixo (os campos começam vazios).</p>
      </div>

      <div className="form-grid">
        <label>
          Valor do imóvel (Kz)
          <input type="number" value={valorImovel} onChange={e=> setValorImovel(e.target.value? Number(e.target.value): "")} placeholder="Ex: 10000000" />
        </label>

        <label>
          Teu salário mensal (Kz)
          <input type="number" value={salario} onChange={e=> setSalario(e.target.value? Number(e.target.value): "")} placeholder="Ex: 500000" />
        </label>

        <label>
          Porcentagem do banco (%)
          <input type="number" value={porcentagemBanco} onChange={e=> setPorcentagemBanco(Number(e.target.value))} placeholder="15" />
        </label>

        <label>
          Tempo para pagar (anos) [opcional]
          <input type="number" value={anos} onChange={e=> setAnos(e.target.value? Number(e.target.value): "")} placeholder="Ex: 20" />
        </label>
      </div>

      <div className="actions">
        <button className="btn-gold" onClick={()=>{ /* no-op: calculation is live */ }}>Calcular</button>
      </div>

      <section className="result">
        <div className="result-item">
          <span>Prestação mensal</span>
          <strong>{mensal? formatKz(mensal): '—'}</strong>
        </div>
        <div className="result-item">
          <span>Nº de parcelas</span>
          <strong>{parcelas || '—'}</strong>
        </div>
        <div className="result-item">
          <span>Total pago</span>
          <strong>{totalPago? formatKz(totalPago): '—'}</strong>
        </div>
        <div className="result-item">
          <span>Total de juros</span>
          <strong>{juros? formatKz(juros): '—'}</strong>
        </div>
      </section>

      <div className="viability">
        {viavel === null ? <p className="muted">Preencha todos os campos obrigatórios.</p> :
          viavel ? <p className="ok">✅ Este financiamento é viável.</p> : <p className="no">⚠️ Não viável com este salário.</p>
        }
        {salario && mensal ? (
          <div className="salary-bar">
            <div className="bar-bg"><div className="bar-fill" style={{width: `${Math.min((mensal/Number(salario))*100,100)}%`}} /></div>
            <p className="muted">{Math.round((mensal/Number(salario))*100)}% do seu salário</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
