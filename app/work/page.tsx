import { getProjects } from "@/lib/projects-service";
import { getShowcaseSettings } from "@/lib/settings-service";
import { WorkArchiveClient } from "@/components/work/work-archive-client";

export const dynamic = "force-dynamic";

export default async function WorkArchivePage() {
  const [projects, settings] = await Promise.all([
    getProjects({ publishedOnly: true }),
    getShowcaseSettings(),
  ]);

  return (
    <WorkArchiveClient
      initialProjects={projects}
      initialSettings={settings}
    />
  );
}
