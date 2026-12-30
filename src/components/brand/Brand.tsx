import styles from "./brand.module.css";
export default function Brand(){return <span className={styles.brand}>
<svg className={styles.mark} viewBox="0 0 64 64" aria-hidden="true">
<path d="M7 30A24 24 0 0 1 52 19L38 28Z" fill="#ffbd16"/>
<g stroke="#ffbd16" strokeWidth="2.5" strokeLinecap="round"><path d="M5 18l-4-2M12 9 8 4M23 6 22 1M35 6l2-5M45 11l5-5M51 18l7-3"/></g>
<path d="M61 17C41 20 28 28 38 34c15 8 4 19-24 25 16-9 20-15 11-20C8 29 28 20 61 17Z" fill="#07509b"/>
<path d="M7 32l24 3 8 8-24 7L2 42Z" fill="#08265b"/><g stroke="white" strokeWidth="1.2"><path d="m12 33 12 14m-4-13 12 11M5 38l29 2M8 45l29-6"/></g>
<path d="M3 50c9 8 20 9 34 4-16 10-30 8-34-4Z" fill="#ffbd16"/>
</svg><span className={styles.word}><strong>SANDMOS</strong><small>WORLD GLOBAL LIMITED</small></span></span>}
