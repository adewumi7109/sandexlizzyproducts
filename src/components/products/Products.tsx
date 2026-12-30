"use client";
import {useEffect,useMemo,useState} from "react";
import {FiArrowUpRight,FiPackage,FiSearch} from "react-icons/fi";
import {FaWhatsapp} from "react-icons/fa";
import {supabase} from "@/lib/supabaseClient";
import styles from "./products.module.css";
interface Product {id:number;name:string;description:string;price:number;image_url:string|null}
function ProductImage({url,name}:{url:string|null;name:string}){
 const [failed,setFailed]=useState(false);
 return <div className={styles.image}>
  {url&&!failed?<img src={url} alt={name} loading="lazy" onError={()=>setFailed(true)}/>:
   <div className={styles.imageFallback}><FiPackage aria-hidden="true"/><span>Image unavailable</span></div>}
 </div>;
}
export default function Products(){
 const [products,setProducts]=useState<Product[]>([]);
 const [loading,setLoading]=useState(true);
 const [failed,setFailed]=useState(false);
 const [category,setCategory]=useState("");
 const [query,setQuery]=useState("");
 useEffect(()=>{
  let active=true;
  async function load(){
   try{
    const {data,error}=await supabase.from("products").select("*").order("created_at",{ascending:false});
    if(!active)return;
    if(error){setFailed(true);return}
    setProducts(data||[]);
   }catch{if(active)setFailed(true)}finally{if(active)setLoading(false)}
  }
  load();
  const filter=(e:Event)=>{setCategory((e as CustomEvent<string>).detail);setQuery("")};
  const search=(e:Event)=>{setQuery((e as CustomEvent<string>).detail.trim());setCategory("")};
  window.addEventListener("sandmos-filter",filter);window.addEventListener("sandmos-search",search);
  return ()=>{active=false;window.removeEventListener("sandmos-filter",filter);window.removeEventListener("sandmos-search",search)};
 },[]);
 const visible=useMemo(()=>products.filter(p=>{
  const text=(p.name+" "+(p.description||"")).toLowerCase();
  const electronic=/laptop|computer|phone|tablet|electronic|desktop|monitor|printer|keyboard|charger/.test(text);
  const solar=/solar|inverter|battery|batteries|panel|charge controller|power bank/.test(text);
  return (!query||query.toLowerCase().split(/\s+/).every(term=>text.includes(term)))&&(!category||(category==="solar"?solar:electronic));
 }),[products,query,category]);
 useEffect(()=>{
  window.dispatchEvent(new CustomEvent("sandmos-search-results",{
   detail:query?visible.slice(0,5).map(({id,name})=>({id,name})):[]
  }));
 },[query,visible]);
 function changeCategory(value:string){
  setCategory(value);setQuery("");
  window.dispatchEvent(new Event("sandmos-search-reset"));
 }
 function clearSearch(){
  setQuery("");
  window.dispatchEvent(new Event("sandmos-search-reset"));
 }
 function buy(p:Product){
  const message="Hello Sandmos, I want to buy the following product:\n\nProduct: "+p.name+"\nPrice: ₦"+p.price+(p.image_url?"\nImage: "+p.image_url:"")+"\n\nPlease provide me with payment details.";
  window.open("https://wa.me/2348036026669?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");
 }
 return <section id="products" className={styles.section}><div className="wrapper">
 <div className={styles.heading}><div><div className={styles.kicker}><span/> THE CATALOG</div><h2>Explore our products</h2><p>Solar equipment and electronics for everyday power needs.</p></div>
 <div className={styles.filters} aria-label="Product category">{[["","All products"],["solar","Solar"],["electronics","Electronics"]].map(([key,label])=><button key={key} aria-pressed={category===key&&!query} className={category===key&&!query?styles.selected:""} onClick={()=>changeCategory(key)}>{label}</button>)}</div></div>
 {!loading&&!failed&&<p className={styles.result} role="status" aria-live="polite">{query?`Results for “${query}” · ${visible.length} found`:`${visible.length} products`} {query&&<button onClick={clearSearch}>Clear search</button>}</p>}
 {loading?<div className={styles.empty} role="status"><span className={styles.spinner}/>Loading products…</div>:
 failed?<div className={styles.empty}><FiPackage/><h3>Products are unavailable right now</h3><p>Please refresh the page or contact our team.</p></div>:
 visible.length===0?<div className={styles.empty}>{query?<FiSearch/>:<FiPackage/>}<h3>{query||category?"No matching products":"No products available yet"}</h3><p>{query||category?"Try another search or category.":"Contact our team for current availability."}</p><a href="https://wa.me/2348036026669" target="_blank" rel="noopener noreferrer">Contact Sandmos <FiArrowUpRight/></a></div>:
 <div className={styles.grid}>{visible.map(p=><article id={`product-${p.id}`} key={p.id} className={styles.card}>
 <ProductImage key={p.image_url||"no-image"} url={p.image_url} name={p.name}/>
 <div className={styles.body}><h3>{p.name}</h3><p>{p.description}</p><div className={styles.bottom}><div><small>Price</small><strong>{new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:2}).format(p.price)}</strong></div>
 <button onClick={()=>buy(p)}><FaWhatsapp/> Buy on WhatsApp</button></div></div></article>)}</div>}
 </div></section>
}
