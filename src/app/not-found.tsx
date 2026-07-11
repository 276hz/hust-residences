import Link from "next/link";
import { PROJECT_SHORT_NAME } from "@/constants/site";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow">{PROJECT_SHORT_NAME}</p>
      <h1 className="mt-6 font-display text-6xl text-charcoal">404</h1>
      <p className="mt-4 max-w-md text-base text-charcoal-soft">
        Trang bạn tìm kiếm không tồn tại hoặc đã được di chuyển. Vui lòng quay lại trang chủ để tiếp tục
        khám phá dự án.
      </p>
      <Link href="/" className="btn-gold mt-8">
        Về trang chủ
      </Link>
    </div>
  );
}
