// Uncomment this line to use CSS modules
// import styles from './app.module.css';
import NxWelcome from './nx-welcome';

import { Route, Routes, Link } from 'react-router-dom';
import TarjetaDebitoPage from './modules/tarjeta-debito/pages/TarjetaDebitoPage';

console.log('[App] Imports loaded successfully');

export function App() {
  console.log('[App] Component rendering...');
  
  return (
    <div>
      <h1 style={{ color: 'red', fontSize: '24px' }}>App is Loading!</h1>
      <NxWelcome title="@e-bank/eBankWeb" />

      {/* START: routes */}
      {/* These routes and navigation have been generated for you */}
      {/* Feel free to move and update them to fit your needs */}
      <hr />
      <br />
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/page-2">Page 2</Link>
          </li>
          <li>
            <Link to="/tarjetas-debito">Tarjetas de Débito</Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route
          path="/"
          element={
            <div>
              This is the generated root route.{' '}
              <Link to="/page-2">Click here for page 2.</Link>
            </div>
          }
        />
        <Route
          path="/page-2"
          element={
            <div>
              <Link to="/">Click here to go back to root page.</Link>
            </div>
          }
        />
        <Route
          path="/tarjetas-debito"
          element={<TarjetaDebitoPage />}
        />
      </Routes>
      {/* END: routes */}
    </div>
  );
}

export default App;
