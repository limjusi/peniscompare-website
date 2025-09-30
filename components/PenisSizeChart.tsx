'use client'

import { useEffect, useState } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ChartData,
  ChartOptions
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import { PenisSize, UserPenisSize } from '@/types'
import { countryPenisSizes } from '@/public/data/penis_sizes'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

interface PenisSizeChartProps {
  userSize: UserPenisSize | null;
  unit: 'cm' | 'inches';
}

const convertToInches = (cm: number) => cm * 0.393701

export default function PenisSizeChart({ userSize, unit }: PenisSizeChartProps) {
  const [chartData, setChartData] = useState<ChartData<'line'> | null>(null)

  useEffect(() => {
    const sortedData = [...countryPenisSizes].sort((a, b) => b.averageLength - a.averageLength)
    const labels = sortedData.map(d => `${d.flag} ${d.country}`)
    const values = sortedData.map(d => unit === 'cm' ? d.averageLength : convertToInches(d.averageLength))

    let datasets: any[] = [{
      label: 'Country Averages',
      data: values,
      borderColor: 'rgb(75, 192, 192)',
      backgroundColor: 'rgba(75, 192, 192, 0.5)',
      borderWidth: 2
    }]

    // Add user's penis size if provided
    if (userSize) {
      const userValue = userSize.unit === unit 
        ? userSize.length 
        : userSize.unit === 'cm' 
          ? convertToInches(userSize.length)
          : userSize.length / 0.393701

      datasets.push({
        label: 'Your Size',
        data: Array(labels.length).fill(userValue),
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
        borderWidth: 2,
        borderDash: [5, 5] as [number, number],
        tension: 0.1
      })
    }

    setChartData({
      labels,
      datasets
    })
  }, [userSize, unit])

  if (!chartData) return null

  return (
    <div className="w-full h-[600px] bg-white p-4 rounded-lg">
      <Line
        data={chartData}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: true,
              title: {
                display: true,
                text: `Penis Size (${unit})`
              }
            }
          },
          plugins: {
            legend: {
              position: 'top' as const,
            },
            title: {
              display: true,
              text: 'Penis Size Comparison by Country'
            }
          }
        } as ChartOptions<'line'>}
      />
    </div>
  )
}
