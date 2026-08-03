import Link from "next/link";
import { ArrowRight, BookOpen, Clock3, Target, TrendingUp } from "lucide-react";
import { topics } from "../data/course";

export default function Home() {
  return (
    <div className="page">
      <div className="container">
        <section className="hero">
          <div className="card hero-main">
            <div className="eyebrow">V1 · CA01 MATH</div>
            <h1>Ôn Toán cao cấp<br/>theo cấu trúc CA01</h1>
            <p>Học theo chuyên đề, luyện câu hỏi theo độ khó, theo dõi điểm yếu và mô phỏng bài thi trên máy tính.</p>
            <Link className="btn btn-primary" href="/topics">Tiếp tục học <ArrowRight size={16}/></Link>
          </div>
          <div className="card stats">
            <h3>TIẾN ĐỘ CỦA BẠN</h3>
            <div className="stat-row"><span className="stat-label">Điểm mục tiêu</span><span className="stat-value">56 / 70</span></div>
            <div className="stat-row"><span className="stat-label">Độ chính xác</span><span className="stat-value">76%</span></div>
            <div className="stat-row"><span className="stat-label">Câu đã làm</span><span className="stat-value">128</span></div>
            <div className="stat-row"><span className="stat-label">Ngày học liên tiếp</span><span className="stat-value">12 🔥</span></div>
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <div><h2>Lộ trình 7 chuyên đề</h2><p>Học từ nền tảng đến vận dụng.</p></div>
            <Link className="btn btn-ghost" href="/topics">Xem tất cả</Link>
          </div>
          <div className="topic-grid">
            {topics.map(t => <Link href={`/topics/${t.id}`} className="card topic-card" key={t.id}>
              <div className="topic-number">MODULE {String(t.number).padStart(2,"0")}</div>
              <h3>{t.title}</h3><p>{t.short}</p>
              <div className="progress"><span style={{width:`${t.progress}%`}}/></div>
              <div className="progress-row"><span>{t.progress}% hoàn thành</span><span>{t.lessons} bài</span></div>
            </Link>)}
          </div>
        </section>

        <section className="section two-col">
          <div className="card list">
            <div className="section-head"><div><h2>Tiếp tục học</h2><p>Bài học gần nhất của bạn.</p></div></div>
            {[
              ["Ma trận và các phép toán cơ bản","25 phút","82%"],
              ["Định thức và tính chất","30 phút","65%"],
              ["Giới hạn hàm số","30 phút","42%"]
            ].map(([a,b,c],i)=><div className="list-item" key={a}>
              <div className="list-icon">{i===0?<BookOpen size={18}/>:i===1?<Target size={18}/>:<TrendingUp size={18}/>}</div>
              <div style={{flex:1}}><h4>{a}</h4><p><Clock3 size={12} style={{verticalAlign:"-2px"}}/> {b} · Đã hoàn thành {c}</p></div>
              <Link href="/lesson/matrix" className="btn btn-ghost">Học</Link>
            </div>)}
          </div>
          <div className="card score-box">
            <h2 style={{marginTop:0}}>Thi thử gần nhất</h2>
            <div className="score">48<span style={{fontSize:20}}>/70</span></div>
            <p className="muted">Độ chính xác 76% · 68 phút</p>
            <div className="progress" style={{marginTop:20}}><span style={{width:"68%"}}/></div>
            <Link className="btn btn-blue" style={{marginTop:18}} href="/exam">Thi thử lại <ArrowRight size={15}/></Link>
          </div>
        </section>
        <footer className="footer">CA01 MATH V1 · Nền tảng học và luyện Toán cao cấp.</footer>
      </div>
    </div>
  );
}
