import { redirect } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/server"
import { DashboardClient } from "@/components/dashboard-client"
import { InteractiveFinancialChart } from "@/components/interactive-financial-chart"
import { InteractiveActivityCalendar } from "@/components/interactive-activity-calendar"
import { Orbit, TrendingUp, Calendar, Calculator, Rocket, Star, Zap } from "lucide-react"

export default async function DashboardPage() {
	// Try Supabase auth; if not configured or unauthenticated, use demo user
	let user: any = null
	try {
		const supabase = await createClient()
		const {
			data: { user: u },
		} = await supabase.auth.getUser()
		user = u
	} catch (e) {
		// ignore and fall back to demo user
	}

	if (!user) {
		user = { email: "demo@orbita.com", id: "demo-user" }
	}

	const displayName =
		(user?.user_metadata?.name ||
			user?.user_metadata?.full_name ||
			(user?.email ? String(user.email).split("@")[0] : null) ||
			"Гость") as string

	return (
		<DashboardClient user={user}>
			<div className="min-h-screen cosmic-bg stars-pattern">
				<div className="flex">
					{/* Left Sidebar */}
					<aside className="w-64 min-h-screen glassmorphic border-r border-primary/20 relative overflow-hidden">
						{/* Cosmic glow effects */}
						<div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none"></div>
						<div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-accent/5 to-transparent pointer-events-none"></div>

						{/* Logo (taken from landing header styles) */}
						<div className="px-6 pt-6 pb-3 relative z-10">
							<a href="/" className="flex items-center space-x-3">
								<div className="relative w-10 h-10 pulse-glow">
									<div className="absolute inset-0 rounded-full border border-[#4CC9F0]/40 animate-spin" style={{ animationDuration: "10s" }}></div>
									<div className="absolute inset-1 rounded-full border border-[#4361EE]/30 animate-spin" style={{ animationDuration: "16s", animationDirection: "reverse" }}></div>
									<div className="absolute inset-2 bg-gradient-to-br from-[#4CC9F0] via-[#4361EE] to-[#7209B7] rounded-full flex items-center justify-center shadow-[0_0_18px_rgba(67,97,238,0.45)]">
										<Orbit className="h-4 w-4 text-white" />
									</div>
								</div>
								<span className="text-xl font-bold bg-gradient-to-r from-[#4CC9F0] via-[#4361EE] to-[#7209B7] bg-clip-text text-transparent">Orbita</span>
							</a>
						</div>

						{/* Navigation */}
						<div className="px-6 pb-6 relative z-10">
							<nav className="space-y-2">
								<a
									href="/dashboard"
									className="flex items-center space-x-3 px-4 py-3 rounded-xl bg-gradient-to-r from-primary/20 to-primary/10 text-white font-medium border border-primary/30 shadow-space backdrop-blur-sm"
								>
									<div className="w-6 h-6 bg-primary/20 rounded-lg flex items-center justify-center">
										<TrendingUp className="h-4 w-4 text-primary" />
									</div>
									<span>Главная</span>
								</a>
								<a
									href="/calendar"
									className="flex items-center space-x-3 px-4 py-3 rounded-xl text-white/80 hover:bg-primary/10 hover:text-white transition-all duration-300 hover:shadow-space group"
								>
									<div className="w-6 h-6 bg-secondary/20 rounded-lg flex items-center justify-center group-hover:bg-secondary/30 transition-colors">
										<Calendar className="h-4 w-4 text-secondary" />
									</div>
									<span>График работы</span>
								</a>
								<a
									href="/taxes"
									className="flex items-center space-x-3 px-4 py-3 rounded-xl text-white/80 hover:bg-primary/10 hover:text-white transition-all duration-300 hover:shadow-space group"
								>
									<div className="w-6 h-6 bg-accent/20 rounded-lg flex items-center justify-center group-hover:bg-accent/30 transition-colors">
										<Calculator className="h-4 w-4 text-accent" />
									</div>
									<span>Налоги</span>
								</a>
								<a
									href="/analytics"
									className="flex items-center space-x-3 px-4 py-3 rounded-xl text-white/80 hover:bg-primary/10 hover:text-white transition-all duration-300 hover:shadow-space group"
								>
									<div className="w-6 h-6 bg-accent-secondary/20 rounded-lg flex items-center justify-center group-hover:bg-accent-secondary/30 transition-colors">
										<TrendingUp className="h-6 w-6 text-accent-secondary" />
									</div>
									<span>Аналитика</span>
								</a>

								<div className="pt-6 border-t border-primary/20">
									<p className="text-xs font-semibold text-white/70 mb-3 uppercase tracking-wider flex items-center">
										<Star className="h-3 w-3 mr-2 text-accent" />
										Beta функции
									</p>
									<a
										href="/invoices"
										className="flex items-center space-x-3 px-4 py-3 rounded-xl text-white/80 hover:bg-primary/10 hover:text-white transition-all duration-300 hover:shadow-space group"
									>
										<div className="w-6 h-6 bg-orange-500/20 rounded-lg flex items-center justify-center group-hover:bg-orange-500/30 transition-colors">
											<span className="text-orange-500 text-xs">📄</span>
										</div>
										<span>Счета</span>
										<span className="ml-auto text-xs bg-gradient-to-r from-orange-500/20 to-orange-600/20 text-orange-400 px-2 py-1 rounded-full border border-orange-500/30">
											BETA
										</span>
									</a>
									<a
										href="/clients"
										className="flex items-center space-x-3 px-4 py-3 rounded-xl text-white/80 hover:bg-primary/10 hover:text-white transition-all duration-300 hover:shadow-space group"
									>
										<div className="w-6 h-6 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
											<span className="text-blue-500 text-xs">👥</span>
										</div>
										<span>Клиенты</span>
										<span className="ml-auto text-xs bg-gradient-to-r from-orange-500/20 to-orange-600/20 text-orange-400 px-2 py-1 rounded-full border border-orange-500/30">
											BETA
										</span>
									</a>
									<a
										href="/expenses"
										className="flex items-center space-x-3 px-4 py-3 rounded-xl text-white/80 hover:bg-primary/10 hover:text-white transition-all duration-300 hover:shadow-space group"
									>
										<div className="w-6 h-6 bg-red-500/20 rounded-lg flex items-center justify-center group-hover:bg-red-500/30 transition-colors">
											<span className="text-red-500 text-xs">💳</span>
										</div>
										<span>Расходы</span>
										<span className="ml-auto text-xs bg-gradient-to-r from-orange-500/20 to-orange-600/20 text-orange-400 px-2 py-1 rounded-full border border-orange-500/30">
											BETA
										</span>
									</a>
								</div>
							</nav>
						</div>
						{/* Footer logo removed since logo moved to top */}
					</aside>

					{/* Main Content */}
					<main className="flex-1 p-8 space-y-8 relative">
						<div className="absolute top-8 right-8 flex items-center space-x-4 glassmorphic px-4 py-2 rounded-xl border border-primary/20">
							<div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
								<span className="text-white text-sm font-semibold">{user.email?.charAt(0).toUpperCase()}</span>
							</div>
							<span className="text-white font-medium">{user.email}</span>
						</div>

						{/* Floating cosmic elements */}
						<div className="absolute top-10 right-20 w-20 h-20 bg-primary/5 rounded-full blur-xl animate-pulse"></div>
						<div className="absolute top-40 right-40 w-16 h-16 bg-accent/5 rounded-full blur-xl animate-pulse delay-1000"></div>

						{/* Welcome Section */}
						<div className="space-y-3 relative z-10">
							<div className="flex items-center space-x-3">
								<h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
									{displayName}, добро пожаловать в Orbita!
								</h1>
								<div className="animate-bounce">
									<Rocket className="h-8 w-8 text-accent" />
								</div>
							</div>
							<p className="text-white/80 text-xl leading-relaxed">
								Управляйте своим бизнесом эффективно с помощью современных космических инструментов
							</p>
						</div>

						{/* KPI Cards */}
						<div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
							<div className="glassmorphic panel-elevated rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] group">
								<div className="flex items-center justify-between">
									<div>
										<p className="text-sm text-white/60 mb-2">Общий доход</p>
										<p className="text-3xl font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
											₽150,000
										</p>
										<p className="text-sm text-green-400 flex items-center mt-2">
											<TrendingUp className="h-4 w-4 mr-1" />
											+12% за месяц
										</p>
										<div className="mt-4">
											<Link href="/analytics">
												<Button variant="outline" size="sm" className="bg-background/40 text-white border-white/10 hover:bg-background/60">
													Просмотреть подробную аналитику
												</Button>
											</Link>
										</div>
									</div>
									<div className="w-16 h-16 bg-gradient-to-br from-green-500/20 to-green-600/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-green-500/30">
										<span className="text-green-400 text-2xl">💰</span>
									</div>
								</div>
							</div>

							<div className="glassmorphic panel-elevated rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] group">
								<div className="flex items-center justify-between">
									<div>
										<p className="text-sm text-white/60 mb-2">Активных проектов</p>
										<p className="text-3xl font-bold bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
											8
										</p>
										<p className="text-sm text-secondary flex items-center mt-2">
											<Zap className="h-4 w-4 mr-1" />3 новых на неделе
										</p>
										<div className="mt-4">
											<Link href="/calendar">
												<Button variant="outline" size="sm" className="bg-background/40 text-white border-white/10 hover:bg-background/60">
													Посмотреть встречи на сегодня
												</Button>
											</Link>
										</div>
									</div>
									<div className="w-16 h-16 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-secondary/30">
										<Rocket className="h-6 w-6 text-secondary" />
									</div>
								</div>
							</div>

							<div className="glassmorphic panel-elevated rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] group">
								<div className="flex items-center justify-between">
									<div>
										<p className="text-sm text-white/60 mb-2">К доплате налогов</p>
										<p className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
											₽22,500
										</p>
										<p className="text-sm text-orange-400 flex items-center mt-2">
											<Calendar className="h-4 w-4 mr-1" />
											До 15 числа
										</p>
										<div className="mt-4">
											<Link href="/taxes">
												<Button variant="outline" size="sm" className="bg-background/40 text-white border-white/10 hover:bg-background/60">
													Оплатить налоги
												</Button>
											</Link>
										</div>
									</div>
									<div className="w-16 h-16 bg-gradient-to-br from-orange-500/20 to-orange-600/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-orange-500/30">
										<Calculator className="h-6 w-6 text-orange-400" />
									</div>
								</div>
							</div>
						</div>

						{/* Quick Actions (moved up) */}
						<div className="glassmorphic panel-elevated rounded-2xl p-6 transition-all duration-500 relative z-10">
							<div className="flex items-center space-x-3 mb-6">
								<Zap className="h-6 w-6 text-accent" />
								<h3 className="text-xl font-semibold text-white">Быстрые действия</h3>
							</div>
							<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
								<button className="flex items-center space-x-4 p-4 rounded-xl glassmorphic panel-elevated border border-secondary/25 hover:border-secondary/40 transition-all duration-300 group">
									<div className="w-12 h-12 bg-gradient-to-br from-secondary/20 to-secondary/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
										<Calendar className="h-6 w-6 text-secondary" />
									</div>
									<div className="text-left">
										<p className="font-medium text-white">Добавить встречу</p>
										<p className="text-sm text-white/60">Запланировать событие</p>
									</div>
								</button>

								<button className="flex items-center space-x-4 p-4 rounded-xl glassmorphic panel-elevated border border-green-500/25 hover:border-green-500/45 transition-all duration-300 group">
									<div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-green-500/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
										<span className="text-green-400 text-xl">💰</span>
									</div>
									<div className="text-left">
										<p className="font-medium text-white">Добавить доход</p>
										<p className="text-sm text-white/60">Записать поступление</p>
									</div>
								</button>

								<button className="flex items-center space-x-4 p-4 rounded-xl glassmorphic panel-elevated border border-accent/25 hover:border-accent/45 transition-all duration-300 group">
									<div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-accent/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
										<Calculator className="h-6 w-6 text-accent" />
									</div>
									<div className="text-left">
										<p className="font-medium text-white">Рассчитать налоги</p>
										<p className="text-sm text-white/60">Проверить задолженность</p>
									</div>
								</button>

								<button className="flex items-center space-x-4 p-4 rounded-xl glassmorphic panel-elevated border border-accent-secondary/25 hover:border-accent-secondary/45 transition-all duration-300 group">
									<div className="w-12 h-12 bg-gradient-to-br from-accent-secondary/20 to-accent-secondary/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
										<TrendingUp className="h-6 w-6 text-accent-secondary" />
									</div>
									<div className="text-left">
										<p className="font-medium text-white">Посмотреть отчет</p>
										<p className="text-sm text-white/60">Анализ за период</p>
									</div>
								</button>
							</div>
						</div>

						{/* Charts Section (moved below quick actions) */}
						<div className="grid grid-cols-1 xl:grid-cols-2 gap-8 relative z-10">
							{/* Interactive Financial Chart */}
							<div className="glassmorphic panel-elevated rounded-2xl p-6 hover:scale-[1.01] transition-all duration-500">
								<InteractiveFinancialChart />
							</div>

							{/* Activity Calendar */}
							<div className="glassmorphic panel-elevated rounded-2xl p-6 hover:scale-[1.01] transition-all duration-500">
								<InteractiveActivityCalendar />
							</div>
						</div>
					</main>
				</div>
			</div>
		</DashboardClient>
	)
}
