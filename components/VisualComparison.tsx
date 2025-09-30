'use client'

import { useState, useEffect } from 'react'
import { UserPenisSize, CountryPenisSize, AnimalPenisSize, ObjectSize } from '@/types'
import countryPenisSizes from '@/public/data/penis_sizes.json'
import landAnimals from '@/public/data/penis_sizes_animals_land.json'
import seaAirAnimals from '@/public/data/penis_sizes_animals_sea_air.json'
import EggplantCanvas from './EggplantCanvas'

interface VisualComparisonProps {
  userSize: UserPenisSize | null;
  unit: 'cm' | 'inches';
  selectedCountries: string[];
  selectedLandAnimals: string[];
  selectedSeaAirAnimals: string[];
  selectedObjects: string[];
  landAnimals: AnimalPenisSize[];
  seaAirAnimals: AnimalPenisSize[];
  objects: ObjectSize[];
  globalAverage: number | null;
  showUser: boolean;
  colors: string[];
}

const convertToInches = (cm: number) => (cm * 0.393701).toFixed(1)
const convertToFeetInches = (cm: number) => {
  const totalInches = cm * 0.393701
  const feet = Math.floor(totalInches / 12)
  const inches = (totalInches % 12).toFixed(1)
  return `${feet}' ${inches}"`
}

// Function to abbreviate long names (3+ words)
const abbreviateName = (name: string): string => {
  const words = name.split(' ');
  
  // If 3 or more words, abbreviate first words and keep last word full
  if (words.length >= 3) {
    const abbreviatedWords = words.slice(0, -1).map(word => word.charAt(0).toUpperCase() + '.');
    const lastWord = words[words.length - 1];
    return [...abbreviatedWords, lastWord].join(' ');
  }
  
  // Return original name if less than 3 words
  return name;
};

// Component to render stacked animal emojis
const StackedAnimalEmojis = ({ emoji, height, width }: { emoji: string, height: number, width: number }) => {
  const emojiSize = 30; // Size of each emoji in pixels
  const emojiCount = Math.max(1, Math.ceil(height / emojiSize)); // How many emojis to stack (including partial)
  
  return (
    <div 
      className="flex flex-col-reverse items-center justify-start"
      style={{ 
        height: `${height}px`,
        width: `${width}px`,
        overflow: 'hidden'
      }}
    >
      {Array.from({ length: emojiCount }, (_, index) => (
        <div
          key={index}
          className="flex items-center justify-center"
          style={{
            fontSize: `${emojiSize}px`,
            lineHeight: '1',
            height: `${emojiSize}px`,
            width: '100%'
          }}
        >
          {emoji}
        </div>
      ))}
    </div>
  );
};

