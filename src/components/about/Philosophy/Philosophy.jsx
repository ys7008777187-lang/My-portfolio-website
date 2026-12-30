"use client";
import styles from "./Philosophy.module.css";

const principles = [
    { title: "User-First", desc: "Empathy is the foundation of great design." },
    { title: "Accessibility", desc: "Design should be inclusive and usable by everyone." },
    { title: "Purposeful Motion", desc: "Animation should guide, not distract." },
    { title: "Collaboration", desc: "Great products are built by great teams." }
];

export default function Philosophy() {
    return (
        <section className={styles.section}>
            <div className={styles.header}>
                <span className={styles.label}>Principles</span>
                <h2 className={styles.sectionTitle}>Design Philosophy</h2>
                <p className={styles.subtitle}>Core mindsets guiding every product decision and interaction</p>
            </div>
            <div className={styles.grid}>
                {principles.map((item, index) => (
                    <div key={index} className={styles.card}>
                        <span className={styles.number}>0{index + 1}</span>
                        <h3 className={styles.cardTitle}>{item.title}</h3>
                        <p className={styles.desc}>{item.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
