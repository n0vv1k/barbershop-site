import SectionTitle from "./SectionTitle";
import { gallery } from "../data/siteData";

export default function Gallery() {
    return (
        <section id="gallery" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
            <SectionTitle
                eyebrow="Галерея"
                title="Работы и атмосфера"
                text="Лаконичный интерьер, уверенный стиль и внимание к деталям в каждом образе."
            />

            <div className="grid gap-6 sm:grid-cols-2">
                {gallery.map((image, index) => (
                    <div
                        key={image}
                        className={`overflow-hidden rounded-[2rem] border border-white/10 ${index === 0 || index === 3 ? "sm:h-[420px]" : "sm:h-[320px]"
                            }`}
                    >
                        <img
                            src={image}
                            alt={`Работа барбершопа ${index + 1}`}
                            className="h-full w-full object-cover transition duration-500 hover:scale-105"
                        />
                    </div>
                ))}
            </div>
        </section>
    );
}