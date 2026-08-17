import { getProfile, getCVEntries, getCVSkills, getServices, getGalleryItems } from "@/lib/data";
import AdminDashboard from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [profile, cvEntries, skills, services, galleryItems] = await Promise.all([
    getProfile(),
    getCVEntries(),
    getCVSkills(),
    getServices(),
    getGalleryItems(),
  ]);

  return (
    <main className="min-h-screen bg-surface">
      <AdminDashboard
        initialProfile={profile}
        initialCVEntries={cvEntries}
        initialSkills={skills}
        initialServices={services}
        initialGalleryItems={galleryItems}
      />
    </main>
  );
}
