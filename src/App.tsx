import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import TopBar from './components/TopBar';
import SideMenu from './components/SideMenu';
import ConfigModal from './components/ConfigModal';
import PaginaHoja from './pages/PaginaHoja';
import { useAppStore } from './store/useAppStore';
import { useHojaStore } from './store/useHojaStore';

export default function App() {
  const modalAbierto = useAppStore((s) => s.modalAbierto);
  const estado = useHojaStore((s) => s.estado);
  const error = useHojaStore((s) => s.error);
  const cargar = useHojaStore((s) => s.cargar);

  // Lectura única al arrancar; solo se repite al refrescar la página
  useEffect(() => {
    cargar();
  }, [cargar]);

  let contenido;
  if (estado === 'inicial' || estado === 'cargando') {
    contenido = <p>Carregant dades…</p>;
  } else if (estado === 'error') {
    contenido = (
      <div>
        <p>No s&apos;han pogut carregar les dades.</p>
        <p>{error}</p>
        <button onClick={cargar}>Tornar a provar</button>
      </div>
    );
  } else {
    contenido = (
      <Routes>
        <Route path="/" element={null} />
        <Route path="/:slug" element={<PaginaHoja />} />
      </Routes>
    );
  }

  return (
    <div className="app">
      <TopBar />
      <SideMenu />
      <main className="zona-trabajo">{contenido}</main>
      {modalAbierto && <ConfigModal />}
    </div>
  );
}