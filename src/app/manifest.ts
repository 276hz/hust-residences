import type { MetadataRoute } from "next";
import { PROJECT_NAME, PROJECT_SHORT_NAME } from "@/constants/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: PROJECT_NAME,
    short_name: PROJECT_SHORT_NAME,
    description: "Tổ hợp căn hộ cao cấp — chuẩn sống mới giữa lòng Hà Nội.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7F4EE",
    theme_color: "#B08D57",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
