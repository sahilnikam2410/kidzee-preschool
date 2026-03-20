export default function PartnersMarquee() {
  const partners = ['🏅 NAEYC Aligned', '🎖️ ISO Certified', '🏆 Best Preschool Award', '📜 ECCE Guidelines', '🌟 Quality Assured', '🎓 Trained Faculty', '🛡️ Safe Infrastructure', '💡 Innovative Curriculum'];

  return (
    <section className="py-6 bg-white border-y border-gray-100 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...partners, ...partners].map((item, i) => (
          <span key={i} className="mx-8 text-gray font-semibold text-sm flex items-center gap-2 shrink-0">
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
