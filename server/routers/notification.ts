import { z } from "zod";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { notifications, InsertNotification } from "../../drizzle/schema";
import { eq, and, desc } from "drizzle-orm";

export const notificationRouter = router({
  /**
   * Get all notifications for the current user
   */
  getMyNotifications: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const userNotifications = await db
      .select()
      .from(notifications)
      .where(
        and(
          eq(notifications.userId, ctx.user.id),
        )
      )
      .orderBy(desc(notifications.createdAt));

    return userNotifications;
  }),

  /**
   * Get unread notification count for the current user
   */
  getUnreadCount: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const unreadNotifications = await db
      .select()
      .from(notifications)
      .where(
        and(
          eq(notifications.userId, ctx.user.id),
          eq(notifications.isRead, 0)
        )
      );

    return { count: unreadNotifications.length };
  }),

  /**
   * Mark a notification as read
   */
  markAsRead: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await db
        .update(notifications)
        .set({ isRead: 1 })
        .where(
          and(
            eq(notifications.id, input.id),
            eq(notifications.userId, ctx.user.id)
          )
        );

      return { success: true };
    }),

  /**
   * Mark all notifications as read for the current user
   */
  markAllAsRead: protectedProcedure.mutation(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    await db
      .update(notifications)
      .set({ isRead: 1 })
      .where(eq(notifications.userId, ctx.user.id));

    return { success: true };
  }),

  /**
   * Create a new notification (admin only)
   */
  create: protectedProcedure
    .input(
      z.object({
        userId: z.number().optional(),
        title: z.string().min(1).max(255),
        message: z.string().min(1),
        type: z.enum(["info", "success", "warning", "error"]).default("info"),
        link: z.string().max(512).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // Only admins can create notifications
      if (ctx.user.role !== "admin") {
        throw new Error("Unauthorized: Only admins can create notifications");
      }

      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const newNotification: InsertNotification = {
        userId: input.userId,
        title: input.title,
        message: input.message,
        type: input.type,
        link: input.link,
        isRead: 0,
      };

      const result = await db.insert(notifications).values(newNotification);

      return { success: true, id: result[0].insertId };
    }),

  /**
   * Delete a notification
   */
  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await db
        .delete(notifications)
        .where(
          and(
            eq(notifications.id, input.id),
            eq(notifications.userId, ctx.user.id)
          )
        );

      return { success: true };
    }),
});
