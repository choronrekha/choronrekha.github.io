/**
 * Checkout logic. Pure functions first (no DOM, safe to import anywhere), DOM wiring in mount().
 */
import { site, waLink, type DeliveryZone } from '../data/site';
import { checkout as copy } from '../data/copy';
import { taka } from '../lib/format';
import { addItem, clearCart, getCart, priced, subscribe, subtotal, type PricedLine } from './cart';

export interface FormValues {
  name: string;
  phone: string;
  district: string;
  area: string;
  address: string;
  note: string;
}

export type FieldName = keyof FormValues;
export type Errors = Partial<Record<FieldName, string>>;

const PHONE_RE = /^(?:\+?88)?01[3-9]\d{8}$/;
const REQUIRED: FieldName[] = ['name', 'phone', 'district', 'area', 'address'];

const stripPhone = (raw: string) => raw.replace(/[\s-]/g, '');

/** 01XXXXXXXXX from any accepted spelling (+8801..., 8801..., 01...). */
export const normalizePhone = (raw: string): string => stripPhone(raw).replace(/^\+?88(?=01)/, '');

export const isValidPhone = (raw: string): boolean => PHONE_RE.test(stripPhone(raw));

export function validate(values: FormValues): Errors {
  const missing = REQUIRED.filter((f) => !values[f].trim());
  const required = Object.fromEntries(missing.map((f) => [f, copy.errors.required]));
  const phone = !missing.includes('phone') && !isValidPhone(values.phone) ? { phone: copy.errors.phone } : {};
  return { ...required, ...phone };
}

export const zoneForDistrict = (district: string): DeliveryZone => (district === 'Dhaka' ? 'dhaka' : 'outside');

const ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/** CR- plus 6 uppercase base36 characters. */
export function orderId(random: () => number = Math.random): string {
  const chars = Array.from({ length: 6 }, () => ALPHABET[Math.floor(random() * 36)]);
  return `CR-${chars.join('')}`;
}

export function buildOrderMessage(
  lines: PricedLine[],
  zone: DeliveryZone,
  values: FormValues,
  id: string,
): string {
  const { label, fee } = site.delivery[zone];
  const sub = subtotal(lines);
  const note = values.note.trim();
  return [
    `New order ${id}`,
    ...lines.map((l) => `${l.qty} x ${l.product.name} (EU ${l.size}) ${taka(l.lineTotal)}`),
    `Subtotal ${taka(sub)}`,
    `Delivery (${label}) ${taka(fee)}`,
    `Total ${taka(sub + fee)} (cash on delivery)`,
    '',
    `Name: ${values.name.trim()}`,
    `Phone: ${normalizePhone(values.phone)}`,
    `Address: ${values.address.trim()}, ${values.area.trim()}, ${values.district}`,
    ...(note ? [`Note: ${note}`] : []),
  ].join('\n');
}

/* ---------------- DOM ---------------- */

const FIELDS: FieldName[] = ['name', 'phone', 'district', 'area', 'address', 'note'];

