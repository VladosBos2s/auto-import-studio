import { AutoImportLanding } from "@/components/AutoImportLanding";
import { AGENCY_PRESETS } from "@/lib/importPresets";

export default function DasAutoPage() {
  return <AutoImportLanding brand={AGENCY_PRESETS["das-auto"]} />;
}
