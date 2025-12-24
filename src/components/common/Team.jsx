import TeamCarousel from "../lightswind/team-carousel";

const teamMembers = [
  {
    id: "1",
    name: "Emily Kim",
    role: "Founder",
    image: "https://example.com/emily.jpg",
    bio: "Visionary leader with 10+ years of experience.",
  },
  {
    id: "2",
    name: "Emily Kim",
    role: "Founder",
    image: "https://example.com/emily.jpg",
    bio: "Visionary leader with 10+ years of experience.",
  },
  // ... more members
];

function Team() {
  return (
    <TeamCarousel
      members={teamMembers}
      title="OUR TEAM"
      autoPlay={3000}
      onMemberChange={(member, index) => {
        console.log("Active member:", member.name);
      }}
    />
  );
}

export default Team;
