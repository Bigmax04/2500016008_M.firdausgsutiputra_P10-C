function Projects() {
  const projects = [
    {
      id: 1,
      judul: "WebKu Landing Page",
      deskripsi: "Website profil dan pemesanan interaktif menggunakan HTML, CSS, JavaScript, dan Tailwind CSS.",
      tech: "HTML, Tailwind CSS, JS",
      selesai: true,
    },
    {
      id: 2,
      judul: "Point Reserv",
      deskripsi: "Perancangan sistem dan antarmuka platform reservasi meja cafe dan tempat makan.",
      tech: "UI/UX, BPMN, Web",
      selesai: true,
    },
    {
      id: 3,
      judul: "Aplikasi Tiket Kereta CLI",
      deskripsi: "Program pemesanan tiket kereta berbasis terminal dengan penerapan struktur data di Python.",
      tech: "Python",
      selesai: false,
    },
  ];

  return (
    <section className="section-card">
      <h2>Proyek & Karya</h2>
      <div className="projects-grid">
        {projects.map((item) => (
          <div key={item.id} className="project-item">
            <div className="project-top">
              <h3>{item.judul}</h3>
              <span className={item.selesai ? "badge-done" : "badge-progress"}>
                {item.selesai ? "Selesai" : "Proses"}
              </span>
            </div>
            <p>{item.deskripsi}</p>
            <small className="tech-stack">Tech: {item.tech}</small>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;