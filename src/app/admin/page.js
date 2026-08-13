import AdminGalleryManager from "@/components/admin/AdminGalleryManager";
import AdminNotificationBar from "@/components/admin/AdminNotificationBar";
import AdminAdmissionsYear from "@/components/admin/AdminAdmissionsYear";
import AdminClassLevels from "@/components/admin/AdminClassLevels";
import AdminPoster from "@/components/admin/AdminPoster";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="container-page">
        <AdminGalleryManager />
        <div className="mt-14">
          <AdminPoster />
          <AdminNotificationBar />
          <AdminAdmissionsYear />
          <AdminClassLevels />
        </div>
      </div>
    </section>
  );
}
