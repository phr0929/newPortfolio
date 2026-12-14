// 새 포트폴리오 내용 데이터
// 영상 주소, 이미지, 문구는 이 파일에서만 고치면 화면에 반영됩니다.

import gukak from './media/gukak.jpg';
import logosong from './media/logosong.jpg';
import oStage from './media/o-stage.jpg';
import jamo from './media/jamo.jpg';
import guide from './media/guide.jpg';
import sola from './media/sola.jpg';
import math from './media/math.jpg';

import icAe from './media/ae.webp';
import icPr from './media/pr.webp';
import icPs from '../resource/photoshop.png';
import icAi from '../resource/ai.png';
import icHtml from '../resource/html.png';
import icCss from '../resource/css.png';
import icJs from '../resource/js.png';
import icExcel from '../resource/excel.png';

import gaebaeksu from '../resource/port3.jpg';

import gopApp from './media/gop-app.webp';
import seosanEz from './media/seosan-ez.webp';
import r2r from './media/r2r.webp';
import gopApp1 from './media/gop-app-1.webp';
import gopApp2 from './media/gop-app-2.webp';
import gopApp3 from './media/gop-app-3.webp';
import gopApp4 from './media/gop-app-4.webp';
import gopApp5 from './media/gop-app-5.webp';
import gopApp6 from './media/gop-app-6.webp';
import gopApp7 from './media/gop-app-7.webp';
import seosanEz1 from './media/seosan-ez-1.webp';
import seosanEz2 from './media/seosan-ez-2.webp';
import seosanEz3 from './media/seosan-ez-3.webp';
import seosanEz4 from './media/seosan-ez-4.webp';
import seosanEz5 from './media/seosan-ez-5.webp';
import seosanEz6 from './media/seosan-ez-6.webp';
import seosanEz7 from './media/seosan-ez-7.webp';
import seosanEz8 from './media/seosan-ez-8.webp';
import seosanEz9 from './media/seosan-ez-9.webp';
import seosanEz10 from './media/seosan-ez-10.webp';
import seosanEz11 from './media/seosan-ez-11.webp';
import seosanEz12 from './media/seosan-ez-12.webp';
import r2r1 from './media/r2r-1.webp';
import r2r2 from './media/r2r-2.webp';
import r2r3 from './media/r2r-3.webp';
import r2r4 from './media/r2r-4.webp';

import siteHyeriming from './media/site-hyeriming.webp';
import siteHaver from './media/site-haver.webp';
import siteEdusk from './media/site-edusk-app.webp';
import site2026 from './media/site-2026sample.webp';
import site2025 from './media/site-2025sample.webp';

import ch01 from '../resource/ch/01.webp';
import ch02 from '../resource/ch/02.webp';
import ch03 from '../resource/ch/03.webp';
import ch04 from '../resource/ch/04.webp';
import ch05 from '../resource/ch/05.webp';
import ch06 from '../resource/ch/06.webp';
import ch07 from '../resource/ch/07.webp';
import ch08 from '../resource/ch/08.webp';
import a1 from '../resource/c1.gif';
import a2 from '../resource/c2.gif';
import a3 from '../resource/c3.gif';
import a4 from '../resource/c4.gif';

// ─────────────────────────────────────────────
// 첫 화면 (이름 → 스킬 → 슬로건)
// ─────────────────────────────────────────────
export const hero = {
  name: '박혜림',
  nameEn: 'PARK HYERIM',
  role: 'Video · Design · Web',
  slogan: ['작은 아이디어에서', '시작되는 즐거움'],
  skills: [
    { name: 'After Effects', icon: icAe },
    { name: 'Premiere Pro', icon: icPr },
    { name: 'Photoshop', icon: icPs },
    { name: 'Illustrator', icon: icAi },
    { name: 'HTML', icon: icHtml },
    { name: 'CSS', icon: icCss },
    { name: 'JavaScript', icon: icJs },
    { name: 'Excel', icon: icExcel },
  ],
};

