import { definePdf } from "#lib/pdfs/definePdf";
import file from "./li1-application-for-license-identification-card-and-permit.pdf";
import type { Fields } from "./schema";

export default definePdf<Fields>({
  title: "Application for License, Identification Card and Permit",
  code: "LI-1",
  canonicalUrl: "https://dmv.ri.gov/media/391/download?language=en",
  file,
});
