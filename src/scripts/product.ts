import { addItem, openBag } from './cart';

const root = document.querySelector<HTMLElement>('[data-product]');
const sizesBox = document.querySelector<HTMLElement>('[data-sizes]');
const errorEl = document.querySelector<HTMLElement>('[data-size-error]');
const bar = document.querySelector<HTMLElement>('[data-bar]');
const mainBtn = document.querySelector<HTMLElement>('[data-add-main]');
const buttons = document.querySelectorAll<HTMLButtonElement>('[data-add]');
const radios = document.querySelectorAll<HTMLInputElement>('input[name="size"]');

const selectedSize = (): number | null => {
  const checked = Array.from(radios).find((r) => r.checked);
  return checked ? Number(checked.value) : null;
};

const setError = (message: string) => {
  if (errorEl) errorEl.textContent = message;
  sizesBox?.toggleAttribute('data-invalid', message !== '');
};

const flashAdded = () => {
  buttons.forEach((btn) => {
    const label = btn.querySelector('[data-add-label]');
    if (!label) return;
    btn.setAttribute('data-added', '');
    label.textContent = 'Added';
    window.setTimeout(() => {
      btn.removeAttribute('data-added');
      label.textContent = 'Add to bag';
    }, 1500);
  });
};

const onAdd = () => {
  const slug = root?.dataset.product;
  const size = selectedSize();
  if (!slug) return;
  if (size === null) {
    setError('Choose your size first.');
    sizesBox?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    radios[0]?.focus({ preventScroll: true });
    return;
  }
  setError('');
  addItem({ slug, size, qty: 1 });
  openBag();
  flashAdded();
};

buttons.forEach((btn) => btn.addEventListener('click', onAdd));
radios.forEach((r) => r.addEventListener('change', () => setError('')));

// Show the sticky bar (mobile only, via CSS) while the main button is out of view.
if (bar && mainBtn && 'IntersectionObserver' in window) {
  const setBar = (show: boolean) => {
    bar.classList.toggle('is-shown', show);
    bar.toggleAttribute('inert', !show);
    bar.setAttribute('aria-hidden', String(!show));
    bar.querySelector('button')?.setAttribute('tabindex', show ? '0' : '-1');
  };
  new IntersectionObserver(([entry]) => setBar(!entry.isIntersecting)).observe(mainBtn);
}
