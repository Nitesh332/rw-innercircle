import Site from "@/components/Site";
import { STRIPE_READY } from "@/lib/stripe";
import { getLatestVideos } from "@/lib/youtube";

export default async function Home() {
  const videos = await getLatestVideos(12);
  // Only a yes/no reaches the browser; the Stripe keys stay on the server.
  return <Site videos={videos} stripe={STRIPE_READY} />;
}
