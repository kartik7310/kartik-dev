export function AboutSection() {
  return (
    <section id="about">
      <div className="section-container grid gap-5 sm:grid-cols-[1fr_2fr] sm:gap-12">
        <h2 className="font-display text-4xl sm:text-5xl">About me</h2>
        <div className="max-w-2xl space-y-4 text-[var(--text-secondary)]">
          <p>
            I completed my BCA at Maa Shakumbari University in 2026. During my internship
            at AreKiv Global, I built REST APIs, worked on booking flows, and integrated Razorpay payments.
          </p>
          <p>
            That work got me thinking about what happens when two people try to book the same
            slot, or when a payment notification arrives twice. Those are the kinds of problems
            I like working through.
          </p>
        </div>
      </div>
    </section>
  );
}
