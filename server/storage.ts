import { 
  users, type User, type InsertUser, 
  marketingPlans, type MarketingPlan, type InsertMarketingPlan,
  type Canvas, type Campaign, type Implementation, type Evaluation,
  type Badge, type LearningModule, type LearningProgress 
} from "@shared/schema";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: number, updates: Partial<User>): Promise<User | undefined>;
  
  // Marketing Plans
  getAllMarketingPlans(): Promise<MarketingPlan[]>;
  getMarketingPlan(id: number): Promise<MarketingPlan | undefined>;
  createMarketingPlan(plan: InsertMarketingPlan): Promise<MarketingPlan>;
  updateMarketingPlan(id: number, updates: Partial<MarketingPlan>): Promise<MarketingPlan | undefined>;
  updateCanvas(id: number, canvas: Canvas): Promise<MarketingPlan | undefined>;
  updateStep(id: number, step: number): Promise<MarketingPlan | undefined>;
  deleteMarketingPlan(id: number): Promise<void>;
  
  // Learning Path and Badges
  getAllBadges(): Promise<Badge[]>;
  getBadge(id: string): Promise<Badge | undefined>;
  getUserBadges(userId: number): Promise<Badge[]>;
  awardBadge(userId: number, badgeId: string): Promise<Badge | undefined>;
  
  getAllLearningModules(): Promise<LearningModule[]>;
  getLearningModule(id: string): Promise<LearningModule | undefined>;
  getUserLearningProgress(userId: number): Promise<LearningProgress | undefined>;
  updateUserLearningProgress(userId: number, progress: Partial<LearningProgress>): Promise<LearningProgress | undefined>;
  completeModule(userId: number, moduleId: string): Promise<LearningProgress | undefined>;
  addUserXP(userId: number, xpAmount: number): Promise<User | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private plans: Map<number, MarketingPlan>;
  private userIdCounter: number;
  private planIdCounter: number;

  constructor() {
    this.users = new Map();
    this.plans = new Map();
    this.userIdCounter = 1;
    this.planIdCounter = 1;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.userIdCounter++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
  
  async getAllMarketingPlans(): Promise<MarketingPlan[]> {
    return Array.from(this.plans.values());
  }
  
  async getMarketingPlan(id: number): Promise<MarketingPlan | undefined> {
    return this.plans.get(id);
  }
  
  async createMarketingPlan(planData: InsertMarketingPlan): Promise<MarketingPlan> {
    const id = this.planIdCounter++;
    const now = new Date();
    
    const plan: MarketingPlan = {
      ...planData,
      id,
      createdAt: now,
      updatedAt: now,
      userId: planData.userId || null,
      currentStep: planData.currentStep || 1,
      campaigns: planData.campaigns || null,
      implementation: planData.implementation || null,
      evaluation: planData.evaluation || null
    };
    
    this.plans.set(id, plan);
    return plan;
  }
  
  async updateMarketingPlan(id: number, updates: Partial<MarketingPlan>): Promise<MarketingPlan | undefined> {
    const plan = this.plans.get(id);
    if (!plan) return undefined;
    
    const updatedPlan: MarketingPlan = {
      ...plan,
      ...updates,
      updatedAt: new Date()
    };
    
    this.plans.set(id, updatedPlan);
    return updatedPlan;
  }
  
  async updateCanvas(id: number, canvas: Canvas): Promise<MarketingPlan | undefined> {
    const plan = this.plans.get(id);
    if (!plan) return undefined;
    
    const updatedPlan: MarketingPlan = {
      ...plan,
      canvas,
      updatedAt: new Date()
    };
    
    this.plans.set(id, updatedPlan);
    return updatedPlan;
  }
  
  async updateStep(id: number, step: number): Promise<MarketingPlan | undefined> {
    const plan = this.plans.get(id);
    if (!plan) return undefined;
    
    const updatedPlan: MarketingPlan = {
      ...plan,
      currentStep: step,
      updatedAt: new Date()
    };
    
    this.plans.set(id, updatedPlan);
    return updatedPlan;
  }
  
  async deleteMarketingPlan(id: number): Promise<void> {
    this.plans.delete(id);
  }
}

export const storage = new MemStorage();
