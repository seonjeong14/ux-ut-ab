// 이벤트 기록기 — .ai-ux/data/schemas/ut-event-schema.json 형식. "시작"(consent granted) 전에는 아무것도 기록하지 않는다 (gates.md §7).
const COLS = ["study_id", "participant_id", "session_id", "task_id", "experiment_id", "variant_id", "prototype_version", "event_name", "event_ts", "elapsed_ms", "screen_id", "target_id", "data_origin", "consent_state", "event_seq", "extra"];

function createRecorder(base, now = () => new Date()) {
  const events = []; let granted = false, taskStart = null, seq = 0;
  const log = (event_name, f = {}) => {
    if (!granted && event_name !== "consent") return null;
    const t = now(), e = { ...base, task_id: f.task_id || "SESSION", event_name, event_ts: t.toISOString(),
      elapsed_ms: taskStart ? t - taskStart : null, screen_id: f.screen_id || null, target_id: f.target_id || null,
      consent_state: granted ? "granted" : "denied", event_seq: ++seq, extra: f.extra ? JSON.stringify(f.extra) : "" };
    events.push(e); return e;
  };
  return {
    events,
    consent(extra) { granted = true; return log("consent", { extra }); },
    // 진행 중 Task 가 있으면 중복 시작 무시(연타)
    taskStart(task_id, task_order) { if (!granted || taskStart) return null; taskStart = now(); return log("task_start", { task_id, extra: { task_order } }); },
    taskEnd(name, f) { const e = log(name, f); taskStart = null; return e; },
    log,
    csv() { const q = v => v == null ? "" : /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v);
      return [COLS.join(","), ...events.map(e => COLS.map(c => q(e[c])).join(","))].join("\n") + "\n"; },
  };
}
if (typeof module !== "undefined") module.exports = { createRecorder, COLS };
