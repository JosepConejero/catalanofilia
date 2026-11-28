import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { useHojaStore } from '../store/useHojaStore';

export default function SideMenu() {
  const menuAbierto = useAppStore((s) => s.menuAbierto);
  const cerrarMenu = useAppStore((s) => s.cerrarMenu);
  const pestanyes = useHojaStore((s) => s.pestanyes);

  useEffect(() => {
    if (!menuAbierto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') cerrarMenu();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuAbierto, cerrarMenu]);

  if (!menuAbierto) return null;

  return (
    <div className="menu-overlay" onClick={cerrarMenu}>
      <nav className="menu-lateral" onClick={(e) => e.stopPropagation()}>
        {pestanyes.map((p) => (
          <NavLink key={p.slug} to={`/${p.slug}`} onClick={cerrarMenu}>
            {p.titulo}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}