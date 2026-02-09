export const selectViewport = (s) => s.app.viewport;
export const selectSidebarOpen = (s) => s.app.sidebarOpen;
export const selectActiveFilter = (s) => s.app.activeFilter;

export const selectItemsById = (s) => s.app.itemsById;
export const selectSelectedId = (s) => s.app.selectedId;
export const selectSelectedItem = (s) => {
  const id = s.app.selectedId;
  return id ? s.app.itemsById[id] : null;
};

export const selectToast = (s) => s.app.toast;

export const selectItemsList = (s) => Object.values(s.app.itemsById);
export const selectFilteredItems = (s) => {
  const items = Object.values(s.app.itemsById);
  const f = s.app.activeFilter;
  if (f === "all") return items;
  return items.filter((x) => x.status === f);
};
