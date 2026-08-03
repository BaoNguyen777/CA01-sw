import Link from "next/link";
import { notFound } from "next/navigation";
import { topics, lessons } from "../../../data/course";

export function generateStaticParams(){ return topics.map(t=>({id:t.id})); }

export default async function TopicPage({ params }: { params: Promise<{id:string}> }) {
  const {id}=await params; const topic=topics.find(t=>t.id===id); if(!topic) notFound();
  const ls=lessons.filter(l=>l.topic===id);
  return <div className="page"><div className="container">
    <div className="card" style={{padding:24,marginBottom:18}}>
      <div className="eyebrow" style={{color:"#164e8c"}}>MODULE {String(topic.number).padStart(2,"0")}</div>
      <h1 style={{color:"#102033",fontSize:30}}>{topic.title}</h1><p className="muted">{topic.short}</p>
      <div className="progress"><span style={{width:`${topic.progress}%`}}/></div>
      <div className="progress-row"><span>{topic.progress}% hoàn thành</span><span>{topic.lessons} bài</span></div>
    </div>
    <div className="card list">
      <h2 style={{marginTop:0}}>Danh sách bài học</h2>
      {ls.map((l,i)=><Link href={`/lesson/${l.id}`} className="list-item" key={l.id}>
        <div className="list-icon">{String(i+1).padStart(2,"0")}</div>
        <div style={{flex:1}}><h4>{l.title}</h4><p>Học lý thuyết · Ví dụ · Luyện tập · {l.duration} phút</p></div>
        <span className="badge">Bắt đầu</span>
      </Link>)}
    </div>
  </div></div>
}
