 "use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { lessons, topics } from "../../data/course";
export default function SearchPage(){
 const [q,setQ]=useState("");
 const results=useMemo(()=>lessons.filter(l=>`${l.title} ${l.topic}`.toLowerCase().includes(q.toLowerCase())),[q]);
 return <div className="page"><div className="container">
  <div className="section-head"><div><h2>Tìm kiếm</h2><p>Tìm bài học theo tên hoặc chuyên đề.</p></div></div>
  <div className="search"><Search size={18}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Ví dụ: định thức, tích phân, đạo hàm..." /></div>
  <div className="card list" style={{marginTop:15}}>{q===""?<p className="muted">Nhập từ khóa để bắt đầu.</p>:results.length?results.map(l=><Link className="list-item" href={`/lesson/${l.id}`} key={l.id}><div><h4>{l.title}</h4><p>{topics.find(t=>t.id===l.topic)?.title} · {l.duration} phút</p></div></Link>):<p>Không tìm thấy bài học.</p>}</div>
 </div></div>
}