export function mount(): void {
  const $ = <T extends HTMLElement>(sel: string) => document.querySelector<T>(sel)!;

  // Dev-only: ?demo=1 seeds an empty bag with two items so the page can be screenshotted.
  if (new URLSearchParams(location.search).get('demo') === '1' && getCart().length === 0) {
    addItem({ slug: 'padma-derby', size: 42, qty: 1 });
    addItem({ slug: 'feni-chappal', size: 40, qty: 1 });
  }

  const emptyEl = $('[data-co-empty]');
  const layout = $('[data-co-layout]');
  const successEl = $('[data-co-success]');
  const form = $<HTMLFormElement>('[data-co-form]');
  const linesEl = $<HTMLUListElement>('[data-co-lines]');
  const lineTpl = $<HTMLTemplateElement>('[data-co-line-tpl]');
  const zoneInputs = [...form.querySelectorAll<HTMLInputElement>('input[name="zone"]')];
  const submitBtn = $<HTMLButtonElement>('[data-co-submit]');

  // Summary starts collapsed on phones (total stays visible in its heading), open on desktop.
  if (window.matchMedia('(max-width: 959px)').matches) $<HTMLDetailsElement>('[data-co-details]').open = false;

  const input = (name: FieldName) =>
    form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
  const errorEl = (name: FieldName) => form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);

  let lines: PricedLine[] = [];
  let done = false;
  let zoneTouched = false;
  const shown = new Set<FieldName>();

  const values = (): FormValues =>
    Object.fromEntries(FIELDS.map((f) => [f, input(f).value])) as unknown as FormValues;
  const zone = (): DeliveryZone => (zoneInputs.find((i) => i.checked)?.value as DeliveryZone) ?? 'outside';

  function showError(name: FieldName, message?: string) {
    const err = errorEl(name);
    if (!err) return;
    err.textContent = message ?? '';
    if (message) {
      input(name).setAttribute('aria-invalid', 'true');
      shown.add(name);
    } else {
      input(name).removeAttribute('aria-invalid');
      shown.delete(name);
    }
  }

  function renderSummary() {
    const sub = subtotal(lines);
    const { label, fee } = site.delivery[zone()];
    linesEl.replaceChildren(
      ...lines.map((l) => {
        const node = lineTpl.content.firstElementChild!.cloneNode(true) as HTMLLIElement;
        if (l.product.thumb) node.querySelector<HTMLImageElement>('[data-thumb]')!.src = l.product.thumb;
        node.querySelector('[data-name]')!.textContent = l.product.name;
        node.querySelector('[data-meta]')!.textContent = `EU ${l.size}, qty ${l.qty}`;
        node.querySelector('[data-total]')!.textContent = taka(l.lineTotal);
        return node;
      }),
    );
    const set = (key: string, text: string) =>
      document.querySelectorAll(`[data-co="${key}"]`).forEach((n) => (n.textContent = text));
    set('subtotal', taka(sub));
    set('zone', label);
    set('fee', taka(fee));
    set('total', taka(sub + fee));
  }

  function renderCart(items = getCart()) {
    if (done) return;
    lines = priced(items);
    emptyEl.hidden = lines.length > 0;
    layout.hidden = lines.length === 0;
    if (lines.length) renderSummary();
  }

  /* live validation for fields already shown as invalid */
  FIELDS.forEach((f) => {
    input(f).addEventListener('input', () => {
      if (shown.has(f)) showError(f, validate(values())[f]);
    });
  });

  input('district').addEventListener('change', () => {
    if (zoneTouched) return;
    const z = zoneForDistrict(input('district').value);
    zoneInputs.forEach((i) => (i.checked = i.value === z));
    renderSummary();
  });
  zoneInputs.forEach((i) =>
    i.addEventListener('change', () => {
      zoneTouched = true;
      renderSummary();
    }),
  );

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (done || lines.length === 0) return;
    const v = values();
    const errors = validate(v);
    FIELDS.forEach((f) => showError(f, errors[f]));
    const firstBad = FIELDS.find((f) => errors[f]);
    if (firstBad) {
      input(firstBad).focus();
      return;
    }

    const id = orderId();
    const link = waLink(buildOrderMessage(lines, zone(), v, id));
    // The 'noopener' feature makes window.open return null even on success, so detach the opener by hand.
    const popup = window.open(link, '_blank');
    if (popup) popup.opener = null;
    else location.href = link;

    done = true;
    submitBtn.disabled = true;
    layout.hidden = true;
    successEl.hidden = false;
    $('[data-co-order-id]').textContent = id;
    $<HTMLAnchorElement>('[data-co-wa-again]').href = link;
    $('[data-co-success-text]').focus();
    successEl.scrollIntoView({ block: 'start' });
    clearCart();
  });

  subscribe(renderCart);
}
