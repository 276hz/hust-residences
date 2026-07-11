import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(2, "Vui lòng nhập họ tên đầy đủ").max(80),
  phone: z
    .string()
    .min(9, "Số điện thoại không hợp lệ")
    .regex(/^[0-9+\s()-]+$/, "Số điện thoại chỉ chứa chữ số"),
  email: z.string().email("Email không hợp lệ"),
  interest: z.string().min(1, "Vui lòng chọn loại căn hộ quan tâm"),
  message: z.string().max(600, "Tối đa 600 ký tự").optional(),
});

export type ContactFormSchema = z.infer<typeof contactFormSchema>;
