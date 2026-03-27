import { Scissors, Phone, MapPin, Clock3 } from "lucide-react";

export default function Footer() {
    return (
        <footer id="contacts" className="border-t border-white/10 bg-zinc-950">
            <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-3 lg:px-8">
                <div>
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-400 text-zinc-950">
                            <Scissors className="h-5 w-5" />
                        </div>
                        <div>
                            <p className="text-lg font-bold tracking-wide text-white">BROOKLYN</p>
                            <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                                Barbershop
                            </p>
                        </div>
                    </div>

                    <p className="mt-5 max-w-sm leading-7 text-zinc-400">
                        Пространство для мужчин, которые ценят стиль, комфорт и уверенность
                        в результате.
                    </p>
                </div>

                <div>
                    <h3 className="text-lg font-semibold text-white">Контакты</h3>
                    <div className="mt-5 space-y-4 text-zinc-400">
                        <p className="flex items-center gap-3">
                            <Phone className="h-5 w-5 text-amber-400" />
                            +7 (999) 123-45-67
                        </p>
                        <p className="flex items-center gap-3">
                            <MapPin className="h-5 w-5 text-amber-400" />
                            Москва, ул. Братьев, 24
                        </p>
                        <p className="flex items-center gap-3">
                            <Clock3 className="h-5 w-5 text-amber-400" />
                            Ежедневно, 10:00 — 22:00
                        </p>
                    </div>
                </div>

                <div>
                    <h3 className="text-lg font-semibold text-white">Соцсети</h3>
                    <div className="mt-5 flex gap-4">
                        <a
                            href="#"
                            className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-zinc-300 transition hover:bg-white/10 hover:text-white"
                        >
                            <span className="text-sm font-semibold">IG</span>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}