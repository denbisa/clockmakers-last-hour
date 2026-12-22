// Inventory bar: click an item to select it, then click where it belongs.
import { ITEMS } from './puzzles.js';
export function renderInventory(el, state, onSelect) {
  el.innerHTML = '';
  const slots = Math.max(6, state.items.length);
  for (let i = 0; i < slots; i++) {
    const id = state.items[i];
    const d = document.createElement('button');
    d.className = 'slot' + (id && state.selected === id ? ' sel' : '') + (id ? '' : ' empty');
    if (id) {
      d.innerHTML = `<span class="ico">${ITEMS[id].icon}</span><span class="nm">${ITEMS[id].name}</span>`;
      d.title = ITEMS[id].use;
      d.onclick = () => onSelect(id);
    } else d.innerHTML = '<span class="ico dim">·</span>';
    el.appendChild(d);
  }
}
