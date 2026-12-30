"use client";
import {useEffect,useState} from "react";
import {FiMenu,FiX,FiPhone,FiSearch} from "react-icons/fi";
import Brand from "../brand/Brand";
import styles from "./navbar.module.css";
export default function Navbar(){
 const [open,setOpen]=useState(false);
 const [search,setSearch]=useState("");
 const [focused,setFocused]=useState(false);
 const [suggestions,setSuggestions]=useState<{id:number;name:string}[]>([]);
 useEffect(()=>{
  const reset=()=>setSearch("");
  const receive=(e:Event)=>setSuggestions((e as CustomEvent<{id:number;name:string}[]>).detail);
  window.addEventListener("sandmos-search-reset",reset);
  window.addEventListener("sandmos-search-results",receive);
  return ()=>{window.removeEventListener("sandmos-search-reset",reset);window.removeEventListener("sandmos-search-results",receive)};
 },[]);
 function updateSearch(value:string){
  setSearch(value);
  window.dispatchEvent(new CustomEvent("sandmos-search",{detail:value}));
 }
 function selectCategory(category:string){setSearch("");window.dispatchEvent(new CustomEvent("sandmos-filter",{detail:category}));setOpen(false)}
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
 <form role="search" className={styles.search} onFocus={()=>setFocused(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false)}} onKeyDown={e=>{if(e.key==="Escape")setFocused(false)}} onSubmit={e=>{e.preventDefault();setFocused(false);setOpen(false);document.getElementById("products")?.scrollIntoView({behavior:"smooth"})}}>
 <input type="search" name="q" value={search} onChange={e=>{updateSearch(e.target.value);setFocused(true)}} placeholder="Search products" aria-label="Search products"/>
 {search&&<button type="button" className={styles.clear} aria-label="Clear search" onClick={()=>updateSearch("")}><FiX/></button>}
 <button type="submit" aria-label="Go to search results"><FiSearch/></button>
 {focused&&search.trim()&&<div className={styles.suggestions}>
 <span>Matching products</span>
 {suggestions.length?suggestions.slice(0,5).map(p=><a key={p.id} href={`#product-${p.id}`} onClick={()=>setFocused(false)}>{p.name}</a>):<p>No matches found</p>}
 <button type="submit" className={styles.allResults}>View catalog results</button>
 </div>}
 </form>
 </div></header>
}
