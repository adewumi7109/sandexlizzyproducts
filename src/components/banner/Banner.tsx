import {FiArrowUpRight,FiArrowRight} from "react-icons/fi";
import styles from "./banner.module.css";
export default function Banner(){return <section id="home" className={"wrapper "+styles.outer}>
<div className={styles.hero}>
<div className={styles.photo}/><div className={styles.shade}/>
<div className={styles.content}>
<div className={styles.eyebrow}><span/> SANDMOS WORLD GLOBAL LIMITED</div>
<h1>Power your world<br/>with <em>solar energy.</em></h1>
<p>Explore solar equipment and quality electronics for your home or business. Get expert help choosing the right solution.</p>
<div className={styles.actions}><a className={styles.primary} href="#products">Explore products <FiArrowRight/></a><a className={styles.secondary} href="https://wa.me/2348036026669" target="_blank" rel="noopener noreferrer">Talk to our team <FiArrowUpRight/></a></div>
</div><div className={styles.caption}><span/> SOLAR · ENERGY · SOLUTIONS</div>
</div></section>}
