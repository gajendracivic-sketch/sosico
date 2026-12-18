import MarketPage, { marketMetadata } from "@/components/markets/MarketPage";
import { marketIndia } from "@/lib/markets";

export const metadata = marketMetadata(marketIndia);

export default function Page() {
  return <MarketPage m={marketIndia} />;
}
