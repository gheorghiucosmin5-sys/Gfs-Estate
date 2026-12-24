"use client";

import { openWhatsApp } from "@/lib/whatsapp";

const camp = "w-full px-4 py-3 rounded-lg border border-gray-300 text-brand-dark-900";

const DATE_CONTACT = /[\w.+-]+@[\w-]+\.[\w.]+|(\+?\d[\s.-]?){8,}/g;

function Text({ label, name, type = "text", required = true }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <label className="block text-sm font-medium text-brand-dark-800">
      {label}
      <input name={name} type={type} required={required} className={camp} />
    </label>
  );
}

function Lista({ label, name, optiuni }: { label: string; name: string; optiuni: string[] }) {
  return (
    <label className="block text-sm font-medium text-brand-dark-800">
      {label}
      <select name={name} required defaultValue="" className={camp}>
        <option value="" disabled>Alegeți...</option>
        {optiuni.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}

export default function TenantForm() {
  function trimite(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const curat = (s: string) => s.replace(DATE_CONTACT, "[eliminat]");
    const profil = Object.fromEntries(
      ["Vârsta", "Domeniu", "Detalii job", "Persoane", "Fumător", "Animale", "Detalii animal", "Zona", "Buget EUR/lună", "Camere", "Data mutării", "Durata"]
        .filter((k) => v[k])
        .map((k) => [k, curat(v[k])])
    );
    const cod = "GFS-" + Date.now().toString(36).slice(-5).toUpperCase();
    openWhatsApp("Fișă chiriaș " + cod, {
      Nume: v["Nume"],
      Telefon: v["Telefon"],
      Email: v["Email"],
      "\n--- PENTRU PROPRIETAR, profil": cod,
      ...profil,
    });
  }

  return (
    <form onSubmit={trimite} className="space-y-4">
      <Text label="Nume și prenume" name="Nume" />
      <Text label="Telefon" name="Telefon" type="tel" />
      <Text label="Email" name="Email" type="email" />
      <Text label="Vârsta" name="Vârsta" type="number" />
      <Lista label="Domeniu de activitate" name="Domeniu" optiuni={["IT", "Medicină", "Finanțe / bancar", "Educație", "Construcții", "Comerț", "HoReCa", "Antreprenor", "Student", "Altul"]} />
      <Text label="Detalii despre job (opțional, fără numele firmei)" name="Detalii job" required={false} />
      <Text label="Câte persoane vor locui (adulți / copii)" name="Persoane" />
      <Lista label="Fumător" name="Fumător" optiuni={["Nu", "Da", "Doar pe balcon"]} />
      <Lista label="Animale de companie" name="Animale" optiuni={["Nu", "Da"]} />
      <Text label="Dacă da: ce animal, rasa, vârsta (opțional)" name="Detalii animal" required={false} />
      <p className="text-sm text-gray-500">Poza animalului o puteți trimite direct în conversația WhatsApp.</p>
      <Text label="Zona dorită" name="Zona" />
      <Text label="Buget maxim (EUR/lună)" name="Buget EUR/lună" type="number" />
      <Text label="Număr de camere" name="Camere" type="number" />
      <Text label="Data mutării" name="Data mutării" type="date" />
      <Text label="Durata dorită a contractului" name="Durata" />
      <label className="flex gap-2 text-sm text-gray-700">
        <input type="checkbox" required />
        <span>Am citit <a href="/politica-confidentialitate" className="underline">Politica de confidențialitate</a> și sunt de acord cu prelucrarea datelor pentru a găsi o locuință.</span>
      </label>
      <label className="flex gap-2 text-sm text-gray-700">
        <input type="checkbox" required />
        <span>Sunt de acord ca un profil fără nume și date de contact să fie transmis proprietarilor.</span>
      </label>
      <button type="submit" className="w-full py-3 rounded-lg bg-brand-purple-800 text-white font-semibold">Trimite pe WhatsApp</button>
    </form>
  );
}
