import BattleCinema from "@/components/home/BattleCinema";

export default function DaiChienClient({ adventure }: { adventure: boolean }) {
  return <BattleCinema adventure={adventure} />;
}
