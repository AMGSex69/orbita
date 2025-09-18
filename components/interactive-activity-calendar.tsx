"use client"

import { useState } from "react"
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react"

export function InteractiveActivityCalendar() {
	const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())
	const [selectedQuarter, setSelectedQuarter] = useState(Math.floor(new Date().getMonth() / 3))

	const quarters = [
		{ name: "1-й квартал", months: ["Янв", "Фев", "Мар"] },
		{ name: "2-й квартал", months: ["Апр", "Май", "Июн"] },
		{ name: "3-й квартал", months: ["Июл", "Авг", "Сен"] },
		{ name: "4-й квартал", months: ["Окт", "Ноя", "Дек"] },
	]

	const generateQuarterData = (year: number, quarter: number) => {
		const startMonth = quarter * 3
		const data = []

		for (let month = 0; month < 3; month++) {
			const currentMonth = startMonth + month
			const daysInMonth = new Date(year, currentMonth + 1, 0).getDate()
			const firstDay = new Date(year, currentMonth, 1).getDay()

			// Add empty cells for days before month starts
			for (let i = 0; i < firstDay; i++) {
				data.push(null)
			}

			// Add actual days
			for (let day = 1; day <= daysInMonth; day++) {
				const intensity = Math.random()
				data.push({
					date: new Date(year, currentMonth, day),
					count: Math.floor(intensity * 15),
					level: intensity > 0.8 ? 4 : intensity > 0.6 ? 3 : intensity > 0.4 ? 2 : intensity > 0.2 ? 1 : 0,
				})
			}
		}

		// Pad to complete weeks
		while (data.length % 7 !== 0) {
			data.push(null)
		}

		return data
	}

	const activityData = generateQuarterData(selectedYear, selectedQuarter)
	const totalActivities = activityData.filter((day) => day !== null).reduce((sum, day) => sum + (day?.count || 0), 0)

	const navigateQuarter = (direction: "prev" | "next") => {
		if (direction === "prev") {
			if (selectedQuarter > 0) {
				setSelectedQuarter(selectedQuarter - 1)
			} else {
				setSelectedYear(selectedYear - 1)
				setSelectedQuarter(3)
			}
		} else {
			if (selectedQuarter < 3) {
				setSelectedQuarter(selectedQuarter + 1)
			} else {
				setSelectedYear(selectedYear + 1)
				setSelectedQuarter(0)
			}
		}
	}

	return (
		<div className="bg-card/80 backdrop-blur-sm rounded-2xl border border-border/50 p-8 shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col">
			<div className="flex items-center justify-between mb-6">
				<h3 className="text-xl font-semibold flex items-center gap-3">
					<Calendar className="h-6 w-6 text-primary" />
					Активность за {quarters[selectedQuarter].name.toLowerCase()} {selectedYear}
				</h3>

				<div className="flex items-center gap-3 text-sm text-muted-foreground">
					<span>Меньше</span>
					<div className="flex gap-1">
						{[0, 1, 2, 3, 4].map((level) => (
							<div
								key={level}
								className={`w-3 h-3 rounded-sm border transition-all hover:scale-110 ${level === 0
									? "bg-muted"
									: level === 1
										? "bg-emerald-200"
										: level === 2
											? "bg-emerald-400"
											: level === 3
												? "bg-emerald-600"
												: "bg-emerald-800"
									}`}
							/>
						))}
					</div>
					<span>Больше</span>
				</div>
			</div>

			<div className="flex-1 flex flex-col justify-between">
				<div className="space-y-6">
					{/* Month labels */}
					<div className="flex gap-2 text-sm font-medium text-muted-foreground justify-center">
						{quarters[selectedQuarter].months.map((month) => (
							<div key={month} className="flex-1 text-center">
								{month}
							</div>
						))}
					</div>

					{/* Calendar grid */}
					<div className="flex gap-5">
						{/* Day labels */}
						<div className="flex flex-col gap-3 text-sm text-muted-foreground pr-4 justify-start">
							{["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((day) => (
								<div key={day} className="h-5 flex items-center font-medium">
									{day}
								</div>
							))}
						</div>

						<div className="mt-4 grid grid-rows-7 grid-flow-col gap-x-3 gap-y-3 flex-1">
							{activityData.map((day, i) => (
								<div
									key={i}
									className={`h-5 rounded-sm cursor-pointer transition-all duration-200 border border-border/20 shadow-[0_1px_4px_rgba(0,0,0,0.12)] ${day === null
										? "bg-transparent border-transparent"
										: day.level === 0
											? "bg-muted hover:bg-muted/80 hover:scale-[1.15]"
											: day.level === 1
												? "bg-emerald-200 hover:bg-emerald-300 hover:scale-[1.15]"
												: day.level === 2
													? "bg-emerald-400 hover:bg-emerald-500 hover:scale-[1.15]"
													: day.level === 3
														? "bg-emerald-600 hover:bg-emerald-700 hover:scale-[1.15]"
														: "bg-emerald-800 hover:bg-emerald-900 hover:scale-[1.15]"
										} ${day !== null ? "hover:ring-2 hover:ring-primary/30" : ""}`}
									title={day ? `${day.count} активностей ${day.date.toLocaleDateString("ru-RU")}` : ""}
								/>
							))}
						</div>
					</div>
				</div>

				<div className="mt-8 pt-6 border-t border-border/20">
					<div className="flex items-center justify-between">
						<div className="text-sm text-muted-foreground">
							<span className="font-semibold text-lg">{totalActivities}</span> активностей в{" "}
							{quarters[selectedQuarter].name.toLowerCase()} {selectedYear}
						</div>

						<div className="flex items-center gap-6">
							{/* Year selector */}
							<div className="flex items-center gap-2">
								<span className="text-sm text-muted-foreground">Год:</span>
								<select
									value={selectedYear}
									onChange={(e) => setSelectedYear(Number(e.target.value))}
									className="bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 hover:border-primary/50 transition-colors"
								>
									{Array.from({ length: 10 }, (_, i) => selectedYear - 5 + i).map((year) => (
										<option key={year} value={year}>
											{year}
										</option>
									))}
								</select>
							</div>

							{/* Quarter navigation */}
							<div className="flex items-center gap-3">
								<span className="text-sm text-muted-foreground">Период:</span>
								<div className="flex items-center gap-2 bg-muted/50 rounded-lg p-1">
									<button
										onClick={() => navigateQuarter("prev")}
										className="p-2 hover:bg-background rounded-md transition-colors hover:shadow-sm"
									>
										<ChevronLeft className="h-4 w-4" />
									</button>
									<span className="text-sm font-medium min-w-[120px] text-center px-3">
										{quarters[selectedQuarter].name}
									</span>
									<button
										onClick={() => navigateQuarter("next")}
										className="p-2 hover:bg-background rounded-md transition-colors hover:shadow-sm"
									>
										<ChevronRight className="h-4 w-4" />
									</button>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