// ─────────────────────────────────────────────
// 영상
// video: 비메오/유튜브 "embed" 주소를 넣으면 클릭했을 때 재생됩니다.
//   비메오 예) 'https://player.vimeo.com/video/123456789'
//   유튜브 예) 'https://www.youtube.com/embed/영상ID?rel=0'
//     (영상ID는 유튜브 주소의 v= 뒤 글자, ?rel=0 은 끝에 같은 채널 영상만 추천)
//   비워두면 '영상 준비 중'으로 표시됩니다.
// contribution: 작업 기여도
// start: 영상을 시작할 초 (예: start: 15 → 15초부터 재생). 없으면 처음부터
// ─────────────────────────────────────────────
export const videos = [
  {
    title: '국악',
    desc: '글자 캐릭터가 꽹과리·장구·북·징을 연주하는 교육 영상',
    thumb: gukak,
    video: 'https://www.youtube.com/embed/jeJzKjPA6Xo?rel=0',
    tool: 'After Effects, Photoshop',
    work: '글자 캐릭터 애니메이션, 장면 연출, 배경 제작',
    source: '',
    group: 'ae',
    contribution: '영상작업 100%',
  },
  {
    title: 'ㅇ과의 결합',
    desc: '무대 위에서 글자 캐릭터가 노래하는 한글 교육 영상',
    thumb: oStage,
    video: 'https://www.youtube.com/embed/qT6kNzRqX7Y?rel=0',
    tool: 'After Effects, Photoshop',
    work: '글자 캐릭터 애니메이션, 장면 연출, 무대 배경 제작',
    source: '',
    group: 'ae',
    contribution: '영상작업 100%',
  },
  {
    title: '자모음 소개',
    desc: '캐릭터가 자음·모음 모양으로 바뀌며 글자를 소개하는 영상',
    thumb: jamo,
    video: 'https://www.youtube.com/embed/lW9hKAuYb-4?rel=0',
    start: 111, // 1분 51초부터 재생
    tool: 'After Effects, Illustrator',
    work: '캐릭터 디자인, 캐릭터 애니메이션, 화면 연출',
    source: '',
    group: 'ae',
    contribution: '영상작업 100%',
  },
  {
    title: '열 더하기 스물까지',
    desc: '블록을 하나씩 쌓으며 11부터 20까지 세어보는 수학 교육 영상',
    thumb: math,
    video: 'https://www.youtube.com/embed/9KzyQ19wKiE?rel=0',
    tool: 'After Effects, Photoshop',
    work: '블록 애니메이션, 숫자·글자 모션, 화면 구성',
    source: '',
    group: 'ae',
    contribution: '영상작업 100%',
  },
  {
    title: '엘리아이비 로고송',
    desc: '영어 교재 브랜드 로고송 애니메이션',
    thumb: logosong,
    video: 'https://www.youtube.com/embed/Bu1-ckGlF1A?rel=0',
    tool: 'After Effects',
    work: '전체 애니메이션 연출',
    source: '캐릭터·배경 일러스트 Shutterstock',
    group: 'ae',
    contribution: '영상작업 100%',
  },
  {
    title: '하베르AI 홍보영상',
    desc: 'AI 리터러시·독서 융합 프로그램 홍보영상',
    thumb: 'https://img.youtube.com/vi/SO_Rg2rVjzU/maxresdefault.jpg',
    // 하베르 AI 공식 채널에 공개된 영상
    video: 'https://www.youtube.com/embed/SO_Rg2rVjzU?rel=0',
    tool: '생성형 AI + Premiere Pro, Photoshop',
    work: 'AI 영상 생성, 편집 및 구성',
    source: '',
    group: 'etc',
    contribution: '영상작업 80% (생성형 AI 제작 수업영상 49초는 소스로 제공받음)',
  },
  {
    title: '솔라 잉글리쉬 홍보영상',
    desc: '영어 교육 프로그램 솔라 잉글리쉬 홍보영상',
    thumb: sola, // 3분 5초 원장님 인터뷰 장면
    // (주)섬김 공식 채널에 공개된 영상
    video: 'https://www.youtube.com/embed/0fWpARE_UDE?rel=0',
    tool: '생성형 AI + Premiere Pro',
    work: '홍보영상 구성 및 편집, AI 활용 장면 제작',
    source: '',
    group: 'etc',
    contribution: '영상작업 60% (수업영상 등 소스 제공받음)',
  },
  {
    title: '개발자 브이로그',
    desc: '(개발자 vlog) 켠김에 사이렌오더 완성시키기!',
    thumb: 'https://img.youtube.com/vi/E_LuxHJk908/hqdefault.jpg',
    video: 'https://www.youtube.com/embed/E_LuxHJk908?rel=0',
    tool: 'DaVinci Resolve, Photoshop',
    work: '촬영, 편집, 자막, 구성',
    source: '',
    group: 'etc',
    contribution: '100%',
  },
  {
    title: '스피치 대본 원고 영상',
    desc: '아이들이 스피치 영상을 찍을 때 받는 대본을 아나운서가 직접 연기한 영상',
    thumb: guide,
    video: 'https://www.youtube.com/embed/J06580NOAps?rel=0',
    tool: 'Premiere Pro, Photoshop',
    work: '인물 촬영본 편집, 크로마키 배경 합성, 자막',
    source: '',
    group: 'etc',
    contribution: '영상작업 100%',
  },
];

