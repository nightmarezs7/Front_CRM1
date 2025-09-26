"use client"

import { useState, useRef, useEffect } from "react"
import { Search, X, User, Phone, Mail, Building } from "lucide-react"

export default function AutocompleteInput({
  placeholder = "Rechercher un contact...",
  options = [],
  onSelect,
  onClear,
  disabled = false,
  maxResults = 10,
  showIcons = true,
  allowCustomValue = false,
}) {
  const [query, setQuery] = useState("")
  const [showOptions, setShowOptions] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const [isLoading, setIsLoading] = useState(false)
  const wrapperRef = useRef(null)
  const inputRef = useRef(null)

  // Filtrage amélioré avec recherche intelligente
  const filtered = options
    .filter((item) => {
      if (!query.trim()) return false

      const searchTerm = query.toLowerCase()
      return (
        item.name?.toLowerCase().includes(searchTerm) ||
        item.phone?.includes(query) ||
        item.email?.toLowerCase().includes(searchTerm) ||
        item.company?.toLowerCase().includes(searchTerm)
      )
    })
    .slice(0, maxResults)

  // Fermer la liste si on clique en dehors
  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowOptions(false)
        setSelectedIndex(-1)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  // Navigation au clavier
  const handleKeyDown = (e) => {
    if (!showOptions) return

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault()
        setSelectedIndex((prev) => (prev < filtered.length - 1 ? prev + 1 : prev))
        break
      case "ArrowUp":
        e.preventDefault()
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1))
        break
      case "Enter":
        e.preventDefault()
        if (selectedIndex >= 0 && filtered[selectedIndex]) {
          handleSelect(filtered[selectedIndex])
        } else if (allowCustomValue && query.trim()) {
          handleSelect({ name: query.trim(), custom: true })
        }
        break
      case "Escape":
        setShowOptions(false)
        setSelectedIndex(-1)
        inputRef.current?.blur()
        break
    }
  }

  const handleSelect = (item) => {
    onSelect?.(item)
    if (item.custom) {
      setQuery(item.name)
    } else {
      setQuery(`${item.name}${item.phone ? ` (${item.phone})` : ""}`)
    }
    setShowOptions(false)
    setSelectedIndex(-1)
  }

  const handleClear = () => {
    setQuery("")
    setShowOptions(false)
    setSelectedIndex(-1)
    onClear?.()
    inputRef.current?.focus()
  }

  const handleInputChange = (e) => {
    const value = e.target.value
    setQuery(value)
    setShowOptions(value.trim().length > 0)
    setSelectedIndex(-1)

    // Simulation de loading pour recherche asynchrone
    if (value.trim().length > 2) {
      setIsLoading(true)
      setTimeout(() => setIsLoading(false), 300)
    }
  }

  const getItemIcon = (item) => {
    if (!showIcons) return null

    if (item.company) return <Building className="w-4 h-4 text-purple-500" />
    if (item.email) return <Mail className="w-4 h-4 text-blue-500" />
    if (item.phone) return <Phone className="w-4 h-4 text-green-500" />
    return <User className="w-4 h-4 text-gray-500" />
  }

  return (
    <div ref={wrapperRef} className="relative">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-gray-400" />
        </div>

        <input
          ref={inputRef}
          value={query}
          onChange={handleInputChange}
          onFocus={() => query.trim() && setShowOptions(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          className={`
            w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg
            focus:ring-2 focus:ring-blue-500 focus:border-transparent
            transition-colors duration-200
            ${disabled ? "bg-gray-50 text-gray-500 cursor-not-allowed" : "bg-white"}
            ${showOptions && filtered.length > 0 ? "rounded-b-none border-b-0" : ""}
          `}
        />

        {query && (
          <button
            onClick={handleClear}
            className="absolute inset-y-0 right-0 pr-3 flex items-center hover:text-gray-600 transition-colors"
            type="button"
          >
            <X className="h-4 w-4 text-gray-400" />
          </button>
        )}

        {isLoading && (
          <div className="absolute inset-y-0 right-8 flex items-center">
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-500 border-t-transparent"></div>
          </div>
        )}
      </div>

      {showOptions && (
        <div className="absolute bg-white border border-gray-300 border-t-0 w-full z-50 rounded-b-lg shadow-lg max-h-60 overflow-auto">
          {isLoading ? (
            <div className="px-4 py-3 text-center text-gray-500">
              <div className="flex items-center justify-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-500 border-t-transparent"></div>
                Recherche en cours...
              </div>
            </div>
          ) : filtered.length > 0 ? (
            <>
              {filtered.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => handleSelect(item)}
                  className={`
                    px-4 py-3 cursor-pointer border-b border-gray-100 last:border-b-0
                    transition-colors duration-150
                    ${selectedIndex === idx ? "bg-blue-50 border-blue-200" : "hover:bg-gray-50"}
                  `}
                >
                  <div className="flex items-center gap-3">
                    {getItemIcon(item)}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                        {item.status && (
                          <span
                            className={`
                            px-2 py-1 text-xs rounded-full
                            ${item.status === "client" ? "bg-green-100 text-green-800" : ""}
                            ${item.status === "prospect" ? "bg-blue-100 text-blue-800" : ""}
                            ${item.status === "inactive" ? "bg-gray-100 text-gray-800" : ""}
                          `}
                          >
                            {item.status}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-4 mt-1">
                        {item.phone && (
                          <p className="text-xs text-gray-500 flex items-center gap-1">
                            <Phone className="w-3 h-3" />
                            {item.phone}
                          </p>
                        )}
                        {item.email && (
                          <p className="text-xs text-gray-500 flex items-center gap-1">
                            <Mail className="w-3 h-3" />
                            {item.email}
                          </p>
                        )}
                      </div>
                      {item.company && (
                        <p className="text-xs text-purple-600 mt-1 flex items-center gap-1">
                          <Building className="w-3 h-3" />
                          {item.company}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {allowCustomValue &&
                query.trim() &&
                !filtered.some((item) => item.name.toLowerCase() === query.toLowerCase()) && (
                  <div
                    onClick={() => handleSelect({ name: query.trim(), custom: true })}
                    className="px-4 py-3 cursor-pointer border-t border-gray-200 bg-gray-50 hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Search className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">
                        Créer "<strong>{query.trim()}</strong>"
                      </span>
                    </div>
                  </div>
                )}
            </>
          ) : query.trim() ? (
            <div className="px-4 py-3 text-center text-gray-500">
              <div className="flex flex-col items-center gap-2">
                <Search className="w-8 h-8 text-gray-300" />
                <p className="text-sm">Aucun résultat trouvé</p>
                <p className="text-xs text-gray-400">Essayez avec un autre terme de recherche</p>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  )
}
