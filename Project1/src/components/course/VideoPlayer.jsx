import React, { useState } from 'react';
import {
  ChevronRight,
  PlayCircle,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Settings,
  Maximize,
  Bookmark,
  Share2,
  ThumbsUp,
  Star,
  Users,
  BookOpen,
  Clock,
  CheckCircle,
  MessageSquare,
  ThumbsDown
} from 'lucide-react';
import { courseData } from '../../data/courseContent';

export default function VideoPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState('Overview');
  const [notes, setNotes] = useState('');
  const [question, setQuestion] = useState('');
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [likes, setLikes] = useState(128);
  const [hasLiked, setHasLiked] = useState(false);

  // Mock Q&A data
  const [qaList, setQaList] = useState([
    {
      id: 1,
      user: 'Rahul Verma',
      userInitials: 'RV',
      question: 'Is it correct to say that an elevator in free fall is an inertial frame?',
      time: '2 hours ago',
      answers: [
        {
          id: 1,
          user: 'Dr. Priya Sharma',
          userInitials: 'PS',
          role: 'Teacher',
          text: 'No, Rahul. A free-falling elevator is accelerating due to gravity (g), so it is actually a non-inertial frame. However, from the perspective of general relativity, it behaves locally like an inertial frame (equivalence principle), which you will study in higher classes!',
          time: '1 hour ago'
        }
      ]
    },
    {
      id: 2,
      user: 'Aditi Rao',
      userInitials: 'AR',
      question: 'Why do we need a reference frame in the first place? Can we not just describe motion relative to empty space?',
      time: '1 day ago',
      answers: [
        {
          id: 1,
          user: 'Dr. Priya Sharma',
          userInitials: 'PS',
          role: 'Teacher',
          text: 'Great question, Aditi. Empty space has no landmarks, so we cannot define coordinates or measure distance/speed without choosing a reference point. A frame of reference gives us a origin and coordinate axes to make quantitative measurements.',
          time: '18 hours ago'
        }
      ]
    }
  ]);

  // Mock reviews
  const reviews = [
    {
      id: 1,
      name: 'Amit Patel',
      initials: 'AP',
      rating: 5,
      date: '3 days ago',
      text: 'Dr. Priya explains reference frames so easily! The animations and examples she uses are very helpful. Highly recommended for class 11 students.'
    },
    {
      id: 2,
      name: 'Sneha Reddy',
      initials: 'SR',
      rating: 5,
      date: '1 week ago',
      text: 'Loved the explanation of relative motion. The visual style and breakdown of Newton\'s laws are excellent. The progress tracker also keeps me motivated.'
    },
    {
      id: 3,
      name: 'Vikram Malhotra',
      initials: 'VM',
      rating: 4,
      date: '2 weeks ago',
      text: 'Very detailed lectures. The quiz questions were tricky but helped clarify my doubts on inertial frames. Looking forward to the next chapters.'
    }
  ];

  const handleSaveNotes = () => {
    if (notes.trim()) {
      alert('Notes saved successfully!');
    } else {
      alert('Please write some notes first.');
    }
  };

  const handleSubmitQuestion = (e) => {
    e.preventDefault();
    if (question.trim()) {
      const newQa = {
        id: qaList.length + 1,
        user: 'You',
        userInitials: 'U',
        question: question,
        time: 'Just now',
        answers: []
      };
      setQaList([newQa, ...qaList]);
      setQuestion('');
      alert('Question submitted successfully!');
    }
  };

  const toggleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  const handleLike = () => {
    if (hasLiked) {
      setLikes(likes - 1);
      setHasLiked(false);
    } else {
      setLikes(likes + 1);
      setHasLiked(true);
    }
  };

  return (
    <div className="w-full flex flex-col min-w-0">
      {/* BREADCRUMB */}
      <div className="flex items-center gap-[8px] mb-[20px] flex-wrap">
        <span className="text-[13px] text-[#6B7280] cursor-pointer hover:text-[#4F46E5] transition-all duration-300 font-sans">
          Home
        </span>
        <ChevronRight className="w-[14px] h-[14px] text-[#D1D5DB]" />
        <span className="text-[13px] text-[#6B7280] cursor-pointer hover:text-[#4F46E5] transition-all duration-300 font-sans">
          {courseData.grade}
        </span>
        <ChevronRight className="w-[14px] h-[14px] text-[#D1D5DB]" />
        <span className="text-[13px] text-[#6B7280] cursor-pointer hover:text-[#4F46E5] transition-all duration-300 font-sans">
          {courseData.subject}
        </span>
        <ChevronRight className="w-[14px] h-[14px] text-[#D1D5DB]" />
        <span className="text-[13px] text-[#1E1B4B] font-semibold font-sans">
          {courseData.title}
        </span>
      </div>

      {/* COURSE PROGRESS BAR */}
      <div className="w-full h-[4px] bg-[#F0EDFF] relative">
        <div
          className="h-full bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] rounded-r-[4px]"
          style={{ width: `${courseData.progress}%` }}
        />
      </div>

      {/* VIDEO PLAYER CONTAINER */}
      <div className="w-full bg-[#0F0A2E] rounded-[16px] overflow-hidden relative aspect-video mb-[20px] shadow-lg group">
        {/* VIDEO PLACEHOLDER */}
        <div className="w-full h-full bg-gradient-to-br from-[#1E1B4B] via-[#4F46E5] to-[#7C3AED] flex flex-col items-center justify-center gap-[16px] relative p-6">
          {/* Play Center Button */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-[72px] h-[72px] rounded-full bg-white/15 border-2 border-white/30 flex items-center justify-center cursor-pointer hover:bg-white/25 hover:scale-[1.05] transition-all duration-200 focus:outline-none"
          >
            {isPlaying ? (
              <Pause className="w-[36px] h-[36px] text-white" />
            ) : (
              <Play className="w-[36px] h-[36px] text-white fill-white translate-x-[2px]" />
            )}
          </button>

          {/* Topic Title */}
          <div className="text-[18px] text-white font-semibold text-center select-none font-sans drop-shadow-md">
            Reference Frames
          </div>

          {/* Duration */}
          <div className="text-[14px] text-white/60 select-none font-sans drop-shadow">
            18:20 minutes
          </div>
        </div>

        {/* VIDEO CONTROLS BAR */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-[20px] pt-[30px] pb-[16px] flex flex-col gap-[12px] opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {/* Progress Scrubber */}
          <div className="w-full h-[4px] bg-white/30 rounded-full cursor-pointer relative">
            <div className="absolute top-0 left-0 h-full w-[35%] bg-white rounded-full" />
          </div>

          {/* Controls Buttons */}
          <div className="flex items-center justify-between w-full">
            {/* Left Controls */}
            <div className="flex items-center gap-[12px]">
              <button className="text-white hover:text-indigo-200 transition-colors cursor-pointer">
                <SkipBack className="w-[18px] h-[18px]" />
              </button>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="text-white hover:text-indigo-200 transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-[20px] h-[20px]" />
                ) : (
                  <Play className="w-[20px] h-[20px] fill-white" />
                )}
              </button>
              <button className="text-white hover:text-indigo-200 transition-colors cursor-pointer">
                <SkipForward className="w-[18px] h-[18px]" />
              </button>
              <button className="text-white hover:text-indigo-200 transition-colors cursor-pointer">
                <Volume2 className="w-[18px] h-[18px]" />
              </button>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-[12px]">
              <span className="text-[12px] text-white font-mono font-medium">
                6:27 / 18:20
              </span>
              <button className="text-white hover:text-indigo-200 transition-colors cursor-pointer">
                <Settings className="w-[16px] h-[16px]" />
              </button>
              <button className="text-white hover:text-indigo-200 transition-colors cursor-pointer">
                <Maximize className="w-[16px] h-[16px]" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* COURSE INFO & TABS CARD */}
      <div className="w-full bg-white border border-[#F0EDFF] rounded-[20px] p-[24px] mb-6 shadow-sm">
        {/* COURSE INFO SECTION */}
        <div className="w-full mb-6">
        {/* Top row */}
        <div className="flex justify-between items-center mb-[16px]">
          {/* Left badge */}
          <span className="bg-[#4F46E5]/10 text-[#4F46E5] rounded-full px-[12px] py-[4px] text-[12px] font-bold uppercase tracking-[0.06em] font-sans">
            {courseData.subject}
          </span>

          {/* Right actions */}
          <div className="flex items-center gap-[16px]">
            <button
              onClick={toggleBookmark}
              className={`cursor-pointer transition-colors duration-300 focus:outline-none ${
                isBookmarked ? 'text-[#4F46E5]' : 'text-[#6B7280] hover:text-[#4F46E5]'
              }`}
            >
              <Bookmark className={`w-[20px] h-[20px] ${isBookmarked ? 'fill-[#4F46E5]' : ''}`} />
            </button>
            <button className="text-[#6B7280] hover:text-[#4F46E5] cursor-pointer transition-colors duration-300">
              <Share2 className="w-[20px] h-[20px]" />
            </button>
            <button
              onClick={handleLike}
              className={`flex items-center gap-[4px] cursor-pointer transition-colors duration-300 focus:outline-none ${
                hasLiked ? 'text-[#10B981]' : 'text-[#6B7280] hover:text-[#10B981]'
              }`}
            >
              <ThumbsUp className={`w-[20px] h-[20px] ${hasLiked ? 'fill-[#10B981]' : ''}`} />
              <span className="text-[13px] font-semibold">{likes}</span>
            </button>
          </div>
        </div>

        {/* Course title */}
        <h1 className="text-[22px] font-extrabold text-[#1E1B4B] tracking-tight mb-[12px] font-sans">
          {courseData.title}
        </h1>

        {/* Teacher row */}
        <div className="flex items-center gap-[12px] mb-[16px]">
          {/* Avatar */}
          <div className="w-[40px] h-[40px] rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-[14px] text-white font-bold font-sans shadow-sm select-none">
            {courseData.teacherInitials}
          </div>
          {/* Teacher details */}
          <div className="flex flex-col">
            <span className="text-[14px] font-bold text-[#1E1B4B] font-sans leading-none">
              {courseData.teacher}
            </span>
            <span className="text-[12px] text-[#6B7280] mt-[2px] font-sans">
              {courseData.teacherBio}
            </span>
          </div>
        </div>

        {/* Stats row */}
        <div className="flex items-center gap-[20px] flex-wrap text-sm border-b border-[#F0EDFF] pb-6">
          <div className="flex items-center gap-[6px]">
            <Star className="w-[15px] h-[15px] fill-amber-500 text-amber-500" />
            <span className="text-[14px] font-bold text-[#1E1B4B] font-sans">{courseData.rating}</span>
          </div>
          <div className="flex items-center gap-[6px]">
            <Users className="w-[15px] h-[15px] text-[#6B7280]" />
            <span className="text-[13px] text-[#6B7280] font-sans">{courseData.enrolled} enrolled</span>
          </div>
          <div className="flex items-center gap-[6px]">
            <BookOpen className="w-[15px] h-[15px] text-[#6B7280]" />
            <span className="text-[13px] text-[#6B7280] font-sans">{courseData.totalLessons} lessons</span>
          </div>
          <div className="flex items-center gap-[6px]">
            <Clock className="w-[15px] h-[15px] text-[#6B7280]" />
            <span className="text-[13px] text-[#6B7280] font-sans">6.5 hours</span>
          </div>
        </div>
      </div>

      {/* TABS SECTION */}
      <div className="w-full mt-[24px]">
        {/* Tab bar */}
        <div className="flex gap-0 border-b-2 border-[#F0EDFF]">
          {['Overview', 'Notes', 'Q&A', 'Reviews'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-[20px] py-[12px] text-[14px] font-medium cursor-pointer border-b-2 -mb-[2px] transition-all duration-200 focus:outline-none font-sans ${
                activeTab === tab
                  ? 'text-[#4F46E5] font-bold border-[#4F46E5]'
                  : 'text-[#6B7280] border-transparent hover:text-[#4F46E5]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* TAB CONTENT PANELS */}
        <div className="w-full">
          {activeTab === 'Overview' && (
            <div className="py-[24px] font-sans">
              <h2 className="text-[16px] font-bold text-[#1E1B4B] mb-[12px]">
                About This Course
              </h2>
              <p className="text-[14px] text-[#6B7280] leading-[1.8] mb-[20px]">
                Master the fundamental concepts of motion and Newton's laws of physics.
                This course covers everything from basic motion concepts to advanced
                applications, designed specifically for Grade 11 students preparing
                for board examinations.
              </p>

              <h2 className="text-[16px] font-bold text-[#1E1B4B] mt-[20px] mb-[12px]">
                What You Will Learn
              </h2>
              <ul className="list-none p-0 m-0">
                {[
                  'Understand reference frames and relative motion',
                  "Apply Newton's three laws to real-world problems",
                  'Solve problems involving friction and circular motion',
                  'Prepare effectively for board exam questions',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-[10px] mb-[10px] text-[14px] text-[#374151]">
                    <CheckCircle className="w-[16px] h-[16px] text-[#10B981] flex-shrink-0 mt-[2px]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'Notes' && (
            <div className="py-[24px] font-sans">
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Write your notes for this topic here..."
                className="w-full min-h-[200px] p-[16px] border-[1.5px] border-[#F0EDFF] rounded-[12px] text-[14px] text-[#1E1B4B] font-sans outline-none resize-y transition-all duration-300 focus:border-[#4F46E5] focus:ring-3 focus:ring-[#4F46E5]/8"
              />
              <button
                onClick={handleSaveNotes}
                className="bg-[#4F46E5] hover:bg-[#4338CA] text-white px-[24px] py-[10px] rounded-[10px] mt-[12px] font-semibold text-[14px] transition-all duration-300 cursor-pointer shadow-sm focus:outline-none"
              >
                Save Notes
              </button>
            </div>
          )}

          {activeTab === 'Q&A' && (
            <div className="py-[24px] font-sans">
              {/* Ask a Question Card */}
              <div className="bg-white border border-[#F0EDFF] rounded-[16px] p-[20px] shadow-sm mb-6">
                <h3 className="text-sm font-bold text-[#1E1B4B] mb-3">Ask a Question</h3>
                <form onSubmit={handleSubmitQuestion}>
                  <textarea
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Ask your doubt here..."
                    className="w-full min-h-[100px] p-[16px] border-[1.5px] border-[#F0EDFF] rounded-[12px] text-[14px] text-[#1E1B4B] font-sans outline-none resize-y transition-all duration-300 focus:border-[#4F46E5] focus:ring-3 focus:ring-[#4F46E5]/8 mb-3"
                  />
                  <button
                    type="submit"
                    className="bg-[#4F46E5] hover:bg-[#4338CA] text-white px-[24px] py-[10px] rounded-[10px] font-semibold text-[14px] transition-all duration-300 cursor-pointer shadow-sm focus:outline-none"
                  >
                    Submit Question
                  </button>
                </form>
              </div>

              {/* Sample Q&A items */}
              <div className="flex flex-col gap-5">
                {qaList.map((qa) => (
                  <div key={qa.id} className="border-b border-[#F0EDFF] pb-5 last:border-0 last:pb-0">
                    <div className="flex gap-3 mb-3">
                      <div className="w-[36px] h-[36px] rounded-full bg-indigo-50 border border-[#F0EDFF] flex items-center justify-center font-bold text-sm text-[#4F46E5] flex-shrink-0">
                        {qa.userInitials}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[14px] font-bold text-[#1E1B4B]">{qa.user}</span>
                          <span className="text-[11px] text-[#9CA3AF]">{qa.time}</span>
                        </div>
                        <p className="text-[14px] text-[#374151] mt-1">{qa.question}</p>
                      </div>
                    </div>

                    {qa.answers.map((ans) => (
                      <div key={ans.id} className="flex gap-3 pl-8 mt-3 bg-[#F8F7FF] p-3 rounded-lg border border-[#F0EDFF]/50">
                        <div className="w-[30px] h-[30px] rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center font-bold text-xs text-white flex-shrink-0">
                          {ans.userInitials}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[13px] font-bold text-[#1E1B4B]">{ans.user}</span>
                            <span className="bg-[#4F46E5]/10 text-[#4F46E5] text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded">
                              {ans.role}
                            </span>
                            <span className="text-[11px] text-[#9CA3AF]">{ans.time}</span>
                          </div>
                          <p className="text-[13.5px] text-[#6B7280] mt-1 leading-relaxed">{ans.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'Reviews' && (
            <div className="py-[24px] font-sans">
              {/* Rating summary */}
              <div className="flex flex-col items-center justify-center text-center p-6 bg-[#F8F7FF] rounded-[20px] border border-[#F0EDFF] mb-6">
                <span className="text-[44px] font-extrabold text-[#1E1B4B] leading-none mb-1">
                  {courseData.rating}
                </span>
                <div className="flex gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-[18px] h-[18px] fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <span className="text-[13px] text-[#6B7280]">
                  Based on {courseData.enrolled} reviews
                </span>
              </div>

              {/* Review cards */}
              <div className="flex flex-col gap-4">
                {reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-5 border border-[#F0EDFF] rounded-[20px] bg-white shadow-sm flex flex-col gap-3 transition-all duration-300 hover:shadow-md"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex gap-3 items-center">
                        <div className="w-[36px] h-[36px] rounded-full bg-gradient-to-tr from-[#7C3AED]/10 to-[#4F46E5]/10 border border-[#F0EDFF] flex items-center justify-center text-[#4F46E5] font-bold text-sm">
                          {rev.initials}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-[#1E1B4B]">{rev.name}</span>
                          <span className="text-[11px] text-[#9CA3AF]">{rev.date}</span>
                        </div>
                      </div>
                      <div className="flex gap-0.5">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-[14px] h-[14px] fill-amber-500 text-amber-500" />
                        ))}
                      </div>
                    </div>
                    <p className="text-[13.5px] text-[#6B7280] leading-relaxed">
                      {rev.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      </div>
    </div>
  );
}
