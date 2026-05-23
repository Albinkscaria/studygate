"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const stories = [
  {
    name: "Parvathi Rajeev",
    from: "Kerala",
    quote: "No one can deny that Safeland International is Kerala's best German education consultancy. Their team helped me at every stage, from university applications to visa assistance. The German language institute also taught me well, which was essential for my entry into a new country.",
    highlight: "Kerala's best German education consultancy",
    role: "Student, Germany",
  },
  {
    name: "Eldho Antony",
    from: "Kerala",
    quote: "Safeland International is the best German education consultancy in Kerala — the top German immigration consultancy and the best German language institute. In my experience, Safeland provides the best German assistance compared to many other agencies I have consulted.",
    highlight: "Best German language institute",
    role: "Student, Germany",
  },
  {
    name: "Shilpa Sivadas",
    from: "Kerala",
    quote: "Best German education and immigration service in Kerala. All members are very professional and dedicated, nothing is done carelessly. A lot of support was provided from the application to the university to the visa process.",
    highlight: "Excellent customer service",
    role: "Student, Germany",
  },
];

const googleReviews = [
  { name: "Siva Ganga", rating: 5, text: "I had a very good time with Safeland and staffs are so friendly that i felt so comfortable and easy in learning german especially Amil mam has my heart❤️!! Thank you so much for your service.", time: "a year ago" },
  { name: "Vijesh Surendran", rating: 5, text: "Best German Language Institute in Kerala: I'm so grateful to Safeland Language Academy for providing me with the best German language training. The teachers are highly qualified and patient.", time: "a year ago" },
  { name: "Gopika Nath", rating: 5, text: "Their team was extremely professional, knowledgeable, and supportive throughout my entire study abroad process. From helping me shortlist universities to assisting with my visa application, they ensured everything was smooth and stress-free.", time: "a year ago" },
  { name: "Baneesh Jude", rating: 5, text: "Safeland International has been an incredible support system throughout my journey to Germany. Their team of experts provided exceptional guidance and support, from university application to visa processing.", time: "a year ago" },
  { name: "Ijaz Ahammed", rating: 5, text: "My experience at Safeland Language Academy was fantastic. The teachers are knowledgeable and friendly, making the learning process enjoyable. The flexible class timings and individual attention were very helpful.", time: "a year ago" },
  { name: "Anjana Kannan", rating: 5, text: "If you wish to build your career in Germany, I strongly recommend Safeland International. They are exclusively for Germany. Great support and is always available for any queries.", time: "2 years ago" },
  { name: "hareesh vh kongad", rating: 5, text: "Their team was incredibly helpful and knowledgeable throughout my entire study abroad journey to Germany. They guided me through the complex visa process and helped me find the perfect university program.", time: "a year ago" },
  { name: "Fathima Irfana", rating: 5, text: "Excellent service and quality teaching. Good education service environment.", time: "a year ago" },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} viewBox="0 0 16 16" className="w-3 h-3" fill={s <= rating ? "#8B6F5E" : "none"} stroke="#8B6F5E" strokeWidth="1">
          <path d="M8 1l1.8 3.6L14 5.3l-3 2.9.7 4.1L8 10.4l-3.7 1.9.7-4.1-3-2.9 4.2-.7z" />
        </svg>
      ))}
    </div>
  );
}

function StoryCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % stories.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const story = stories[active];

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.5 }}
        >
          <div className="glass rounded-sm p-6 sm:p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-dusty-taupe/20 border border-dusty-taupe/30 flex items-center justify-center shrink-0">
                <span className="font-clash font-bold text-dusty-taupe text-lg">
                  {story.name.split(" ").map((n: string) => n[0]).join("")}
                </span>
              </div>
              <div>
                <div className="font-jakarta font-semibold text-dust-grey">{story.name}</div>
                <div className="font-satoshi text-xs text-stone-brown">{story.from}</div>
                <StarRating rating={5} />
              </div>
            </div>
            <div className="inline-flex items-center gap-2 bg-dusty-taupe/10 border border-dusty-taupe/20 rounded-sm px-3 py-1.5 mb-4">
              <span className="text-dusty-taupe text-xs">★</span>
              <span className="font-satoshi text-xs text-dusty-taupe">{story.highlight}</span>
            </div>
            <div className="font-satoshi text-xs text-stone-brown">{story.role}</div>
          </div>
          <div>
            <div className="font-clash text-4xl text-dusty-taupe/30 mb-2 leading-none">&ldquo;</div>
            <blockquote className="font-satoshi text-base lg:text-lg text-dust-grey leading-relaxed mb-4">
              {story.quote}
            </blockquote>
            <div className="font-clash text-4xl text-dusty-taupe/30 text-right leading-none">&rdquo;</div>
            <div className="flex items-center gap-2 mt-4">
              <div className="w-2 h-2 rounded-full bg-dusty-taupe animate-pulse" />
              <span className="font-satoshi text-sm text-stone-brown">— {story.name}</span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="flex gap-2 mt-8 justify-center">
        {stories.map((_, index) => (
          <button
            key={index}
            onClick={() => setActive(index)}
            className={`transition-all duration-300 rounded-full ${
              index === active ? "w-6 h-2 bg-dusty-taupe" : "w-2 h-2 bg-stone-brown/30 hover:bg-dusty-taupe/50"
            }`}
          />
        ))}
      </div>
    </>
  );
}

export function Stories() {
  return (
    <section id="reviews" className="py-16 sm:py-24 bg-bg">
      <div className="max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-6xl xl:max-w-7xl 2xl:max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        {/* Header */}
        <div className="mb-16">
          <motion.p
            className="font-satoshi text-xs tracking-[0.25em] uppercase text-dusty-taupe mb-4"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          >
            Student Stories
          </motion.p>
          <motion.h2
            className="font-clash font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-dust-grey"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
          >
            What Our Students<br /><span className="text-gradient">Say About Us.</span>
          </motion.h2>
        </div>

        {/* Featured testimonials — auto-rotating carousel */}
        <div className="mb-20">
          <StoryCarousel />
        </div>

        {/* Google Reviews section */}
        <div>
          <motion.div
            className="flex items-center gap-4 mb-8"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass rounded-sm px-5 py-3 flex items-center gap-3">
              <span className="font-clash font-bold text-3xl text-dust-grey">4.7</span>
              <div>
                <StarRating rating={5} />
                <div className="font-satoshi text-xs text-stone-brown mt-1">powered by Google</div>
              </div>
            </div>
            <div>
              <div className="font-clash font-semibold text-xl text-dust-grey">Safeland International</div>
              <div className="font-satoshi text-xs text-stone-brown">Kerala&apos;s most reviewed Germany consultancy</div>
            </div>
          </motion.div>

          {/* Review cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {googleReviews.map((review, i) => (
              <motion.div
                key={i}
                className="bg-surface border border-warm rounded-sm p-5 hover:border-dusty-taupe/30 transition-all duration-300 hover:shadow-[0_8px_32px_rgba(139,111,94,0.10)] hover:-translate-y-1"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-dusty-taupe/15 flex items-center justify-center shrink-0">
                    <span className="font-clash font-bold text-dusty-taupe text-xs">
                      {review.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <div className="font-jakarta font-medium text-dust-grey text-xs">{review.name}</div>
                    <div className="font-satoshi text-[10px] text-stone-brown">{review.time}</div>
                  </div>
                </div>
                <StarRating rating={review.rating} />
                <p className="font-satoshi text-xs text-stone-brown leading-relaxed mt-2 line-clamp-4">
                  {review.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
