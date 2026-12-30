import {FiTruck,FiCreditCard,FiClock,FiTag} from "react-icons/fi";
import styles from "./features.module.css";
const benefits=[{icon:FiTruck,title:"Free delivery",text:"Akure orders above ₦100,000"},{icon:FiCreditCard,title:"Pay on delivery",text:"Available in Akure"},{icon:FiClock,title:"Fast shipping",text:"1–3 days"},{icon:FiTag,title:"Great value",text:"Competitive prices"}];
export default function Features(){return <section className={"wrapper "+styles.section} aria-label="Shopping benefits"><div className={styles.grid}>{benefits.map(({icon:Icon,title,text})=><div className={styles.item} key={title}><span className={styles.icon}><Icon/></span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></section>}
