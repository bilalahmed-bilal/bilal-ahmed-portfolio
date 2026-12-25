export function PageHero({ title, text }: { title: string; text: string }) {
  return (
    <section className="page-hero">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <h1 className="max-w-4xl text-balance text-4xl font-bold sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">{text}</p>
      </div>
    </section>
  );
}
