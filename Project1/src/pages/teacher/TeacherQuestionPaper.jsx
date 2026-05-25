import TeacherLayout from '../../components/layout/TeacherLayout';
import PaperGenerator from '../../components/questionpaper/PaperGenerator';

export default function TeacherQuestionPaper() {
  return (
    <TeacherLayout>
      <div className="w-full min-w-0 max-w-full overflow-hidden font-sans">
        <div className="mb-6">
          <h1 className="text-[24px] font-[800] text-[#1E1B4B] tracking-tight leading-tight">
            Question Paper Generator
          </h1>
          <p className="text-[14px] text-[#6B7280] mt-1">
            Create custom question papers for your students.
          </p>
        </div>
        <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-sm">
          <PaperGenerator />
        </div>
      </div>
    </TeacherLayout>
  );
}
