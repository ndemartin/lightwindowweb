'use client'

import { useState, useEffect } from 'react'

const presetColors = [
  { 
    name: "Cool White", 
    value: "#E0FFFF",
    description: "Crisp, icy white light that mimics daylight. Great for high-energy video calls but can be harsh in darker environments."
  },
  { 
    name: "Neutral White", 
    value: "#FFFFFF",
    description: "Pure, bright white for maximum illumination. Best when you need a clean, evenly lit appearance."
  },
  { 
    name: "Warm White", 
    value: "#FFF5E1",
    description: "Soft, warm glow that reduces harsh shadows. Ideal for a more natural, relaxed look."
  },
  { 
    name: "Soft Red", 
    value: "#FFB3B3",
    description: "Adds warmth to skin tones, making your face appear healthier and less washed out. Good for evening calls or low-light conditions."
  },
  { 
    name: "Orange/Amber", 
    value: "#FFCC99",
    description: "A cozy, golden hue that adds warmth without being too red. Helps balance skin tones in dim lighting."
  },
  { 
    name: "Soft Blue", 
    value: "#ADD8E6",
    description: "Cool and calming, can reduce facial shine and create a modern, stylish look. Works well as a subtle background light."
  },
  { 
    name: "Lavender Purple", 
    value: "#D8BFD8",
    description: "Soft, aesthetic lighting that adds a creative and relaxed ambiance. Great for evening or casual settings."
  },
  { 
    name: "Slate Gray", 
    value: "#708090",
    description: "A muted, neutral gray tone that provides a soft, balanced lighting effect, reducing glare and reflections."
  }
]

export default function Home() {
  const [color, setColor] = useState(presetColors[1].value)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [tooltipText, setTooltipText] = useState("");

  useEffect(() => {
    document.title = "Light Window";
  }, []);

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      document.documentElement.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  return (
    <main 
      className="w-screen h-screen flex items-center justify-center"
      style={{ 
        backgroundColor: color,
        transition: 'background-color 0.5s ease'
      }}
    >
      <div className="fixed right-4 top-4 space-y-2">
        <div className="bg-white/50 p-3 rounded-2xl shadow-lg space-y-3 backdrop-blur-md w-[150px]">
          {/* Tooltip Positioned to the Left, only shown on hover */}
          {tooltipText && (
            <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-black/90 text-white text-sm p-2 rounded-lg shadow-lg z-[999] w-[200px] pointer-events-none text-center hidden md:block">
              <p>{tooltipText}</p>
            </div>
          )}
          
          {/* Color buttons */}
          <div 
            className="grid grid-cols-2 gap-2"
            onMouseLeave={() => setTooltipText("")}
          >
            {presetColors.map((preset) => (
              <button
                key={preset.name}
                onMouseEnter={() => setTooltipText(preset.description)}
                className="group relative w-full h-10 rounded-full border border-gray-400 transition-all hover:scale-105 hover:shadow-md flex items-center justify-center"
                style={{ backgroundColor: preset.value }}
                onClick={() => setColor(preset.value)}
              >
                <span className="sr-only">{preset.name}</span>
              </button>
            ))}
          </div>

          {/* Custom color picker with rounded rainbow gradient border */}
          <div className="relative">
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="block w-full h-10 rounded-full cursor-pointer border-4"
              style={{
                borderImage: 'linear-gradient(90deg, red, orange, yellow, green, blue, indigo, violet) 1',
                borderImageSlice: 1,
                borderRadius: '50px'
              }}
            />
            <div 
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                background: 'linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(0,0,0,0.2) 100%)',
                mixBlendMode: 'overlay'
              }}
            />
          </div>
          
          {/* Fullscreen toggle */}
          <button
            onClick={toggleFullscreen}
            className="w-full h-10 bg-black/10 backdrop-blur-sm text-black/70 px-3 py-1.5 rounded-full hover:bg-black/20 transition-colors text-sm font-medium border border-gray-400"
          >
            {isFullscreen ? 'Window' : 'Full'}
          </button>
        </div>
      </div>
    </main>
  )
}
