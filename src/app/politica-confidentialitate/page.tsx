import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "Politica de confidențialitate" };

export default function Page() {
  return (
    <LegalPage
      titlu="Politica de confidențialitate"
      sectiuni={[
        ["Ce date colectăm", "Datele pe care le completați în formulare: nume, telefon, email și detalii despre proprietate sau cerere. În fișa de chiriaș: vârstă, ocupație, numărul de persoane, fumat, animale de companie, zona, bugetul și perioada dorită."],
        ["Cum ajung la noi", "Formularele nu salvează date pe site. La trimitere se deschide WhatsApp cu mesajul completat, pe care îl trimiteți dumneavoastră. WhatsApp (Meta) prelucrează datele conform propriei politici."],
        ["De ce le folosim și temeiul", "Pentru a răspunde cererii și a intermedia vânzarea, cumpărarea, închirierea sau administrarea (demersuri înainte de contract și executarea contractului, art. 6 alin. 1 lit. b GDPR). Profilul de chiriaș se trimite proprietarilor numai cu acordul dumneavoastră (lit. a)."],
        ["Cui le transmitem", "Proprietarilor trimitem profilul de chiriaș fără nume, telefon sau email. Site-ul este găzduit de Vercel, care poate prelucra date tehnice (de exemplu adresa IP), inclusiv în afara Uniunii Europene. Nu vindem date."],
        ["Cât le păstrăm", "Cel mult 12 luni de la ultimul contact, dacă nu se încheie un contract. Dacă se încheie, atât cât cere legea."],
        ["Drepturile dumneavoastră", "Acces, rectificare, ștergere, restricționare, portabilitate, opoziție și retragerea acordului, printr-un email la gfsestate2@gmail.com. Puteți depune plângere la ANSPDCP (dataprotection.ro)."],
        ["Cookie-uri", "Site-ul nu folosește cookie-uri de publicitate sau de analiză."],
      ]}
    />
  );
}
