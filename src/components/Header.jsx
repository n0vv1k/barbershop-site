import { Scissors, Menu } from "lucide-react";

export default function Header() {
    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-400 text-zinc-950 shadow-lg shadow-amber-400/20">
                        <Scissors className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-lg font-bold tracking-wide text-white">BROOKLYN</p>
                        <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                            Barbershop
                        </p>
                    </div>
                </div>

                <nav className="hidden items-center gap-8 text-sm text-zinc-300 md:flex">
                    <a href="#services" className="transition hover:text-white">
                        Услуги
                    </a>
                    <a href="#masters" className="transition hover:text-white">
                        Мастера
                    </a>
                    <a href="#gallery" className="transition hover:text-white">
                        Галерея
                    </a>
                    <a href="#reviews" className="transition hover:text-white">
                        Отзывы
                    </a>
                    <a href="#contacts" className="transition hover:text-white">
                        Контакты
                    </a>
                </nav>

                <div className="flex items-center gap-3">
                    <a
                        href="#booking"
                        className="hidden rounded-2xl bg-amber-400 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-amber-400/20 sm:inline-flex"
                    >
                        Записаться
                    </a>
                    <button className="inline-flex rounded-xl border border-white/10 p-2 text-zinc-300 md:hidden">
                        <Menu className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </header>
    );
}