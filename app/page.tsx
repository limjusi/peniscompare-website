'use client'

import { useState, useEffect } from 'react'
import VisualComparison from '@/components/VisualComparison'
import { UserPenisSize, CountryPenisSize, AnimalPenisSize, ObjectSize, PenisAverage } from '@/types'

// Fixed array of 13 colors for up to 13 items (1 user + 12 others)
const DISPLAY_COLORS = [
  '#093FB4', // Blue (User)
  '#D97706', // Orange
  '#DC2626', // Red
  '#7C3AED', // Purple
  '#059669', // Green
  '#1F2937', // Dark Gray
  '#DB2777', // Pink
  '#34C759', // Green
  '#F59E0B', // Amber
  '#8B5CF6', // Violet
  '#4F46E5', // Indigo
  '#1E40AF', // Dark Blue
  '#B91C1C', // Dark Red
]

export default function Home() {
  const [unit, setUnit] = useState<'cm' | 'inches'>('inches')
  const [userSize, setUserSize] = useState<UserPenisSize | null>(null)
  const [inputValue, setInputValue] = useState('')
  const [selectedCountries, setSelectedCountries] = useState<string[]>([])
  const [selectedLandAnimals, setSelectedLandAnimals] = useState<string[]>([])
  const [selectedSeaAirAnimals, setSelectedSeaAirAnimals] = useState<string[]>([])
  const [selectedObjects, setSelectedObjects] = useState<string[]>([])
  const [showUser, setShowUser] = useState(false)
  const [activeTab, setActiveTab] = useState<'Penis' | 'Animals' | 'Objects' | 'Countries'>('Penis')
  const [animalCategory, setAnimalCategory] = useState<'land' | 'sea-air'>('land')
  const [searchQuery, setSearchQuery] = useState('')
  const [countryPenisSizes, setCountryPenisSizes] = useState<CountryPenisSize[]>([])
  const [animalPenisSizes, setAnimalPenisSizes] = useState<AnimalPenisSize[]>([])
  const [seaAirAnimalSizes, setSeaAirAnimalSizes] = useState<AnimalPenisSize[]>([])
  const [objectSizes, setObjectSizes] = useState<ObjectSize[]>([])
  const [globalAverage, setGlobalAverage] = useState<number | null>(null)

  // Combine selected animals for display
  const selectedAnimals = [...selectedLandAnimals, ...selectedSeaAirAnimals]

  useEffect(() => {
    fetch('/data/penis_sizes.json')
      .then(response => response.json())
      .then(data => setCountryPenisSizes(data))
      .catch(error => console.error('Error loading penis size data:', error))
    
    fetch('/data/penis_sizes_animals_land.json')
      .then(response => response.json())
      .then(data => {
        setAnimalPenisSizes(data)
      })
      .catch(error => console.error('Error loading land animal penis size data:', error))
    
    fetch('/data/penis_sizes_animals_sea_air.json')
      .then(response => response.json())
      .then(data => {
        setSeaAirAnimalSizes(data)
      })
      .catch(error => console.error('Error loading sea & air animal penis size data:', error))
    
    fetch('/data/object_size.json')
      .then(response => response.json())
      .then(data => {
        setObjectSizes(data)
      })
      .catch(error => console.error('Error loading object size data:', error))
    
    fetch('/data/penis_size_avg.json')
      .then(response => response.json())
      .then((data: PenisAverage[]) => {
        console.log('Penis average data loaded:', data)
        const globalData = data.find(item => item.region === 'Global')
        console.log('Global data found:', globalData)
        if (globalData) {
          setGlobalAverage(globalData.penis_length_cm)
          console.log('Global average set to:', globalData.penis_length_cm)
        } else {
          // Fallback to hardcoded global average if data not found
          setGlobalAverage(13.93)
          console.log('Global average set to:', 13.93)
        }
      })
      .catch(error => {
        console.error('Error loading penis average data:', error)
        // Fallback to hardcoded global average on error
        setGlobalAverage(13.93)
        console.log('Global average set to:', 13.93)
      })
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const size = parseFloat(inputValue)
    if (!isNaN(size)) {
      const sizeInCm = unit === 'inches' ? size * 2.54 : size
      setUserSize({
        length: sizeInCm,
        unit: 'cm'
      })
      setShowUser(true)
      setInputValue('')
    }
  }

  const handleCountryChange = (country: string) => {
    if (selectedCountries.includes(country)) {
      // If already selected, remove it (deselect)
      setSelectedCountries(prev => prev.filter(c => c !== country))
    } else {
      // If not selected, add it (but check limits first)
      const totalSelected = selectedCountries.length + selectedLandAnimals.length + selectedSeaAirAnimals.length + selectedObjects.length
      const maxAllowed = showUser ? 11 : 12
      
      if (totalSelected < maxAllowed) {
        setSelectedCountries(prev => [...prev, country])
      }
    }
  }

  const handleLandAnimalChange = (animal: string) => {
    if (selectedLandAnimals.includes(animal)) {
      // If already selected, remove it (deselect)
      setSelectedLandAnimals(prev => prev.filter(a => a !== animal))
    } else {
      // If not selected, add it (but check limits first)
      const totalSelected = selectedCountries.length + selectedLandAnimals.length + selectedSeaAirAnimals.length + selectedObjects.length
      const maxAllowed = showUser ? 11 : 12
      
      if (totalSelected < maxAllowed) {
        setSelectedLandAnimals(prev => [...prev, animal])
      }
    }
  }

  const handleSeaAirAnimalChange = (animal: string) => {
    if (selectedSeaAirAnimals.includes(animal)) {
      // If already selected, remove it (deselect)
      setSelectedSeaAirAnimals(prev => prev.filter(a => a !== animal))
    } else {
      // If not selected, add it (but check limits first)
      const totalSelected = selectedCountries.length + selectedLandAnimals.length + selectedSeaAirAnimals.length + selectedObjects.length
      const maxAllowed = showUser ? 11 : 12
      
      if (totalSelected < maxAllowed) {
        setSelectedSeaAirAnimals(prev => [...prev, animal])
      }
    }
  }

  const handleObjectChange = (object: string) => {
    if (selectedObjects.includes(object)) {
      // If already selected, remove it (deselect)
      setSelectedObjects(prev => prev.filter(o => o !== object))
    } else {
      // If not selected, add it (but check limits first)
      const totalSelected = selectedCountries.length + selectedLandAnimals.length + selectedSeaAirAnimals.length + selectedObjects.length
      const maxAllowed = showUser ? 11 : 12

      if (totalSelected < maxAllowed) {
        setSelectedObjects(prev => [...prev, object])
      }
    }
  }

  const clearAll = () => {
    setSelectedCountries([])
    setSelectedLandAnimals([])
    setSelectedSeaAirAnimals([])
    setSelectedObjects([])
    setUserSize(null)
    setShowUser(false)
    setInputValue('')
  }

  const filteredCountries = countryPenisSizes
    .filter(country => 
      country.country.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => a.country.localeCompare(b.country))

  const filteredLandAnimals = animalPenisSizes
    .filter(animal => 
      animal.animal.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      // Place Alpaca and Arctic Fox at the top
      const priorityAnimals = ['Alpaca', 'Arctic Fox']
      const aIndex = priorityAnimals.indexOf(a.animal)
      const bIndex = priorityAnimals.indexOf(b.animal)
      
      if (aIndex !== -1 && bIndex !== -1) {
        return aIndex - bIndex // Both are priority, sort by priority order
      }
      if (aIndex !== -1) return -1 // a is priority, comes first
      if (bIndex !== -1) return 1  // b is priority, comes first
      
      // Neither is priority, sort alphabetically
      return a.animal.localeCompare(b.animal)
    })

  const filteredSeaAirAnimals = seaAirAnimalSizes
    .filter(animal => 
      animal.animal.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => a.animal.localeCompare(b.animal))

  const filteredObjects = objectSizes
    .filter(object => 
      object.object.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => a.object.localeCompare(b.object))

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="w-full bg-gray-800 border-b border-gray-700 p-4">
        <div className="container mx-auto flex items-center gap-3">
          <span className="text-3xl">🍆</span>
          <h1 className="text-2xl font-bold text-white">peniscompare.co</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative bg-gray-900">
        {/* Desktop Layout (hidden on mobile) */}
        <div className="hidden lg:flex">
          {/* Left Sidebar */}
          <div className="w-64 bg-gray-800/60 border-r border-gray-700 min-h-[calc(100vh-4rem)]">
            {/* Horizontal Tabs */}
            <div className="flex flex-col p-4 gap-2">
              <button 
                onClick={() => setActiveTab('Penis')}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors border ${
                  activeTab === 'Penis' 
                    ? 'bg-blue-600 text-white border-transparent' 
                    : 'bg-gray-700/80 text-gray-100 border-gray-600 hover:bg-gray-600'
                }`}
              >
                🍆 Penis
              </button>
              <button 
                onClick={() => setActiveTab('Countries')}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors border ${
                  activeTab === 'Countries' 
                    ? 'bg-orange-600 text-white border-transparent' 
                    : 'bg-gray-700/80 text-gray-100 border-gray-600 hover:bg-gray-600'
                }`}
              >
                🌎 Countries
              </button>
              <button 
                onClick={() => setActiveTab('Animals')}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors border ${
                  activeTab === 'Animals' 
                    ? 'bg-red-600 text-white border-transparent' 
                    : 'bg-gray-700/80 text-gray-100 border-gray-600 hover:bg-gray-600'
                }`}
              >
                🦒 Animals
              </button>
              <button 
                onClick={() => setActiveTab('Objects')}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors border ${
                  activeTab === 'Objects' 
                    ? 'bg-purple-600 text-white border-transparent' 
                    : 'bg-gray-700/80 text-gray-100 border-gray-600 hover:bg-gray-600'
                }`}
              >
                📏 Objects
              </button>
            </div>

            {/* Content based on active tab */}
            <div className="p-4">
              {activeTab === 'Penis' && (
                <>
                  <h2 className="text-white mb-6">Enter penis details</h2>
                  {/* Unit Selection */}
                  <div className="flex mb-6">
                    <button
                      className={`flex-1 py-2 rounded-l-lg ${unit === 'cm' ? 'bg-blue-500 text-white' : 'bg-gray-700 text-white'}`}
                      onClick={() => setUnit('cm')}
                    >
                      cm
                    </button>
                    <button
                      className={`flex-1 py-2 rounded-r-lg ${unit === 'inches' ? 'bg-blue-500 text-white' : 'bg-gray-700 text-white'}`}
                      onClick={() => setUnit('inches')}
                    >
                      inches
                    </button>
                  </div>

                  {/* Input Form */}
                  <form onSubmit={handleSubmit} className="mb-6">
                    <div className="mb-4">
                      <label htmlFor="penis-size" className="block text-white text-sm mb-2">
                        Penis Length ({unit})
                      </label>
                      <input
                        id="penis-size"
                        type="number"
                        step="0.1"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        className="w-full px-3 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                        placeholder={`Enter size in ${unit}`}
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition-colors"
                    >
                      Add to Comparison
                    </button>
                  </form>

                  <div className="bg-gray-800/50 rounded-lg p-4">
                    <h3 className="text-white font-semibold mb-2">Privacy First</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      All measurements are processed locally in your browser. We don't store, track, or transmit any personal data.
                    </p>
                  </div>
                </>
              )}

              {activeTab === 'Countries' && (
                <div>
                  <h2 className="text-white mb-4 px-4 text-sm">Select a country to compare</h2>
                  {/* Search Input */}
                  <div className="relative mb-4 px-4">
                    <input
                      type="text"
                      placeholder="Search countries..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-gray-700/30 text-white pl-7 pr-3 py-2 rounded-md text-sm"
                    />
                    <div className="absolute left-6 top-2.5 text-white">
                      🔍
                    </div>
                  </div>
                  {/* Scrollable Country List */}
                  <div className="overflow-y-auto px-2 h-[280px] lg:h-[465px]">
                    {filteredCountries
                      .map(country => (
                      <button
                        key={country.country}
                        onClick={() => handleCountryChange(country.country)}
                        className={`w-full text-left px-4 py-2.5 text-sm flex justify-between items-center rounded-lg mb-1 ${
                          selectedCountries.includes(country.country) 
                            ? 'bg-blue-500 text-white' 
                            : 'bg-gray-800/80 text-white hover:bg-gray-700'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span>{country.flag_emoji}</span>
                          <span>{country.country}</span>
                        </div>
                        <span className={selectedCountries.includes(country.country) ? 'text-white' : 'text-white'}>
                          {unit === 'cm' 
                            ? `${country.length_cm.toFixed(1)} cm`
                            : `${country.length_in.toFixed(1)} in`
                          }
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'Animals' && (
                <div>
                  {/* Compact Animal Category Selection */}
                  <div className="flex gap-2 mb-4 px-4">
                    <button
                      className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${animalCategory === 'land' ? 'bg-blue-500 text-white' : 'bg-gray-700 text-white hover:bg-gray-600'}`}
                      onClick={() => {
                        setAnimalCategory('land')
                        setSearchQuery('')
                      }}
                    >
                      🐘 Land Animals
                    </button>
                    <button
                      className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${animalCategory === 'sea-air' ? 'bg-blue-500 text-white' : 'bg-gray-700 text-white hover:bg-gray-600'}`}
                      onClick={() => {
                        setAnimalCategory('sea-air')
                        setSearchQuery('')
                      }}
                    >
                      🐳 Sea & Air
                    </button>
                  </div>

                  {/* Search Input */}
                  <div className="relative mb-4 px-4">
                    <input
                      type="text"
                      placeholder="Search animals penis.."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-gray-700/30 text-white pl-7 pr-3 py-2 rounded-md text-sm"
                    />
                    <div className="absolute left-6 top-2.5 text-white">
                      🔍
                    </div>
                  </div>
                  
                  {/* Scrollable Animal List */}
                  <div className="overflow-y-auto px-2" style={{ height: '430px' }} key={animalCategory}>
                    {(animalCategory === 'land' ? filteredLandAnimals : filteredSeaAirAnimals)
                      .map(animal => (
                      <button
                        key={animal.animal}
                        onClick={animalCategory === 'land' ? () => handleLandAnimalChange(animal.animal) : () => handleSeaAirAnimalChange(animal.animal)}
                        className={`w-full text-left px-4 py-2.5 text-sm flex justify-between items-center rounded-lg mb-1 ${
                          (animalCategory === 'land' ? selectedLandAnimals : selectedSeaAirAnimals).includes(animal.animal) 
                            ? 'bg-red-500 text-white' 
                            : 'bg-gray-800/80 text-white hover:bg-gray-700'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span>{animal.emoji}</span>
                          <span>{animal.animal}</span>
                        </div>
                        <span className={(animalCategory === 'land' ? selectedLandAnimals : selectedSeaAirAnimals).includes(animal.animal) ? 'text-white' : 'text-white'}>
                          {unit === 'cm' 
                            ? `${animal.penis_length_cm.toFixed(1)} cm`
                            : `${animal.penis_length_in.toFixed(1)} in`
                          }
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'Objects' && (
                <div>
                  {/* Search Input */}
                  <div className="relative mb-4 px-4">
                    <input
                      type="text"
                      placeholder="Search objects..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-gray-700/30 text-white pl-7 pr-3 py-2 rounded-md text-sm"
                    />
                    <div className="absolute left-6 top-2.5 text-white">
                      🔍
                    </div>
                  </div>
                  
                  {/* Scrollable Object List */}
                  <div className="overflow-y-auto px-2 h-[280px] lg:h-[490px]">
                    {filteredObjects
                      .map(object => (
                      <button
                        key={object.object}
                        onClick={() => handleObjectChange(object.object)}
                        className={`w-full text-left px-4 py-2.5 text-sm flex justify-between items-center rounded-lg mb-1 ${
                          selectedObjects.includes(object.object) 
                            ? 'bg-purple-500 text-white' 
                            : 'bg-gray-800/80 text-white hover:bg-gray-700'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span>{object.emoji}</span>
                          <span>{object.object}</span>
                        </div>
                        <span className={selectedObjects.includes(object.object) ? 'text-white' : 'text-white'}>
                          {unit === 'cm' 
                            ? `${object.length_cm.toFixed(1)} cm`
                            : `${object.length_in.toFixed(1)} in`
                          }
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            {/* Selected items bar */}
            {(showUser || selectedCountries.length > 0 || selectedLandAnimals.length > 0 || selectedSeaAirAnimals.length > 0 || selectedObjects.length > 0) && (
              <div className="bg-gray-800/50 px-2 py-1 border-b border-gray-700">
                <div className="flex items-center gap-1.5 overflow-x-auto">
                  {userSize && (
                    <div 
                      className="flex items-center px-2 py-1 rounded text-sm relative"
                      style={{ 
                        backgroundColor: `${DISPLAY_COLORS[0]}20`,
                        boxShadow: `inset 0 0 0 1px ${DISPLAY_COLORS[0]}`
                      }}
                    >
                      <span className="text-white">Your Penis 🍆</span>
                      <button
                        onClick={() => {
                          setUserSize(null);
                          setShowUser(false);
                        }}
                        className="text-white/75 hover:text-white ml-1.5"
                      >
                        ×
                      </button>
                    </div>
                  )}

                  {/* Calculate available slots and distribute items */}
                  {(() => {
                    const maxSlots = 12
                    const userSlots = showUser ? 1 : 0
                    const availableSlots = maxSlots - userSlots
                    
                    // Combine all selected items with their types
                    const allSelectedItems = [
                      ...selectedCountries.map(item => ({ item, type: 'country' as const })),
                      ...selectedLandAnimals.map(item => ({ item, type: 'landAnimal' as const })),
                      ...selectedSeaAirAnimals.map(item => ({ item, type: 'seaAirAnimal' as const })),
                      ...selectedObjects.map(item => ({ item, type: 'object' as const }))
                    ]
                    
                    // Take only the first availableSlots items
                    const itemsToDisplay = allSelectedItems.slice(0, availableSlots)
                    
                    return itemsToDisplay.map((selectedItem, index) => {
                      const colorIndex = showUser ? index + 1 : index
                      
                      if (selectedItem.type === 'country') {
                        const countryData = countryPenisSizes.find(c => c.country === selectedItem.item)!
                        const countryCode = countryData.flag_emoji
                          .match(/[A-Z]{2}/)?.[0]?.toLowerCase() || ''
                        
                        return (
                          <div 
                            key={`country-${selectedItem.item}`}
                            className="flex items-center px-2 py-1 rounded text-sm relative"
                            style={{ 
                              backgroundColor: `${DISPLAY_COLORS[colorIndex]}20`,
                              boxShadow: `inset 0 0 0 1px ${DISPLAY_COLORS[colorIndex]}`
                            }}
                          >
                            <span className="text-white/75">{countryCode}</span>
                            <span className="text-white ml-1">{selectedItem.item}</span>
                            <button
                              onClick={() => {
                                setSelectedCountries(prev => prev.filter(c => c !== selectedItem.item));
                              }}
                              className="text-white/75 hover:text-white ml-1.5"
                            >
                              ×
                            </button>
                          </div>
                        )
                      } else if (selectedItem.type === 'landAnimal') {
                        const animalData = animalPenisSizes.find(a => a.animal === selectedItem.item)
                        if (!animalData) return null
                        
                        return (
                          <div 
                            key={`landAnimal-${selectedItem.item}`}
                            className="flex items-center px-2 py-1 rounded text-sm relative"
                            style={{ 
                              backgroundColor: `${DISPLAY_COLORS[colorIndex]}20`,
                              boxShadow: `inset 0 0 0 1px ${DISPLAY_COLORS[colorIndex]}`
                            }}
                          >
                            <span className="text-white/75">{animalData.emoji}</span>
                            <span className="text-white ml-1">{selectedItem.item}</span>
                            <button
                              onClick={() => {
                                setSelectedLandAnimals(prev => prev.filter(a => a !== selectedItem.item));
                              }}
                              className="text-white/75 hover:text-white ml-1.5"
                            >
                              ×
                            </button>
                          </div>
                        )
                      } else if (selectedItem.type === 'seaAirAnimal') {
                        const animalData = seaAirAnimalSizes.find(a => a.animal === selectedItem.item)
                        if (!animalData) return null
                        
                        return (
                          <div 
                            key={`seaAirAnimal-${selectedItem.item}`}
                            className="flex items-center px-2 py-1 rounded text-sm relative"
                            style={{ 
                              backgroundColor: `${DISPLAY_COLORS[colorIndex]}20`,
                              boxShadow: `inset 0 0 0 1px ${DISPLAY_COLORS[colorIndex]}`
                            }}
                          >
                            <span className="text-white/75">{animalData.emoji}</span>
                            <span className="text-white ml-1">{selectedItem.item}</span>
                            <button
                              onClick={() => {
                                setSelectedSeaAirAnimals(prev => prev.filter(a => a !== selectedItem.item));
                              }}
                              className="text-white/75 hover:text-white ml-1.5"
                            >
                              ×
                            </button>
                          </div>
                        )
                      } else if (selectedItem.type === 'object') {
                        const objectData = objectSizes.find(o => o.object === selectedItem.item)
                        if (!objectData) return null
                        
                        return (
                          <div 
                            key={`object-${selectedItem.item}`}
                            className="flex items-center px-2 py-1 rounded text-sm relative"
                            style={{ 
                              backgroundColor: `${DISPLAY_COLORS[colorIndex]}20`,
                              boxShadow: `inset 0 0 0 1px ${DISPLAY_COLORS[colorIndex]}`
                            }}
                          >
                            <span className="text-white/75">{objectData.emoji}</span>
                            <span className="text-white ml-1">{selectedItem.item}</span>
                            <button
                              onClick={() => {
                                setSelectedObjects(prev => prev.filter(o => o !== selectedItem.item));
                              }}
                              className="text-white/75 hover:text-white ml-1.5"
                            >
                              ×
                            </button>
                          </div>
                        )
                      }
                      return null
                    })
                  })()}

                  {/* Clear All Button */}
                  <button 
                    onClick={clearAll}
                    className="flex items-center px-2 py-1 rounded text-sm bg-red-600/80 text-white border border-red-500 hover:bg-red-600 transition-colors ml-2"
                  >
                    🗑️ Clear All
                  </button>
                </div>
              </div>
            )}
            {/* Chart Area - Full width without ad space */}
            <div className="flex-1 flex items-center justify-start pl-4 py-4">
              <div className="w-full">
                {/* Chart Container - Full width */}
                <div className="w-full">
                  <VisualComparison
                    userSize={userSize}
                    unit={unit}
                    selectedCountries={selectedCountries}
                    selectedLandAnimals={selectedLandAnimals}
                    selectedSeaAirAnimals={selectedSeaAirAnimals}
                    selectedObjects={selectedObjects}
                    landAnimals={animalPenisSizes}
                    seaAirAnimals={seaAirAnimalSizes}
                    objects={objectSizes}
                    globalAverage={globalAverage}
                    showUser={showUser}
                    colors={DISPLAY_COLORS}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Layout (hidden on desktop) */}
        <div className="block lg:hidden min-h-screen flex flex-col bg-gray-900">
          {/* Mobile Visualization Area - Expanded to fill available space */}
          <div className="bg-gray-800/30 border-b border-gray-700 h-[75vh] flex-shrink-0 overflow-hidden">
            <div className="h-full w-full overflow-hidden">
              <VisualComparison
                userSize={userSize}
                unit={unit}
                selectedCountries={selectedCountries}
                selectedLandAnimals={selectedLandAnimals}
                selectedSeaAirAnimals={selectedSeaAirAnimals}
                selectedObjects={selectedObjects}
                landAnimals={animalPenisSizes}
                seaAirAnimals={seaAirAnimalSizes}
                objects={objectSizes}
                globalAverage={globalAverage}
                showUser={showUser}
                colors={DISPLAY_COLORS}
              />
            </div>
          </div>

          {/* Mobile Selected Items Bar - Only show when items are selected */}
          {(showUser || selectedCountries.length > 0 || selectedLandAnimals.length > 0 || selectedSeaAirAnimals.length > 0 || selectedObjects.length > 0) && (
            <div className="bg-gray-800/50 px-2 py-1 border-b border-gray-700 flex-shrink-0">
              <div className="flex items-start gap-1 flex-wrap">
                {userSize && (
                  <div 
                    className="flex items-center px-1.5 py-0.5 rounded text-xs flex-shrink-0 mb-1"
                    style={{ 
                      backgroundColor: `${DISPLAY_COLORS[0]}20`,
                      boxShadow: `inset 0 0 0 1px ${DISPLAY_COLORS[0]}`
                    }}
                  >
                    <span className="text-white text-xs">You 🍆</span>
                    <button
                      onClick={() => {
                        setUserSize(null);
                        setShowUser(false);
                      }}
                      className="text-white/75 hover:text-white ml-1 text-xs"
                    >
                      ×
                    </button>
                  </div>
                )}

                {/* Mobile selected items display - optimized */}
                {(() => {
                  const maxSlots = 6
                  const userSlots = showUser ? 1 : 0
                  const availableSlots = maxSlots - userSlots
                  
                  const allSelectedItems = [
                    ...selectedCountries.map(item => ({ item, type: 'country' as const })),
                    ...selectedLandAnimals.map(item => ({ item, type: 'landAnimal' as const })),
                    ...selectedSeaAirAnimals.map(item => ({ item, type: 'seaAirAnimal' as const })),
                    ...selectedObjects.map(item => ({ item, type: 'object' as const }))
                  ]
                  
                  const itemsToDisplay = allSelectedItems.slice(0, availableSlots)
                  
                  return itemsToDisplay.map((selectedItem, index) => {
                    const colorIndex = showUser ? index + 1 : index
                    
                    if (selectedItem.type === 'country') {
                      const countryData = countryPenisSizes.find(c => c.country === selectedItem.item)!
                      const countryCode = countryData.country_code || selectedItem.item.substring(0, 2).toUpperCase()
                      return (
                        <div 
                          key={`mobile-country-${selectedItem.item}`}
                          className="flex items-center px-1.5 py-0.5 rounded text-xs flex-shrink-0 mb-1"
                          style={{ 
                            backgroundColor: `${DISPLAY_COLORS[colorIndex]}20`,
                            boxShadow: `inset 0 0 0 1px ${DISPLAY_COLORS[colorIndex]}`
                          }}
                        >
                          <span className="text-white text-xs">{countryCode}</span>
                          <button
                            onClick={() => setSelectedCountries(prev => prev.filter(c => c !== selectedItem.item))}
                            className="text-white/75 hover:text-white ml-1 text-xs"
                          >
                            ×
                          </button>
                        </div>
                      )
                    } else if (selectedItem.type === 'landAnimal') {
                      const animalData = animalPenisSizes.find(a => a.animal === selectedItem.item)!
                      return (
                        <div 
                          key={`mobile-land-animal-${selectedItem.item}`}
                          className="flex items-center px-1.5 py-0.5 rounded text-xs flex-shrink-0 mb-1"
                          style={{ 
                            backgroundColor: `${DISPLAY_COLORS[colorIndex]}20`,
                            boxShadow: `inset 0 0 0 1px ${DISPLAY_COLORS[colorIndex]}`
                          }}
                        >
                          <span className="text-white text-xs">{animalData.emoji}</span>
                          <button
                            onClick={() => setSelectedLandAnimals(prev => prev.filter(a => a !== selectedItem.item))}
                            className="text-white/75 hover:text-white ml-1 text-xs"
                          >
                            ×
                          </button>
                        </div>
                      )
                    } else if (selectedItem.type === 'seaAirAnimal') {
                      const animalData = seaAirAnimalSizes.find(a => a.animal === selectedItem.item)!
                      return (
                        <div 
                          key={`mobile-sea-air-animal-${selectedItem.item}`}
                          className="flex items-center px-1.5 py-0.5 rounded text-xs flex-shrink-0 mb-1"
                          style={{ 
                            backgroundColor: `${DISPLAY_COLORS[colorIndex]}20`,
                            boxShadow: `inset 0 0 0 1px ${DISPLAY_COLORS[colorIndex]}`
                          }}
                        >
                          <span className="text-white text-xs">{animalData.emoji}</span>
                          <button
                            onClick={() => setSelectedSeaAirAnimals(prev => prev.filter(a => a !== selectedItem.item))}
                            className="text-white/75 hover:text-white ml-1 text-xs"
                          >
                            ×
                          </button>
                        </div>
                      )
                    } else if (selectedItem.type === 'object') {
                      const objectData = objectSizes.find(o => o.object === selectedItem.item)!
                      return (
                        <div 
                          key={`mobile-object-${selectedItem.item}`}
                          className="flex items-center px-1.5 py-0.5 rounded text-xs flex-shrink-0 mb-1"
                          style={{ 
                            backgroundColor: `${DISPLAY_COLORS[colorIndex]}20`,
                            boxShadow: `inset 0 0 0 1px ${DISPLAY_COLORS[colorIndex]}`
                          }}
                        >
                          <span className="text-white text-xs">{objectData.emoji}</span>
                          <button
                            onClick={() => setSelectedObjects(prev => prev.filter(o => o !== selectedItem.item))}
                            className="text-white/75 hover:text-white ml-1 text-xs"
                          >
                            ×
                          </button>
                        </div>
                      )
                    }
                    return null
                  })
                })()}

                {/* Clear All Button for Mobile */}
                {(selectedCountries.length > 0 || selectedLandAnimals.length > 0 || selectedSeaAirAnimals.length > 0 || selectedObjects.length > 0 || showUser) && (
                  <button
                    onClick={clearAll}
                    className="flex items-center px-1.5 py-0.5 rounded text-xs flex-shrink-0 bg-red-600/80 hover:bg-red-600 transition-colors ml-auto mb-1"
                  >
                    <span className="text-white text-xs">🗑️ Clear</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Mobile Tabs - Fixed height */}
          <div className="bg-gray-800/60 border-b border-gray-700 px-2 py-3 flex-shrink-0">
            <div className="flex gap-1">
              <button 
                onClick={() => setActiveTab('Penis')}
                className={`flex-1 flex items-center justify-center gap-1 px-2 py-2 rounded-full text-xs transition-colors border ${
                  activeTab === 'Penis' 
                    ? 'bg-blue-600 text-white border-transparent' 
                    : 'bg-gray-700/80 text-gray-100 border-gray-600'
                }`}
              >
                <span>🍆</span>
                <span className="hidden xs:inline">Penis</span>
              </button>
              <button 
                onClick={() => setActiveTab('Countries')}
                className={`flex-1 flex items-center justify-center gap-1 px-2 py-2 rounded-full text-xs transition-colors border ${
                  activeTab === 'Countries' 
                    ? 'bg-orange-600 text-white border-transparent' 
                    : 'bg-gray-700/80 text-gray-100 border-gray-600'
                }`}
              >
                <span>🌎</span>
                <span className="hidden xs:inline">Countries</span>
              </button>
              <button 
                onClick={() => setActiveTab('Animals')}
                className={`flex-1 flex items-center justify-center gap-1 px-2 py-2 rounded-full text-xs transition-colors border ${
                  activeTab === 'Animals' 
                    ? 'bg-red-600 text-white border-transparent' 
                    : 'bg-gray-700/80 text-gray-100 border-gray-600'
                }`}
              >
                <span>🦒</span>
                <span className="hidden xs:inline">Animals</span>
              </button>
              <button 
                onClick={() => setActiveTab('Objects')}
                className={`flex-1 flex items-center justify-center gap-1 px-2 py-2 rounded-full text-xs transition-colors border ${
                  activeTab === 'Objects' 
                    ? 'bg-purple-600 text-white border-transparent' 
                    : 'bg-gray-700/80 text-gray-100 border-gray-600'
                }`}
              >
                <span>📦</span>
                <span className="hidden xs:inline">Objects</span>
              </button>
            </div>
          </div>

          {/* Mobile Content Area - Flexible height with proper constraints */}
          <div className="flex-1 overflow-hidden bg-gray-900 min-h-0">
            <div className="h-full overflow-y-auto">
              {activeTab === 'Penis' && (
                <div className="p-4 space-y-4">
                  <h2 className="text-white mb-4 text-lg">Enter your penis size</h2>
                  
                  {/* Unit Toggle */}
                  <div className="bg-gray-700 rounded-lg p-1">
                    <div className="flex">
                      <button
                        onClick={() => setUnit('cm')}
                        className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                          unit === 'cm' 
                            ? 'bg-blue-600 text-white' 
                            : 'text-gray-300 hover:text-white'
                        }`}
                      >
                        Centimeters
                      </button>
                      <button
                        onClick={() => setUnit('inches')}
                        className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                          unit === 'inches' 
                            ? 'bg-blue-600 text-white' 
                            : 'text-gray-300 hover:text-white'
                        }`}
                      >
                        Inches
                      </button>
                    </div>
                  </div>

                  {/* Input Field */}
                  <input
                    type="number"
                    placeholder={`Enter size in ${unit}`}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none text-base"
                    step="0.1"
                    min="0"
                  />

                  {/* Submit Button */}
                  <button
                    onClick={handleSubmit}
                    disabled={!inputValue || parseFloat(inputValue) <= 0}
                    className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white rounded font-medium disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
                  >
                    Add Penis Size
                  </button>

                  {/* Privacy Notice */}
                  <div className="bg-gray-800/50 rounded-lg p-4 mt-6">
                    <h3 className="text-white font-semibold mb-2">Privacy First</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      All measurements are processed locally in your browser. We don't store, track, or transmit any personal data.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'Countries' && (
                <div className="h-full flex flex-col">
                  <div className="p-4 pb-2 flex-shrink-0">
                    <h2 className="text-white mb-3 text-lg">Select countries to compare</h2>
                    {/* Mobile Search Input */}
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search countries..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-3 py-3 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none text-base"
                      />
                      <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                        🔍
                      </span>
                    </div>
                  </div>
                  
                  {/* Mobile Countries List */}
                  <div className="flex-1 overflow-y-auto px-4 pb-4 min-h-0 max-h-[280px]">
                    <div className="space-y-2">
                      {filteredCountries.map((country) => {
                        const isSelected = selectedCountries.includes(country.country)
                        const totalSelected = selectedCountries.length + selectedLandAnimals.length + selectedSeaAirAnimals.length + selectedObjects.length
                        const maxAllowed = showUser ? 5 : 6
                        const canSelect = isSelected || totalSelected < maxAllowed
                        
                        return (
                          <button
                            key={country.country}
                            onClick={() => canSelect && handleCountryChange(country.country)}
                            disabled={!canSelect}
                            className={`w-full text-left p-3 rounded-lg transition-colors ${
                              isSelected
                                ? 'bg-orange-600/20 border border-orange-500'
                                : canSelect
                                ? 'bg-gray-700/50 border border-gray-600 hover:bg-gray-600/50'
                                : 'bg-gray-800/30 border border-gray-700 opacity-50'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <span className="text-2xl">{country.flag_emoji}</span>
                                <div>
                                  <div className="text-white font-medium text-sm">{country.country}</div>
                                  <div className="text-gray-300 text-xs">
                                    {unit === 'cm' ? `${country.length_cm} cm` : `${country.length_in}"`}
                                  </div>
                                </div>
                              </div>
                              {isSelected && (
                                <span className="text-orange-400 text-lg">✓</span>
                              )}
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'Animals' && (
                <div className="flex flex-col">
                  {/* Animal Category Buttons - Horizontal Layout */}
                  <div className="flex bg-gray-800/60 rounded-lg mb-4">
                    <button
                      onClick={() => {
                        setAnimalCategory('land')
                        setSearchQuery('')
                      }}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 px-3 transition-colors hover:bg-gray-700/50 rounded-l-lg ${
                        animalCategory === 'land' ? 'bg-red-600/20 border-b-2 border-red-500' : ''
                      }`}
                    >
                      <span className="text-xl">🐘</span>
                      <span className="text-sm text-white font-medium">Land</span>
                    </button>
                    <button
                      onClick={() => {
                        setAnimalCategory('sea-air')
                        setSearchQuery('')
                      }}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 px-3 transition-colors hover:bg-gray-700/50 rounded-r-lg ${
                        animalCategory === 'sea-air' ? 'bg-red-600/20 border-b-2 border-red-500' : ''
                      }`}
                    >
                      <span className="text-xl">🐳</span>
                      <span className="text-sm text-white font-medium">Sea & Air</span>
                    </button>
                  </div>
                  
                  <div className="flex-1 flex flex-col min-w-0">
                    <div className="p-4 pb-2 flex-shrink-0">
                      <h2 className="text-white mb-3 text-lg">Select {animalCategory === 'land' ? 'land animals' : 'sea & aerial creatures'} to compare</h2>
                      {/* Mobile Search Input */}
                      <div className="relative">
                        <input
                          type="text"
                          placeholder={`Search ${animalCategory === 'land' ? 'land animals' : 'sea & aerial creatures'}...`}
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full px-3 py-3 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none text-base"
                        />
                        <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                          🔍
                        </span>
                      </div>
                    </div>
                  
                    {/* Mobile Animals List */}
                    <div className="flex-1 overflow-y-auto px-4 pb-4 min-h-0 max-h-[280px]">
                      <div className="space-y-2">
                        {(animalCategory === 'land' ? filteredLandAnimals : filteredSeaAirAnimals).map((animal) => {
                          const isSelected = animalCategory === 'land' 
                            ? selectedLandAnimals.includes(animal.animal)
                            : selectedSeaAirAnimals.includes(animal.animal)
                          const totalSelected = selectedCountries.length + selectedLandAnimals.length + selectedSeaAirAnimals.length + selectedObjects.length
                          const maxAllowed = showUser ? 5 : 6
                          const canSelect = isSelected || totalSelected < maxAllowed
                          
                          return (
                            <button
                              key={animal.animal}
                              onClick={() => canSelect && (animalCategory === 'land' ? handleLandAnimalChange(animal.animal) : handleSeaAirAnimalChange(animal.animal))}
                              disabled={!canSelect}
                              className={`w-full text-left p-3 rounded-lg transition-colors ${
                                isSelected
                                  ? 'bg-red-600/20 border border-red-500'
                                  : canSelect
                                  ? 'bg-gray-700/50 border border-gray-600 hover:bg-gray-600/50'
                                  : 'bg-gray-800/30 border border-gray-700 opacity-50'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <span className="text-2xl">{animal.emoji}</span>
                                  <div>
                                    <div className="text-white font-medium text-sm">{animal.animal}</div>
                                    <div className="text-gray-300 text-xs">
                                      {unit === 'cm' ? `${animal.penis_length_cm} cm` : `${animal.penis_length_in}"`}
                                    </div>
                                  </div>
                                </div>
                                {isSelected && (
                                  <span className="text-red-400 text-lg">✓</span>
                                )}
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'Objects' && (
                <div className="h-full flex flex-col">
                  <div className="p-4 pb-2 flex-shrink-0">
                    <h2 className="text-white mb-3 text-lg">Select objects to compare</h2>
                    {/* Mobile Search Input */}
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search objects..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-3 py-3 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none text-base"
                      />
                      <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                        🔍
                      </span>
                    </div>
                  
                    {/* Mobile Objects List */}
                    <div className="flex-1 overflow-y-auto px-4 pb-4 min-h-0 max-h-[280px]">
                      <div className="space-y-2">
                        {filteredObjects.map((object) => {
                          const isSelected = selectedObjects.includes(object.object)
                          const totalSelected = selectedCountries.length + selectedLandAnimals.length + selectedSeaAirAnimals.length + selectedObjects.length
                          const maxAllowed = showUser ? 5 : 6
                          const canSelect = isSelected || totalSelected < maxAllowed
                        
                          return (
                            <button
                              key={object.object}
                              onClick={() => canSelect && handleObjectChange(object.object)}
                              disabled={!canSelect}
                              className={`w-full text-left p-3 rounded-lg transition-colors ${
                                isSelected
                                  ? 'bg-purple-600/20 border border-purple-500'
                                  : canSelect
                                  ? 'bg-gray-700/50 border border-gray-600 hover:bg-gray-600/50'
                                  : 'bg-gray-800/30 border border-gray-700 opacity-50'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <span className="text-2xl">{object.emoji}</span>
                                  <div>
                                    <div className="text-white font-medium text-sm">{object.object}</div>
                                    <div className="text-gray-300 text-xs">
                                      {unit === 'cm' ? `${object.length_cm} cm` : `${object.length_in}"`}
                                    </div>
                                  </div>
                                </div>
                                {isSelected && (
                                  <span className="text-purple-400 text-lg">✓</span>
                                )}
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* How to Use Guide Section - SEO Optimized */}
      <section id="how-to-use" className="bg-gray-800 border-t border-gray-700">
        <div className="container mx-auto px-4 py-12">
          <div className="mb-12">
            <h2 className="text-white text-2xl font-bold mb-6 text-center">How to Use Penis Size Comparison Tool?</h2>
            <div className="bg-gray-700/30 rounded-lg p-6 mb-8">
              <p className="text-gray-300 text-sm leading-relaxed">
                We purposely created this free online penis size comparison tool to be uncomplicated and user-friendly, because you don't need any added stress when comparing intimate measurements! Let's take things step by step on how to efficiently use our penis size comparison tool. Stick around to get the scoop on the multiple scenarios and reasons you can utilize this tool!
              </p>
            </div>

            {/* Step-by-step Guide */}
            <div className="space-y-8">
              {/* Step 1 */}
              <div className="bg-gray-800/50 rounded-lg p-6">
                <h3 className="text-white text-lg font-semibold mb-4">Step 1: Gathering your Measurements & Reference Points</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  You can jump in and compare measurements just for curiosity, but if you're looking to get an accurate comparison scenario it would be best to know your exact measurements ahead of time. If you aren't sure of an exact measurement, you can always do a quick search or use your best estimate! Our tool accepts both centimeters and inches for your convenience.
                </p>
                <div className="bg-blue-900/20 rounded-lg p-4 mt-4">
                  <h4 className="text-blue-300 font-medium text-sm mb-2">💡 Pro Tip for Accurate Measurements:</h4>
                  <ul className="text-blue-200 text-xs space-y-1">
                    <li>• Measure when fully erect for consistency with our research data</li>
                    <li>• Use a ruler or measuring tape along the top side</li>
                    <li>• Measure from the base to the tip for length</li>
                    <li>• Our global average reference point is 13.9 cm (5.5 inches)</li>
                  </ul>
                </div>
              </div>

              {/* Step 2 */}
              <div className="bg-gray-800/50 rounded-lg p-6">
                <h3 className="text-white text-lg font-semibold mb-4">Step 2: Entering your Data</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  Time to input your measurements! As you'll soon see, the Penis Size Comparison website is very neat, organized, and simplistic. It's designed this way to make this a comfortable and enjoyable experience.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div className="bg-gray-700/50 rounded-lg p-4">
                    <h4 className="text-white font-medium mb-2">🍆 Personal Measurement Panel</h4>
                    <ul className="text-gray-300 text-xs space-y-1">
                      <li>• Select your preferred unit (cm or inches)</li>
                      <li>• Enter your length measurement</li>
                      <li>• Click "Add to Comparison" to include your data</li>
                      <li>• Your data stays private - processed locally only</li>
                    </ul>
                  </div>
                  <div className="bg-gray-700/50 rounded-lg p-4">
                    <h4 className="text-white font-medium mb-2">🌍 Comparison Categories</h4>
                    <ul className="text-gray-300 text-xs space-y-1">
                      <li>• Countries: Compare with 100+ country averages</li>
                      <li>• Animals: Reference against various animal species</li>
                      <li>• Objects: Everyday items for size perspective</li>
                      <li>• Mix and match up to 12 total comparisons (6 for phones)</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="bg-gray-800/50 rounded-lg p-6">
                <h3 className="text-white text-lg font-semibold mb-4">Step 3: Selecting Comparison References</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  Now comes the fun part! You can select from multiple categories to create meaningful comparisons. Our tool allows you to compare your measurements against scientific data from countries worldwide, various animal species, and everyday objects for perspective.
                </p>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Scientific Research Data */}
                  <div>
                    <h4 className="text-white font-medium mb-3 flex items-center text-sm">
                      📊 Scientific Research Data
                    </h4>
                    <div className="space-y-3">
                      <div className="bg-gray-800/50 rounded-lg p-3">
                        <h5 className="text-blue-300 font-medium text-xs mb-1">Global Average Penis Size</h5>
                        <p className="text-gray-300 text-xs mb-2">
                          Meta-analysis of 55,761 men from 1942-2021 studies worldwide
                        </p>
                        <div className="space-y-1 text-xs">
                          <a 
                            href="https://bjui-journals.onlinelibrary.wiley.com/doi/10.1111/bju.13010" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:text-blue-300 block"
                          >
                            &bull; Veale et al. (2015) - BJU International
                          </a>
                          <a 
                            href="https://onlinelibrary.wiley.com/doi/abs/10.1111/jsm.12244" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:text-blue-300 block"
                          >
                            &bull; Herbenick et al. (2014) - Journal of Sexual Medicine
                          </a>
                        </div>
                      </div>

                      <div className="bg-gray-800/50 rounded-lg p-3">
                        <h5 className="text-orange-300 font-medium text-xs mb-1">Country-Specific Data</h5>
                        <p className="text-gray-300 text-xs mb-2">
                          Compiled from multiple international studies and research databases
                        </p>
                        <div className="space-y-1 text-xs">
                          <a 
                            href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4558040/" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:text-blue-300 block"
                          >
                            &bull; NCBI - International Penis Size Studies
                          </a>
                          <span className="text-gray-400 block">&bull; Regional medical research databases</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Reference Data Sources */}
                  <div>
                    <h4 className="text-white font-medium mb-3 flex items-center text-sm">
                      📚 Reference Data Sources
                    </h4>
                    <div className="space-y-3">
                      <div className="bg-gray-800/50 rounded-lg p-3">
                        <h5 className="text-red-300 font-medium text-xs mb-1">Animal Anatomy Data</h5>
                        <p className="text-gray-300 text-xs mb-2">
                          Veterinary literature and zoological research studies
                        </p>
                        <div className="space-y-1 text-xs">
                          <a 
                            href="https://www.ncbi.nlm.nih.gov/books/NBK9939/" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:text-blue-300 block"
                          >
                            &bull; NCBI - Veterinary Anatomy References
                          </a>
                          <a 
                            href="https://academic.oup.com/beheco" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:text-blue-300 block"
                          >
                            &bull; Behavioral Ecology Journal
                          </a>
                        </div>
                      </div>

                      <div className="bg-gray-800/50 rounded-lg p-3">
                        <h5 className="text-purple-300 font-medium text-xs mb-1">Object Measurements</h5>
                        <p className="text-gray-300 text-xs mb-2">
                          Official manufacturer specifications and standardized measurements
                        </p>
                        <div className="space-y-1 text-xs">
                          <a 
                            href="https://en.wikipedia.org/wiki/List_of_common_objects_by_size" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:text-blue-300 block"
                          >
                            &bull; Wikipedia - Common Object Sizes
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 4 */}
              <div className="bg-gray-800/50 rounded-lg p-6">
                <h3 className="text-white text-lg font-semibold mb-4">Step 4: Viewing Your Comparison Results</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  Once you've added your measurements and selected comparison references, our interactive chart will display a visual comparison. The global average line (13.9 cm / 5.5 inches) provides a reference point to understand how measurements compare worldwide.
                </p>
                <div className="bg-green-900/20 rounded-lg p-4 mt-4">
                  <h4 className="text-green-300 font-medium text-sm mb-2">📊 Understanding Your Results:</h4>
                  <ul className="text-green-200 text-xs space-y-1">
                    <li>• Visual bar chart shows relative size comparisons</li>
                    <li>• Global average line provides scientific reference point</li>
                    <li>• Different colors represent different categories</li>
                    <li>• Measurements shown in both metric and imperial units</li>
                    <li>• Use "Clear All" button to start fresh comparisons</li>
                  </ul>
                </div>
              </div>

              {/* Step 5 */}
              <div className="bg-gray-800/50 rounded-lg p-6">
                <h3 className="text-white text-lg font-semibold mb-4">Step 5: Privacy and Data Security</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  Your privacy is our top priority. All measurements are processed locally in your browser. We don't store, track, or transmit any personal data.
                </p>
                <div className="bg-gray-700/50 rounded-lg p-4 mt-4">
                  <h4 className="text-gray-300 font-medium text-sm mb-2">🔒 Privacy Features:</h4>
                  <ul className="text-gray-400 text-xs space-y-1">
                    <li>• Local browser processing only</li>
                    <li>• No data storage or tracking</li>
                    <li>• No account registration required</li>
                    <li>• Anonymous usage - no personal information collected</li>
                    <li>• Clear data anytime with browser refresh</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center mt-8 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-lg p-6">
              <h3 className="text-white text-lg font-semibold mb-2">Ready to Start Comparing?</h3>
              <p className="text-gray-300 text-sm mb-4">
                Use our free, private, and scientifically-based penis size comparison tool to understand how measurements compare globally.
              </p>
              <div className="flex flex-wrap justify-center gap-2 text-xs">
                <span className="bg-blue-600/20 text-blue-300 px-3 py-1 rounded-full">Free to Use</span>
                <span className="bg-green-600/20 text-green-300 px-3 py-1 rounded-full">100% Private</span>
                <span className="bg-purple-600/20 text-purple-300 px-3 py-1 rounded-full">Scientific Data</span>
                <span className="bg-orange-600/20 text-orange-300 px-3 py-1 rounded-full">Global Statistics</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEO-Optimized Footer */}
      <footer className="bg-gray-900 border-t border-gray-700">
        <div className="container mx-auto px-4 py-8">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* About Section */}
            <div>
              <h3 className="text-white font-semibold mb-4">About Penis Size Comparison</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Our free penis size comparison tool provides accurate data based on scientific research and medical studies. 
                Compare your measurements with global averages, country-specific data, and reference objects.
              </p>
              <div className="bg-gray-700/50 rounded-lg p-3">
                <p className="text-yellow-400 text-sm font-medium">
                  🌍 Global Average: 13.9 cm (5.5 inches)
                </p>
                <p className="text-gray-400 text-xs mt-1">
                  Based on international research studies
                </p>
              </div>
            </div>

            {/* Data Sources & References */}
            <div className="md:col-span-2">
              <h3 className="text-white font-semibold mb-4">Data Sources & References</h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Scientific Research Data */}
                <div>
                  <h4 className="text-white font-medium mb-3 flex items-center text-sm">
                    📊 Scientific Research Data
                  </h4>
                  <div className="space-y-3">
                    <div className="bg-gray-800/50 rounded-lg p-3">
                      <h5 className="text-blue-300 font-medium text-xs mb-1">Global Average Penis Size</h5>
                      <p className="text-gray-300 text-xs mb-2">
                        Meta-analysis of 55,761 men from 1942-2021 studies worldwide
                      </p>
                      <div className="space-y-1 text-xs">
                        <a 
                          href="https://bjui-journals.onlinelibrary.wiley.com/doi/10.1111/bju.13010" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 block"
                        >
                          &bull; Veale et al. (2015) - BJU International
                        </a>
                        <a 
                          href="https://onlinelibrary.wiley.com/doi/abs/10.1111/jsm.12244" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 block"
                        >
                          &bull; Herbenick et al. (2014) - Journal of Sexual Medicine
                        </a>
                      </div>
                    </div>

                    <div className="bg-gray-800/50 rounded-lg p-3">
                      <h5 className="text-orange-300 font-medium text-xs mb-1">Country-Specific Data</h5>
                      <p className="text-gray-300 text-xs mb-2">
                        Compiled from multiple international studies and research databases
                      </p>
                      <div className="space-y-1 text-xs">
                        <a 
                          href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4558040/" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 block"
                        >
                          &bull; NCBI - International Penis Size Studies
                        </a>
                        <span className="text-gray-400 block">&bull; Regional medical research databases</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Reference Data Sources */}
                <div>
                  <h4 className="text-white font-medium mb-3 flex items-center text-sm">
                    📚 Reference Data Sources
                  </h4>
                  <div className="space-y-3">
                    <div className="bg-gray-800/50 rounded-lg p-3">
                      <h5 className="text-red-300 font-medium text-xs mb-1">Animal Anatomy Data</h5>
                      <p className="text-gray-300 text-xs mb-2">
                        Veterinary literature and zoological research studies
                      </p>
                      <div className="space-y-1 text-xs">
                        <a 
                          href="https://www.ncbi.nlm.nih.gov/books/NBK9939/" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 block"
                        >
                          &bull; NCBI - Veterinary Anatomy References
                        </a>
                        <a 
                          href="https://academic.oup.com/beheco" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 block"
                        >
                          &bull; Behavioral Ecology Journal
                        </a>
                      </div>
                    </div>

                    <div className="bg-gray-800/50 rounded-lg p-3">
                      <h5 className="text-purple-300 font-medium text-xs mb-1">Object Measurements</h5>
                      <p className="text-gray-300 text-xs mb-2">
                        Official manufacturer specifications and standardized measurements
                      </p>
                      <div className="space-y-1 text-xs">
                        <a 
                          href="https://en.wikipedia.org/wiki/List_of_common_objects_by_size" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 block"
                        >
                          &bull; Wikipedia - Common Object Sizes
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Section for SEO */}
          <div className="border-t border-gray-700 pt-8 mb-8">
            <h3 className="text-white font-semibold mb-6 text-center">Frequently Asked Questions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-700/30 rounded-lg p-4">
                <h4 className="text-white font-medium mb-2">What is considered average penis size?</h4>
                <p className="text-gray-300 text-sm">
                  The global average penis size is 13.9 cm (5.5 inches) in length when erect, based on comprehensive scientific studies from around the world.
                </p>
              </div>
              <div className="bg-gray-700/30 rounded-lg p-4">
                <h4 className="text-white font-medium mb-2">How accurate is this penis size data?</h4>
                <p className="text-gray-300 text-sm">
                  Our data comes from peer-reviewed scientific research and medical studies. We compile information from multiple reputable sources for accuracy.
                </p>
              </div>
              <div className="bg-gray-700/30 rounded-lg p-4">
                <h4 className="text-white font-medium mb-2">Which countries have the largest average penis size?</h4>
                <p className="text-gray-300 text-sm">
                  Based on research data, countries in Africa and South America tend to have higher averages, while East Asian countries typically have lower averages.
                </p>
              </div>
              <div className="bg-gray-700/30 rounded-lg p-4">
                <h4 className="text-white font-medium mb-2">Is my measurement data stored or tracked?</h4>
                <p className="text-gray-300 text-sm">
                  No, absolutely not. All measurements are processed locally in your browser. We don't store, track, or transmit any personal data.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-gray-700 pt-6 text-center">
          </div>
        </div>
      </footer>

      {/* Final Footer with Disclaimer */}
      <footer className="bg-gray-900/50 border-t border-gray-700 py-6">
        <div className="max-w-6xl mx-auto px-4">
          {/* Disclaimer */}
          <div className="text-center mb-4">
            <p className="text-gray-500 text-xs leading-relaxed">
              <strong>Disclaimer:</strong> This tool is for educational and informational purposes only. 
              Data represents averages from scientific studies and may not reflect individual variations. 
              Animal data includes estimates based on available research. Always consult healthcare professionals for medical advice.
            </p>
          </div>

          {/* Last Updated */}
          <div className="text-center">
            <p className="text-gray-600 text-xs">
              Data sources last updated: January 2024 &bull; 
              <a 
                href="mailto:research@peniscomparison.com" 
                className="text-blue-400 hover:text-blue-300 ml-1"
              >
                Report data issues
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Copyright Footer - Moved to Bottom */}
      <footer className="bg-gray-900/80 border-t border-gray-600 py-4">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-gray-400 text-sm mb-2">
            &copy; 2024 Penis Size Comparison Tool. Educational and research purposes only.
          </p>
          <p className="text-gray-500 text-xs">
            Data sourced from scientific research &bull; Privacy-focused design &bull; No personal data collection
          </p>
        </div>
      </footer>
    </div>
  )
}
