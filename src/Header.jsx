import fotoPlaceholder from './assets/Profile.jpeg';
function Header() {
  const nama = "Mahasiswa Sistem Informasi";
  const tagline = "Web Developer Enthusiast | UI/UX & Database Learner";
  const siapKolaborasi = true;

  return (
    <header className="header-card">
      <img src={fotoPlaceholder} alt="Foto Profil" className="profile-img" />
      <h1>{nama}</h1>
      <p className="tagline">{tagline}</p>
      {siapKolaborasi && (
        <span className="status-badge">Open to Project & Kolaborasi</span>
      )}
    </header>
  );
}

export default Header;