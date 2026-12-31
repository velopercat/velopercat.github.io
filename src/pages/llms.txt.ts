import type { APIRoute } from 'astro';
import { profile, portfolio, bumyang, allof } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const text = [
    '# ' + profile.name,
    '',
    '> ' + profile.description,
    '',
    '## 의뢰할 수 있는 일',
    '',
    ...profile.services.map(service => '- ' + service.name + ' — ' + service.description),
    '',
    profile.designScope,
    '',
    '## 주요 페이지',
    '',
    '- [프로필](' + new URL('/', site) + ') — 의뢰 가능한 업무 및 연락처.',
    '- [' + portfolio.title + '](' + new URL(portfolio.path, site) + ') — ' + portfolio.description,
    '',
    '## 포트폴리오',
    '',
    '- [' + bumyang.title + '](' + new URL(portfolio.path + '#' + bumyang.anchor, site) + ') — ' + bumyang.description + ' AS-IS와 TO-BE 비교, 검색 최적화 및 관리 업무 개선을 소개합니다.',
    '- [' + allof.title + '](' + new URL(portfolio.path + '#' + allof.anchor, site) + ') — ' + allof.description + ' [모든것 아카이브](' + allof.url + ')와 [연프의 모든것](' + allof.datingUrl + ')을 공개하고 있습니다.',
    '  - 연프의 모든것을 Python에서 Astro 7으로 전환하며 정적 HTML 401개의 경로·DOM 일치와 내부 참조 12,943개를 검증했습니다. 한국어 31시즌, 영어 28시즌을 제공합니다.',
    '',
    '## 연락처',
    '',
    '- [이메일](mailto:' + profile.email + ')',
    '- [카카오톡 오픈채팅](' + profile.kakao + ')',
    '- [GitHub](' + profile.github + ')',
    '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
