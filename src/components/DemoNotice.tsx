import { Link } from "react-router-dom";
import { Container } from "./ui";

export function DemoNotice() {
  return (
    <div className="bg-espresso text-cream/90">
      <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2 text-xs leading-relaxed">
        <p>
          <strong className="font-semibold text-gold">Demonstração</strong>
          <span className="hidden sm:inline">
            {" "}
            · As fotografias são ilustrativas e não retratam o AGD. Informações comerciais a confirmar.
          </span>
          <span className="sm:hidden"> · Fotos ilustrativas.</span>
        </p>
        <Link
          to="/demonstracao"
          className="inline-flex min-h-10 items-center underline underline-offset-4 hover:text-gold"
        >
          Sobre esta demonstração
        </Link>
      </Container>
    </div>
  );
}
