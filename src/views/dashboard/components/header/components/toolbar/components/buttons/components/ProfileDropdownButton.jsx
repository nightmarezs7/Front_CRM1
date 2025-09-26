"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { ChevronDown, QrCodeIcon, LogOutIcon, User } from "lucide-react"
import DefaultAvatar from "../../buttons/assets/default.webp" // Assurez-vous que le chemin est correct
import PlaceHolder from "../assets/placeholder.png"

const ProfileDropdownButton = ({ imageSrc, username }) => {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm"
      >
        <img src={imageSrc || PlaceHolder} alt="User Avatar" className="w-7 h-7 rounded-full object-cover" />
        <span className="hidden sm:block text-gray-700">{username}</span>
        <ChevronDown className="w-4 h-4 text-gray-500" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-[280px] rounded-lg bg-white shadow-lg border z-10 p-4 space-y-4 text-sm">
          {/* User Info */}
          <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
           <img
          src={imageSrc || PlaceHolder}
          alt="User Avatar"
          className="w-7 h-7 rounded-full object-cover"
        />
            <div className="flex flex-col">
              <div className="font-semibold text-gray-900">{username}</div>
              <div className="text-xs text-gray-500">zakariasahoui@gmail.com</div>
            </div>
          </div>

          {/* QR Code Section */}
          <div className="border rounded-lg p-4 text-center bg-gray-50">
            <div className="text-sm font-medium text-gray-700 mb-2">Connexion mobile</div>
            <div className="flex justify-center mb-3">
              <QrCodeIcon className="w-12 h-12 text-gray-400" />
            </div>
            <button className="text-sm text-blue-600 font-medium hover:text-blue-700 transition-colors">
              Afficher le code QR
            </button>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2">
            <button
              onClick={() => {
                navigate("/profile")
                setOpen(false)
              }}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white rounded-lg px-4 py-2.5 text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              <User className="w-4 h-4" />
              Mon Profil
            </button>

            <button
              onClick={() => {
                navigate("/")
                setOpen(false)
              }}
              className="w-full flex items-center justify-center gap-2 border border-red-200 text-red-600 rounded-lg px-4 py-2.5 text-sm font-medium hover:bg-red-50 transition-colors"
            >
              <LogOutIcon className="w-4 h-4" />
              Déconnexion
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProfileDropdownButton
