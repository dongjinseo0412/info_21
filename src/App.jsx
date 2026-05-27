import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  Monitor, Laptop, BriefcaseBusiness, IdCard, Globe2,
  FileText, UsersRound, Presentation, Calculator, Landmark, Building2,
  Bot, ClipboardList, Search, ChevronRight, Settings
} from 'lucide-react';
import './App.css';

const contacts = [
  ['Aladdin', 'DX추진사무국', '031-201-3341'],
  ['e-Campus', '교수학습개발원', '031-201-3950~5'],
  ['종합정보', '학사지원팀', '031-201-3180~5'],
  ['취업진로', '미래인재센터', '031-201-3061~9'],
  ['홈페이지', '커뮤니케이션센터', '02-961-0113'],
  ['인포21', '정보처 ARS', '031-201-3161~2'],
  ['행정실', '정보처', '031-201-3172'],
  ['전자결재', '정보처', '031-201-3172'],
  ['홈페이지', '정보처', '031-201-3341'],
];

const notices = [
  ['[서울]국제캠퍼스 환경개선공사 안내', '2026.05.27'],
  ['[국제]2026학년도 교내장학 신청(SAC) 기간 안내', '2026.05.27'],
  ['[공통]학생증 2026 모바일 앱 사용방법 안내', '2026.05.27'],
  ['[장학]제 12회 W&K 청년 아이디어 공모전 안내', '2026.05.27'],
  ['[국제]신입생 예비대학 프로그램 안내', '2026.05.27'],
  ['[국제]구성원 만족도 조사 참여 요청', '2026.05.26'],
];

const quicks = [
  [Monitor, 'e-Campus'], [Laptop, 'SW 역량포털'], [BriefcaseBusiness, '취업진로'], [IdCard, '상담신청'],
  [Globe2, '국제협동'], [FileText, '통합정보조회'], [UsersRound, '학생회'], [Presentation, 'Aladdin'],
  [Calculator, '교내전화번호'], [Landmark, '중앙도서관'], [Building2, '연구관리'], [Bot, 'ChatKHU'],
  [ClipboardList, '종합민원']
];

const lectures = ['IA의 사이버미학', '관광마케팅커뮤니케이션세미나', '문화예술사례연구', '자바프로그래밍', '헬스케어산업 빅데이터와 응용'];
const portal = [
  ['정보서비스 일시중단(교내 WA) 품질인증 측정', '2026.04.15'],
  ['아이폰, 아이패드(iOS)에서 포털 로그인 장애 해결 조치 안내', '2026.04.25'],
  ['포털 서비스별 접속 브라우저 보안 설정 및 조치 참고 안내', '2026.02.05'],
];

function SectionTitle({title, arrow=true, icon=false}) {
  return <div className="section-title"><span>{title}</span>{icon && <Settings size={15}/>} {arrow && <ChevronRight size={17}/>}</div>
}
function ContactTable(){return <section className="contacts cardless"><div className="contact-head">◆ 교내 주요 시스템 담당부서 ◆</div>{contacts.map((r,i)=><div className="contact-row" key={i}><span>{r[0]}</span><span>{r[1]}</span><b>{r[2]}</b></div>)}</section>}
function NoticeList(){return <section className="block"><SectionTitle title="경희공지"/><div className="tabs sub"><span>일반</span><span>학사</span><span>장학</span><span>행사</span></div>{notices.map((n,i)=><div className="notice-row" key={i}><span>{n[0]}</span><time>{n[1]}</time></div>)}</section>}
function Calendar(){const days=['S','M','T','W','T','F','S']; const nums=[31,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30]; return <section className="block calendar-block"><SectionTitle title="학사일정" arrow={false} icon/><div className="cal-head"><ChevronRight className="left" size={15}/><b>2026년 05월</b><ChevronRight size={15}/></div><div className="week">{days.map((d,i)=><span className={i==0?'sun':i==6?'sat':''} key={i}>{d}</span>)}</div><div className="dates">{nums.map((d,i)=><span key={i} className={`${i<1?'muted ':''}${d===27?'today':''}`}>{String(d).padStart(2,'0')}</span>)}</div><p className="schedule">● 05.26~06.04&nbsp; 2026학년도 후기 재입학전형신청</p></section>}

function App(){return <main className="phone">
  <header className="topbar"><img className="top-header-img" src="/toptop_img.jpg" alt="경희대학교 포털 상단" /></header>
  <section className="profile">
    <img className="photo" src="/profile.JPG" alt="프로필 사진" />
    <h1>박라온</h1><p>2025103484 ( 재학 )</p><p>외국어대학 일본어학과</p>
    <div className="profile-actions"><button>메뉴얼게시판</button><button>인포21 FAQ</button></div>
  </section>
  <ContactTable/>
  <div className="lower-shade">
  <nav className="campus-tabs"><button>국제</button><button className="active">학생회관</button><button className="active">제2기숙사</button></nav>
  <NoticeList/>
  <section className="block tiny"><h3>휴·보강조회</h3><p>05월&nbsp;&nbsp;휴강 : 0건&nbsp;&nbsp;&nbsp;보강 : 0건</p></section>
  <section className="block focus"><h3>FOCUS</h3><div className="focus-card"><div><b>경진 방식<br/>혁신 창업</b><small>나에게 맞는 경희를 찾는 시간</small></div></div></section>
  <section className="block class-today"><h3>오늘의수업</h3><p><b>2026.05.27 (수요일)</b><span>통합캠퍼스</span></p></section>
  <section className="block lectures"><SectionTitle title="강의평가/기말" />{lectures.map((l,i)=><div className="lecture-row" key={i}><span>{l}</span><b>{i===0?'평가가능':'평가완료'}</b></div>)}</section>
  <section className="block quick"><h3>바로가기</h3><div className="quick-grid">{quicks.map(([Icon,label],i)=><div className="quick-item" key={i}><Icon size={32}/><span>{label}</span></div>)}</div></section>
  <Calendar/>
  <section className="block portal"><SectionTitle title="포털공지" />{portal.map((n,i)=><div className="notice-row" key={i}><span>{n[0]}</span><time>{n[1]}</time></div>)}</section>
  <section className="block phonebook"><div className="phonebook-head"><h3>교내전화번호</h3><button>교내전화번호</button></div><div className="searchbox"><span>부서명, 성명, 소속명 입력</span><Search size={27}/></div><div className="pb-tabs"><b>이름</b><b>소속</b><b>전화번호</b></div><p>조회내역이 없습니다.</p></section>
  <footer><div className="social"><span>KHU 홍보대사</span><b>f</b><b>✕</b><b>in</b><b>▶</b><b>▣</b><span>재학생알림판</span></div><address>서울캠퍼스 (02447) 서울특별시 동대문구 경희대로 26<br/>국제캠퍼스 (17104) 경기도 용인시 기흥구 덕영대로 1732<br/>COPYRIGHT © KYUNG HEE UNIVERSITY. ALL RIGHTS RESERVED.</address><button className="totop">⌃</button></footer>
  </div>
</main>}

createRoot(document.getElementById('root')).render(<App/>);
