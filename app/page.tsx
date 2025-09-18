import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calculator, Calendar, Users, TrendingUp, Shield, Zap, Star, Orbit, Rocket } from "lucide-react"
import Link from "next/link"
import { UnifiedHeader } from "@/components/unified-header"

export default function LandingPage() {
	return (
		<div className="min-h-screen bg-background">
			<UnifiedHeader variant="landing" />

			{/* Hero Section */}
			<section className="py-20 px-4 relative overflow-hidden">
				<div className="absolute inset-0 overflow-hidden">
					<div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl animate-pulse"></div>
					<div className="absolute top-40 right-20 w-32 h-32 bg-primary/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
					<div className="absolute bottom-20 left-20 w-24 h-24 bg-primary/8 rounded-full blur-xl animate-pulse delay-500"></div>
					<div className="absolute bottom-40 right-16 w-28 h-28 bg-primary/7 rounded-full blur-xl animate-pulse delay-300"></div>

					<div className="absolute top-12 left-1/4 animate-bounce delay-300">
						<div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
							<TrendingUp className="h-6 w-6 text-primary" />
						</div>
					</div>
					<div className="absolute top-8 right-1/4 animate-bounce delay-700">
						<div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
							<Calculator className="h-6 w-6 text-primary" />
						</div>
					</div>
					<div className="absolute top-1/4 left-16 animate-bounce delay-1000">
						<div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
							<Calendar className="h-6 w-6 text-primary" />
						</div>
					</div>
					<div className="absolute top-1/3 right-20 animate-bounce delay-500">
						<div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
							<Users className="h-6 w-6 text-primary" />
						</div>
					</div>
					<div className="absolute top-1/2 left-1/4 animate-bounce delay-1200">
						<div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
							<Shield className="h-6 w-6 text-primary" />
						</div>
					</div>
					<div className="absolute top-1/2 right-1/4 animate-bounce delay-800">
						<div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
							<Zap className="h-6 w-6 text-primary" />
						</div>
					</div>
					<div className="absolute bottom-1/3 left-20 animate-bounce delay-400">
						<div className="w-10 h-10 bg-primary/15 rounded-xl flex items-center justify-center backdrop-blur-sm">
							<Orbit className="h-5 w-5 text-primary" />
						</div>
					</div>
					<div className="absolute bottom-1/4 right-1/5 animate-bounce delay-900">
						<div className="w-10 h-10 bg-primary/15 rounded-xl flex items-center justify-center backdrop-blur-sm">
							<Rocket className="h-5 w-5 text-primary" />
						</div>
					</div>
				</div>

				<div className="container mx-auto text-center max-w-4xl relative z-10">
					<h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
						<span className="text-foreground">Запустите свой бизнес</span>
						<br />
						<span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
							на орбиту с Orbita
						</span>
					</h1>

					<p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed max-w-3xl mx-auto">
						Продвинутая финтех-платформа для самозанятых профессионалов.
						<span className="text-primary font-semibold"> Учет доходов, запись клиентов, расчет налогов</span> и
						аналитика в одной мощной системе.
					</p>

					<div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
						<Link href="/dashboard">
							<Button
								size="lg"
								className="bg-primary hover:bg-primary/90 text-primary-foreground text-xl px-10 py-7 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 relative overflow-hidden group"
							>
								<span className="flex items-center text-white relative z-10">
									Открыть дашборд <Rocket className="ml-2 h-6 w-6 text-white" />
								</span>
								<div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
							</Button>
						</Link>
						<Button
							variant="outline"
							size="lg"
							className="text-xl px-10 py-7 border-2 border-primary text-primary hover:bg-primary/10 bg-transparent backdrop-blur-sm hover:text-primary"
						>
							Посмотреть демо
						</Button>
					</div>

					<div className="flex items-center justify-center gap-2 mt-6">
						<Shield className="h-5 w-5 text-primary" />
						<p className="text-lg text-muted-foreground">
							✨ Бесплатный пробный период 14 дней • Без банковской карты • Отмена в любое время
						</p>
					</div>
				</div>
			</section>

			{/* Trusted Companies Logos Section */}
			<section className="py-12 px-4 bg-muted/20">
				<div className="container mx-auto max-w-6xl">
					<p className="text-center text-muted-foreground mb-8">Нам доверяют более 10,000 самозанятых профессионалов</p>
					<div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
						<div className="flex items-center space-x-2">
							<div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
								<span className="text-white font-bold text-xs">VK</span>
							</div>
							<span className="font-semibold">VK Work</span>
						</div>
						<div className="flex items-center space-x-2">
							<div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
								<span className="text-white font-bold text-xs">Y</span>
							</div>
							<span className="font-semibold">Yandex.Services</span>
						</div>
						<div className="flex items-center space-x-2">
							<div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center">
								<span className="text-white font-bold text-xs">A</span>
							</div>
							<span className="font-semibold">Avito Services</span>
						</div>
						<div className="flex items-center space-x-2">
							<div className="w-8 h-8 bg-purple-600 rounded flex items-center justify-center">
								<span className="text-white font-bold text-xs">P</span>
							</div>
							<span className="font-semibold">Profi.ru</span>
						</div>
						<div className="flex items-center space-x-2">
							<div className="w-8 h-8 bg-green-600 rounded flex items-center justify-center">
								<span className="text-white font-bold text-xs">Y</span>
							</div>
							<span className="font-semibold">YouDo</span>
						</div>
					</div>
				</div>
			</section>

			{/* Features Section */}
			<section id="features" className="py-20 px-4 bg-muted/30">
				<div className="container mx-auto max-w-6xl">
					<div className="text-center mb-16">
						<h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
							Все инструменты в одной орбитальной системе
						</h2>
						<p className="text-xl text-muted-foreground">
							Orbita интегрирует все необходимые функции для успешного управления бизнесом
						</p>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
						<Card className="bg-card/60 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] group">
							<CardHeader className="pb-4">
								<div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
									<Calculator className="h-7 w-7 text-primary" />
								</div>
								<CardTitle className="text-xl font-semibold">Учет доходов</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-foreground/80 leading-relaxed">
									Красивый дашборд с автоматическим расчетом налогов. Видите точно, сколько заработали и что нужно
									заплатить.
								</p>
							</CardContent>
						</Card>

						<Card className="bg-card/60 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] group">
							<CardHeader className="pb-4">
								<div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
									<Calendar className="h-7 w-7 text-primary" />
								</div>
								<CardTitle className="text-xl font-semibold">Умный календарь</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-foreground/80 leading-relaxed">
									Настройте рабочие дни, отметьте праздники. Клиенты видят свободные слоты и записываются
									самостоятельно.
								</p>
							</CardContent>
						</Card>

						<Card className="bg-card/60 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] group">
							<CardHeader className="pb-4">
								<div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
									<Users className="h-7 w-7 text-primary" />
								</div>
								<CardTitle className="text-xl font-semibold">База клиентов</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-foreground/80 leading-relaxed">
									Управляйте клиентами, отслеживайте историю визитов и планируйте будущие встречи с точностью.
								</p>
							</CardContent>
						</Card>

						<Card className="bg-card/60 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] group">
							<CardHeader className="pb-4">
								<div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
									<TrendingUp className="h-7 w-7 text-primary" />
								</div>
								<CardTitle className="text-xl font-semibold">Аналитика роста</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-foreground/80 leading-relaxed">
									Отслеживайте прогресс, максимальную загрузку и потенциальный доход. Получайте рекомендации от ИИ.
								</p>
							</CardContent>
						</Card>

						<Card className="bg-card/60 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] group">
							<CardHeader className="pb-4">
								<div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
									<Shield className="h-7 w-7 text-primary" />
								</div>
								<CardTitle className="text-xl font-semibold">Налоговый помощник</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-foreground/80 leading-relaxed">
									Автоматический расчет налогов, напоминания о платежах и мониторинг годового лимита.
								</p>
							</CardContent>
						</Card>

						<Card className="bg-card/60 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] group">
							<CardHeader className="pb-4">
								<div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
									<Zap className="h-7 w-7 text-primary" />
								</div>
								<CardTitle className="text-xl font-semibold">Быстрые действия</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-foreground/80 leading-relaxed">
									Добавляйте доходы, записывайте клиентов и выполняйте другие задачи с молниеносной скоростью.
								</p>
							</CardContent>
						</Card>
					</div>
				</div>
			</section>

			{/* Testimonials Carousel Section */}
			<section id="testimonials" className="py-20 px-4">
				<div className="container mx-auto max-w-6xl">
					<div className="text-center mb-16">
						<h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Что говорят наши пользователи</h2>
						<p className="text-xl text-muted-foreground">
							Более 10,000 самозанятых профессионалов уже используют Orbita для развития своего бизнеса
						</p>
					</div>

					<div className="relative">
						<div className="grid md:grid-cols-3 gap-8">
							<Card className="bg-card/70 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
								<CardContent className="pt-8 pb-8">
									<div className="flex mb-6">
										{[...Array(5)].map((_, i) => (
											<Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
										))}
									</div>
									<p className="text-muted-foreground mb-6 leading-relaxed text-lg">
										"Orbita полностью изменила мой подход к управлению бизнесом. Теперь я всегда точно знаю, сколько
										заработала и какие налоги нужно заплатить."
									</p>
									<div className="flex items-center">
										<div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
											<span className="text-white font-semibold">АП</span>
										</div>
										<div>
											<p className="font-semibold text-foreground text-lg">Анна Петрова</p>
											<p className="text-muted-foreground">Маркетинг-консультант</p>
										</div>
									</div>
								</CardContent>
							</Card>

							<Card className="bg-card/70 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
								<CardContent className="pt-8 pb-8">
									<div className="flex mb-6">
										{[...Array(5)].map((_, i) => (
											<Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
										))}
									</div>
									<p className="text-muted-foreground mb-6 leading-relaxed text-lg">
										"Система записи клиентов — это прорыв! Клиенты записываются сами, а я вижу всю свою загрузку в одном
										месте."
									</p>
									<div className="flex items-center">
										<div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
											<span className="text-white font-semibold">МС</span>
										</div>
										<div>
											<p className="font-semibold text-foreground text-lg">Михаил Сидоров</p>
											<p className="text-muted-foreground">Психолог</p>
										</div>
									</div>
								</CardContent>
							</Card>

							<Card className="bg-card/70 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
								<CardContent className="pt-8 pb-8">
									<div className="flex mb-6">
										{[...Array(5)].map((_, i) => (
											<Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
										))}
									</div>
									<p className="text-muted-foreground mb-6 leading-relaxed text-lg">
										"Аналитика помогает планировать загрузку и видеть потенциал роста. Увеличила доход на 40% за 3
										месяца!"
									</p>
									<div className="flex items-center">
										<div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
											<span className="text-white font-semibold">ЕК</span>
										</div>
										<div>
											<p className="font-semibold text-foreground text-lg">Елена Козлова</p>
											<p className="text-muted-foreground">Дизайнер</p>
										</div>
									</div>
								</CardContent>
							</Card>
						</div>
					</div>
				</div>
			</section>

			{/* Pricing Section */}
			<section id="pricing" className="py-20 px-4 bg-muted/30">
				<div className="container mx-auto max-w-6xl">
					<div className="text-center mb-16">
						<h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Простые и прозрачные тарифы</h2>
						<p className="text-xl text-muted-foreground">
							Выберите план, который лучше всего подходит для вашего бизнеса
						</p>
					</div>

					<div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
						<Card className="bg-card/60 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] flex flex-col justify-between h-full">
							<div>
								<CardHeader className="text-center pb-6">
									<CardTitle className="text-2xl font-semibold">Стартовый</CardTitle>
									<div className="mt-6">
										<span className="text-5xl font-bold text-foreground">Бесплатно</span>
										<p className="text-muted-foreground mt-2">14 дней</p>
									</div>
								</CardHeader>
								<CardContent className="pt-0">
									<ul className="space-y-4 mb-8">
										<li className="flex items-center">
											<div className="w-5 h-5 bg-primary rounded-full mr-4 flex-shrink-0"></div>
											<span className="text-foreground">До 10 клиентов</span>
										</li>
										<li className="flex items-center">
											<div className="w-5 h-5 bg-primary rounded-full mr-4 flex-shrink-0"></div>
											<span className="text-foreground">Базовая аналитика</span>
										</li>
										<li className="flex items-center">
											<div className="w-5 h-5 bg-primary rounded-full mr-4 flex-shrink-0"></div>
											<span className="text-foreground">Расчет налогов</span>
										</li>
										<li className="flex items-center">
											<div className="w-5 h-5 bg-primary rounded-full mr-4 flex-shrink-0"></div>
											<span className="text-foreground">Запись клиентов</span>
										</li>
									</ul>
								</CardContent>
							</div>
							<CardContent className="pt-0">
								<Button className="w-full bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-lg py-6 relative overflow-hidden group">
									<span className="relative z-10 flex items-center justify-center text-white">
										<Zap className="mr-2 h-5 w-5 text-white" />
										Попробовать бесплатно
									</span>
									<div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
								</Button>
							</CardContent>
						</Card>

						<Card className="bg-card/60 backdrop-blur-sm border-2 border-primary/30 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-[1.02] relative flex flex-col justify-between h-full">
							<div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
								<Badge className="bg-primary text-primary-foreground px-4 py-1 text-sm font-semibold">Популярный</Badge>
							</div>
							<div>
								<CardHeader className="text-center pb-6 pt-8">
									<CardTitle className="text-2xl font-semibold">Профессиональный</CardTitle>
									<div className="mt-6">
										<span className="text-5xl font-bold text-foreground">990₽</span>
										<p className="text-muted-foreground mt-2">в месяц</p>
									</div>
								</CardHeader>
								<CardContent className="pt-0">
									<ul className="space-y-4 mb-8">
										<li className="flex items-center">
											<div className="w-5 h-5 bg-primary rounded-full mr-4 flex-shrink-0"></div>
											<span className="text-foreground">Неограниченно клиентов</span>
										</li>
										<li className="flex items-center">
											<div className="w-5 h-5 bg-primary rounded-full mr-4 flex-shrink-0"></div>
											<span className="text-foreground">Полная аналитика</span>
										</li>
										<li className="flex items-center">
											<div className="w-5 h-5 bg-primary rounded-full mr-4 flex-shrink-0"></div>
											<span className="text-foreground">Автоплатеж налогов</span>
										</li>
										<li className="flex items-center">
											<div className="w-5 h-5 bg-primary rounded-full mr-4 flex-shrink-0"></div>
											<span className="text-foreground">Интеграции</span>
										</li>
									</ul>
								</CardContent>
							</div>
							<CardContent className="pt-0">
								<Button className="w-full bg-primary/80 hover:bg-primary text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-lg py-6">
									Выбрать план
								</Button>
							</CardContent>
						</Card>

						<Card className="bg-card/60 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] flex flex-col justify-between h-full">
							<div>
								<CardHeader className="text-center pb-6">
									<CardTitle className="text-2xl font-semibold">Бизнес</CardTitle>
									<div className="mt-6">
										<span className="text-5xl font-bold text-foreground">1990₽</span>
										<p className="text-muted-foreground mt-2">в месяц</p>
									</div>
								</CardHeader>
								<CardContent className="pt-0">
									<ul className="space-y-4 mb-8">
										<li className="flex items-center">
											<div className="w-5 h-5 bg-primary rounded-full mr-4 flex-shrink-0"></div>
											<span className="text-foreground">Все из Профессионального</span>
										</li>
										<li className="flex items-center">
											<div className="w-5 h-5 bg-primary rounded-full mr-4 flex-shrink-0"></div>
											<span className="text-foreground">Доступ к API</span>
										</li>
										<li className="flex items-center">
											<div className="w-5 h-5 bg-primary rounded-full mr-4 flex-shrink-0"></div>
											<span className="text-foreground">Приоритетная поддержка</span>
										</li>
										<li className="flex items-center">
											<div className="w-5 h-5 bg-primary rounded-full mr-4 flex-shrink-0"></div>
											<span className="text-foreground">White label</span>
										</li>
									</ul>
								</CardContent>
							</div>
							<CardContent className="pt-0">
								<Button className="w-full bg-primary/80 hover:bg-primary text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-lg py-6">
									Связаться с нами
								</Button>
							</CardContent>
						</Card>
					</div>
				</div>
			</section>

			{/* Footer */}
			<footer className="border-t border-border bg-muted/30 py-12 px-4">
				<div className="container mx-auto max-w-6xl">
					<div className="grid md:grid-cols-4 gap-8">
						<div>
							<div className="flex items-center space-x-2 mb-4">
								<div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
									<Orbit className="h-4 w-4 text-white" />
								</div>
								<span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
									Orbita
								</span>
							</div>
							<p className="text-muted-foreground">
								Продвинутая финтех-платформа для самозанятых профессионалов и микробизнеса
							</p>
						</div>
						<div>
							<h4 className="font-semibold text-foreground mb-4">Продукт</h4>
							<ul className="space-y-2 text-muted-foreground">
								<li>
									<a href="#" className="hover:text-foreground transition-colors">
										Возможности
									</a>
								</li>
								<li>
									<a href="#" className="hover:text-foreground transition-colors">
										Тарифы
									</a>
								</li>
								<li>
									<a href="#" className="hover:text-foreground transition-colors">
										API
									</a>
								</li>
							</ul>
						</div>
						<div>
							<h4 className="font-semibold text-foreground mb-4">Поддержка</h4>
							<ul className="space-y-2 text-muted-foreground">
								<li>
									<a href="#" className="hover:text-foreground transition-colors">
										Помощь
									</a>
								</li>
								<li>
									<a href="#" className="hover:text-foreground transition-colors">
										Документация
									</a>
								</li>
								<li>
									<a href="#" className="hover:text-foreground transition-colors">
										Контакты
									</a>
								</li>
							</ul>
						</div>
						<div>
							<h4 className="font-semibold text-foreground mb-4">Компания</h4>
							<ul className="space-y-2 text-muted-foreground">
								<li>
									<a href="#" className="hover:text-foreground transition-colors">
										О нас
									</a>
								</li>
								<li>
									<a href="#" className="hover:text-foreground transition-colors">
										Блог
									</a>
								</li>
								<li>
									<a href="#" className="hover:text-foreground transition-colors">
										Карьера
									</a>
								</li>
							</ul>
						</div>
					</div>
					<div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
						<p>&copy; 2024 Orbita. Все права защищены.</p>
					</div>
				</div>
			</footer>
		</div>
	)
}
