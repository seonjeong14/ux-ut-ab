// A/B 런너 화면 설정 — 기준선 ut-app/screens.js 와 같은 화면·터치 영역에서 SCR-03(매장 선택)만 시안 화면으로 바꾼다.
// 시안 화면·터치 영역: Figma 22:6(A), 33:86·35:84·35:163(B) 읽기 2026-12-08. 좌표는 Figma 프레임 px(폭 393).
const BASE = require_base();
function require_base() {
  // 기준선과 같은 화면 (SCR-03 제외). 출처: ut-app/screens.js
  return {
    "SCR-01": { node: "1:10", img: "screens/SCR-01.png", h: 855, spots: [{ id: "1:13", x: 289, y: 487, w: 75, h: 49, to: "SCR-02" }, { id: "1:15", x: 29, y: 605, w: 59, h: 59, to: "SCR-03" }] },
    "SCR-02": { node: "1:18", img: "screens/SCR-02.png", h: 852, spots: [{ id: "1:22", x: 289, y: 486, w: 75, h: 49, to: "SCR-01" }, { id: "1:20", x: 30, y: 604, w: 58, h: 58, to: "SCR-03" }] },
    "SCR-04": { node: "1:32", img: "screens/SCR-04.png", h: 852, spots: [{ id: "1:34", x: 26, y: 633, w: 342, h: 43, to: "SCR-05" }] },
    "SCR-05": { node: "1:36", img: "screens/SCR-05.png", h: 852, spots: [{ id: "1:38", x: 195, y: 167, w: 80, h: 46, to: "SCR-06" }] },
    "SCR-06": { node: "1:40", img: "screens/SCR-06.png", h: 852, spots: [{ id: "1:43", x: 254, y: 214, w: 133, h: 199, to: "SCR-07" }] },
    "SCR-07": { node: "1:47", img: "screens/SCR-07.png", h: 1332, spots: [{ id: "1:55", x: 9, y: 1239, w: 184, h: 51, to: "SCR-11" }] },
    "SCR-08": { node: "1:74", img: "screens/SCR-08.png", h: 852, spots: [{ id: "1:76", x: 26, y: 641, w: 341, h: 43, to: "SCR-09" }] },
    "SCR-09": { node: "1:78", img: "screens/SCR-09.png", h: 852, spots: [{ id: "1:80", x: 190, y: 168, w: 93, h: 44, to: "SCR-10" }, { id: "1:82", x: 0, y: 58, w: 55, h: 58, to: "SCR-03" }] },
    "SCR-10": { node: "1:84", img: "screens/SCR-10.png", h: 852, spots: [{ id: "1:89", x: 0, y: 57, w: 57, h: 67, to: "SCR-03" }] },
    "SCR-11": { node: "1:57", img: "screens/SCR-11.png", h: 852, spots: [] },
  };
}
// 기준선처럼 강남구청점·논현언주로점 행만 동작. B 칩: 전체 → SCR-03, 익스프레스 → SCR-03-E, 매머드커피 → SCR-03-M
const CHIPS = [{ id: "chip/전체", x: 16, y: 218, w: 48, h: 32, to: "SCR-03" }, { id: "chip/익스프레스", x: 72, y: 218, w: 86, h: 32, to: "SCR-03-E" }, { id: "chip/매머드커피", x: 166, y: 218, w: 86, h: 32, to: "SCR-03-M" }];
const SCR03 = {
  A: { "SCR-03": { node: "22:6", img: "screens/SCR-03-A.png", h: 852, spots: [{ id: "22:20", x: 0, y: 208, w: 393, h: 108, to: "SCR-08" }, { id: "22:31", x: 0, y: 317, w: 393, h: 108, to: "SCR-04" }] } },
  B: {
    "SCR-03": { node: "33:86", img: "screens/SCR-03-B.png", h: 852, spots: [...CHIPS, { id: "33:109", x: 0, y: 260, w: 393, h: 108, to: "SCR-08" }, { id: "33:118", x: 0, y: 369, w: 393, h: 108, to: "SCR-04" }] },
    "SCR-03-E": { node: "35:84", img: "screens/SCR-03-B-E.png", h: 852, spots: [...CHIPS, { id: "35:115", x: 0, y: 260, w: 393, h: 108, to: "SCR-04" }] },
    "SCR-03-M": { node: "35:163", img: "screens/SCR-03-B-M.png", h: 852, spots: [...CHIPS, { id: "35:185", x: 0, y: 260, w: 393, h: 108, to: "SCR-08" }] },
  },
};
// 배정 (ut-plan-ab.md §3, 2026-12-08 "1.제안대로"). 목록에 없는 참가자(점검용 P00 등)는 링크의 ?v= 로 지정
const ASSIGN = { P01: "A", P02: "B", P03: "A", P04: "B", P05: "A", P06: "B" };
const CONFIG = {
  study_id: "STUDY-001", experiment_id: "EXP-001",
  prototype_version: "ab-figma-lCnp97-2026-12-08",
  start: "SCR-01", success: "SCR-11", task_id: "TASK-001",
  collect_url: "https://script.google.com/macros/s/AKfycbyFSkx4m4Tmqjnrwl7RyoyEYVqd_75ibtDeTIUFxCfnC7tUG86XBdvD_e2XOEIjJ8_M/exec",
};
const screensFor = v => SCR03[v] ? { ...BASE, ...SCR03[v] } : null;
// 배정 결정: 목록 참가자는 목록 시안만 허용(링크 ?v= 가 다르면 거부), 목록 밖은 ?v= 필수
function variantFor(pid, v) { const a = ASSIGN[pid]; if (a) return !v || v === a ? a : null; return SCR03[v] ? v : null; }
if (typeof module !== "undefined") module.exports = { BASE, SCR03, ASSIGN, CONFIG, screensFor, variantFor };
