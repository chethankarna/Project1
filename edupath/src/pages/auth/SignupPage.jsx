import SignupLeftPanel from '../../components/auth/SignupLeftPanel';
import SignupRightPanel from '../../components/auth/SignupRightPanel';

export default function SignupPage() {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[45%_55%]">
      <div className="hidden lg:block">
        <SignupLeftPanel />
      </div>
      <SignupRightPanel />
    </div>
  );
}
