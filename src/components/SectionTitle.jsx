export default function SectionTitle({ eyebrow, title, text }) {
    return (
        <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-amber-400">
                {eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {title}
            </h2>
            {text && <p className="mt-4 text-base leading-7 text-zinc-400">{text}</p>}
        </div>
    );
}