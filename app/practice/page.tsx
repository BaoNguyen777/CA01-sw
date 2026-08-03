 "use client";
import { useState } from "react";
import { quiz } from "../../data/course";
export default function Practice(){
 const [selected,setSelected]=useState<number|null>(null);
 return <div className="page"><div className="container">
   <div className="section-head"><div><h2>Luyện tập</h2><p>Chọn dạng bài và luyện theo độ khó.</p></div></div>
   <div className="two-col">
    <div className="card quiz">
      <div className="question-meta"><span className="badge">Định thức</span><span className="badge">Thông hiểu</span><span className="badge">Câu 1</span></div>
      <h2 style={{fontSize:20}}>{quiz.question}</h2>
      {quiz.options.map((o,i)=><button key={o} className={`option ${selected===i?(i===quiz.answer?"correct":"wrong"):""}`} onClick={()=>setSelected(i)}>{String.fromCharCode(65+i)}. {o}</button>)}
      {selected!==null&&<div className="explanation"><b>{selected===quiz.answer?"✓ Chính xác":"✕ Chưa đúng"}</b><br/>{quiz.explanation}</div>}
    </div>
    <div className="card list">
      <h3 style={{marginTop:0}}>Bộ lọc luyện tập</h3>
      <div className="list-item"><div><h4>Chuyên đề</h4><p>Đại số tuyến tính</p></div></div>
      <div className="list-item"><div><h4>Độ khó</h4><p>Cơ bản · Thông hiểu · Vận dụng</p></div></div>
      <div className="list-item"><div><h4>Mục tiêu</h4><p>15 câu · ≤ 20 phút</p></div></div>
      <button className="btn btn-blue">Bắt đầu bộ 15 câu</button>
    </div>
   </div>
 </div></div>
}
