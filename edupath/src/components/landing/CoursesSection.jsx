import { useState } from 'react';
import {
  Calculator,
  Zap,
  FlaskConical,
  Microscope,
  Crown,
  BookOpen,
  Users,
  ArrowRight,
  Star,
} from 'lucide-react';

const coursesData = [
  {
    id: 1,
    title: 'Algebra & Equations',
    grade: 'Grade 10',
    subject: 'Maths',
    teacher: 'Mr. Ravi Kumar',
    teacherInitials: 'RK',
    lessons: 24,
    enrolled: 1240,
    rating: 4.8,
    isPremium: false,
    gradient: 'linear-gradient(135deg, #667EEA, #764BA2)',
    icon: 'Calculator',
    subjectColor: '#4F46E5',
  },
  {
    id: 2,
    title: 'Laws of Motion',
    grade: 'Grade 11',
    subject: 'Physics',
    teacher: 'Dr. Priya Sharma',
    teacherInitials: 'PS',
    lessons: 20,
    enrolled: 980,
    rating: 4.9,
    isPremium: true,
    gradient: 'linear-gradient(135deg, #4776E6, #8E54E9)',
    icon: 'Zap',
    subjectColor: '#F59E0B',
  },
  {
    id: 3,
    title: 'Organic Chemistry Basics',
    grade: 'Grade 12',
    subject: 'Chemistry',
    teacher: 'Mrs. Kavitha Nair',
    teacherInitials: 'KN',
    lessons: 18,
    enrolled: 756,
    rating: 4.7,
    isPremium: true,
    gradient: 'linear-gradient(135deg, #0BA360, #3CBA92)',
    icon: 'FlaskConical',
    subjectColor: '#10B981',
  },
  {
    id: 4,
    title: 'Introduction to Science',
    grade: 'Grade 6',
    subject: 'General Science',
    teacher: 'Mr. Suresh Patel',
    teacherInitials: 'SP',
    lessons: 16,
    enrolled: 2100,
    rating: 4.6,
    isPremium: false,
    gradient: 'linear-gradient(135deg, #11998E, #38EF7D)',
    icon: 'Microscope',
    subjectColor: '#3B82F6',
  },
  {
    id: 5,
    title: 'Trigonometry Mastery',
    grade: 'Grade 11',
    subject: 'Maths',
    teacher: 'Mr. Ravi Kumar',
    teacherInitials: 'RK',
    lessons: 22,
    enrolled: 1560,
    rating: 4.9,
    isPremium: false,
    gradient: 'linear-gradient(135deg, #667EEA, #764BA2)',
    icon: 'Calculator',
    subjectColor: '#4F46E5',
  },
  {
    id: 6,
    title: 'Thermodynamics',
    grade: 'Grade 12',
    subject: 'Physics',
    teacher: 'Dr. Priya Sharma',
    teacherInitials: 'PS',
    lessons: 26,
    enrolled: 890,
    rating: 4.8,
    isPremium: true,
    gradient: 'linear-gradient(135deg, #4776E6, #8E54E9)',
    icon: 'Zap',
    subjectColor: '#F59E0B',
  },
  {
    id: 7,
    title: 'Chemical Bonding',
    grade: 'Grade 10',
    subject: 'Chemistry',
    teacher: 'Mrs. Kavitha Nair',
    teacherInitials: 'KN',
    lessons: 14,
    enrolled: 1100,
    rating: 4.7,
    isPremium: false,
    gradient: 'linear-gradient(135deg, #0BA360, #3CBA92)',
    icon: 'FlaskConical',
    subjectColor: '#10B981',
  },
  {
    id: 8,
    title: 'Basic Mathematics',
    grade: 'Grade 5',
    subject: 'Maths',
    teacher: 'Mr. Arjun Mehta',
    teacherInitials: 'AM',
    lessons: 30,
    enrolled: 3200,
    rating: 4.9,
    isPremium: false,
    gradient: 'linear-gradient(135deg, #667EEA, #764BA2)',
    icon: 'Calculator',
    subjectColor: '#4F46E5',
  },
];

const grades = [
  'All Grades',
  'Grade 3',
  'Grade 4',
  'Grade 5',
  'Grade 6',
  'Grade 7',
  'Grade 8',
  'Grade 9',
  'Grade 10',
  'Grade 11',
  'Grade 12',
];

const iconMap = {
  Calculator,
  Zap,
  FlaskConical,
  Microscope,
};

