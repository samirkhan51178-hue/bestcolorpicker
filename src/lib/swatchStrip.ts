import { getContrastRatio, hexToRgb, type RGB } from './color';

export interface SwatchStripOptions {
  colors: string[];
  selectedHex?: string;
  isPalette?: boolean;
  animateInHex?: string;
  dotColor?: string;
  containerClass?: string;
  onSelect?: (hex: string) => void;
  onRemove?: (hex: string) => void;
}

export function getContrastTextColor(rgb: RGB): '#000000' | '#FFFFFF' {
  const blackContrast = getContrastRatio(rgb, { r: 0, g: 0, b: 0 });
  const whiteContrast = getContrastRatio(rgb, { r: 255, g: 255, b: 255 });
  return blackContrast >= whiteContrast ? '#000000' : '#FFFFFF';
}

export function renderSwatchStrip(container: HTMLElement, options: SwatchStripOptions): void {
  const { colors, selectedHex, isPalette = false, animateInHex, dotColor, containerClass, onSelect, onRemove } = options;
  const wasEmpty = container.classList.contains('swatch-strip-empty');
  container.innerHTML = '';
  container.className = isPalette ? 'swatch-strip swatch-strip-palette' : 'swatch-strip';
  if (containerClass) {
    containerClass.split(/\s+/).filter(Boolean).forEach((cls) => container.classList.add(cls));
  }
  container.style.opacity = '';

  if (isPalette && colors.length === 0) {
    container.classList.add('swatch-strip-empty');
    container.style.opacity = '0';
    const empty = document.createElement('p');
    empty.className = 'swatch-strip-empty-text';
    empty.textContent = 'No colors yet. Use "Add to palette".';
    container.appendChild(empty);
    void container.offsetWidth;
    requestAnimationFrame(() => {
      container.style.opacity = '1';
    });
    return;
  }

  const normalizedSelected = selectedHex?.toUpperCase();
  const normalizedAnimateIn = animateInHex?.toUpperCase();

  colors.forEach((rawHex) => {
    const hex = rawHex.toUpperCase();
    const rgb = hexToRgb(hex) ?? { r: 23, g: 23, b: 23 };
    const textColor = getContrastTextColor(rgb);
    const isSelected = normalizedSelected === hex;
    const shouldAnimateIn = isPalette && normalizedAnimateIn === hex;

    const item = document.createElement('div');
    item.className = `swatch-strip-item group${isSelected ? ' swatch-strip-selected' : ''}`;
    item.style.backgroundColor = hex;
    item.style.color = textColor;
    if (shouldAnimateIn) item.style.flexGrow = '0';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('aria-label', `Copy ${hex}`);
    btn.style.color = textColor;
    btn.className =
      'relative flex h-full w-full cursor-pointer items-center justify-center p-2 text-center focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-control-border';

    if (isSelected) {
      const dot = document.createElement('span');
      dot.setAttribute('aria-hidden', 'true');
      dot.className = 'swatch-strip-dot absolute top-2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full';
      dot.style.backgroundColor = dotColor ?? 'var(--color-control-border)';
      btn.appendChild(dot);
    }

    const label = document.createElement('span');
    label.className = 'swatch-strip-label pointer-events-none block whitespace-nowrap font-mono text-[11px] font-medium leading-none md:text-sm lg:text-base';
    label.textContent = hex;

    btn.appendChild(label);

    let copyTimeout: number | undefined;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(hex);
        label.textContent = 'Copied';
        item.classList.add('swatch-strip-copied');
        if (copyTimeout !== undefined) window.clearTimeout(copyTimeout);
        copyTimeout = window.setTimeout(() => {
          label.textContent = hex;
          item.classList.remove('swatch-strip-copied');
        }, 1000);
      } catch {
        // ignore clipboard errors
      }
      onSelect?.(hex);
    });

    item.appendChild(btn);

    if (isPalette && onRemove) {
      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.setAttribute('aria-label', `Remove ${hex}`);
      removeBtn.textContent = '×';
      removeBtn.className =
        'swatch-strip-remove absolute top-1 right-1 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-black/30 text-xs leading-none text-white opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-control-border';
      removeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        onRemove(hex);
      });
      item.appendChild(removeBtn);
    }

    container.appendChild(item);

    if (shouldAnimateIn) {
      void item.offsetWidth;
      requestAnimationFrame(() => {
        item.style.flexGrow = '1';
      });
    }
  });

  if (isPalette && wasEmpty && colors.length > 0) {
    const overlay = document.createElement('div');
    overlay.className = 'swatch-strip-empty swatch-strip-empty-overlay';
    const overlayText = document.createElement('p');
    overlayText.className = 'swatch-strip-empty-text';
    overlayText.textContent = 'No colors yet. Use "Add to palette".';
    overlay.appendChild(overlayText);
    container.appendChild(overlay);
    void overlay.offsetWidth;
    requestAnimationFrame(() => {
      overlay.style.opacity = '0';
      window.setTimeout(() => overlay.remove(), 220);
    });
  }
}
