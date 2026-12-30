"use client";
import {useState} from "react";
import {FiMenu,FiX,FiPhone,FiSearch} from "react-icons/fi";
import Brand from "../brand/Brand";
import styles from "./navbar.module.css";
export default function Navbar(){
 const [open,setOpen]=useState(false);
 function selectCategory(category:string){window.dispatchEvent(new CustomEvent("sandmos-filter",{detail:category}));setOpen(false)}
 return <header className={styles.header}>
 <div className={styles.top}><div className={"wrapper "+styles.topInner}><span>Solar · Energy · Solutions</span><a href="tel:+2348036026669"><FiPhone/> 0803 602 6669</a></div></div>
 <div className={"wrapper "+styles.main}>
 <a href="#home" aria-label="Sandmos home" onClick={()=>{setOpen(false);selectCategory("")}}><Brand/></a>
 <button className={styles.toggle} aria-label={open?"Close menu":"Open menu"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<FiX/>:<FiMenu/>}</button>
 <nav className={open?styles.open:styles.nav} aria-label="Main navigation">
 <a href="#home" onClick={()=>{setOpen(false);selectCategory("")}}>Home</a>
 <a href="#products" onClick={()=>selectCategory("solar")}>Solar</a>
 <a href="#products" onClick={()=>selectCategory("electronics")}>Electronics</a>
 <a href="#contact" onClick={()=>setOpen(false)}>Contact</a>
 </nav>
 <form className={styles.search} onSubmit={e=>{e.preventDefault();const q=new FormData(e.currentTarget).get("q")?.toString()||"";window.dispatchEvent(new CustomEvent("sandmos-search",{detail:q}));setOpen(false);document.getElementById("products")?.scrollIntoView({behavior:"smooth"})}}>
 <input name="q" placeholder="Search products" aria-label="Search products"/><button aria-label="Search"><FiSearch/></button></form>
 </div></header>
}
