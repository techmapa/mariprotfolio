import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface SelectGroup {
  label?: string;
  options: string[];
}

interface SelectProps {
  id: string;
  value: string;
  placeholder: string;
  groups: SelectGroup[];
  onChange: (value: string) => void;
  onBlur?: () => void;
  invalid?: boolean;
  describedBy?: string;
}

/**
 * Themed dropdown (replaces the browser's default <select>).
 * Keyboard: ↑/↓ move, Home/End, Enter or Space picks, Esc closes, typing a letter jumps to it.
 */
export function Select({ id, value, placeholder, groups, onChange, onBlur, invalid, describedBy }: SelectProps) {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<(HTMLLIElement | null)[]>([]);

  const options = useMemo(() => groups.flatMap((group) => group.options), [groups]);
  const selectedIndex = options.indexOf(value);

  const openList = (index = selectedIndex >= 0 ? selectedIndex : 0) => {
    setActive(index);
    setOpen(true);
  };

  const choose = (index: number) => {
    onChange(options[index]);
    setOpen(false);
  };

  // Close when clicking anywhere else.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  // Keep the highlighted option visible while moving with the keyboard.
  useEffect(() => {
    if (open) optionRefs.current[active]?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1;
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
        event.preventDefault();
        openList();
      }
      return;
    }
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActive((i) => Math.min(last, i + 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActive((i) => Math.max(0, i - 1));
        break;
      case 'Home':
        event.preventDefault();
        setActive(0);
        break;
      case 'End':
        event.preventDefault();
        setActive(last);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        choose(active);
        break;
      case 'Escape':
        event.preventDefault();
        setOpen(false);
        break;
      case 'Tab':
        setOpen(false);
        break;
      default:
        if (event.key.length === 1) {
          const letter = event.key.toLowerCase();
          const start = (active + 1) % options.length;
          const order = [...options.slice(start), ...options.slice(0, start)];
          const match = order.find((o) => o.toLowerCase().startsWith(letter));
          if (match) setActive(options.indexOf(match));
        }
    }
  };

  let flatIndex = -1;

  return (
    <div ref={rootRef} className={`select ${open ? 'is-open' : ''}`}>
      <button
        id={id}
        type="button"
        role="combobox"
        className="select-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        data-placeholder={value ? undefined : ''}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        onBlur={() => {
          if (!open) onBlur?.();
        }}
      >
        <span>{value || placeholder}</span>
        <ChevronDown aria-hidden="true" />
      </button>

      {open && (
        <ul
          id={listId}
          role="listbox"
          className="select-list"
          data-lenis-prevent=""
          aria-labelledby={id}
          onMouseDown={(event) => event.preventDefault()}
        >
          {groups.map((group, g) => (
            <li key={group.label ?? g} role="presentation">
              {group.label && <div className="select-group">{group.label}</div>}
              <ul role="group" aria-label={group.label}>
                {group.options.map((option) => {
                  flatIndex += 1;
                  const index = flatIndex;
                  const selected = option === value;
                  return (
                    <li
                      key={option}
                      id={`${listId}-${index}`}
                      ref={(el) => {
                        optionRefs.current[index] = el;
                      }}
                      role="option"
                      aria-selected={selected}
                      data-active={index === active ? '' : undefined}
                      className="select-opt"
                      onMouseEnter={() => setActive(index)}
                      onClick={() => choose(index)}
                    >
                      <span>{option}</span>
                      {selected && <Check aria-hidden="true" />}
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
