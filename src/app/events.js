export const EVENTS = {
  QUICK_ADD_TASK: "po.quickAddTask",
};

export function emit(name, detail = {}) {
  window.dispatchEvent(new CustomEvent(name, { detail }));
}
