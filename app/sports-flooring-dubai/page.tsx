import MarketPage, { marketMetadata } from "@/components/markets/MarketPage";
import { marketUae } from "@/lib/markets";

export const metadata = marketMetadata(marketUae);

export default function Page() {
  return <MarketPage m={marketUae} />;
}