// ─────────────────────────────────────────────
// 캐릭터
// img: 대표 이미지, gif: 마우스를 올렸을 때 보여줄 움직이는 이미지
// 비워두면 '이미지 준비 중' 칸으로 표시됩니다.
// ─────────────────────────────────────────────
export const companyCharacters = [
  { name: '까르', desc: '', color: '#ffffff', img: ch05, gif: '' },
  { name: '수리', desc: '', color: '#ffffff', img: ch06, gif: '' },
  { name: '룰루', desc: '', color: '#ffffff', img: ch07, gif: '' },
  { name: '엘리', desc: '', color: '#ffffff', img: ch08, gif: '' },
];

export const personalCharacters = [
  { name: '불량이', desc: '불만 고양이', color: '#ffffff', img: ch01, gif: a1 },
  { name: '즐량이', desc: '즐거운 고양이', color: '#ffffff', img: ch02, gif: a2 },
  { name: '겁량이', desc: '겁쟁이 고양이', color: '#ffffff', img: ch03, gif: a3 },
  { name: '식댕이', desc: '식빵 닮은 강아지', color: '#ffffff', img: ch04, gif: a4 },
];

export const instagram = 'https://instagram.com/discontent.cat';

// ─────────────────────────────────────────────
// 웹사이트
// thumb: 스크린샷 이미지 (비워두면 주소창 모양의 빈 칸으로 표시)
// link: 비워두면 바로가기 버튼이 없어집니다.
// live: true → 이름 옆에 '운영 중' 표시
// ─────────────────────────────────────────────
export const websites = [
  {
    name: 'Hyeriming',
    year: '2026 ~',
    live: true,
    desc: '아이들을 위한 무료 색칠공부·학습지·종이놀이 사이트',
    role: '기획 · 디자인 · 개발 · 운영',
    link: 'https://hyeriming.com/ko',
    thumb: siteHyeriming,
    contribution: '100%',
  },
  {
    name: '서산개백수 포트폴리오',
    live: true,
    year: '2023',
    desc: '유튜브 채널 포트폴리오 반응형 사이트',
    role: '디자인 · 퍼블리싱',
    link: 'https://phr0929.github.io/',
    thumb: gaebaeksu,
    contribution: '100%',
  },
  {
    name: '섬김에듀',
    year: '2025',
    desc: '유아 교재 주문·교육 사이트',
    role: '프론트엔드 전체 구현',
    link: 'http://app.edusk.kr/',
    thumb: siteEdusk,
    contribution: '100%',
  },
  {
    name: '2025 샘플사이트',
    year: '2024',
    desc: '유아 교재 샘플 소개 사이트',
    role: '기획 · 디자인 · 제작 (단독)',
    link: 'http://edusk.kr/2025Sample',
    thumb: site2025,
    contribution: '100%',
  },
  {
    name: '2026 샘플사이트',
    year: '2025',
    desc: '유아 교재 샘플 소개 사이트',
    role: '기획 · 디자인 · 제작 (단독)',
    link: 'http://edusk.kr/',
    thumb: site2026,
    contribution: '100%',
  },
  {
    name: '하베르AI 웹사이트',
    year: '2026',
    desc: 'AI 리터러시 교육 프로그램 소개 사이트',
    role: '초기 화면 디자인 · 프론트엔드',
    link: 'http://haver.edusk.kr/',
    thumb: siteHaver,
    contribution: '100%',
  },
];

