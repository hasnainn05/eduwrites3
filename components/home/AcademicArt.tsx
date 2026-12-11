/**
 * Decorative drawing beside the order form: purple books with a graduation
 * cap and a laurel branch. A static image (public/images/academic-art.svg),
 * so it is cached by the browser and only downloaded where it is shown.
 */
export default function AcademicArt({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={className}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/academic-art.svg" alt="" width={470} height={420} loading="lazy" decoding="async" />
    </div>
  );
}
