import type { ServiceDetail } from "@/types/service-detail";

import { boxDetail } from "./box";
import { espelhosDetail } from "./espelhos";
import { portasDetail } from "./portas";
import { janelasDetail } from "./janelas";
import { esquadriasDetail } from "./esquadrias";
import { pergoladosDetail } from "./pergolados";
import { armariosDetail } from "./armario";
import { guardaCorpoDetail } from "./guarda-corpo";

export const serviceDetails: ServiceDetail[] = [
  boxDetail,
  espelhosDetail,
  portasDetail,
  janelasDetail,
  esquadriasDetail,
  pergoladosDetail,
  armariosDetail,
  guardaCorpoDetail,
];

export function getServiceDetailBySlug(
  slug: string
): ServiceDetail | undefined {
  return serviceDetails.find(service => service.slug === slug);
}
