import { useDatasets } from "./hooks/useDatasets";
import "./App.css";

function App() {
  const { datasets, loading } = useDatasets();

  return (
    <div className="app">
      <header className="header">
        <h1>Portal de Dados</h1>
        <p className="subtitle">
          Explore os conjuntos de dados disponíveis
        </p>
      </header>

      <main className="main">
        {loading ? (
          <p className="loading">Carregando datasets...</p>
        ) : datasets.length === 0 ? (
          <p className="empty">Nenhum dataset encontrado.</p>
        ) : (
          <div className="dataset-grid">
            {datasets.map((dataset: any) => (
              <div key={dataset.id} className="dataset-card">
                <h2 className="dataset-title">{dataset.title}</h2>
                <p className="dataset-notes">
                  {dataset.notes || "Sem descrição disponível."}
                </p>
                <div className="dataset-meta">
                  {dataset.organization && (
                    <span className="meta-item">
                      <strong>Organização:</strong> {dataset.organization.title || dataset.organization.name}
                    </span>
                  )}
                  {dataset.metadata_created && (
                    <span className="meta-item">
                      <strong>Criado em:</strong>{" "}
                      {new Date(dataset.metadata_created).toLocaleDateString("pt-BR")}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;