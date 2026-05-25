import DashboardLayout from '../../components/layout/DashboardLayout';
import VideoPlayer from '../../components/course/VideoPlayer';
import CourseContentPanel from '../../components/course/CourseContentPanel';

export default function CoursePage() {
  return (
    <DashboardLayout>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr) 340px',
        gap: '24px',
        alignItems: 'start',
        width: '100%',
        minWidth: 0,
        background: '#F8F7FF',
        minHeight: '100vh',
      }}>
        <div style={{ minWidth: 0 }}>
          <VideoPlayer />
        </div>

        <div style={{ minWidth: 0 }}>
          <CourseContentPanel />
        </div>
      </div>
    </DashboardLayout>
  );
}
