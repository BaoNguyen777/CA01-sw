 "use client";
import { useMemo, useState } from "react";
import { examQuestions } from "../../data/course";
import { ArrowLeft, ArrowRight, Send } from "lucide-react";
export default function Exam(){
 const [current,setCurrent]=useState(0); const [answers,setAnswers]=useState<Record<number,number>>({}); const [submitted,setSubmitted]=useState(false);
 const q=examQuestions[current];
 const score=useMemo(()=>examQuestions.reduce((s,x)=>s+(answers[x.id]===x.answer?1:0),0),[answers]);
 if(submitted) return <div className="exam-shell"><div className="container"><div className="card result-hero">
   <div className="score-circle"><div><strong>{score}</strong><span>/ {examQuestions.length}</span></div></div>
   <div><div className="eyebrow" style={{color:"#164e8c"}}>KẾT QUẢ THI THỬ</div><h1 style={{color:"#102033",fontSize:30}}>CA01 Simulation</h1><p className="muted">Bạn đúng {score}/{examQuestions.length} câu trong bộ demo V1.</p><button className="btn btn-blue" onClick={()=>{setSubmitted(false);setCurrent(0);setAnswers({})}}>Thi lại</button></div>
 </div></div></div>;
 return <div className="exam-shell"><div className="container"><div className="exam-grid">
  <aside className="card exam-panel"><div className="eyebrow" style={{color:"#164e8c"}}>CA01 SIMULATION</div><div className="timer">01:47:32</div><p className="muted" style={{fontSize:12}}>Bản V1 demo</p><div className="question-nav">{examQuestions.map((x,i)=><button key={x.id} className={`qnum ${i===current?"current":""} ${answers[x.id]!==undefined?"done":""}`} onClick={()=>setCurrent(i)}>C{x.id}</button>)}</div><button className="btn btn-blue" style={{marginTop:18,width:"100%",justifyContent:"center"}} onClick={()=>setSubmitted(true)}><Send size={15}/> Nộp bài</button></aside>
  <section className="card exam-question"><div className="question-meta"><span className="badge">Câu {q.id}</span><span className="badge">{q.topic}</span><span className="badge">{q.type==="short"?"Trả lời ngắn":"Trắc nghiệm"}</span></div><h2 style={{fontSize:22,lineHeight:1.5}}>{q.question}</h2>
  <div className="answers">{q.type==="short"?<input className="short-input" placeholder="Nhập đáp án..." onChange={e=>setAnswers(a=>({...a,[q.id]:Number(e.target.value)}))}/>:q.options?.map((o,i)=><button key={o} className={`option ${answers[q.id]===i?"correct":""}`} onClick={()=>setAnswers(a=>({...a,[q.id]:i}))}>{String.fromCharCode(65+i)}. {o}</button>)}</div>
  <div style={{display:"flex",justifyContent:"space-between",marginTop:25}}><button className="btn btn-ghost" disabled={current===0} onClick={()=>setCurrent(Math.max(0,current-1))}><ArrowLeft size={15}/> Câu trước</button><button className="btn btn-blue" onClick={()=>setCurrent(Math.min(examQuestions.length-1,current+1))}>Câu tiếp <ArrowRight size={15}/></button></div>
  </section>
 </div></div></div>
}
