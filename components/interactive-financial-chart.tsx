"use client"

import { useState } from "react"
import { BarChart3 } from "lucide-react"

const financialData = [
	{ name: "Доходы", value: 150000, color: "#10b981", gradient: "from-emerald-500 to-emerald-600" },
	{ name: "Расходы", value: 80000, color: "#f59e0b", gradient: "from-amber-500 to-amber-600" },
	{ name: "Налоги", value: 22500, color: "#ef4444", gradient: "from-red-500 to-red-600" },
]

export function InteractiveFinancialChart() {
	const [hoveredSegment, setHoveredSegment] = useState<number | null>(null)
	const [animationComplete, setAnimationComplete] = useState(false)

	const total = financialData.reduce((sum, item) => sum + item.value, 0)

	let cumulativePercentage = 0
	const segments = financialData.map((item, index) => {
		const percentage = (item.value / total) * 100
		const startAngle = (cumulativePercentage / 100) * 360
		const endAngle = ((cumulativePercentage + percentage) / 100) * 360
		cumulativePercentage += percentage

		const largeArcFlag = percentage > 50 ? 1 : 0
		const startAngleRad = (startAngle * Math.PI) / 180
		const endAngleRad = (endAngle * Math.PI) / 180

		const x1 = 100 + 80 * Math.cos(startAngleRad)
		const y1 = 100 + 80 * Math.sin(startAngleRad)
		const x2 = 100 + 80 * Math.cos(endAngleRad)
		const y2 = 100 + 80 * Math.sin(endAngleRad)

		const pathData = [`M 100 100`, `L ${x1} ${y1}`, `A 80 80 0 ${largeArcFlag} 1 ${x2} ${y2}`, `Z`].join(" ")

		return {
			...item,
			percentage,
			pathData,
			index,
		}
	})

	return (
		<div className="bg-card/80 backdrop-blur-sm rounded-2xl border border-border/50 p-8 shadow-lg hover:shadow-xl transition-all duration-300">
			<h3 className="text-xl font-semibold mb-6 flex items-center gap-3">
				<BarChart3 className="h-6 w-6 text-primary" />
				Финансовая структура
			</h3>

			<div className="h-96 flex items-center justify-center">
				<div className="relative w-96 h-96">
					<svg
						viewBox="0 0 200 200"
						className="w-full h-full transform -rotate-90"
						onLoad={() => setTimeout(() => setAnimationComplete(true), 100)}
					>
						<defs>
							{segments.map((segment, index) => (
								<linearGradient key={index} id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
									<stop offset="0%" stopColor={segment.color} />
									<stop offset="100%" stopColor={segment.color} stopOpacity="0.8" />
								</linearGradient>
							))}
							<filter id="glow">
								<feGaussianBlur stdDeviation="3" result="coloredBlur" />
								<feMerge>
									<feMergeNode in="coloredBlur" />
									<feMergeNode in="SourceGraphic" />
								</feMerge>
							</filter>
							<filter id="pulse">
								<feGaussianBlur stdDeviation="2" result="coloredBlur" />
								<feMerge>
									<feMergeNode in="coloredBlur" />
									<feMergeNode in="SourceGraphic" />
								</feMerge>
							</filter>
						</defs>

						{segments.map((segment, index) => (
							<g key={index} onMouseEnter={() => setHoveredSegment(index)} onMouseLeave={() => setHoveredSegment(null)}>
								{/* Invisible hit area to make hovering easier */}
								<path
									d={segment.pathData}
									fill="transparent"
									stroke="transparent"
									strokeWidth={12}
									pointerEvents="stroke"
								/>
								{/* Visible segment */}
								<path
									d={segment.pathData}
									fill={`url(#gradient-${index})`}
									className={`cursor-pointer transition-all duration-500 drop-shadow-sm ${hoveredSegment === index
										? "filter-[url(#glow)] scale-110 drop-shadow-lg"
										: hoveredSegment !== null
											? "opacity-60 scale-95"
											: ""
										} ${animationComplete ? "opacity-100" : "opacity-0"}`}
									style={{
										transformOrigin: "100px 100px",
										transformBox: "fill-box",
										pointerEvents: "auto",
										animation: animationComplete
											? hoveredSegment === index
												? "pulse 2s ease-in-out infinite"
												: "none"
											: `drawSegment 1.5s ease-out ${index * 0.3}s forwards`,
									}}
								/>
							</g>
						))}
					</svg>

					{/* Center content */}
					<div className="absolute inset-0 flex items-center justify-center">
						<div className="text-center transition-all duration-300">
							{hoveredSegment !== null ? (
								<>
									<div className="text-2xl font-bold text-white">
										₽{segments[hoveredSegment].value.toLocaleString()}
									</div>
									<div className="text-sm text-muted-foreground">{segments[hoveredSegment].name}</div>
									<div className="text-xs text-muted-foreground">{segments[hoveredSegment].percentage.toFixed(1)}%</div>
								</>
							) : (
								<>
									<div className="text-2xl font-bold text-white">₽{total.toLocaleString()}</div>
									<div className="text-sm text-muted-foreground">Общий оборот</div>
								</>
							)}
						</div>
					</div>
				</div>
			</div>

			{/* Interactive Legend */}
			<div className="flex justify-center gap-6 mt-6">
				{segments.map((segment, index) => (
					<div
						key={index}
						className={`flex items-center gap-2 cursor-pointer transition-all duration-300 p-2 rounded-lg ${hoveredSegment === index ? "scale-110 bg-muted/50 shadow-lg ring-1 ring-primary/30" : "hover:bg-muted/30"
							}`}
						onMouseEnter={() => setHoveredSegment(index)}
						onMouseLeave={() => setHoveredSegment(null)}
					>
						<div
							className={`w-4 h-4 rounded-full bg-gradient-to-r ${segment.gradient} transition-all duration-300 ${hoveredSegment === index ? "shadow-lg scale-125 animate-pulse" : ""
								}`}
						></div>
						<span className="text-sm font-medium text-white/90">{segment.name}</span>
						<span className="text-sm text-muted-foreground">₽{segment.value.toLocaleString()}</span>
					</div>
				))}
			</div>

			<style jsx>{`
        @keyframes drawSegment {
          from {
            opacity: 0;
            transform: scale(0) rotate(-10deg);
          }
          to {
            opacity: 1;
            transform: scale(1) rotate(0deg);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            filter: drop-shadow(0 0 5px currentColor);
          }
          50% {
            filter: drop-shadow(0 0 15px currentColor);
          }
        }
      `}</style>
		</div>
	)
}
