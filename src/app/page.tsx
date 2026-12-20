import Site from "@/components/Site";
import { getLatestVideos } from "@/lib/youtube";

export default async function Home() {
  const videos = await getLatestVideos(6);
  return <Site videos={videos} />;
}