export default function CoursesSection() {
  const [selectedGrade, setSelectedGrade] = useState('All Grades');

  const filteredCourses =
    selectedGrade === 'All Grades'
      ? coursesData
      : coursesData.filter((c) => c.grade === selectedGrade);

  return (
    <section className="bg-white py-24 px-6 flex justify-center w-full">
      <div className="max-w-[1280px] w-full flex flex-col items-center">
        {/* Section Header */}
        <div className="text-center flex flex-col items-center">
          <div className="inline-block text-[13px] font-bold text-[#4F46E5] uppercase tracking-[0.08em] bg-[#4F46E5]/[0.08] border border-[#4F46E5]/15 rounded-full px-4 py-[5px] mb-4">
            Popular Courses
          </div>
          <h2
            className="font-extrabold text-[#1E1B4B] tracking-tight mb-3"
            style={{ fontSize: 'clamp(28px, 3.5vw, 40px)' }}
          >
            Explore Our Top Courses
          </h2>
          <p className="text-base text-[#6B7280] mb-12">
            Curated by expert teachers, covering every subject from Grade 3 to 12.
          </p>
        </div>

        {/* Grade Filter Bar */}
        <div className="flex flex-wrap gap-2 justify-center mb-12 max-w-4xl">
          {grades.map((grade) => {
            const isActive = selectedGrade === grade;
            return (
              <button
                key={grade}
                onClick={() => setSelectedGrade(grade)}
                className={`text-[13px] font-semibold px-5 py-2 rounded-full cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95 ${
                  isActive
                    ? 'bg-[#4F46E5] border border-[#4F46E5] text-white shadow-[0_4px_12px_rgba(79,70,229,0.3)]'
                    : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:border-[#4F46E5] hover:text-[#4F46E5]'
                }`}
              >
                {grade}
              </button>
            );
          })}
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full">
          {filteredCourses.map((course) => {
            const IconComponent = iconMap[course.icon];
            const filledStars = course.rating >= 4.5 ? 5 : 4;

            return (
              <div
                key={course.id}
                className="bg-white border border-[#F0EDFF] rounded-[20px] overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.04),0_4px_16px_rgba(79,70,229,0.05)] cursor-pointer hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(79,70,229,0.15)] transition-all duration-300 flex flex-col justify-between"
              >
                {/* Thumbnail */}
                <div
                  className="h-40 relative overflow-hidden flex items-center justify-center"
                  style={{ background: course.gradient }}
                >
                  <div className="absolute inset-0 bg-black/10" />

                  {/* Subject icon in center */}
                  {IconComponent && (
                    <IconComponent
                      size={36}
                      className="text-white relative z-10"
                      style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.3))' }}
                    />
                  )}

                  {/* Grade badge */}
                  <div className="absolute top-3 left-3 bg-black/35 backdrop-blur-[8px] border border-white/20 rounded-full px-3 py-1 text-[11px] text-white font-semibold">
                    {course.grade}
                  </div>

                  {/* Premium badge */}
                  {course.isPremium && (
                    <div className="absolute top-3 right-3 bg-gradient-to-r from-[#F59E0B] to-[#EF4444] rounded-full px-[10px] py-1 flex items-center gap-1">
                      <Crown size={11} className="text-white" />
                      <span className="text-[11px] text-white font-bold">Premium</span>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Subject label */}
                    <div
                      className="text-[11px] font-bold uppercase tracking-[0.06em] mb-2"
                      style={{ color: course.subjectColor }}
                    >
                      {course.subject}
                    </div>

                    {/* Title */}
                    <h3 className="text-[15px] font-bold text-[#1E1B4B] leading-snug mb-3 line-clamp-2 min-h-[42px]">
                      {course.title}
                    </h3>

                    {/* Teacher row */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-[26px] h-[26px] rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-[9px] text-white font-bold">
                        {course.teacherInitials}
                      </div>
                      <span className="text-[13px] text-[#6B7280] font-medium">
                        {course.teacher}
                      </span>
                    </div>

                    {/* Rating row */}
                    <div className="flex items-center gap-[6px] mb-4">
                      <div className="flex items-center gap-[2px]">
                        {[1, 2, 3, 4, 5].map((starIdx) => (
                          <Star
                            key={starIdx}
                            size={13}
                            className={
                              starIdx <= filledStars ? 'text-[#F59E0B]' : 'text-[#E5E7EB]'
                            }
                            fill={starIdx <= filledStars ? '#F59E0B' : 'transparent'}
                          />
                        ))}
                      </div>
                      <span className="text-[13px] font-bold text-[#1E1B4B]">
                        {course.rating}
                      </span>
                      <span className="text-[12px] text-[#6B7280]">(1.2k)</span>
                    </div>
                  </div>

                  <div>
                    {/* Divider line */}
                    <div className="h-[1px] bg-[#F0EDFF] mb-[14px]" />

                    {/* Bottom row */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-[13px] text-[#6B7280]">
                        <BookOpen size={14} />
                        <span>{course.lessons} lessons</span>
                      </div>
                      <div className="flex items-center gap-1 text-[13px] text-[#6B7280]">
                        <Users size={14} />
                        <span>{course.enrolled} enrolled</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Courses Button */}
        <button className="mt-12 bg-white border-2 border-[#4F46E5] text-[#4F46E5] text-[15px] font-semibold px-9 py-[14px] rounded-xl inline-flex items-center gap-2 cursor-pointer hover:bg-[#4F46E5] hover:text-white hover:scale-105 active:scale-95 transition-all duration-200 shadow-sm hover:shadow-md">
          View All Courses
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}
