import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertNotificationSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Dashboard data endpoint
  app.get("/api/dashboard", async (req, res) => {
    try {
      const userId = "demo-user"; // In real app, get from session/auth
      const now = new Date();
      const currentMonth = now.getMonth() + 1;
      const currentYear = now.getFullYear();

      const [
        cards,
        notifications,
        upcomingBills,
        monthlyMetrics,
        spendingByCategory
      ] = await Promise.all([
        storage.getCardsByUserId(userId),
        storage.getNotificationsByUserId(userId),
        storage.getUpcomingBills(userId),
        storage.getMonthlyMetrics(userId, currentMonth, currentYear),
        storage.getSpendingByCategory(userId, currentMonth, currentYear)
      ]);

      res.json({
        cards,
        notifications: notifications.filter(n => !n.isRead).slice(0, 5),
        upcomingBills,
        monthlyMetrics,
        spendingByCategory,
        lastUpdated: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch dashboard data" });
    }
  });

  // Block card endpoint
  app.post("/api/cards/:cardId/block", async (req, res) => {
    try {
      const { cardId } = req.params;
      const userId = "demo-user";

      const success = await storage.blockCard(cardId);
      if (!success) {
        return res.status(404).json({ error: "Card not found" });
      }

      // Create notification about blocked card
      await storage.createNotification({
        userId,
        type: "security",
        title: "Card Blocked",
        message: "Your card has been successfully blocked for security",
        actionRequired: false,
        metadata: { cardId }
      });

      res.json({ success: true, message: "Card blocked successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to block card" });
    }
  });

  // Mark transaction as safe
  app.post("/api/transactions/:transactionId/mark-safe", async (req, res) => {
    try {
      const { transactionId } = req.params;
      const userId = "demo-user";

      const success = await storage.markTransactionSafe(transactionId);
      if (!success) {
        return res.status(404).json({ error: "Transaction not found" });
      }

      // Create notification about safe transaction
      await storage.createNotification({
        userId,
        type: "security",
        title: "Transaction Verified",
        message: "Transaction marked as safe",
        actionRequired: false,
        metadata: { transactionId }
      });

      res.json({ success: true, message: "Transaction marked as safe" });
    } catch (error) {
      res.status(500).json({ error: "Failed to mark transaction as safe" });
    }
  });

  // Mark notification as read
  app.post("/api/notifications/:notificationId/read", async (req, res) => {
    try {
      const { notificationId } = req.params;

      const success = await storage.markNotificationRead(notificationId);
      if (!success) {
        return res.status(404).json({ error: "Notification not found" });
      }

      res.json({ success: true, message: "Notification marked as read" });
    } catch (error) {
      res.status(500).json({ error: "Failed to mark notification as read" });
    }
  });

  // Get transactions
  app.get("/api/transactions", async (req, res) => {
    try {
      const userId = "demo-user";
      const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined;

      const transactions = await storage.getTransactionsByUserId(userId, limit);
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch transactions" });
    }
  });

  // Get analytics data
  app.get("/api/analytics", async (req, res) => {
    try {
      const userId = "demo-user";
      const now = new Date();
      const currentMonth = now.getMonth() + 1;
      const currentYear = now.getFullYear();

      const [spendingByCategory, monthlyMetrics] = await Promise.all([
        storage.getSpendingByCategory(userId, currentMonth, currentYear),
        storage.getMonthlyMetrics(userId, currentMonth, currentYear)
      ]);

      res.json({
        spendingByCategory,
        monthlyMetrics,
        month: currentMonth,
        year: currentYear
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch analytics data" });
    }
  });

  // Refresh data endpoint
  app.post("/api/refresh", async (req, res) => {
    try {
      // In a real app, this would trigger data refresh from banking APIs
      res.json({ 
        success: true, 
        message: "Data refreshed successfully",
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to refresh data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
