"use client";

import { useState, useMemo } from "react";

function fmt(n: number) {
  return n.toLocaleString("ro-RO", { maximumFractionDigits: 0 }) + " EUR";
}

export default function MortgageCalculator() {
  const [pret, setPret] = useState(150000);
  const [avans, setAvans] = useState(25);
  const [dobanda, setDobanda] = useState(5.5);
  const [durata, setDurata] = useState(25);

  const result = useMemo(() => {
    const principal = pret * (1 - avans / 100);
    const r = dobanda / 100 / 12;
    const n = durata * 12;
    if (r === 0) return { rata: principal / n, total: principal, dobandaTotal: 0 };
    const rata = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = rata * n;
    return { rata, total, dobandaTotal: total - principal };
  }, [pret, avans, dobanda, durata]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      {/* Controale */}
      <div className="space-y-7">
        <SliderField
          label="Prețul proprietății"
          value={pret}
          display={fmt(pret)}
          min={30000}
          max={1000000}
          step={5000}
          minLabel="30.000 EUR"
          maxLabel="1.000.000 EUR"
          onChange={setPret}
          id="calc-pret"
        />
        <SliderField
          label="Avans"
          value={avans}
          display={`${avans}% (${fmt((pret * avans) / 100)})`}
          min={10}
          max={80}
          step={5}
          minLabel="10%"
          maxLabel="80%"
          onChange={setAvans}
          id="calc-avans"
        />
        <SliderField
          label="Dobândă anuală"
          value={dobanda}
          display={`${dobanda}%`}
          min={2}
          max={12}
          step={0.5}
          minLabel="2%"
          maxLabel="12%"
          onChange={setDobanda}
          id="calc-dobanda"
        />
        <SliderField
          label="Durata creditului"
          value={durata}
          display={`${durata} ani`}
          min={5}
          max={35}
          step={5}
          minLabel="5 ani"
          maxLabel="35 ani"
          onChange={setDurata}
          id="calc-durata"
        />
      </div>

      {/* Rezultate */}
      <div
        className="rounded-2xl p-8 text-white"
        style={{
          background: "linear-gradient(135deg, #1A0A2E 0%, #6B21A8 100%)",
        }}
      >
        <p className="text-brand-purple-300 text-xs uppercase tracking-widest mb-2">
          Rată lunară estimată
        </p>
        <p className="font-serif text-5xl font-bold text-brand-gold-400 mb-1 tabular-nums">
          {fmt(result.rata)}
        </p>
        <p className="text-brand-purple-400 text-xs mb-8">
          * Estimare orientativă, fără taxe și asigurări bancare
        </p>

        <dl className="space-y-4 border-t border-white/10 pt-6">
          {[
            { label: "Valoare credit", value: fmt(pret * (1 - avans / 100)) },
            { label: "Total plătit", value: fmt(result.total) },
            {
              label: "Dobândă totală",
              value: fmt(result.dobandaTotal),
              highlight: true,
            },
          ].map(({ label, value, highlight }) => (
            <div key={label} className="flex justify-between items-baseline">
              <dt className="text-brand-purple-300 text-sm">{label}</dt>
              <dd
                className={`font-semibold tabular-nums ${
                  highlight ? "text-brand-gold-400" : "text-white"
                }`}
              >
                {value}
              </dd>
            </div>
          ))}
        </dl>

        <p className="text-brand-purple-400 text-xs mt-6 leading-relaxed">
          Calculul este orientativ. Contactați-ne pentru oferte personalizate de la
          băncile partenere GFS Estate.
        </p>
      </div>
    </div>
  );
}

interface SliderFieldProps {
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  minLabel: string;
  maxLabel: string;
  onChange: (v: number) => void;
  id: string;
}

function SliderField({
  label,
  value,
  display,
  min,
  max,
  step,
  minLabel,
  maxLabel,
  onChange,
  id,
}: SliderFieldProps) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <label htmlFor={id} className="text-sm font-medium text-brand-dark-800">
          {label}
        </label>
        <span className="text-sm font-semibold text-brand-purple-800">{display}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-brand-purple-800 cursor-pointer"
      />
      <div className="flex justify-between text-xs text-gray-400 mt-1">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  );
}
