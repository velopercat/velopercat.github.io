export const profile = {
  name: 'velopercat',
  email: 'velopert.cat@gmail.com',
  kakao: 'https://open.kakao.com/o/szuQ9R3i',
  github: 'https://github.com/velopercat',
  description: '반복 업무를 자동화하고, 새 웹사이트를 만들거나 기존 사이트를 개선합니다.',
  designScope: '웹사이트 디자인만 별도로 의뢰받기는 어렵습니다.',
  services: [
    { name: '자동화 솔루션 제작', description: '데이터 정리, 보고서 작성 등 반복 업무를 자동화합니다.' },
    { name: '웹사이트 제작', description: '사업과 서비스를 소개하고 문의를 받을 수 있는 웹사이트를 만듭니다.' },
    { name: '웹사이트 리모델링', description: '기존 콘텐츠를 정리하고 탐색, 문의, 운영 흐름을 개선합니다.' },
  ],
};

export const portfolio = {
  path: '/portfolio/',
  title: '포트폴리오',
  description: '범양냉방코리아 웹사이트 리뉴얼과 자체 제작 서비스 allof.kr을 소개합니다.',
};

export const bumyang = {
  anchor: 'project',
  category: '웹사이트 리뉴얼',
  title: '범양냉방코리아 웹사이트 리뉴얼',
  description: '범양냉방코리아 웹사이트를 개편해 제품 사양과 시공사례를 찾기 쉽게 만들고, 관리자가 한 곳에서 실적을 갱신할 수 있도록 했습니다.',
  image: '/bumyang-share.webp',
};

export const allof = {
  anchor: 'services',
  category: '제작 서비스',
  title: 'allof.kr · 모든것 아카이브',
  description: '한국의 문화와 일상 정보를 주제별로 정리하는 아카이브를 기획·제작하고 운영합니다.',
  image: '/allof-share.webp',
  url: 'https://allof.kr/',
  datingUrl: 'https://dating.allof.kr/',
};

export const projects = [bumyang, allof];
