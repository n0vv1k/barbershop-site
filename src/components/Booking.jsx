export default function Booking() {
    return (
        <section id="booking" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
            <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-gradient-to-br from-amber-400 to-amber-300 p-8 shadow-2xl shadow-amber-500/10 lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-800/70">
                        Онлайн-запись
                    </p>
                    <h2 className="mt-4 text-4xl font-black tracking-tight text-zinc-950 sm:text-5xl">
                        Запишись на удобное время уже сегодня
                    </h2>
                    <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-800/80">
                        Оставь заявку, и мы свяжемся с тобой для подтверждения записи.
                    </p>
                </div>

                <form className="space-y-4 rounded-[2rem] bg-zinc-950 p-6 shadow-xl">
                    <input
                        type="text"
                        placeholder="Ваше имя"
                        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none placeholder:text-zinc-500 focus:border-amber-400"
                    />

                    <input
                        type="tel"
                        placeholder="Телефон"
                        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none placeholder:text-zinc-500 focus:border-amber-400"
                    />

                    <select className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none focus:border-amber-400">
                        <option className="bg-zinc-900">Выберите услугу</option>
                        <option className="bg-zinc-900">Мужская стрижка</option>
                        <option className="bg-zinc-900">Стрижка + борода</option>
                        <option className="bg-zinc-900">Оформление бороды</option>
                        <option className="bg-zinc-900">Королевское бритье</option>
                    </select>

                    <button
                        type="button"
                        className="w-full rounded-2xl bg-amber-400 px-5 py-4 text-base font-semibold text-zinc-950 transition hover:brightness-95"
                    >
                        Оставить заявку
                    </button>
                </form>
            </div>
        </section>
    );
}