export default function VisualComparison({ userSize, unit, selectedCountries, selectedLandAnimals, selectedSeaAirAnimals, selectedObjects, landAnimals, seaAirAnimals, objects, globalAverage, showUser, colors }: VisualComparisonProps) {
  const [shownCountries, setShownCountries] = useState<Set<string>>(new Set())
  const [shownLandAnimals, setShownLandAnimals] = useState<Set<string>>(new Set())
  const [shownSeaAirAnimals, setShownSeaAirAnimals] = useState<Set<string>>(new Set())
  const [shownObjects, setShownObjects] = useState<Set<string>>(new Set())
  const [isMobile, setIsMobile] = useState(false)

  // Debug logging
  console.log('VisualComparison received globalAverage:', globalAverage)

  // Check if mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024) // lg breakpoint
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Show countries whenever they change
  useEffect(() => {
    setShownCountries(new Set(selectedCountries))
  }, [selectedCountries])

  // Show land animals whenever they change
  useEffect(() => {
    setShownLandAnimals(new Set(selectedLandAnimals))
  }, [selectedLandAnimals])

  // Show sea-air animals whenever they change
  useEffect(() => {
    setShownSeaAirAnimals(new Set(selectedSeaAirAnimals))
  }, [selectedSeaAirAnimals])

  // Show objects whenever they change
  useEffect(() => {
    setShownObjects(new Set(selectedObjects))
  }, [selectedObjects])

  // Get country data first
  const countryData = selectedCountries
    .map(country => {
      const data = countryPenisSizes.find(c => c.country === country)
      return data ? {
        name: country,
        length: data.length_cm,
        flag: data.flag_emoji,
        type: 'country' as const
      } : null
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)

  // Get land animal data
  const landAnimalData = selectedLandAnimals
    .map(animal => {
      const data = landAnimals.find(a => a.animal === animal)
      return data ? {
        name: animal,
        length: data.penis_length_cm,
        flag: data.emoji,
        type: 'land-animal' as const
      } : null
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)

  // Get sea-air animal data
  const seaAirAnimalData = selectedSeaAirAnimals
    .map(animal => {
      const data = seaAirAnimals.find(a => a.animal === animal)
      return data ? {
        name: animal,
        length: data.penis_length_cm,
        flag: data.emoji,
        type: 'sea-air-animal' as const
      } : null
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)

  // Get object data
  const objectData = selectedObjects
    .map(object => {
      const data = objects.find(o => o.object === object)
      return data ? {
        name: object,
        length: data.length_cm,
        flag: data.emoji,
        type: 'object' as const
      } : null
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)

  // Combine all data
  const allData = [...countryData, ...landAnimalData, ...seaAirAnimalData, ...objectData]

  // Dynamic chart dimensions - responsive to viewport
  const getResponsiveHeight = () => {
    if (!isMobile) {
      // Desktop: Reduced base height to save space, increased label space
      const baseHeight = 600; // Reduced from 750 to 600
      const labelHeight = 80; // Increased from 60 to 80 for better title visibility
      return baseHeight + labelHeight;
    }
    
    // Mobile: Use fixed percentage of viewport height to prevent size changes
    const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 800;
    const fixedMobileHeight = Math.floor(viewportHeight * 0.75); // Reduced from 0.85 to 0.75 to ensure full chart fits
    
    // Ensure reasonable bounds but maintain consistency
    return Math.max(400, Math.min(fixedMobileHeight, 600)); // Reduced max from 700 to 600 to fit properly
  };
  
  const fixedChartHeightPx = getResponsiveHeight();
  const fixedChartWidthPx = isMobile ? 
    (typeof window !== 'undefined' ? Math.min(400, window.innerWidth - 20) : 380) : // Mobile: constrained but responsive to very small screens
    (typeof window !== 'undefined' ? Math.max(1200, window.innerWidth - 400) : 1200); // Desktop: use available width minus sidebar and ad space
  
  // Responsive spacing variables
  const spacing = isMobile ? 40 : 80 // Better mobile spacing
  const gap = isMobile ? 12 : 20 // Improved mobile gap
  const basePixelsPerMm = isMobile ? 1.5 : 3 // Better mobile scale

  // Calculate dynamic scale based on the largest item
  const avgValue = globalAverage || 13.93; // Use fallback if null
  const allSizes = [
    ...(showUser && userSize ? [userSize.length] : []),
    ...allData.map(item => item.length),
    avgValue // Always include global average in scale
  ]
  
  const maxDataSize = allSizes.length > 0 ? Math.max(...allSizes) : 25
  const minScale = Math.max(25, avgValue * 1.2) // Reduced padding from 1.5 to 1.2
  const dynamicMaxScale = Math.max(minScale, Math.ceil(maxDataSize * 1.15)) // Increased padding from 1.05 to 1.15 to ensure titles fit
  
  // Calculate pixels per cm based on fixed chart height and dynamic scale
  const pixelsPerCm = fixedChartHeightPx / dynamicMaxScale
  const pixelsPerMm = pixelsPerCm / 10

  // Convert length to pixels for display
  const getLengthInPixels = (lengthInCm: number) => lengthInCm * pixelsPerCm

  // Generate measurements for the ruler based on dynamic scale
  const measurements = Array.from({ length: Math.floor(dynamicMaxScale) + 1 }, (_, i) => ({
    cm: i,
    inches: convertToInches(i),
    isCentimeter: true,
    position: (i / dynamicMaxScale) * fixedChartHeightPx // Position from bottom
  }))

  // User size (no adjustment needed)
  const adjustedUserSize = userSize

  // Log the render state
  console.log('VisualComparison render:', {
    allData,
    adjustedUserSize,
    maxDataSize,
    dynamicMaxScale,
    pixelsPerCm,
    totalItems: (adjustedUserSize ? 1 : 0) + allData.length
  })

  // Responsive spacing and layout calculations - like heightcomparison.com
  const totalItems = (showUser && userSize ? 1 : 0) + allData.length;
  
  // Calculate actual chart area width (excluding measurement sidebar)
  const sidebarWidth = isMobile ? 80 : 96; // w-20 = 80px, w-24 = 96px
  const availableWidth = fixedChartWidthPx - sidebarWidth - 20; // Use fixed chart width minus sidebar and padding
  
  // Much more aggressive sizing like heightcomparison.com
  const maxItemWidth = isMobile ? 50 : 80; // Maximum width when few items
  const minItemWidth = isMobile ? 2 : 3; // Minimum width for extreme compression
  const gapRatio = isMobile ? 
    (totalItems > 15 ? 0.02 : totalItems > 10 ? 0.03 : totalItems > 6 ? 0.05 : 0.08) : // Very aggressive mobile gaps
    (totalItems > 25 ? 0.01 : totalItems > 20 ? 0.02 : totalItems > 15 ? 0.03 : totalItems > 10 ? 0.05 : 0.08); // Very aggressive desktop gaps
  
  // Calculate optimal item width that fits all items within FIXED available space
  const optimalItemWidth = totalItems > 0 ? 
    Math.max(minItemWidth, Math.min(maxItemWidth, Math.floor(availableWidth / (totalItems * (1 + gapRatio))))) :
    maxItemWidth;
  
  // Use calculated item width for both spacing and gaps
  const dynamicSpacing = optimalItemWidth;
  const dynamicGap = Math.max(1, Math.floor(dynamicSpacing * gapRatio)); // Minimum 1px gap for extreme compression

  // Adaptive font sizing based on item width and total items
  const getAdaptiveFontSize = () => {
    if (isMobile) {
      if (totalItems > 8 || dynamicSpacing < 15) return 'text-xs';
      if (totalItems > 5 || dynamicSpacing < 20) return 'text-xs';
      if (totalItems > 3 || dynamicSpacing < 25) return 'text-xs';
      return 'text-xs'; // Always use text-xs on mobile to prevent overlap
    } else {
      if (totalItems > 20 || dynamicSpacing < 5) return 'text-xs';
      if (totalItems > 15 || dynamicSpacing < 8) return 'text-xs';
      if (totalItems > 10 || dynamicSpacing < 12) return 'text-xs';
      if (totalItems > 6 || dynamicSpacing < 20) return 'text-sm';
      return 'text-sm';
    }
  };
  
  const getMeasurementFontSize = () => {
    if (isMobile) {
      return 'text-xs'; // Always use smallest font on mobile
    } else {
      if (totalItems > 20 || dynamicSpacing < 5) return 'text-xs';
      if (totalItems > 15 || dynamicSpacing < 8) return 'text-xs';
      if (totalItems > 10 || dynamicSpacing < 12) return 'text-xs';
      return 'text-xs';
    }
  };
  
  // Get even smaller font for extreme compression
  const getUltraCompactFontSize = () => {
    if (totalItems > 25 || dynamicSpacing < 3) {
      return isMobile ? 'text-xs' : 'text-xs';
    }
    return getAdaptiveFontSize();
  };

  const containerWidth = (dynamicSpacing + dynamicGap) * totalItems - dynamicGap;
  const maxContainerWidth = availableWidth;
  // Use full chart width - start from left edge instead of centering
  const startX = 0; // Start from left edge to utilize full chart width

  // Get position for an item based on its index
  const getItemPosition = (index: number) => ({
    left: `${startX + (index * (dynamicSpacing + dynamicGap))}px`,
    transition: 'all 0.5s ease-in-out'
  });

  // Colors for each position
  const color = colors[0];

  return (
    <div className={`relative w-full bg-white rounded-lg overflow-hidden ${isMobile ? 'pb-4' : 'p-4'}`}>
      {/* Measurement scale - responsive with enhanced markings */}
      <div className={`absolute left-0 top-0 ${isMobile ? 'w-20' : 'w-24'} bg-gray-50 border-r border-gray-200`} style={{ height: `${fixedChartHeightPx}px` }}>
        {/* Major markings - adaptive spacing for mobile readability */}
        {(() => {
          // Calculate optimal spacing for desktop to prevent overlap with very large scales
          const desktopInterval = !isMobile ? 
            (dynamicMaxScale > 200 ? 50 : dynamicMaxScale > 100 ? 25 : dynamicMaxScale > 50 ? 20 : dynamicMaxScale > 30 ? 10 : 5) :
            (dynamicMaxScale > 100 ? 20 : dynamicMaxScale > 50 ? 15 : dynamicMaxScale > 30 ? 10 : 5);
          
          return Array.from({ length: Math.floor(dynamicMaxScale / desktopInterval) + 1 }, (_, i) => i * desktopInterval)
            .filter(cm => cm <= dynamicMaxScale)
            .map(cm => (
              <div
                key={`major-${cm}`}
                className={`absolute right-0 text-right ${isMobile ? 'text-xs' : 'text-sm'} ${cm === 0 ? 'text-red-600' : 'text-gray-700'} pr-2 font-medium`}
                style={{ 
                  bottom: `${(cm / dynamicMaxScale) * fixedChartHeightPx}px`,
                  transform: 'translateY(50%)'
                }}
              >
                {/* Mobile: Always use compact single line format */}
                {isMobile ? (
                  <span className="text-xs leading-none" style={cm === 0 ? { fontSize: '11px' } : undefined}>
                    {cm}cm ({convertToInches(cm)}")
                  </span>
                ) : (
                  <>
                    <span>{cm} cm</span>
                    <span className={`${cm === 0 ? 'text-red-500' : 'text-gray-500'} text-xs`}>({convertToInches(cm)}")</span>
                  </>
                )}
              </div>
            ))
        })()}
        
        {/* Minor markings - only show on desktop when scale is reasonable */}
        {!isMobile && dynamicMaxScale <= 30 && Array.from({ length: Math.floor(dynamicMaxScale) + 1 }, (_, i) => i)
          .filter(cm => cm <= dynamicMaxScale && cm % 5 !== 0) // Skip major markings
          .map(cm => (
            <div
              key={`minor-${cm}`}
              className="absolute right-0 text-right text-xs text-gray-500 pr-2"
              style={{ 
                bottom: `${(cm / dynamicMaxScale) * fixedChartHeightPx}px`,
                transform: 'translateY(50%)'
              }}
            >
              <div className="flex items-center justify-end gap-1.5 text-xs">
                <span>{cm} cm</span>
                <span className="text-gray-400">({convertToInches(cm)}")</span>
              </div>
            </div>
          ))}
        
        {/* Scale tick marks */}
        {Array.from({ length: Math.floor(dynamicMaxScale) + 1 }, (_, i) => i)
          .filter(cm => cm <= dynamicMaxScale && cm !== 0) // Remove 0cm tick mark
          .map(cm => (
            <div
              key={`tick-${cm}`}
              className={`absolute right-0 ${cm % (dynamicMaxScale > 30 ? 10 : 5) === 0 
                ? 'w-4 bg-gray-600' 
                : 'w-2 bg-gray-400'
              }`}
              style={{ 
                bottom: `${(cm / dynamicMaxScale) * fixedChartHeightPx}px`,
                height: '1px',
                zIndex: 1,
                opacity: cm % (dynamicMaxScale > 30 ? 10 : 5) === 0 ? 1 : 0.6
              }}
            />
          ))}
      </div>

      {/* Main comparison area - responsive height */}
      <div className={`relative ${isMobile ? 'ml-20' : 'ml-24'}`} style={{ height: `${fixedChartHeightPx}px` }}>
        {/* Global average line - responsive with reduced opacity when objects present */}
        {(() => {
          const avgValue = globalAverage || 13.93; // Use fallback if null
          const hasDisplayItems = (showUser && userSize) || allData.length > 0;
          const opacity = hasDisplayItems ? 0.4 : 1; // Reduce opacity when items are displayed
          
          console.log('Rendering global average line at:', avgValue, 'cm');
          return (
            <>
              <div 
                className={`absolute w-full border-dashed border-yellow-400 shadow-lg ${isMobile ? 'border-b-1' : 'border-b-2'}`}
                style={{ 
                  bottom: `${(avgValue / dynamicMaxScale) * fixedChartHeightPx}px`,
                  height: isMobile ? '1px' : '2px',
                  zIndex: 5, // Lower z-index so objects appear over it
                  opacity: opacity,
                  boxShadow: isMobile ? '0 0 4px rgba(251, 191, 36, 0.4)' : '0 0 8px rgba(251, 191, 36, 0.6)'
                }}
              />
              {!isMobile && (
                <div 
                  className="absolute text-yellow-400 font-bold text-sm bg-gray-900/90 px-3 py-1.5 rounded-lg border border-yellow-400/30"
                  style={{ 
                    bottom: `${(avgValue / dynamicMaxScale) * fixedChartHeightPx + 8}px`,
                    right: '15px',
                    zIndex: 5, // Lower z-index so objects appear over it
                    opacity: opacity
                  }}
                >
                  🌍 Global Avg: {avgValue.toFixed(1)} cm ({convertToInches(avgValue)}")
                </div>
              )}
              {/* Left side indicator - simplified on mobile */}
              <div 
                className={`absolute text-yellow-400 font-bold bg-yellow-400/20 rounded-r-lg border-r-2 border-yellow-400 ${isMobile ? 'text-xs px-1 py-0.5' : 'text-xs px-2 py-1'}`}
                style={{ 
                  bottom: `${(avgValue / dynamicMaxScale) * fixedChartHeightPx - (isMobile ? 6 : 10)}px`,
                  left: '0px',
                  zIndex: 5, // Lower z-index so objects appear over it
                  opacity: opacity
                }}
              >
                {isMobile ? 'AVG' : 'AVG'}
              </div>
            </>
          );
        })()}

        {/* Enhanced grid lines - adaptive density */}
        {Array.from({ length: Math.floor(dynamicMaxScale / (dynamicMaxScale > 50 ? 10 : dynamicMaxScale > 30 ? 5 : 1)) + 1 }, (_, i) => i * (dynamicMaxScale > 50 ? 10 : dynamicMaxScale > 30 ? 5 : 1))
          .filter(cm => cm <= dynamicMaxScale && cm !== 0) // Remove 0cm line since we have red line
          .map(cm => (
            <div
              key={`line-${cm}`}
              className={`absolute w-full border-b ${
                cm % (dynamicMaxScale > 30 ? 10 : 5) === 0 
                  ? 'border-gray-300' 
                  : 'border-gray-200'
              }`}
              style={{ 
                bottom: `${(cm / dynamicMaxScale) * fixedChartHeightPx}px`,
                height: '1px',
                zIndex: 1,
                opacity: cm % (dynamicMaxScale > 30 ? 10 : 5) === 0 ? 1 : 0.6
              }}
            />
          ))}

        {/* Red line for 0cm only */}
        <div
          className="absolute w-full border-b border-red-500 border-b-2"
          style={{ 
            bottom: `${((0 / dynamicMaxScale) * fixedChartHeightPx) + (isMobile ? 10 : 12)}px`,
            height: '1px',
            zIndex: 3
          }}
        />
        
        {/* User's measurement */}
        {showUser && adjustedUserSize && (
          <div 
            className="absolute transition-all duration-500"
            style={{ 
              position: 'absolute',
              bottom: `${((0 / dynamicMaxScale) * fixedChartHeightPx) + (isMobile ? 10 : 12)}px`,
              width: `${dynamicSpacing}px`,
              height: `${getLengthInPixels(adjustedUserSize.length)}px`,
              zIndex: 10,
              ...getItemPosition(0)
            }}
          >
            {/* Size label positioned above user's container */}
            <div 
              className="absolute left-0 text-center" 
              style={{ 
                width: `${dynamicSpacing}px`,
                // Position just above user's container
                bottom: `${getLengthInPixels(adjustedUserSize.length) + 5}px`
              }}
            >
              <div className={`${getAdaptiveFontSize()} font-bold`} style={{ color: color }}>
                Your Penis
              </div>
              <div className={`${getMeasurementFontSize()} leading-tight`} style={{ color: color }}>
                {adjustedUserSize.length.toFixed(2)} cm ({convertToInches(adjustedUserSize.length)}")
              </div>
            </div>
            
            <div style={{ 
              position: 'absolute',
              inset: 0,
              overflow: 'hidden'
            }}>
              <StackedAnimalEmojis 
                emoji="🍆"
                height={getLengthInPixels(adjustedUserSize.length)}
                width={dynamicSpacing}
              />
            </div>
          </div>
        )}

        {/* Country and Animal comparisons - responsive */}
        {(() => {
          // Calculate label skip to prevent overcrowding when chart expands
          const totalItems = allData.length;
          const labelSkip = isMobile ? 
            (totalItems > 8 ? 3 : totalItems > 5 ? 2 : 1) :
            (totalItems > 18 ? 3 : totalItems > 12 ? 2 : 1);
          
          return allData.map((data, index) => {
            const color = colors[index + 1];
            if (data.type === 'country' && !shownCountries.has(data.name)) return null;
            if (data.type === 'land-animal' && !shownLandAnimals.has(data.name)) return null;
            if (data.type === 'sea-air-animal' && !shownSeaAirAnimals.has(data.name)) return null;
            if (data.type === 'object' && !shownObjects.has(data.name)) return null;
            
            // Skip labels if too crowded to prevent overlap
            const shouldShowLabel = index % labelSkip === 0;
            
            return (
              <div 
                key={data.name}
                className="absolute transition-all duration-500"
                style={{ 
                  position: 'absolute',
                  bottom: `${((0 / dynamicMaxScale) * fixedChartHeightPx) + (isMobile ? 10 : 12)}px`,
                  width: `${dynamicSpacing}px`,
                  height: `${getLengthInPixels(data.length)}px`,
                  zIndex: 10,
                  ...getItemPosition(showUser && userSize ? index + 1 : index)
                }}
              >
                {/* Label - responsive positioned above each item */}
                {shouldShowLabel && (
                  <div 
                    className="absolute text-center" 
                    style={{ 
                      width: `${dynamicSpacing}px`,
                      // Position just above this item's container
                      bottom: `${getLengthInPixels(data.length) + 5}px`
                    }}
                  >
                    <div className={`font-bold ${getAdaptiveFontSize()}`} style={{ color }}>
                      {abbreviateName(data.name)}
                    </div>
                    {!isMobile && (
                      <div className={`leading-tight ${getMeasurementFontSize()}`} style={{ color }}>
                        {data.length.toFixed(1)} cm ({convertToInches(data.length)}")
                      </div>
                    )}
                    {isMobile && (
                      <div className={`text-xs ${getMeasurementFontSize()}`} style={{ color }}>
                        {unit === 'inches' 
                          ? `${convertToInches(data.length)}" (${data.length.toFixed(1)}cm)`
                          : `${data.length.toFixed(1)}cm (${convertToInches(data.length)}")`
                        }
                      </div>
                    )}
                  </div>
                )}

                <div style={{ 
                  position: 'absolute',
                  inset: 0
                }}>
                  {data.type === 'land-animal' || data.type === 'sea-air-animal' ? (
                    <StackedAnimalEmojis 
                      emoji={data.flag || '🔸'}
                      height={getLengthInPixels(data.length)}
                      width={dynamicSpacing}
                    />
                  ) : data.type === 'object' ? (
                    <StackedAnimalEmojis 
                      emoji={data.flag || '📦'}
                      height={getLengthInPixels(data.length)}
                      width={dynamicSpacing}
                    />
                  ) : (
                    <StackedAnimalEmojis 
                      emoji="🍌"
                      height={getLengthInPixels(data.length)}
                      width={dynamicSpacing}
                    />
                  )}
                </div>
              </div>
            )
          })
        })()}
      </div>
    </div>
  )
}