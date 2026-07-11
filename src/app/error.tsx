"use client";

import { useEffect } from "react";
import { PROJECT_SHORT_NAME, HOTLINE } from "@/constants/site";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow">{PROJECT_SHORT_NAME}</p>
      <h1 className="mt-6 font-display text-4xl text-charcoal">Đã có lỗi xảy ra</h1>
      <p className="mt-4 max-w-md text-base text-charcoal-soft">
        Rất tiếc, trang hiện không thể tải. Vui lòng thử lại hoặc liên hệ hotline {HOTLINE} nếu sự cố
        tiếp diễn.
      </p>
      <button type="button" onClick={reset} className="btn-gold mt-8">
        Thử lại
      </button>
    </div>
  );
}
