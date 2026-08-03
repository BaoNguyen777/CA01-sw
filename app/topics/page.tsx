import Link from "next/link";
import { topics } from "../../data/course";
export default function Topics() {
  return <div className="page"><div className="container">
    <div className="section-head"><div><h2>Chuyên đề Toán cao cấp</h2><p>7 module học theo lộ trình.</p></div></div>
    <div className="topic-grid">
      {topics.map(t=><Link href={`/topics/${t.id}`} className="card topic-card" key={t.id}>
        <div className="topic-number">MODULE {String(t.number).padStart(2,"0")}</div><h3>{t.title}</h3><p>{t.short}</p>
        <div className="progress"><span style={{width:`${t.progress}%`}}/></div>
        <div className="progress-row"><span>{t.progress}%</span><span>{t.lessons} bài học</span></div>
      </Link>)}
    </div>
  </div></div>
}
