import "./sobre.css";

export default function SobrePage() {
  return (
    <main className="sobre">
      <h1>Sobre o Mini-BID</h1>

      <section className="sobre-card">
        <h2>O que é o BID?</h2>
        <p>
          No futebol brasileiro, o BID (Boletim Informativo Diário) é o registro
          oficial em que os clubes tornam públicos os atletas inscritos e as
          movimentações de seus elencos. Ele existe para dar transparência e
          controle: saber quem pertence a qual clube, com qual número e em qual
          posição.
        </p>
      </section>

      <section className="sobre-card">
        <h2>Por que o Mini-BID existe?</h2>
        <p>
          O Mini-BID é um projeto acadêmico que reproduz, em pequena escala, essa
          ideia. Cada clube cria a sua conta e administra somente o seu próprio
          elenco: cadastra jogadores, altera seus dados e os remove quando
          necessário. Nenhum clube enxerga ou altera o elenco de outro.
        </p>
        <p>
          O objetivo principal é a aprendizagem. O projeto reúne, em um só lugar,
          conceitos centrais do desenvolvimento web moderno:
        </p>
        <ul>
          <li>separação entre back-end (API) e front-end;</li>
          <li>autenticação com cookie e proteção de rotas privadas;</li>
          <li>CRUD completo com validação de dados;</li>
          <li>consumo de uma API externa (catálogo de clubes da Série A).</li>
        </ul>
      </section>

      <section className="sobre-card">
        <h2>Regras do elenco</h2>
        <ul>
          <li>O número da camisa vai de 1 a 99 e é único dentro de cada clube.</li>
          <li>As posições são Goleiro, Defensor, Meio-campista e Atacante.</li>
          <li>Cada jogador pertence a um único clube.</li>
        </ul>
      </section>

      <section className="sobre-card">
        <h2>Tecnologias</h2>
        <p>
          Front-end em Next.js, React e TypeScript. Back-end em Express, Prisma e
          SQLite, com autenticação por JWT.
        </p>
      </section>

      <p className="sobre-atribuicao">
        Football data provided by the Football-Data.org API
      </p>
    </main>
  );
}