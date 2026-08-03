"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { lessons, quiz } from "../../../data/course";

interface LessonClientProps {
  id: string;
}

export default function LessonClient({ id }: LessonClientProps) {
  const lesson = lessons.find((l) => l.id === id) ?? lessons[0];

  const [selected, setSelected] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  return (
    <div className="page">
      <div className="container">
        <div className="lesson-layout">
          <aside className="card sidebar-card">
            <Link
              href={`/topics/${lesson.topic}`}
              className="side-link"
            >
              <ArrowLeft
                size={14}
                style={{ verticalAlign: "-2px" }}
              />{" "}
              Quay lại chuyên đề
            </Link>

            <div
              style={{
                padding: "12px 11px",
                fontSize: 12,
                color: "#8794a5",
              }}
            >
              NỘI DUNG
            </div>

            <a className="side-link active">
              01 · Lý thuyết
            </a>

            <a className="side-link">
              02 · Ví dụ mẫu
            </a>

            <a className="side-link">
              03 · Luyện tập
            </a>

            <a className="side-link">
              04 · Kiểm tra
            </a>
          </aside>

          <article className="card lesson">
            <div
              className="eyebrow"
              style={{ color: "#164e8c" }}
            >
              BÀI HỌC · {lesson.duration} PHÚT
            </div>

            <h2>{lesson.title}</h2>

            <p className="muted">
              Nắm khái niệm cốt lõi trước khi chuyển sang
              bài tập vận dụng.
            </p>

            <h3>1. Kiến thức trọng tâm</h3>

            <p>
              Đây là phần tóm tắt lý thuyết được thiết kế để
              học nhanh: định nghĩa, tính chất, công thức và
              cách nhận dạng dạng bài.
            </p>

            <div className="formula">
              det(A) = ad − bc
            </div>

            <h3>2. Ví dụ mẫu</h3>

            <div className="example">
              <strong>Ví dụ</strong>

              <br />

              Cho A = [[1, 2], [3, 4]]. Tính định thức.

              <br />
              <br />

              <b>Giải:</b> det(A) = 1×4 − 2×3 = −2.
            </div>

            <h3>3. Mẹo làm bài CA01</h3>

            <ul>
              <li>
                Nhận diện dạng trước khi tính.
              </li>

              <li>
                Ưu tiên tính chất giúp rút gọn biểu thức.
              </li>

              <li>
                Kiểm tra dấu trước khi chọn đáp án.
              </li>
            </ul>

            <div
              className="card quiz"
              style={{ marginTop: 28 }}
            >
              <div className="question-meta">
                <span className="badge">
                  THÔNG HIỂU
                </span>

                <span className="badge">
                  ~60 GIÂY
                </span>
              </div>

              <h3 style={{ marginTop: 0 }}>
                Luyện tập
              </h3>

              <p>{quiz.question}</p>

              {quiz.options.map((option, index) => (
                <button
                  key={option}
                  className={`option ${
                    selected === index
                      ? index === quiz.answer
                        ? "correct"
                        : "wrong"
                      : ""
                  }`}
                  onClick={() => setSelected(index)}
                >
                  {String.fromCharCode(65 + index)}.{" "}
                  {option}
                </button>
              ))}

              {selected !== null && (
                <div className="explanation">
                  <CheckCircle2
                    size={16}
                    style={{
                      verticalAlign: "-3px",
                      marginRight: 6,
                    }}
                  />

                  <b>
                    {selected === quiz.answer
                      ? "Chính xác!"
                      : "Chưa đúng."}
                  </b>

                  <br />

                  {quiz.explanation}
                </div>
              )}

              <button
                className="btn btn-blue"
                style={{ marginTop: 16 }}
                onClick={() => setDone(true)}
              >
                {done
                  ? "Đã hoàn thành ✓"
                  : "Đánh dấu hoàn thành"}
              </button>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}