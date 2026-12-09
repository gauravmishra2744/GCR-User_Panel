import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Check, ChevronDown, SlidersHorizontal } from 'lucide-react'

const options = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Highest rated' },
]

export function SortMenu({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const [open, setOpen] = useState(false)
  const container = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const choices = useRef<(HTMLButtonElement | null)[]>([])
  const selectedIndex = Math.max(0, options.findIndex((option) => option.value === value))

  useEffect(() => {
    if (!open) return
    choices.current[selectedIndex]?.focus()
    const dismiss = (event: PointerEvent) => { if (!container.current?.contains(event.target as Node)) setOpen(false) }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [open, selectedIndex])

  const close = () => { setOpen(false); trigger.current?.focus() }
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && open) { event.preventDefault(); close(); return }
    if (!open) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); setOpen(true) }
      return
    }
    if (event.key === 'Tab') { trigger.current?.focus(); setOpen(false); return }
    const current = choices.current.findIndex((choice) => choice === document.activeElement)
    let next = current
    if (event.key === 'ArrowDown') next = (current + 1) % options.length
    else if (event.key === 'ArrowUp') next = (current - 1 + options.length) % options.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = options.length - 1
    else return
    event.preventDefault()
    choices.current[next]?.focus()
  }

  return <div ref={container} className={`sort-menu ${open ? 'is-open' : ''}`} onKeyDown={onKeyDown}>
    <button ref={trigger} type="button" className="sort-trigger" aria-label={`Sort products: ${options[selectedIndex].label}`} aria-haspopup="listbox" aria-expanded={open} aria-controls="sort-options" onClick={() => setOpen((current) => !current)}>
      <SlidersHorizontal size={16} aria-hidden="true"/><span className="sort-label">Sort by</span><span className="sort-current">{options[selectedIndex].label}</span><ChevronDown className="sort-caret" size={15} aria-hidden="true"/>
    </button>
    {open && <div id="sort-options" className="sort-dropdown" role="listbox" aria-label="Sort products">{options.map((option, index) => <button key={option.value} ref={(element) => { choices.current[index] = element }} type="button" role="option" aria-selected={value === option.value} className={`sort-option ${value === option.value ? 'selected' : ''}`} onClick={() => { onChange(option.value); close() }}><span>{option.label}</span>{value === option.value && <Check size={15} aria-hidden="true"/>}</button>)}</div>}
  </div>
}
