import { 
  type User, 
  type InsertUser, 
  type Card, 
  type InsertCard,
  type Transaction, 
  type InsertTransaction,
  type Notification, 
  type InsertNotification,
  type Bill, 
  type InsertBill,
  type Budget, 
  type InsertBudget 
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Card operations
  getCardsByUserId(userId: string): Promise<Card[]>;
  getCard(id: string): Promise<Card | undefined>;
  createCard(card: InsertCard & { userId: string }): Promise<Card>;
  updateCard(id: string, updates: Partial<Card>): Promise<Card | undefined>;
  blockCard(id: string): Promise<boolean>;

  // Transaction operations
  getTransactionsByUserId(userId: string, limit?: number): Promise<Transaction[]>;
  getTransactionsByCardId(cardId: string): Promise<Transaction[]>;
  createTransaction(transaction: InsertTransaction & { userId: string }): Promise<Transaction>;
  markTransactionSafe(id: string): Promise<boolean>;

  // Notification operations
  getNotificationsByUserId(userId: string): Promise<Notification[]>;
  createNotification(notification: InsertNotification & { userId: string }): Promise<Notification>;
  markNotificationRead(id: string): Promise<boolean>;

  // Bill operations
  getBillsByUserId(userId: string): Promise<Bill[]>;
  getUpcomingBills(userId: string): Promise<Bill[]>;
  createBill(bill: InsertBill & { userId: string }): Promise<Bill>;

  // Budget operations
  getBudgetsByUserId(userId: string): Promise<Budget[]>;
  getCurrentBudgets(userId: string, month: number, year: number): Promise<Budget[]>;
  createBudget(budget: InsertBudget & { userId: string }): Promise<Budget>;
  updateBudgetSpent(id: string, amount: string): Promise<Budget | undefined>;

  // Analytics
  getSpendingByCategory(userId: string, month: number, year: number): Promise<{ category: string; amount: string; percentage: number }[]>;
  getMonthlyMetrics(userId: string, month: number, year: number): Promise<{
    totalSpent: string;
    totalTransactions: number;
    averageDaily: string;
    budgetRemaining: string;
  }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private cards: Map<string, Card> = new Map();
  private transactions: Map<string, Transaction> = new Map();
  private notifications: Map<string, Notification> = new Map();
  private bills: Map<string, Bill> = new Map();
  private budgets: Map<string, Budget> = new Map();

  constructor() {
    this.initializeMockData();
  }

  private initializeMockData() {
    // Create a demo user
    const demoUser: User = {
      id: "demo-user",
      username: "demo",
      email: "demo@securefinance.com",
      password: "password",
      createdAt: new Date(),
    };
    this.users.set(demoUser.id, demoUser);

    // Create demo cards
    const card1: Card = {
      id: "card-1",
      userId: demoUser.id,
      name: "Chase Sapphire Preferred",
      lastFour: "4242",
      balance: "2341.67",
      creditLimit: "15000.00",
      isActive: true,
      isBlocked: false,
      cardType: "Credit",
      createdAt: new Date(),
    };

    const card2: Card = {
      id: "card-2",
      userId: demoUser.id,
      name: "Bank of America Cash Rewards",
      lastFour: "8765",
      balance: "856.23",
      creditLimit: "8000.00",
      isActive: true,
      isBlocked: false,
      cardType: "Credit",
      createdAt: new Date(),
    };

    this.cards.set(card1.id, card1);
    this.cards.set(card2.id, card2);

    // Create demo transactions
    const now = new Date();
    const transactions: Transaction[] = [
      {
        id: "trans-1",
        userId: demoUser.id,
        cardId: card1.id,
        amount: "1247.99",
        description: "Suspicious purchase",
        merchant: "UNKNOWN MERCHANT",
        category: "Other",
        date: new Date(now.getTime() - 2 * 60 * 1000), // 2 minutes ago
        isFraudulent: true,
        location: "NYC",
        createdAt: new Date(),
      },
      {
        id: "trans-2",
        userId: demoUser.id,
        cardId: card1.id,
        amount: "89.99",
        description: "Grocery store",
        merchant: "Whole Foods",
        category: "Groceries",
        date: new Date(now.getTime() - 24 * 60 * 60 * 1000), // Yesterday
        isFraudulent: false,
        location: "Local",
        createdAt: new Date(),
      },
    ];

    transactions.forEach(t => this.transactions.set(t.id, t));

    // Create demo notifications
    const notifications: Notification[] = [
      {
        id: "notif-1",
        userId: demoUser.id,
        type: "fraud",
        title: "Suspicious Transaction Detected",
        message: "$1,247.99 charge at UNKNOWN MERCHANT - NYC",
        isRead: false,
        actionRequired: true,
        metadata: { transactionId: "trans-1" },
        createdAt: new Date(now.getTime() - 2 * 60 * 1000),
      },
      {
        id: "notif-2",
        userId: demoUser.id,
        type: "bill",
        title: "Credit Card Payment Due",
        message: "Chase Sapphire - $2,341.67 due in 3 days",
        isRead: false,
        actionRequired: false,
        metadata: { dueDate: "2024-03-15" },
        createdAt: new Date(),
      },
    ];

    notifications.forEach(n => this.notifications.set(n.id, n));

    // Create demo bills
    const bills: Bill[] = [
      {
        id: "bill-1",
        userId: demoUser.id,
        name: "Chase Sapphire Payment",
        amount: "2341.67",
        dueDate: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
        isPaid: false,
        recurring: true,
        category: "Credit Card",
        createdAt: new Date(),
      },
    ];

    bills.forEach(b => this.bills.set(b.id, b));

    // Create demo budgets
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();
    
    const budgets: Budget[] = [
      {
        id: "budget-1",
        userId: demoUser.id,
        category: "Groceries",
        monthlyLimit: "1200.00",
        currentSpent: "847.00",
        month: currentMonth,
        year: currentYear,
        createdAt: new Date(),
      },
      {
        id: "budget-2",
        userId: demoUser.id,
        category: "Transportation",
        monthlyLimit: "800.00",
        currentSpent: "521.00",
        month: currentMonth,
        year: currentYear,
        createdAt: new Date(),
      },
    ];

    budgets.forEach(b => this.budgets.set(b.id, b));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id, createdAt: new Date() };
    this.users.set(id, user);
    return user;
  }

  async getCardsByUserId(userId: string): Promise<Card[]> {
    return Array.from(this.cards.values()).filter(card => card.userId === userId);
  }

  async getCard(id: string): Promise<Card | undefined> {
    return this.cards.get(id);
  }

  async createCard(card: InsertCard & { userId: string }): Promise<Card> {
    const id = randomUUID();
    const newCard: Card = { ...card, id, balance: "0.00", isActive: true, isBlocked: false, createdAt: new Date() };
    this.cards.set(id, newCard);
    return newCard;
  }

  async updateCard(id: string, updates: Partial<Card>): Promise<Card | undefined> {
    const card = this.cards.get(id);
    if (!card) return undefined;
    
    const updatedCard = { ...card, ...updates };
    this.cards.set(id, updatedCard);
    return updatedCard;
  }

  async blockCard(id: string): Promise<boolean> {
    const card = this.cards.get(id);
    if (!card) return false;
    
    card.isBlocked = true;
    card.isActive = false;
    this.cards.set(id, card);
    return true;
  }

  async getTransactionsByUserId(userId: string, limit?: number): Promise<Transaction[]> {
    const userTransactions = Array.from(this.transactions.values())
      .filter(transaction => transaction.userId === userId)
      .sort((a, b) => b.date.getTime() - a.date.getTime());
    
    return limit ? userTransactions.slice(0, limit) : userTransactions;
  }

  async getTransactionsByCardId(cardId: string): Promise<Transaction[]> {
    return Array.from(this.transactions.values())
      .filter(transaction => transaction.cardId === cardId)
      .sort((a, b) => b.date.getTime() - a.date.getTime());
  }

  async createTransaction(transaction: InsertTransaction & { userId: string }): Promise<Transaction> {
    const id = randomUUID();
    const newTransaction: Transaction = { 
      ...transaction, 
      id, 
      isFraudulent: false,
      createdAt: new Date() 
    };
    this.transactions.set(id, newTransaction);
    return newTransaction;
  }

  async markTransactionSafe(id: string): Promise<boolean> {
    const transaction = this.transactions.get(id);
    if (!transaction) return false;
    
    transaction.isFraudulent = false;
    this.transactions.set(id, transaction);
    return true;
  }

  async getNotificationsByUserId(userId: string): Promise<Notification[]> {
    return Array.from(this.notifications.values())
      .filter(notification => notification.userId === userId)
      .sort((a, b) => b.createdAt!.getTime() - a.createdAt!.getTime());
  }

  async createNotification(notification: InsertNotification & { userId: string }): Promise<Notification> {
    const id = randomUUID();
    const newNotification: Notification = { 
      ...notification, 
      id, 
      isRead: false,
      createdAt: new Date() 
    };
    this.notifications.set(id, newNotification);
    return newNotification;
  }

  async markNotificationRead(id: string): Promise<boolean> {
    const notification = this.notifications.get(id);
    if (!notification) return false;
    
    notification.isRead = true;
    this.notifications.set(id, notification);
    return true;
  }

  async getBillsByUserId(userId: string): Promise<Bill[]> {
    return Array.from(this.bills.values())
      .filter(bill => bill.userId === userId)
      .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime());
  }

  async getUpcomingBills(userId: string): Promise<Bill[]> {
    const now = new Date();
    const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    
    return Array.from(this.bills.values())
      .filter(bill => 
        bill.userId === userId && 
        !bill.isPaid && 
        bill.dueDate <= nextWeek
      )
      .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime());
  }

  async createBill(bill: InsertBill & { userId: string }): Promise<Bill> {
    const id = randomUUID();
    const newBill: Bill = { ...bill, id, isPaid: false, createdAt: new Date() };
    this.bills.set(id, newBill);
    return newBill;
  }

  async getBudgetsByUserId(userId: string): Promise<Budget[]> {
    return Array.from(this.budgets.values())
      .filter(budget => budget.userId === userId);
  }

  async getCurrentBudgets(userId: string, month: number, year: number): Promise<Budget[]> {
    return Array.from(this.budgets.values())
      .filter(budget => 
        budget.userId === userId && 
        budget.month === month && 
        budget.year === year
      );
  }

  async createBudget(budget: InsertBudget & { userId: string }): Promise<Budget> {
    const id = randomUUID();
    const newBudget: Budget = { ...budget, id, currentSpent: "0.00", createdAt: new Date() };
    this.budgets.set(id, newBudget);
    return newBudget;
  }

  async updateBudgetSpent(id: string, amount: string): Promise<Budget | undefined> {
    const budget = this.budgets.get(id);
    if (!budget) return undefined;
    
    budget.currentSpent = amount;
    this.budgets.set(id, budget);
    return budget;
  }

  async getSpendingByCategory(userId: string, month: number, year: number): Promise<{ category: string; amount: string; percentage: number }[]> {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);
    
    const monthTransactions = Array.from(this.transactions.values())
      .filter(t => 
        t.userId === userId && 
        t.date >= startDate && 
        t.date <= endDate &&
        !t.isFraudulent
      );

    const categoryTotals = new Map<string, number>();
    let totalSpent = 0;

    monthTransactions.forEach(t => {
      const amount = parseFloat(t.amount);
      totalSpent += amount;
      
      const current = categoryTotals.get(t.category) || 0;
      categoryTotals.set(t.category, current + amount);
    });

    return Array.from(categoryTotals.entries())
      .map(([category, amount]) => ({
        category,
        amount: amount.toFixed(2),
        percentage: Math.round((amount / totalSpent) * 100)
      }))
      .sort((a, b) => parseFloat(b.amount) - parseFloat(a.amount));
  }

  async getMonthlyMetrics(userId: string, month: number, year: number): Promise<{
    totalSpent: string;
    totalTransactions: number;
    averageDaily: string;
    budgetRemaining: string;
  }> {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);
    
    const monthTransactions = Array.from(this.transactions.values())
      .filter(t => 
        t.userId === userId && 
        t.date >= startDate && 
        t.date <= endDate &&
        !t.isFraudulent
      );

    const totalSpent = monthTransactions.reduce((sum, t) => sum + parseFloat(t.amount), 0);
    const daysInMonth = endDate.getDate();
    const averageDaily = totalSpent / daysInMonth;

    const budgets = await this.getCurrentBudgets(userId, month, year);
    const totalBudget = budgets.reduce((sum, b) => sum + parseFloat(b.monthlyLimit), 0);
    const budgetRemaining = totalBudget - totalSpent;

    return {
      totalSpent: totalSpent.toFixed(2),
      totalTransactions: monthTransactions.length,
      averageDaily: averageDaily.toFixed(2),
      budgetRemaining: budgetRemaining.toFixed(2),
    };
  }
}

export const storage = new MemStorage();
