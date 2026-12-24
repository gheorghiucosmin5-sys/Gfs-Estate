import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "Termeni și condiții" };

export default function Page() {
  return (
    <LegalPage
      titlu="Termeni și condiții"
      sectiuni={[
        ["Rolul site-ului", "Site-ul prezintă serviciile de intermediere și administrare imobiliară ale GFS Estate. Folosirea lui și trimiterea unui formular nu reprezintă încheierea unui contract."],
        ["Informații despre proprietăți", "Prețurile, suprafețele și disponibilitatea sunt orientative și se pot schimba. Condițiile finale sunt cele din contract."],
        ["Comisioane", "Închiriere: 50% din chiria pe o lună. Vânzare: 0% sau 2% din preț, în funcție de proprietate. Comisionul aplicabil se stabilește în scris înainte de colaborare."],
        ["Conținut", "Textele, sigla și materialele de pe site nu pot fi preluate fără acordul GFS Estate."],
        ["Litigii", "Se aplică legea română. Încercăm întâi rezolvarea pe cale amiabilă; consumatorii se pot adresa ANPC."],
      ]}
    />
  );
}
