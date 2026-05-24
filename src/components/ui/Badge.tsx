type BadgeVariant = "nou" | "exclusiv" | "redus" | "virtual-tour";

interface BadgeProps {
  variant: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  nou:          "bg-emerald-500 text-white",
  exclusiv:     "bg-brand-purple-800 text-white",
  redus:        "bg-red-500 text-white",
  "virtual-tour": "bg-brand-gold-500 text-brand-dark-900",
};

const variantLabels: Record<BadgeVariant, string> = {
  nou:          "NOU",
  exclusiv:     "EXCLUSIV",
  redus:        "REDUS",
  "virtual-tour": "▶ TUR VIRTUAL",
};

export default function Badge({ variant, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-block text-xs font-semibold uppercase tracking-wide px-2.5 py-1 rounded ${variantStyles[variant]} ${className}`}
    >
      {variantLabels[variant]}
    </span>
  );
}
