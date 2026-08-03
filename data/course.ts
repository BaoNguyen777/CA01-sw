export type Topic = {
  id: string; number: number; title: string; short: string; progress: number; lessons: number;
};

export const topics: Topic[] = [
  { id:"linear-algebra", number:1, title:"Vectơ – Ma trận – Định thức – Hệ phương trình", short:"Nền tảng đại số tuyến tính và các dạng hệ thường gặp.", progress:82, lessons:10 },
  { id:"limits-derivatives", number:2, title:"Hàm một biến – Giới hạn – Đạo hàm", short:"Giới hạn, liên tục, đạo hàm và ứng dụng.", progress:65, lessons:12 },
  { id:"integrals", number:3, title:"Tích phân hàm một biến", short:"Nguyên hàm, tích phân xác định và các phương pháp tính.", progress:45, lessons:10 },
  { id:"multivariable", number:4, title:"Hàm nhiều biến – Cực trị", short:"Đạo hàm riêng, vi phân và cực trị hàm nhiều biến.", progress:25, lessons:9 },
  { id:"multiple-integrals", number:5, title:"Tích phân nhiều lớp – Tích phân đường", short:"Tích phân kép, ba lớp và tích phân đường.", progress:12, lessons:8 },
  { id:"series", number:6, title:"Chuỗi số – Chuỗi lũy thừa", short:"Hội tụ, tiêu chuẩn xét hội tụ và chuỗi lũy thừa.", progress:8, lessons:8 },
  { id:"ode", number:7, title:"Phương trình vi phân", short:"PTVP cấp một, cấp hai và các dạng tuyến tính.", progress:0, lessons:8 },
];

export const lessons = [
  { id:"matrix", topic:"linear-algebra", title:"Ma trận và các phép toán cơ bản", duration:25 },
  { id:"determinant", topic:"linear-algebra", title:"Định thức và tính chất", duration:30 },
  { id:"linear-system", topic:"linear-algebra", title:"Hệ phương trình tuyến tính", duration:35 },
  { id:"limit", topic:"limits-derivatives", title:"Giới hạn hàm số", duration:30 },
  { id:"derivative", topic:"limits-derivatives", title:"Đạo hàm và ứng dụng", duration:35 },
  { id:"integration", topic:"integrals", title:"Nguyên hàm và tích phân", duration:35 },
  { id:"partial-derivative", topic:"multivariable", title:"Đạo hàm riêng và vi phân", duration:35 },
  { id:"extrema", topic:"multivariable", title:"Cực trị hàm nhiều biến", duration:35 },
  { id:"series-test", topic:"series", title:"Tiêu chuẩn hội tụ chuỗi", duration:30 },
  { id:"ode-first", topic:"ode", title:"Phương trình vi phân cấp một", duration:35 },
];

export const quiz = {
  id:"q1",
  topic:"linear-algebra",
  difficulty:"understanding",
  question:"Cho A = [[1, 2], [3, 4]]. Giá trị det(A) bằng bao nhiêu?",
  options:["-2","2","4","-4"],
  answer:0,
  explanation:"Với ma trận cấp 2 [[a,b],[c,d]], det(A)=ad-bc. Do đó det(A)=1×4−2×3=−2.",
};

export const examQuestions = [
  { id:1, type:"single", topic:"Định thức", question:"Cho A = [[2,1],[3,4]]. det(A) bằng?", options:["5","8","-5","11"], answer:0 },
  { id:2, type:"single", topic:"Giới hạn", question:"lim(x→0) sin(x)/x bằng?", options:["0","1","∞","Không tồn tại"], answer:1 },
  { id:3, type:"single", topic:"Đạo hàm", question:"Đạo hàm của f(x)=x² ln x (x>0) là?", options:["2x ln x + x","x ln x + x","2x + ln x","x²/x"], answer:0 },
  { id:4, type:"single", topic:"Tích phân", question:"Một nguyên hàm của 2x là?", options:["x² + C","2x² + C","x + C","ln x + C"], answer:0 },
  { id:5, type:"single", topic:"Hàm nhiều biến", question:"Nếu z=f(x,y), f_x là?", options:["Đạo hàm theo x giữ y không đổi","Đạo hàm theo y giữ x không đổi","Tích phân theo x","Gradient"], answer:0 },
  { id:6, type:"single", topic:"Chuỗi", question:"Chuỗi hình học Σ q^n hội tụ khi?", options:["|q|<1","|q|>1","q=1","Mọi q"], answer:0 },
  { id:7, type:"single", topic:"PTVP", question:"Nghiệm tổng quát của y'=ay (a hằng số) là?", options:["y=Ce^(ax)","y=ax+C","y=C/x","y=e^x+C"], answer:0 },
  { id:8, type:"single", topic:"Ma trận", question:"Ma trận tam giác có định thức bằng?", options:["Tích các phần tử đường chéo chính","Tổng các phần tử","0","1"], answer:0 },
  { id:9, type:"single", topic:"Tích phân", question:"∫ x e^x dx bằng?", options:["e^x(x−1)+C","xe^x+C","e^x/x+C","x²e^x+C"], answer:0 },
  { id:10, type:"short", topic:"Đạo hàm", question:"Tính f'(x) tại x=1 nếu f(x)=x³−2x.", answer:1 },
];
