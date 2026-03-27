import { Star } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { reviews } from "../data/siteData";

export default function Reviews() {
    return (
        <section id="reviews" className="bg-zinc-900/40 py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <SectionTitle
                    eyebrow="Отзывы"
                    title="Что говорят клиенты"
                    text="Ставим качество выше случайного результата — поэтому к нам возвращаются снова и снова."
                />

                <div className="grid gap-6 lg:grid-cols-3">
                    {reviews.map((review) => (
                        <div
                            key={review.name}
                            className="rounded-[2rem] border border-white/10 bg-zinc-950 p-8"
                        >
                            <div className="mb-5 flex gap-1 text-amber-400">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star key={i} className="h-5 w-5 fill-current" />
                                ))}
                            </div>

                            <p className="text-lg leading-8 text-zinc-300">“{review.text}”</p>
                            <p className="mt-6 font-semibold text-white">— {review.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}   