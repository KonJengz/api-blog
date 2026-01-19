import type { NextFunction, Request, Response } from "express";
import { z, ZodError } from "zod";

// ใช้ keyof เพื่อความปลอดภัยของ Type
type ValidateTarget = "body" | "query" | "params";

// ใช้ z.ZodType ซึ่งรองรับ .safeParseAsync() และไม่ deprecated
interface ValidateOptions {
  body?: z.ZodType;
  query?: z.ZodType;
  params?: z.ZodType;
}

export const validateMiddleware = (schemas: ValidateOptions) => {
  return async (req: Request, _res: Response, next: NextFunction) => {
    // กำหนด targets ให้ชัดเจน
    const targets: ValidateTarget[] = ["params", "query", "body"]; // เรียงลำดับความสำคัญได้ตามชอบ

    // เก็บ ZodIssue ทั้งหมดไว้รวมกัน
    let allIssues: ZodError["issues"] = [];

    // ใช้ Promise.all เพื่อ validate พร้อมกันทุกส่วน (เร็วกว่า loop รอทีละอันนิดหน่อย)
    await Promise.all(
      targets.map(async (target) => {
        const schema = schemas[target];
        if (schema) {
          const result = await schema.safeParseAsync(req[target]);

          if (!result.success) {
            // ถ้าระบุ target ใน error ด้วยจะดีมาก เพื่อให้รู้ว่า error มาจากส่วนไหน (body/query)
            // เราสามารถ map path เพิ่มเติมได้ถ้าต้องการ แต่ ZodError ปกติก็พอเข้าใจได้
            allIssues = [...allIssues, ...result.error.issues];
          } else {
            // Replace ข้อมูลด้วย data ที่ผ่านการ transform แล้ว (สำคัญมากสำหรับ z.coerce)
            req[target] = result.data;
          }
        }
      }),
    );

    if (allIssues.length > 0) {
      // สร้าง ZodError ก้อนเดียวที่รวมทุก issues ส่งไปให้ Error Middleware
      next(new ZodError(allIssues));
      return;
    }

    next();
  };
};

export default validateMiddleware;