// ─────────────────────────────────────────────
// 앱 · 프로그램
// mockup: true → 주소창 모양 없이 이미지만 표시
// gallery: 이미지 배열을 넣으면 '화면 보기' 버튼이 생깁니다.
// device: 'phone'(핸드폰 틀) / 'monitor'(모니터 틀), ratio: 모니터 화면 가로/세로 비율
// ─────────────────────────────────────────────
export const apps = [
  {
    name: '곱빼기 앱',
    year: 'PULSE · 2020–2023',
    desc: '서산 지역 배달 · 생활정보 앱 (이용자용)',
    role: '디자인 · 프론트엔드',
    link: '',
    thumb: gopApp,
    mockup: true,
    device: 'phone',
    gallery: [gopApp1, gopApp2, gopApp3, gopApp4, gopApp5, gopApp6, gopApp7],
    contribution: '프론트엔드 100%',
  },
  {
    name: '서산 EZ',
    year: 'PULSE · 2020–2023',
    desc: '가게 사장님용 주문 · 매장 관리 앱',
    role: '프론트엔드',
    link: '',
    thumb: seosanEz,
    mockup: true,
    device: 'phone',
    gallery: [seosanEz1, seosanEz2, seosanEz3, seosanEz4, seosanEz5, seosanEz6, seosanEz7, seosanEz8, seosanEz9, seosanEz10, seosanEz11, seosanEz12],
    contribution: '프론트엔드 100%',
  },
  {
    name: 'R2R 프로그램',
    year: 'PULSE · 2022',
    desc: '한국기계연구원 R2R 장비 제어 프로그램',
    role: '프론트엔드 (C#)',
    link: '',
    thumb: r2r,
    mockup: true,
    device: 'monitor',
    ratio: 1849 / 1040,
    gallery: [r2r1, r2r2, r2r3, r2r4],
    contribution: '프론트엔드 100%',
  },
];

// ─────────────────────────────────────────────
// 경력 · 스킬
// ─────────────────────────────────────────────
export const careers = [
  {
    period: '2024.02 – 2026.12',
    company: '(주)섬김',
    position: '콘텐츠디자인팀 팀장',
    work: '애니메이션 영상 제작, 영상 제작팀 운영, 웹사이트 기획·디자인·프론트엔드',
  },
  {
    period: '2020.02 – 2023.04',
    company: 'PULSE',
    position: '디자인 / 프론트엔드 개발',
    work: '배달앱·점주앱·POS 서비스 화면 개발, 홍보물 디자인',
  },
  {
    period: '2014.02 – 2019.12',
    company: '우리아이책더미',
    position: '운영',
    work: '온라인 중고서점 상품 등록, 상세페이지 제작, 판매·출고 관리',
  },
  {
    period: '2012.08 – 2013.04',
    company: '신원해피니스',
    position: '디자인',
    work: '카탈로그·이벤트 페이지 디자인',
  },
];

export const skills = [
  { group: '영상', items: ['After Effects', 'Premiere Pro'] },
  { group: '디자인', items: ['Photoshop', 'Illustrator'] },
  { group: '웹', items: ['HTML', 'CSS', 'JavaScript'] },
  { group: '사무', items: ['Excel'] },
];
