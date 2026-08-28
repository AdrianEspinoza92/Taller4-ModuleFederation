// shell/src/App.tsx
import { lazy, Suspense } from 'react';
// 'catalogo/Saludo' = alias del remote + módulo expuesto
// (definidos en module-federation.config.ts)
const Saludo = lazy(() => import('catalogo/Saludo'));
function App() {
  return (
    <div style={{ padding: '24px', fontFamily: 'sans-serif' }}>
      <h1>Shell — aplicación anfitriona</h1>
      <p>Todo lo de abajo lo trae el equipo de "catalogo" en vivo:</p>
      <Suspense fallback={<p>Cargando módulo remoto…</p>}>
        <Saludo nombre="David" />
      </Suspense>
    </div>
  );
}
export default App;