"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";  // Assurez-vous que ce module est bien importé
import NavItem from "./components/NavItem";
import { BarChart3, Package, Users, ShoppingCart, Settings, MoreHorizontal, Menu, X } from "lucide-react";

function Navigation() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { i18n } = useTranslation();  // Ajout de cette ligne pour récupérer i18n

  const navItems = [
    {
      label: "Transactions",
      icon: BarChart3,
      active: true,
      onClick: () => navigate("/dashboard"),
    },
    {
      label: "Inventaire",
      icon: Package,
      dropdownItems: [
        {
          label: "Produits",
          icon: Package,
          description: "Gérer vos produits et services",
          onClick: () => navigate("/produits"),
        },
        {
          label: "Stock",
          icon: BarChart3,
          description: "Suivre les niveaux de stock",
          onClick: () => navigate("/stock"),
        },
      ],
    },
    {
      label: "Clients",
      icon: Users,
      dropdownItems: [
        {
          label: "Contact",
          icon: Users,
          description: "Gérer vos contacts clients",
          onClick: () => navigate("/contacts"),
        },
        {
          label: "Entreprise", // Ajout de l'élément "Entreprise"
          icon: BarChart3,
          description: "Gérer les entreprises clientes",
          onClick: () => navigate("/entreprises"), // Navigation vers la page entreprise
        },
      ],
    },
    {
      label: "Vente",
      icon: ShoppingCart,
      dropdownItems: [
        {
          label: "Commandes",
          icon: ShoppingCart,
          description: "Gérer les commandes clients",
          onClick: () => navigate("/commandes"),
        },
        {
          label: "Factures",
          icon: BarChart3,
          description: "Créer et gérer les factures",
          onClick: () => navigate("/factures"),
        },
      ],
    },
    {
      label: "Paramètres",
      icon: Settings,
      dropdownItems: [
        {
          label: "Compte",
          icon: Users,
          description: "Gérer votre profil utilisateur",
          onClick: () => navigate("/profile"),
        },
        {
          label: "Langue",
          icon: Settings,
          description: "Changer la langue de l'interface",
          dropdownItems: [
            { label: "Français", flag: "🇫🇷", onClick: () => changeLanguage("fr") },
            { label: "Anglais", flag: "🇺🇸", onClick: () => changeLanguage("en") },
            { label: "Espagnol", flag: "🇪🇸", onClick: () => changeLanguage("es") },
          ],
        },
      ],
    },
    {
      label: "Plus",
      icon: MoreHorizontal,
      dropdownItems: [
        {
          label: "Aide",
          icon: Settings,
          description: "Centre d'aide et documentation",
          onClick: () => navigate("/aide"),
        },
        {
          label: "Raccourcis",
          icon: BarChart3,
          description: "Accès rapide aux fonctionnalités",
          dropdownItems: [
            { label: "Tableau de bord", icon: BarChart3, onClick: () => navigate("/tableboard") },
            { label: "Messagerie", icon: Users, onClick: () => navigate("/messagerie") },
          ],
        },
      ],
    },
  ];

  // Fonction pour changer la langue
  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden lg:flex items-center bg-white border border-gray-200 rounded-xl shadow-sm px-2 py-1">
        {navItems.map((item, idx) => (
          <NavItem
            key={idx}
            label={item.label}
            icon={item.icon}
            active={item.active}
            onClick={item.onClick}
            dropdownItems={item.dropdownItems || []}
          />
        ))}
      </nav>

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex items-center justify-center w-10 h-10 bg-white border border-gray-200 rounded-lg shadow-sm"
        >
          {mobileMenuOpen ? <X className="w-5 h-5 text-gray-600" /> : <Menu className="w-5 h-5 text-gray-600" />}
        </button>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="fixed inset-0 bg-black bg-opacity-25" onClick={() => setMobileMenuOpen(false)} />
            <div className="fixed top-0 right-0 w-80 h-full bg-white shadow-xl">
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Navigation</h2>
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-gray-400 hover:text-gray-600">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4 space-y-2">
                {navItems.map((item, idx) => (
                  <NavItem
                    key={idx}
                    label={item.label}
                    icon={item.icon}
                    active={item.active}
                    onClick={() => {
                      item.onClick?.();
                      setMobileMenuOpen(false);
                    }}
                    dropdownItems={item.dropdownItems || []}
                    mobile={true}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Navigation;
