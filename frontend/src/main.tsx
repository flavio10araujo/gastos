import { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("Aguardando consulta");

  async function readValue() {
    setLoading(true);
    try {
      const response = await fetch("/api/valor", { signal: AbortSignal.timeout(5000) });
      if (!response.ok) throw new Error();
      const data = await response.json();
      if (typeof data?.valor !== "string") throw new Error();
      setResult(data.valor);
    } catch {
      setResult("Falha na consulta. Verifique se o backend está rodando e tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <strong>Gastos</strong>
      <h1>Teste de conexão</h1>
      <p>Consulte o valor da variável <code>VALOR_TESTE</code> no servidor Python.</p>
      <button disabled={loading} onClick={readValue}>
        {loading ? "Consultando…" : "Consultar valor"}
      </button>
      <section>
        <small>Resposta da API</small>
        <output>{loading ? "Lendo variável…" : result}</output>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
