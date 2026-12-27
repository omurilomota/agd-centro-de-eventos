import { Link } from "react-router-dom";
import { Container } from "../components/ui";

export default function NotFoundPage() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <p className="eyebrow">Erro 404</p>
        <h1 className="display-lg mt-3">Página não encontrada</h1>
        <p className="mt-4 max-w-xl text-muted">
          O endereço acessado não existe neste site. Volte para a página inicial ou solicite um
          orçamento.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="btn btn-primary">
            Voltar ao início
          </Link>
          <Link to="/contato" className="btn btn-outline">
            Solicitar orçamento
          </Link>
        </div>
      </Container>
    </section>
  );
}
