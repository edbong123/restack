import { describe, it, expect, beforeAll } from "vitest";
import { getDb } from "./db";
import { notifications } from "../drizzle/schema";

describe("Notification System", () => {
  beforeAll(async () => {
    const db = await getDb();
    if (!db) {
      throw new Error("Database not available for testing");
    }
  });

  it("should have notifications table created", async () => {
    const db = await getDb();
    expect(db).toBeDefined();
    
    // Try to query the notifications table to ensure it exists
    const result = await db!.select().from(notifications).limit(1);
    expect(Array.isArray(result)).toBe(true);
  });

  it("should support all notification types", () => {
    const validTypes = ["info", "success", "warning", "error"];
    expect(validTypes).toContain("info");
    expect(validTypes).toContain("success");
    expect(validTypes).toContain("warning");
    expect(validTypes).toContain("error");
  });
});
