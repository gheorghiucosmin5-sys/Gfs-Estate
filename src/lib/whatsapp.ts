export function openWhatsApp(titlu: string, data: object) {
  const linii = Object.entries(data)
    .filter(([k, v]) => k !== "_honey" && v)
    .map(([k, v]) => `${k}: ${v}`);
  const text = encodeURIComponent([titlu, ...linii].join("\n"));
  window.location.href = `https://wa.me/40770742476?text=${text}`;
}
