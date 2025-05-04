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

  getUserByGoogleId(googleId: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private plans: Map<number, MarketingPlan>;
  private badges: Map<string, Badge>;
  private learningModules: Map<string, LearningModule>;
  private userIdCounter: number;
  private planIdCounter: number;

  constructor() {
    this.users = new Map();
    this.plans = new Map();
    this.badges = new Map();
    this.learningModules = new Map();
    this.userIdCounter = 1;
    this.planIdCounter = 1;

    // Inicializar com badges padrão e módulos de aprendizado após definir
    this.initializeDefaultBadges();
    this.initializeLearningModules();
    this.initializeDefaultUser();
  }
  
  private initializeDefaultUser() {
    // Criar um usuário demo para testes
    const demoUser: User = {
      id: this.userIdCounter++,
      username: 'demo',
      password: 'demo123',
      xp: 100,
      level: 2,
      learningProgress: {
        completedModules: ['marketing-basics'],
        currentModule: 'digital-marketing',
        quizScores: {},
        challengesCompleted: []
      },
      earnedBadges: ['canvas-master'] as any,
      googleId: null,
      avatar: null,
      email: 'demo@example.com',
      name: 'Usuário Demo'
    };
    
    console.log('[Storage] Criando usuário demo:', demoUser.username);
    this.users.set(demoUser.id, demoUser);
  }

  private initializeDefaultBadges() {
    const defaultBadges: Badge[] = [
      {
        id: "canvas-master",
        name: "Mestre do Canvas",
        description: "Completou um Canvas de Marketing com todos os campos preenchidos",
        iconPath: "/badges/canvas-master.svg",
        category: "planning",
        requiredXP: 50,
        unlockCriteria: "Complete um Canvas de Marketing preenchendo todos os campos"
      },
      {
        id: "campaign-creator",
        name: "Criador de Campanhas",
        description: "Criou sua primeira campanha de marketing",
        iconPath: "/badges/campaign-creator.svg",
        category: "campaign",
        requiredXP: 30,
        unlockCriteria: "Crie sua primeira campanha de marketing"
      },
      {
        id: "implementation-guru",
        name: "Guru da Implementação",
        description: "Completou todos os itens do checklist de implementação",
        iconPath: "/badges/implementation-guru.svg",
        category: "implementation",
        requiredXP: 80,
        unlockCriteria: "Complete todos os itens do checklist de implementação"
      },
      {
        id: "analytics-pro",
        name: "Profissional de Análise",
        description: "Avaliou uma campanha usando métricas de desempenho",
        iconPath: "/badges/analytics-pro.svg",
        category: "evaluation",
        requiredXP: 60,
        unlockCriteria: "Avalie uma campanha com métricas de desempenho"
      },
      {
        id: "marketing-strategist",
        name: "Estrategista de Marketing",
        description: "Completou o caminho de aprendizado de estratégia de marketing",
        iconPath: "/badges/marketing-strategist.svg",
        category: "special",
        requiredXP: 100,
        unlockCriteria: "Complete o caminho de aprendizado de estratégia"
      }
    ];

    defaultBadges.forEach(badge => {
      this.badges.set(badge.id, badge);
    });
  }

  private initializeLearningModules() {
    const defaultModules: LearningModule[] = [
      {
        id: "marketing-basics",
        title: "Fundamentos de Marketing",
        description: "Aprenda os conceitos básicos de marketing",
        category: "planning",
        xpReward: 20,
        completed: false,
        content: [
          {
            type: "text",
            title: "Introdução ao Marketing",
            data: "O marketing é o processo de criar, comunicar, entregar e trocar ofertas que têm valor para clientes, parceiros e a sociedade em geral.",
            completed: false
          },
          {
            type: "video",
            title: "O que é Marketing?",
            data: "https://www.youtube.com/embed/example-video-id",
            completed: false
          },
          {
            type: "quiz",
            title: "Quiz de Fundamentos",
            data: [
              {
                question: "Qual é o principal objetivo do marketing?",
                options: ["Vender produtos", "Criar valor para o cliente", "Fazer publicidade", "Aumentar preços"],
                correctAnswer: 1
              }
            ],
            completed: false
          }
        ]
      },
      {
        id: "digital-marketing",
        title: "Marketing Digital",
        description: "Aprenda estratégias de marketing digital",
        category: "planning",
        xpReward: 30,
        completed: false,
        requiredBadges: ["marketing-basics"],
        content: [
          {
            type: "text",
            title: "Introdução ao Marketing Digital",
            data: "O marketing digital refere-se ao uso de canais digitais, dispositivos e plataformas para construir ou promover produtos e serviços de marketing.",
            completed: false
          },
          {
            type: "exercise",
            title: "Criar uma Estratégia de Mídias Sociais",
            data: "Esboce uma estratégia de mídias sociais para uma empresa fictícia, incluindo objetivos, público-alvo e tipos de conteúdo.",
            completed: false
          }
        ]
      },
      {
        id: "campaign-planning",
        title: "Planejamento de Campanhas",
        description: "Aprenda a planejar campanhas de marketing eficazes",
        category: "campaign",
        xpReward: 40,
        completed: false,
        content: [
          {
            type: "text",
            title: "Elementos de uma Campanha Eficaz",
            data: "Uma campanha eficaz deve ter objetivos claros, público-alvo bem definido, mensagem convincente, canais apropriados e métricas de desempenho.",
            completed: false
          },
          {
            type: "challenge",
            title: "Criar uma Campanha do Zero",
            data: "Desenvolva uma campanha completa para um produto, incluindo público-alvo, canais, orçamento e cronograma.",
            completed: false
          }
        ]
      }
    ];

    defaultModules.forEach(module => {
      this.learningModules.set(module.id, module);
    });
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
    const user: User = { 
      ...insertUser, 
      id,
      xp: 0,
      level: 1,
      learningProgress: {
        completedModules: [],
        currentModule: "marketing-basics",
        quizScores: {},
        challengesCompleted: []
      },
      earnedBadges: []
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: number, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;

    const updatedUser: User = {
      ...user,
      ...updates
    };

    this.users.set(id, updatedUser);
    return updatedUser;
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

  // Implementação dos métodos para o sistema de badges
  async getAllBadges(): Promise<Badge[]> {
    return Array.from(this.badges.values());
  }

  async getBadge(id: string): Promise<Badge | undefined> {
    return this.badges.get(id);
  }

  async getUserBadges(userId: number): Promise<Badge[]> {
    const user = await this.getUser(userId);
    if (!user || !user.earnedBadges) return [];

    const userBadgeIds = user.earnedBadges as string[];
    return this.getAllBadges().then(badges => 
      badges.filter(badge => userBadgeIds.includes(badge.id))
    );
  }

  async awardBadge(userId: number, badgeId: string): Promise<Badge | undefined> {
    const user = await this.getUser(userId);
    const badge = await this.getBadge(badgeId);

    if (!user || !badge) return undefined;

    // Verifica se o usuário já possui a badge
    const earnedBadges = user.earnedBadges as string[] || [];
    if (earnedBadges.includes(badgeId)) return badge;

    // Adiciona a badge ao usuário com a data atual
    const updatedBadges = [...earnedBadges, badgeId];
    const badgeWithDate = { 
      ...badge, 
      dateEarned: new Date().toISOString() 
    };

    // Atualiza o usuário
    await this.updateUser(userId, { 
      earnedBadges: updatedBadges 
    });

    // Retorna a badge com a data em que foi conquistada
    return badgeWithDate;
  }

  // Implementação dos métodos para o caminho de aprendizado
  async getAllLearningModules(): Promise<LearningModule[]> {
    return Array.from(this.learningModules.values());
  }

  async getLearningModule(id: string): Promise<LearningModule | undefined> {
    return this.learningModules.get(id);
  }

  async getUserLearningProgress(userId: number): Promise<LearningProgress | undefined> {
    const user = await this.getUser(userId);
    if (!user) return undefined;

    return user.learningProgress as LearningProgress;
  }

  async updateUserLearningProgress(userId: number, progress: Partial<LearningProgress>): Promise<LearningProgress | undefined> {
    const user = await this.getUser(userId);
    if (!user) return undefined;

    const currentProgress = user.learningProgress as LearningProgress || {
      completedModules: [],
      currentModule: undefined,
      quizScores: {},
      challengesCompleted: []
    };

    const updatedProgress = {
      ...currentProgress,
      ...progress
    };

    await this.updateUser(userId, { learningProgress: updatedProgress });
    return updatedProgress;
  }

  async completeModule(userId: number, moduleId: string): Promise<LearningProgress | undefined> {
    const user = await this.getUser(userId);
    const module = await this.getLearningModule(moduleId);

    if (!user || !module) return undefined;

    const currentProgress = user.learningProgress as LearningProgress || {
      completedModules: [],
      currentModule: undefined,
      quizScores: {},
      challengesCompleted: []
    };

    // Verifica se o módulo já foi concluído
    if (currentProgress.completedModules.includes(moduleId)) {
      return currentProgress;
    }

    // Completa o módulo e adiciona XP ao usuário
    const updatedCompletedModules = [...currentProgress.completedModules, moduleId];
    const updatedProgress = {
      ...currentProgress,
      completedModules: updatedCompletedModules
    };

    // Aumenta o XP do usuário com base na recompensa do módulo
    await this.addUserXP(userId, module.xpReward);

    // Atualiza o progresso do usuário
    await this.updateUser(userId, { learningProgress: updatedProgress });

    return updatedProgress;
  }

  async addUserXP(userId: number, xpAmount: number): Promise<User | undefined> {
    const user = await this.getUser(userId);
    if (!user) return undefined;

    // Calcula novo XP e nível
    const newXP = user.xp + xpAmount;

    // Fórmula para calcular o nível: cada 100 XP sobe um nível
    const newLevel = Math.floor(newXP / 100) + 1;
    const levelUp = newLevel > user.level;

    // Atualiza o usuário
    const updatedUser = await this.updateUser(userId, { 
      xp: newXP,
      level: newLevel
    });

    // Se o usuário subiu de nível, verifica se pode receber novas badges
    if (levelUp && updatedUser) {
      const allBadges = await this.getAllBadges();
      const eligibleBadges = allBadges.filter(badge => 
        badge.requiredXP <= newXP && 
        !(updatedUser.earnedBadges as string[])?.includes(badge.id)
      );

      // Concede novas badges
      for (const badge of eligibleBadges) {
        await this.awardBadge(userId, badge.id);
      }
    }

    return updatedUser;
  }

  async getUserByGoogleId(googleId: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.googleId === googleId);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }
}

export const storage = new MemStorage();