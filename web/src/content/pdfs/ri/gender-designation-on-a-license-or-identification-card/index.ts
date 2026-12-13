import { definePdf } from "#lib/pdfs/definePdf";
import file from "./gender-designation-on-a-license-or-identification-card.pdf";
import type { Fields } from "./schema";

export default definePdf<Fields>({
  title: "Gender Designation on a License or Identification Card",
  canonicalUrl: "https://dmv.ri.gov/media/41/download?language=en",
  file,
});
