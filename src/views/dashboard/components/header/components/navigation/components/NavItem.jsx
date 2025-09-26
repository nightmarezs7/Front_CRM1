"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, ChevronUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

function NavItem({ label, icon: Icon, active = false, dropdownItems = [], onClick, mobile = false }) {
  const navigate = useNavigate();
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [openSubmenus, setOpenSubmenus] = useState({});

  const hasDropdown = dropdownItems.length > 0;

  // Navigation handlers
  const handleItemClick = (item) => {
    if (item.label === "Produits") navigate("/produits");
    else if (item.label === "Contact") navigate("/contacts");
    else if (item.label === "Compte") navigate("/profile");
    else if (item.label === "Stock") navigate("/stock");
    else if (item.label === "Entreprise") navigate("/entreprises");
    else if (item.label === "Commandes") navigate("/commandes");
    else if (item.label === "Factures") navigate("/factures");
    else if (item.label === "Aide") navigate("/aide");
    else if (item.label === "Tableau de bord") navigate("/tableboard");
    else if (item.label === "Messagerie") navigate("/messagerie");
    else if (item.label === "Français") i18n.changeLanguage("fr");
    else if (item.label === "Anglais") i18n.changeLanguage("en");
    else if (item.label === "Espagnol") i18n.changeLanguage("es");
  };

  const toggleSubmenu = (index) => {
    setOpenSubmenus((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  // -------------------
  // Version Mobile
  // -------------------
  if (mobile) {
    return (
      <div className="w-full">
        <button
          onClick={() => {
            if (hasDropdown) {
              setIsOpen(!isOpen);
            } else {
              onClick?.();
            }
          }}
          className={`w-full flex items-center justify-between px-4 py-3 text-left rounded-lg transition-colors ${
            active ? "bg-blue-50 text-blue-600 border border-blue-200" : "text-gray-700 hover:bg-gray-50"
          }`}
        >
          <div className="flex items-center space-x-3">
            {Icon && <Icon className="w-5 h-5" />}
            <span className="font-medium">{label}</span>
          </div>
          {hasDropdown && (isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />)}
        </button>

        {hasDropdown && isOpen && (
          <div className="mt-2 ml-4 space-y-1">
            {dropdownItems.map((item, idx) => (
              <div key={idx}>
                <button
                  onClick={() => {
                    if (item.dropdownItems) {
                      toggleSubmenu(idx);
                    } else {
                      handleItemClick(item);
                    }
                  }}
                  className="w-full flex items-center justify-between px-4 py-2 text-left text-sm text-gray-600 hover:bg-gray-50 rounded-md transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    {item.icon && <item.icon className="w-4 h-4" />}
                    <div>
                      <div className="flex items-center space-x-2">
                        {item.flag && <span>{item.flag}</span>}
                        <span>{item.label}</span>
                      </div>
                      {item.description && <div className="text-xs text-gray-500 mt-1">{item.description}</div>}
                    </div>
                  </div>
                  {item.dropdownItems &&
                    (openSubmenus[idx] ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                </button>

                {item.dropdownItems && openSubmenus[idx] && (
                  <div className="mt-1 ml-4 space-y-1">
                    {item.dropdownItems.map((subItem, subIdx) => (
                      <button
                        key={subIdx}
                        onClick={() => handleItemClick(subItem)}
                        className="w-full flex items-center space-x-3 px-4 py-2 text-left text-sm text-gray-600 hover:bg-gray-50 rounded-md transition-colors"
                      >
                        {subItem.icon && <subItem.icon className="w-4 h-4" />}
                        <div className="flex items-center space-x-2">
                          {subItem.flag && <span>{subItem.flag}</span>}
                          <span>{subItem.label}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // -------------------
  // Version Desktop
  // -------------------
  // -------------------
// Version Desktop (clic pour ouvrir / fermer)
// -------------------
if (!hasDropdown) {
  return (
    <div className="px-1">
      <button
        onClick={onClick}
        className={`flex items-center space-x-2 px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
          active
            ? "bg-blue-50 text-blue-600 border border-blue-200 shadow-sm"
            : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
        }`}
      >
        {Icon && <Icon className="w-4 h-4" />}
        <span>{label}</span>
      </button>
    </div>
  );
}

return (
  <div className="relative px-1">
    <button
      onClick={() => setIsOpen((prev) => !prev)} // clic pour ouvrir/fermer
      className={`flex items-center space-x-2 px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
        active
          ? "bg-blue-50 text-blue-600 border border-blue-200 shadow-sm"
          : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
      }`}
    >
      {Icon && <Icon className="w-4 h-4" />}
      <span>{label}</span>
      <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
    </button>

    {/* Menu déroulant */}
    {isOpen && (
      <div className="absolute top-full left-0 mt-1 w-72 bg-white border border-gray-200 shadow-xl rounded-xl z-50">
        <div className="p-2">
          {dropdownItems.map((item, idx) => (
            <div key={idx} className="relative">
              <button
                onClick={() => {
                  if (item.dropdownItems) {
                    setOpenSubmenus((prev) => ({ ...prev, [idx]: !prev[idx] }));
                  } else {
                    handleItemClick(item);
                  }
                }}
                className="w-full flex items-center justify-between px-3 py-3 text-left rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  {item.icon && <item.icon className="w-4 h-4 text-gray-500" />}
                  <div>
                    <div className="flex items-center space-x-2">
                      {item.flag && <span className="text-sm">{item.flag}</span>}
                      <span className="text-sm font-medium text-gray-900">{item.label}</span>
                    </div>
                    {item.description && <div className="text-xs text-gray-500 mt-1">{item.description}</div>}
                  </div>
                </div>
                {item.dropdownItems && <ChevronRight className="w-4 h-4 text-gray-400" />}
              </button>

              {/* Sous-menu (clic pour ouvrir/fermer) */}
              {item.dropdownItems && openSubmenus[idx] && (
                <div className="absolute top-0 left-full ml-2 w-64 bg-white border border-gray-200 shadow-xl rounded-xl z-50">
                  <div className="p-2">
                    {item.dropdownItems.map((subItem, subIdx) => (
                      <button
                        key={subIdx}
                        onClick={() => handleItemClick(subItem)}
                        className="w-full flex items-center space-x-3 px-3 py-2.5 text-left rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        {subItem.icon && <subItem.icon className="w-4 h-4 text-gray-500" />}
                        <div className="flex items-center space-x-2">
                          {subItem.flag && <span className="text-sm">{subItem.flag}</span>}
                          <span className="text-sm font-medium text-gray-900">{subItem.label}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    )}
  </div>
);
}

export default NavItem;