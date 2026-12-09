import { AutoImportLanding } from "@/components/AutoImportLanding";
import { AGENCY_PRESETS } from "@/lib/importPresets";

export default function VsmAutoPage() {
  return <AutoImportLanding brand={AGENCY_PRESETS["vsm-auto"]} />;
}
