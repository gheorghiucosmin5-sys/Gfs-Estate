const advantages = [
  {
    icon: "🏆",
    title: "Agenți licențiați ANAISC",
    description:
      "Toți agenții noștri dețin licențe valabile și respectă codul deontologic al profesiei. Transparență totală, fără surprize.",
  },
  {
    icon: "📍",
    title: "Expertiză locală profundă",
    description:
      "Cunoaștem fiecare cartier din București: prețuri reale, tendințe, avantaje și dezavantaje. Vă oferim informații pe care nu le găsiți pe platforme.",
  },
  {
    icon: "🎥",
    title: "Tururi virtuale 360°",
    description:
      "Fiecare proprietate este prezentată cu fotografii profesionale și tur virtual 3D. Economisiți timp și vizionați inteligent.",
  },
  {
    icon: "📋",
    title: "Suport juridic complet",
    description:
      "Vă asistăm în verificarea documentelor, la notar și în relația cu instituțiile. Nu vă lăsăm singuri în fața birocrației.",
  },
  {
    icon: "💬",
    title: "Răspuns în maximum 2 ore",
    description:
      "Fiecare mesaj, apel sau solicitare primește răspuns în cel mai scurt timp posibil. Disponibili telefonic și pe WhatsApp.",
  },
  {
    icon: "🌐",
    title: "Prezență pe toate platformele",
    description:
      "Proprietățile dumneavoastră sunt listate simultan pe Imobiliare.ro, Storia.ro, OLX și promovate pe Facebook & Instagram.",
  },
];

export default function WhyGFS() {
  return (
    <div>
      <div className="text-center mb-12">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark-900 mb-4">
          De ce să lucrați cu GFS Estate
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Nu suntem doar o agenție imobiliară — suntem partenerul de care aveți nevoie
          pentru una dintre cele mai importante decizii financiare din viața dumneavoastră.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {advantages.map((item) => (
          <div
            key={item.title}
            className="flex gap-4"
          >
            <div className="text-3xl shrink-0 mt-1" aria-hidden="true">
              {item.icon}
            </div>
            <div>
              <h3 className="font-semibold text-brand-dark-900 text-lg mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
