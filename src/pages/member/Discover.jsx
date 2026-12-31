import { useSelector } from "react-redux";

import SectionTitle from "../../components/common/SectionTitle";
import ProfileCard from "../../components/profile/ProfileCard";

export default function Discover() {
  const profiles = useSelector((s) => s.discovery.profiles);

  return (
    <div className="page-shell">
      <SectionTitle
        eyebrow="Sample profiles"
        title="Discover"
        subtitle="These are demo profiles, not real members."
      />

      <div className="cards">
        {profiles.map((p) => (
          <ProfileCard
            key={p.id}
            profile={p}
          />
        ))}
      </div>
    </div>
  );
}