import { Clock3 } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { services } from "../data/siteData";

export default function Services() {
    return (
        <section id="services" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
            <SectionTitle
                eyebrow="Услуги"
                title="Все, что нужно для уверенного образа"
                text="Фокусируемся на качестве, комфорте и результате, который действительно подходит клиенту."
            />

            <div className="grid gap-6 lg:grid-cols-2">
                {services.map((service) => (
                    <div
                        key={service.title}
                        className="group rounded-[2rem] border border-white/10 bg-zinc-900/70 p-8 transition hover:-translate-y-1 hover:border-amber-400/30 hover:bg-zinc-900"
                    >
                        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
                            <div>
                                <h3 className="text-2xl font-semibold text-white">
                                    {service.title}
                                </h3>
                                <p className="mt-3 inline-flex items-center gap-2 text-sm text-zinc-400">
                                    <Clock3 className="h-4 w-4" />
                                    {service.time}
                                </p>
                            </div>

                            <div className="rounded-2xl bg-white/5 px-4 py-3 text-right">
                                <p className="text-sm text-zinc-500">Стоимость</p>
                                <p className="text-xl font-bold text-amber-400">
                                    {service.price}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}