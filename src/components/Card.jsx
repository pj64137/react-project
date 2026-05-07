import React from 'react'

export default function Card({ title, description, icon }) {
  return (
    <div>
        <div className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-xl transition duration-300 h-full">
        
        {/* Icon */}
        <div className="text-4xl mb-4">
            {icon}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-black mb-2">
            {title}
        </h3>

        {/* Description */}
        <p className="text-gray-600">
            {description}
        </p>

        </div>
    </div>
  )
}
