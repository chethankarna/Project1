import DashboardLayout from '../../components/layout/DashboardLayout';
import PaperGenerator from '../../components/questionpaper/PaperGenerator';

export default function QuestionPaperPage() {
  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto">
        <div className="mb-6">
          <h1
            className="font-extrabold tracking-tight text-[#1E1B4B]"
            style={{ fontSize: 24 }}
          >
            Question Paper Generator
          </h1>
          <p className="text-[#6B7280] mt-1" style={{ fontSize: 14 }}>
            Generate custom question papers for any grade and subject in seconds.
          </p>
        </div>

        <PaperGenerator />
      </div>
    </DashboardLayout>
  );
}
