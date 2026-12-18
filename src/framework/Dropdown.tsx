import * as Select from '@radix-ui/react-select'
import { Check, ChevronDown, ChevronUp } from 'lucide-react'
import './dropdown.css'

export function Dropdown({
  id,
  label,
  value,
  options,
  onChange,
  className = '',
}: {
  id?: string
  label: string
  value: string
  options: { value: string; label: string; disabled?: boolean }[]
  onChange: (v: string) => void
  className?: string
}) {
  return (
    <Select.Root value={value} onValueChange={onChange}>
      <Select.Trigger className={'dropdown ' + className} id={id} aria-label={label}>
        <Select.Value />
        <Select.Icon className="dropdown-toggle">
          <ChevronDown size={16} />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          className="menu"
          position="popper"
          sideOffset={4}
          collisionPadding={10}
          align="start"
        >
          <Select.ScrollUpButton>
            <ChevronUp size={16} />
          </Select.ScrollUpButton>
          <Select.Viewport>
            {options.map((item) => (
              <Select.Item
                className="menu-row"
                key={item.value}
                value={item.value}
                disabled={item.disabled}
              >
                <Select.ItemText>{item.label}</Select.ItemText>
                <Select.ItemIndicator>
                  <Check size={16} />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
          <Select.ScrollDownButton>
            <ChevronDown size={16} />
          </Select.ScrollDownButton>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  )
}
