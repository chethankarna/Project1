import DashboardLayout from '../../components/layout/DashboardLayout';
import WelcomeBanner from '../../components/student/WelcomeBanner';
import StatCards from '../../components/student/StatCards';
import SubjectProgressCard from '../../components/student/SubjectProgressCard';
import ContinueLearning from '../../components/student/ContinueLearning';
import QuizScoresTable from '../../components/student/QuizScoresTable';
import ChatBot from '../../components/student/ChatBot';

export default function StudentDashboard() {
  return (
    <DashboardLayout>
      <div className="w-full min-w-0 overflow-hidden">
        <WelcomeBanner />
        <StatCards />

        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,_1fr)_320px] gap-6 w-full items-start">
          <div className="min-w-0 flex flex-col gap-6">
            <ContinueLearning />
            <QuizScoresTable />
          </div>

          <div className="min-w-0 w-full">
            <SubjectProgressCard />
          </div>
        </div>
      </div>

      <ChatBot />
    </DashboardLayout>
  );
}
