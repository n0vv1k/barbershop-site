export default function About() {
    const items = [
        {
            title: "Точные формы",
            text: "Подбираем стрижку под форму лица, стиль и образ жизни клиента.",
        },
        {
            title: "Премиальный сервис",
            text: "Удобная запись, комфортная атмосфера и внимание к каждой детали.",
        },
        {
            title: "Сильная команда",
            text: "Опытные мастера, которые умеют работать как с классикой, так и с трендами.",
        },
    ];

    return (
        <section className="border-y border-white/10 bg-zinc-900/40">
            <div className="mx-auto grid max-w-7xl gap-6 px-6 py-16 lg:grid-cols-3 lg:px-8">
                {items.map((item) => (
                    <div
                        key={item.title}
                        className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-lg shadow-black/10"
                    >
                        <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                        <p className="mt-3 leading-7 text-zinc-400">{item.text}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}