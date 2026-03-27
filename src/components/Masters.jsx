import SectionTitle from "./SectionTitle";
import { masters } from "../data/siteData";

export default function Masters() {
    return (
        <section id="masters" className="bg-zinc-900/40 py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <SectionTitle
                    eyebrow="Команда"
                    title="Мастера, которым доверяют стиль"
                    text="У каждого свой подход, но одна цель — чтобы ты вышел из кресла с идеальным результатом."
                />

                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {masters.map((master) => (
                        <div
                            key={master.name}
                            className="overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950"
                        >
                            <img
                                src={master.image}
                                alt={master.name}
                                className="h-80 w-full object-cover"
                            />
                            <div className="p-6">
                                <h3 className="text-2xl font-semibold text-white">
                                    {master.name}
                                </h3>
                                <p className="mt-1 text-amber-400">{master.role}</p>
                                <p className="mt-3 text-zinc-400">{master.experience}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}