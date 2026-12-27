import { Home } from "@/components/Home";
import { profile } from "@/data/profile";

export default function Page() {
  return <Home person={profile} />;
}
