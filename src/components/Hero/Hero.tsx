import styles from "./Hero.module.css";

const unitData = [
    "Núcleo cuántico optimizado para cálculo estratégico en milisegundos.",
    "Interfaz holográfica minimalista con feedback visual dinámico.",
    "Sistema de diálogo ramificado con más de 300 líneas reactivas.",
    "Compatible con campañas cooperativas y modo historia en solitario.",
];

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.bg}></div>

            <div className={styles.ring}></div>
            <div className={styles.ring2}></div>

            <div className={styles.modelZone}>
                <iframe
                    src="https://my.spline.design/evefromdisneyswallesplinecoursecom-XvuykT54exgLOgSb3veEJdmW/"
                    frameBorder="0"
                    width="100%"
                    height="100%"
                    title="EVE 3D Model"
                    className={styles.splineFrame}
                />
            </div>

            <div className={styles.panels}>
                <div className={styles.panelLeft}>
                    <div className={styles.highlight}>
                        <span className={styles.highlightDot}></span>
                        EN LÍNEA
                    </div>
                    <h3>Protocolo EVE</h3>
                    <p>
                        EVE es un módulo de asistencia avanzada diseñado para juegos de exploración
                        espacial y misiones de alto riesgo. Supervisa el estado de tu nave, analiza
                        amenazas en tiempo real y te guía a través de decisiones críticas durante la campaña.
                    </p>
                </div>

                <div className={styles.panelRight}>
                    <h4>Datos de la Unidad</h4>
                    <ul className={styles.infoList}>
                        {unitData.map((item, i) => (
                            <li key={i}>
                                <span className={styles.bullet}></span>
                                {item}
                            </li>
                        ))}
                    </ul>
                    <span className={styles.badge}>UNIT v2.4.1</span>
                </div>
            </div>
        </section>
    );
}
