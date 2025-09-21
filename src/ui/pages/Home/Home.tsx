import type {JSX} from "react";
import projects from "../../../enigne/helpers/project.ts";
import styles from './home.module.scss';

function Home() : JSX.Element {
    return (
        <div className={styles.portfolioPage}>
            <header className={styles.header}>
                <h1 className={styles.title}>My React Projects Portfolio</h1>
                <p className={styles.subtitle}>
                    Примеры моих проектов на React и TypeScript с использованием Redux Toolkit, анимаций и современных
                    подходов к разработке интерфейсов.
                </p>
            </header>

            <div className={styles.cardGrid}>
                {projects.map((project, index) => (
                    <div className={styles.card} key={index}>
                        <div className={styles.icon}>{project.icon}</div>
                        <h2 className={styles.cardTitle}>{project.title}</h2>
                        <p className={styles.cardDescription}>{project.description}</p>
                        <p className={styles.cardTech}><strong>Технологии:</strong> {project.technologies}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Home;