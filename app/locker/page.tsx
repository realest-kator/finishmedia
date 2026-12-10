import FinishMediaAdmin from "./AdminClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Finish Media Admin",
  robots: { index: false, follow: false },
};

export default function LockerPage() {
  return <FinishMediaAdmin />;
}
