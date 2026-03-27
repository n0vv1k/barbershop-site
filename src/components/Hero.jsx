import { ChevronRight, Clock3, MapPin } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.16),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.06),transparent_25%)]" />

            <div className="mx-auto grid min-h-[88vh] max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
                <div className="relative z-10">
                    <p className="mb-5 inline-flex rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-sm font-medium text-amber-300">
                        Классика, стиль и сервис в одном месте
                    </p>

                    <h1 className="max-w-2xl text-5xl font-black leading-none tracking-tight text-white sm:text-6xl lg:text-7xl">
                        Барбершоп,
                        <span className="block text-amber-400">
                            куда хочется возвращаться
                        </span>
                    </h1>

                    <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-400">
                        Современные мужские стрижки, оформление бороды и атмосфера
                        настоящего барбершопа. Работаем быстро, точно и со вкусом.
                    </p>

                    <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                        <a
                            href="#booking"
                            className="inline-flex items-center justify-center rounded-2xl bg-amber-400 px-6 py-4 text-base font-semibold text-zinc-950 transition hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-amber-400/20"
                        >
                            Записаться онлайн
                            <ChevronRight className="ml-2 h-5 w-5" />
                        </a>

                        <a
                            href="#services"
                            className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-base font-semibold text-white transition hover:bg-white/10"
                        >
                            Посмотреть услуги
                        </a>
                    </div>

                    <div className="mt-10 grid max-w-xl grid-cols-3 gap-4">
                        {[
                            ["7 дней", "в неделю"],
                            ["4.9/5", "средняя оценка"],
                            ["1500+", "довольных клиентов"],
                        ].map(([value, label]) => (
                            <div
                                key={value}
                                className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
                            >
                                <p className="text-2xl font-bold text-white">{value}</p>
                                <p className="mt-1 text-sm text-zinc-400">{label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="relative z-10">
                    <div className="relative mx-auto max-w-xl overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900 shadow-2xl shadow-black/40">
                        <img
                            src="/images/hero.jpg"
                            alt="Интерьер барбершопа"
                            className="h-[620px] w-full object-cover"
                        />

                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950 via-zinc-950/75 to-transparent p-6">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">
                                    <div className="flex items-center gap-2 text-amber-400">
                                        <Clock3 className="h-4 w-4" />
                                        <span className="text-sm font-medium">Сегодня открыты</span>
                                    </div>
                                    <p className="mt-2 text-lg font-semibold text-white">
                                        10:00 — 22:00
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">
                                    <div className="flex items-center gap-2 text-amber-400">
                                        <MapPin className="h-4 w-4" />
                                        <span className="text-sm font-medium">Центр города</span>
                                    </div>
                                    <p className="mt-2 text-lg font-semibold text-white">
                                        ул. Братьев, 24
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}