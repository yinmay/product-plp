export function PromoBanner({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <aside className="relative col-span-full overflow-hidden rounded-xl bg-[#fff0da] px-5 py-7 sm:px-10 sm:py-10">
      <div
        aria-hidden
        className="absolute -right-10 -bottom-20 size-48 rounded-full border-[36px] border-orange bg-brand sm:-bottom-36 sm:right-8 sm:size-96 sm:border-[72px]"
      />
      <div className="relative max-w-[65%]">
        <h2 className="text-xl font-extrabold tracking-tight sm:text-3xl">
          {title}
        </h2>
        <p className="mt-2 text-sm sm:text-base">{description}</p>
      </div>
    </aside>
  );
}
