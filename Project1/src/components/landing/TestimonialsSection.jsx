import { useEffect, useState, useRef } from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Aarav Sharma',
    initials: 'AS',
    avatarGradient: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
    grade: 'Grade 11 Student',
    review:
      'Project1 completely changed how I study Physics. The video lessons are clear and the topic quizzes after each lesson really help me remember everything.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Sneha Reddy',
    initials: 'SR',
    avatarGradient: 'linear-gradient(135deg, #EC4899, #F43F5E)',
    grade: 'Grade 12 Student',
    review:
      'The question paper generator is incredible. I generated 3 full Chemistry papers in 10 minutes before my board exam. Scored 94 marks!',
    rating: 5,
  },
  {
    id: 3,
    name: 'Karan Mehta',
    initials: 'KM',
    avatarGradient: 'linear-gradient(135deg, #10B981, #059669)',
    grade: 'Grade 10 Student',
    review:
      'I love how the progress tracker shows exactly where I am in each subject. It keeps me motivated to complete more lessons every day.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Divya Nair',
    initials: 'DN',
    avatarGradient: 'linear-gradient(135deg, #F59E0B, #EF4444)',
    grade: 'Grade 9 Student',
    review:
      'The AI chatbot helped me understand trigonometry concepts I was struggling with for weeks. It explains things so simply!',
    rating: 5,
  },
  {
    id: 5,
    name: 'Rohan Patel',
    initials: 'RP',
    avatarGradient: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
    grade: 'Grade 11 Student',
    review:
      'Best learning platform for PCM students. The Physics and Chemistry content is exactly aligned with what we study in school.',
    rating: 5,
  },
  {
    id: 6,
    name: 'Ananya Singh',
    initials: 'AN',
    avatarGradient: 'linear-gradient(135deg, #8B5CF6, #6D28D9)',
    grade: 'Grade 12 Student',
    review:
      'Project1 helped me go from 55% to 88% in Maths in just 2 months. The structured lessons and regular quizzes make all the difference.',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#F8F7FF] py-24 px-6 flex justify-center w-full"
    >
      <div className="max-w-[1280px] w-full flex flex-col items-center">
        {/* Section Header */}
        <div className="text-center flex flex-col items-center">
          <div className="inline-block text-[13px] font-bold text-[#4F46E5] uppercase tracking-[0.08em] bg-[#4F46E5]/[0.08] border border-[#4F46E5]/15 rounded-full px-4 py-[5px] mb-4">
            Student Reviews
          </div>
          <h2
            className="font-extrabold text-[#1E1B4B] tracking-tight mb-3"
            style={{ fontSize: 'clamp(28px, 3.5vw, 40px)' }}
          >
            What Our Students Say
          </h2>
          <p className="text-base text-[#6B7280] mb-16">
            Real results from real students across India.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {testimonials.map((t, idx) => (
            <div
              key={t.id}
              className={`bg-white border border-[#F0EDFF] rounded-[20px] p-8 shadow-[0_1px_3px_rgba(0,0,0,0.04),0_4px_16px_rgba(79,70,229,0.05)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(79,70,229,0.12)] transition-all duration-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{
                transitionDuration: '500ms',
                transitionDelay: `${idx * 80}ms`,
              }}
            >
              {/* Card Top Row */}
              <div className="flex justify-between items-start mb-5">
                {/* Left - Avatar + Name */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-base text-white font-bold"
                    style={{ background: t.avatarGradient }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <h4 className="text-[15px] font-bold text-[#1E1B4B] leading-tight">
                      {t.name}
                    </h4>
                    <p className="text-[13px] text-[#6B7280] mt-[2px]">{t.grade}</p>
                  </div>
                </div>

                {/* Right - Star Rating */}
                <div className="flex items-center gap-[2px]">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className="text-[#F59E0B]"
                      fill="#F59E0B"
                    />
                  ))}
                </div>
              </div>

              {/* Quote Icon */}
              <Quote size={32} className="text-[#4F46E5]/15 mb-3" />

              {/* Review Text */}
              <p className="text-[15px] text-[#374151] leading-relaxed italic">
                &ldquo;{t.review}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
