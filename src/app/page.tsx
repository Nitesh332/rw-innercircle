import Site from "@/components/Site";
import { getLatestVideos } from "@/lib/youtube";

export default async function Home() {
  const videos = await getLatestVideos(12);
  return <Site videos={videos} />;
}
