function Skills({ skills }) {
  return (
    <div className="skills">
      <h2>Detected Skills</h2>

      <div className="skill-list">
        {skills.map((skill, index) => (
          <span key={index} className="skill">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Skills;