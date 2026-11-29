import { Ficha } from '../types/ficha';

export default function FichaPage({
  ficha,
  setPagina,
}: {
  ficha: Ficha;
  setPagina: (p: 'home' | 'editor' | 'ficha') => void;
}) {
  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h1>Ficha de Personagem</h1>
        <button onClick={() => setPagina('home')}>{'<<'} Voltar</button>
      </div>

      <h2>{ficha.nome || 'Sem nome'}</h2>
      <p><strong>Classe:</strong> {ficha.classe || '-'}</p>

      <h3>Atributos</h3>
      <div className="atributos">
        <div className="atributo">
          <div>Força</div>
          <div className="valor">{ficha.forca}</div>
        </div>
        <div className="atributo">
          <div>Agilidade</div>
          <div className="valor">{ficha.agilidade}</div>
        </div>
        <div className="atributo">
          <div>Intelecto</div>
          <div className="valor">{ficha.intelecto}</div>
        </div>
        <div className="atributo">
          <div>Vigor</div>
          <div className="valor">{ficha.vigor}</div>
        </div>
      </div>
    </div>
  );
}
