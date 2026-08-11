function Skills() {
    const skillGroups = [
        {
            title: 'Backend Development',
            skills: [
                'Java',
                'Spring framework',
                'Spring Boot',
                'Spring MVC',
                'REST APIs',
                'Hibernate',
                'JPA',
                'Microservices'
            ]
        },
        {
            title: 'Database & Caching',
            skills: [
                'MySQL',
                'MongoDB',
                'PostgreSQL',
                'Redis',
                'SQL',
                'JDBC'
            ]
        },
        {
            title: 'Messaging & Cloud',
            skills: [
                'Apache Kafka',
                'AWS EC2',
                'AWS S3'
            ]
        },
        {
            title: 'Testing & Tools',
            skills: [
                'JUnit',
                'Mockito',
                'Postman',
                'Swagger',
                'Maven',
                'Git',
                'GitHub',
                'Docker',
                'Jenkins',
                'JIRA'
            ]
        }
    ]

    return (
        <section id="skills" className="skills-section">

            <div className="section-heading">
                <p>My technical expertise</p>
                <h2>Skills</h2>
            </div>

            <div className="skills-grid">

                {skillGroups.map((group) => (
                    <div className="skill-card" key={group.title}>

                        <h3>{group.title}</h3>

                        <div className="skill-list">
                            {group.skills.map((skill) => (
                                <span key={skill}>
                                    {skill}
                                </span>
                            ))}
                        </div>

                    </div>
                ))}

            </div>

        </section>
    )
}

export default Skills