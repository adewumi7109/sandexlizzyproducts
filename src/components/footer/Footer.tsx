import {FiPhone,FiMail,FiMapPin,FiArrowUpRight} from "react-icons/fi";
import Brand from "../brand/Brand";
import styles from "./footer.module.css";
export default function Footer(){return <footer id="contact" className={styles.footer}><div className={"wrapper "+styles.content}>
<div className={styles.about}><div className={styles.brand}><Brand/></div><p>Solar energy solutions and quality electronics from Sandmos World Global Limited.</p></div>
<div><h3>Explore</h3><div className={styles.links}><a href="#home">Home</a><a href="#products">Product catalog</a><a href="/dashboard">Product dashboard</a></div></div>
<div><h3>Contact us</h3><div className={styles.links}><a href="tel:+2348036026669"><FiPhone/> 0803 602 6669</a><a href="mailto:sandmosglobal@gmail.com"><FiMail/> sandmosglobal@gmail.com</a><span><FiMapPin/> Beside Line 3, God’s Mercy Street, Igisogba, Ijoka, Akure, Ondo State</span></div></div>
</div><div className={styles.base}><div className={"wrapper "+styles.baseInner}><span>© Sandmos World Global Limited</span><a href="https://wa.me/2348036026669" target="_blank" rel="noopener noreferrer">Chat on WhatsApp <FiArrowUpRight/></a></div></div></footer>}
