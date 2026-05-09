import { useParams } from "react-router-dom";
import candidates from "../../data/candidates";
import Header from "../../components/Profile/Header";
import ProfileSections from "../../components/Profile/ProfileSections";
import ProfileSidebar from "../../components/Profile/ProfileSidebar";

export default function Profile() {

  const { id } = useParams();

  const candidate = candidates.find((c) => c.id === id);

  return (
    <div className="min-h-screen bg-[#0f172a] text-white px-6 py-10">

      <div className="max-w-7xl mx-auto space-y-6">

        <Header candidate={candidate} />

        <div className="grid lg:grid-cols-3 gap-6">

          <div className="lg:col-span-2">
            <ProfileSections candidate={candidate} />
          </div>

          <ProfileSidebar candidate={candidate} />

        </div>

      </div>

    </div>
  );
}