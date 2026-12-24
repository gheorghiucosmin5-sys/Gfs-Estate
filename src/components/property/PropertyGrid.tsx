import Link from "next/link";
import Button from "@/components/ui/Button";

export default function PropertyGrid() {
  return (
    <div>
      <p className="text-center text-gray-600">
        Contactați-ne pentru ofertele disponibile:{" "}
        <a href="tel:0770742476" className="font-semibold text-brand-purple-800">0770 742 476</a>
      </p>

      {/* CTA */}
      <div className="text-center mt-12">
        <Link href="/proprietati" aria-label="Vezi toate proprietățile disponibile">
          <Button variant="secondary" size="lg">
            Vezi toate proprietățile disponibile
          </Button>
        </Link>
      </div>
    </div>
  );
}
