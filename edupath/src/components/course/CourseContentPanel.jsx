import React, { useState } from 'react';
import {
  ChevronDown,
  CheckCircle,
  PlayCircle,
  Lock,
  ClipboardList,
  Download,
  Share2
} from 'lucide-react';
import { courseData } from '../../data/courseContent';

export default function CourseContentPanel() {
  // Toggle states for chapters, chapter 1 expanded by default
  const [expandedChapters, setExpandedChapters] = useState({
    1: true,
  });

  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedTopicId, setSelectedTopicId] = useState(null);

  const toggleChapter = (chapterId) => {
    setExpandedChapters((prev) => ({
      ...prev,
      [chapterId]: !prev[chapterId],
    }));
  };

  const handleTakeQuiz = (topicId) => {
    setSelectedTopicId(topicId);
    setShowQuiz(true);
    alert('Quiz feature coming soon!');
  };

  const handleDownloadPDF = () => {
    alert('Downloading notes PDF...');
  };

  const handleShareCourse = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Course link copied to clipboard!');
  };

  return (
    <div className="w-[340px] bg-white border border-[#F0EDFF] rounded-[20px] overflow-hidden sticky top-[88px] max-h-[calc(100vh-112px)] flex flex-col shadow-sm font-sans">
      {/* PANEL HEADER */}
      <div className="p-[20px] px-[24px] border-b border-[#F0EDFF] bg-white">
        <h2 className="text-[16px] font-bold text-[#1E1B4B] mb-[8px]">
          Course Content
        </h2>
        <div className="flex justify-between items-center mb-[8px]">
          <span className="text-[12px] text-[#6B7280]">
            {courseData.completedLessons} of {courseData.totalLessons} lessons completed
          </span>
          <span className="text-[12px] font-bold text-[#4F46E5]">
            {courseData.progress}%
          </span>
        </div>
        <div className="w-full h-[6px] bg-[#F0EDFF] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] rounded-full"
            style={{ width: `${courseData.progress}%` }}
          />
        </div>
      </div>

      {/* CHAPTERS LIST */}
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {courseData.chapters.map((chapter) => {
          const isExpanded = !!expandedChapters[chapter.id];
          return (
            <div key={chapter.id} className="border-b border-[#F0EDFF] last:border-b-0">
              {/* Chapter Header */}
              <div
                onClick={() => toggleChapter(chapter.id)}
                className="flex items-center justify-between p-[14px] px-[24px] cursor-pointer bg-white hover:bg-[#F8F7FF] transition-all duration-200 select-none"
              >
                <div className="flex items-center gap-[10px]">
                  <ChevronDown
                    className={`w-[16px] h-[16px] text-[#9CA3AF] transition-transform duration-250 ease-in-out ${
                      isExpanded ? 'transform rotate-0' : 'transform -rotate-90'
                    }`}
                  />
                  <span className="text-[14px] font-semibold text-[#1E1B4B]">
                    {chapter.title}
                  </span>
                </div>
                <span className="text-[12px] text-[#9CA3AF]">
                  {chapter.topics.length} topics
                </span>
              </div>

              {/* Topics List */}
              {isExpanded && (
                <div className="bg-[#F8F7FF]">
                  {chapter.topics.map((topic) => {
                    const isQuizBtnVisible = topic.isCompleted && !topic.quizPassed;

                    return (
                      <div key={topic.id} className="flex flex-col border-b border-[#F0EDFF] last:border-b-0">
                        {/* Topic Row */}
                        <div
                          className={`p-[12px] px-[24px] pl-[48px] flex items-center gap-[10px] cursor-pointer transition-colors duration-200 ${
                            topic.isActive
                              ? 'bg-[#4F46E5]/6 border-l-[3px] border-[#4F46E5]'
                              : 'hover:bg-[#4F46E5]/3 border-l-[3px] border-transparent'
                          }`}
                        >
                          {/* Left Icon & Title */}
                          {topic.isCompleted ? (
                            <CheckCircle className="w-[16px] h-[16px] text-[#10B981] fill-[#10B981]/10 flex-shrink-0" />
                          ) : topic.isLocked ? (
                            <Lock className="w-[16px] h-[16px] text-[#D1D5DB] flex-shrink-0" />
                          ) : (
                            <PlayCircle
                              className={`w-[16px] h-[16px] flex-shrink-0 ${
                                topic.isActive
                                  ? 'text-[#4F46E5] fill-[#4F46E5]/10'
                                  : 'text-[#9CA3AF]'
                              }`}
                            />
                          )}

                          <span
                            className={`text-[13px] line-clamp-1 ${
                              topic.isLocked
                                ? 'text-[#D1D5DB]'
                                : topic.isActive
                                ? 'text-[#4F46E5] font-semibold'
                                : topic.isCompleted
                                ? 'text-[#6B7280] line-through'
                                : 'text-[#374151]'
                            }`}
                          >
                            {topic.title}
                          </span>

                          {/* Right duration/premium tag */}
                          {topic.isLocked ? (
                            <span className="text-[10px] text-[#F59E0B] bg-[#F59E0B]/10 rounded-full px-[8px] py-[2px] ml-auto font-semibold">
                              Premium
                            </span>
                          ) : (
                            <span
                              className={`text-[11px] ml-auto ${
                                topic.isActive ? 'text-[#4F46E5]' : 'text-[#9CA3AF]'
                              }`}
                            >
                              {topic.duration}
                            </span>
                          )}
                        </div>

                        {/* Take Quiz Button under row if completed and quizPassed is false */}
                        {isQuizBtnVisible && (
                          <div className="bg-[#4F46E5]/6 pb-[10px] pt-[2px] pr-[24px] pl-[48px]">
                            <button
                              onClick={() => handleTakeQuiz(topic.id)}
                              className="inline-flex items-center gap-[6px] bg-[#4F46E5] hover:bg-[#4338CA] text-white rounded-full px-[14px] py-[5px] text-[12px] font-semibold transition-all duration-200 hover:scale-[1.02] cursor-pointer focus:outline-none shadow-sm"
                            >
                              <ClipboardList className="w-[13px] h-[13px]" />
                              <span>Take Quiz</span>
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* PANEL FOOTER */}
      <div className="p-[16px] px-[24px] border-t border-[#F0EDFF] bg-white flex gap-[10px]">
        <button
          onClick={handleDownloadPDF}
          className="flex-1 flex items-center justify-center gap-[6px] border-[1.5px] border-[#F0EDFF] rounded-[10px] p-[10px] text-[13px] font-semibold text-[#374151] hover:border-[#4F46E5] hover:text-[#4F46E5] transition-colors cursor-pointer focus:outline-none"
        >
          <Download className="w-[16px] h-[16px]" />
          <span>Notes PDF</span>
        </button>

        <button
          onClick={handleShareCourse}
          className="flex-1 flex items-center justify-center gap-[6px] border-[1.5px] border-[#F0EDFF] rounded-[10px] p-[10px] text-[13px] font-semibold text-[#374151] hover:border-[#4F46E5] hover:text-[#4F46E5] transition-colors cursor-pointer focus:outline-none"
        >
          <Share2 className="w-[16px] h-[16px]" />
          <span>Share Course</span>
        </button>
      </div>
    </div>
  );
}
