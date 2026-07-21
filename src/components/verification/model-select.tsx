/**
 * [INPUT]: 依赖 React 受控状态、lucide-react 的检索与指纹图标，以及上层提供的模型选项
 * [OUTPUT]: 对外提供 ModelSelect 可搜索、自绘制、键盘可操作的模型选择器
 * [POS]: verification 的模型输入原语，替代平台原生下拉并保持表单值由编排器单向控制
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */

import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, ChevronDown, Fingerprint, Search } from 'lucide-react'
import type { CatalogModel } from '../../data/model-catalog'

type ModelSelectProps = {
  options: CatalogModel[]
  value: string
  onChange: (value: string) => void
}

export function ModelSelect({ options, value, onChange }: ModelSelectProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)

  const filteredOptions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    if (!normalizedQuery) return options
    return options.filter((model) =>
      model.id.toLowerCase().includes(normalizedQuery),
    )
  }, [options, query])

  useEffect(() => {
    if (!open) return
    searchRef.current?.focus()
    const closeOnOutsidePress = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOnOutsidePress)
    return () =>
      document.removeEventListener('pointerdown', closeOnOutsidePress)
  }, [open])

  useEffect(() => setActiveIndex(0), [query])

  function selectModel(model: CatalogModel) {
    onChange(model.id)
    setQuery('')
    setOpen(false)
  }

  function handleMenuKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'Escape') {
      setOpen(false)
      return
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const direction = event.key === 'ArrowDown' ? 1 : -1
      setActiveIndex((index) => {
        const count = filteredOptions.length
        return count ? (index + direction + count) % count : 0
      })
    }
    if (event.key === 'Enter' && filteredOptions[activeIndex]) {
      event.preventDefault()
      selectModel(filteredOptions[activeIndex])
    }
  }

  return (
    <div className="model-select" ref={rootRef}>
      <button
        type="button"
        className="model-select-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="reference-model-list"
        onClick={() => setOpen((current) => !current)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown') {
            event.preventDefault()
            setOpen(true)
          }
        }}
      >
        <Fingerprint size={17} strokeWidth={1.6} aria-hidden="true" />
        <span className={value ? '' : 'is-placeholder'}>
          {value || 'Select a reference model'}
        </span>
        <ChevronDown
          size={17}
          className={open ? 'is-open' : ''}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="model-menu" onKeyDown={handleMenuKeyDown}>
          <label className="model-search">
            <Search size={15} aria-hidden="true" />
            <input
              ref={searchRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search provider or model"
              aria-label="Search reference models"
              autoComplete="off"
            />
            <kbd>ESC</kbd>
          </label>
          <div className="model-menu-meta">
            <span>CURRENT + REFERENCE CATALOG</span>
            <span>{filteredOptions.length} MODELS</span>
          </div>
          <div
            id="reference-model-list"
            className="model-options"
            role="listbox"
          >
            {filteredOptions.map((model, index) => {
              const [provider, ...modelNameParts] = model.id.split('/')
              return (
                <button
                  type="button"
                  role="option"
                  aria-selected={model.id === value}
                  className={index === activeIndex ? 'is-active' : ''}
                  key={model.id}
                  onPointerMove={() => setActiveIndex(index)}
                  onClick={() => selectModel(model)}
                >
                  <span className="model-provider">{provider}</span>
                  <span>{modelNameParts.join('/')}</span>
                  <span
                    className={`model-status ${model.hasFingerprint ? '' : 'is-unreferenced'}`}
                  >
                    {model.id === value ? (
                      <Check size={15} aria-hidden="true" />
                    ) : model.isCurrent ? (
                      model.hasFingerprint ? (
                        'CURRENT'
                      ) : (
                        'NO DATA'
                      )
                    ) : null}
                  </span>
                </button>
              )
            })}
            {!filteredOptions.length && (
              <p className="model-empty">
                No reference model matches “{query}”.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
