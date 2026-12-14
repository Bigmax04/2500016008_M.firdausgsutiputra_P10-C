function About() {
  const bio =
    "Halo! Saya mahasiswa semester 3 jurusan Sistem Informasi yang lagi fokus mendalami pengembangan web modern, perancangan database, dan pemodelan proses bisnis. Suka ngulik kode dari nol sampai jadi aplikasi yang fungsional.";

  const skills = [
    "HTML & CSS",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "Python",
    "MySQL",
  ];

  return (
    <section className="section-card">
      <h2>Tentang Saya</h2>
      <p className="bio-text">{bio}</p>
      <h3>Skills ({skills.length})</h3>
      <ul className="skills-list">
        {skills.map((skill, index) => (
          <li key={index} className="skill-item">
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default About;