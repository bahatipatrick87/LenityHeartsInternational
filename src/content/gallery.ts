import type { StaticImageData } from "next/image";
import heiTreePlanting from "@/assets/hei-tree-planting.jpg";
import treePlantingChildren from "@/assets/tree-planting-children.jpg";
import jessyTreePlanting from "@/assets/jessy-tree-planting.jpg";
import mhasiGirls from "@/assets/mhasi-girls.jpg";
import jessyAmericanCenter from "@/assets/jessy-american-center.jpg";
import jessyKigali from "@/assets/jessy-kigali-business-show.jpg";

export type GalleryImage = { src: StaticImageData; alt: string; caption: string };

export const galleryImages: GalleryImage[] = [
  { src: heiTreePlanting, alt: "Hearts for the Earth Initiative - Tree Planting", caption: "HEI Tree Planting Campaign" },
  { src: treePlantingChildren, alt: "Children participating in tree planting", caption: "Youth Environmental Education" },
  { src: jessyTreePlanting, alt: "Executive Director planting trees in the community", caption: "Executive Director planting trees (HEI)" },
  { src: mhasiGirls, alt: "MHASI programme beneficiaries", caption: "MHASI Programme" },
  { src: jessyAmericanCenter, alt: "Executive Director at youth event at American Center Kampala", caption: "Youth Event at American Center Kampala" },
  { src: jessyKigali, alt: "Executive Director at Kigali Business Show, Kigali Convention Center, Rwanda", caption: "Kigali Business Show, Rwanda" },
];
