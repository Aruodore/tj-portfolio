import { prisma } from './prisma'
import bcrypt from 'bcryptjs'

async function main() {
  const username = 'admin'
  const password = 'password123'
  const passwordHash = await bcrypt.hash(password, 10)

  // 1. Create Admin
  await prisma.user.upsert({
    where: { username },
    update: {},
    create: {
      username,
      passwordHash
    }
  })

  // 2. Create high-impact projects
  const projects = [
    {
      title: "Predictive Churn Engine // E-Commerce",
      summary: "Developed a stochastic model to identify high-risk customer segments with 89% precision, directly influencing retention strategy.",
      tools: ["Python", "Scikit-Learn", "PostgreSQL", "Tableau"],
      situation: "A major e-commerce platform was experiencing a 12% quarterly churn rate without visibility into the underlying causal factors.",
      task: "Engineer a data pipeline and predictive model to quantify churn risk per-user and identify the top 5 behavioral predictors.",
      action: "I processed 2.4M rows of historical transaction data using Pandas. Implemented a Random Forest Classifier and optimized hyperparameters via cross-validation. Integrated the output into a Tableau dashboard for the marketing unit.",
      result: "Achieved an 89.2% F1-score on churn prediction. The resulting retention campaign targetting 'High-Risk' segments reduced churn by 4.5% in Q3, saving approximately $1.2M in projected revenue loss.",
      imageUrl: "https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&w=800&q=80",
      externalLink: "https://github.com/ejevuvor/churn-engine"
    },
    {
      title: "Supply Chain Optimization // Logistix",
      summary: "Deterministic linear programming model to optimize warehouse allocation and reduce cross-continental shipping overhead by 18%.",
      tools: ["R", "Linear Programming", "BigQuery", "Looker"],
      situation: "Logistix was facing rising logistics costs due to inefficient routing between 4 primary hubs and 22 secondary distribution centers.",
      task: "Develop an optimization algorithm to minimize total transportation cost while satisfying all demand and supply constraints.",
      action: "Modeled the supply chain as a directed graph. Utilized the 'lpSolve' package in R to minimize the objective function. Validated the model against 3 years of shipping latency data.",
      result: "The optimized routing schedule reduced shipping costs by 18.4% and decreased carbon footprint by 12%. The model is currently utilized for bi-weekly inventory relocation planning.",
      imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
      externalLink: "https://github.com/ejevuvor/logistics-opt"
    },
    {
      title: "Financial Risk Vector Analysis",
      summary: "Automated risk assessment system for high-frequency trading data, utilizing GARCH models for volatility clustering detection.",
      tools: ["Python", "Statsmodels", "MongoDB", "D3.js"],
      situation: "Financial analysts required a faster method to detect volatility clustering in mid-cap equity markets to adjust risk exposure in real-time.",
      task: "Build an automated analysis suite that flags abnormal market behavior using ARCH/GARCH volatility modeling.",
      action: "Developed a Python backend that streams data from market APIs into MongoDB. Implemented GARCH(1,1) models to estimate conditional variance. Visualized real-time risk vectors using a custom D3.js dashboard.",
      result: "Reduced risk detection latency from 45 minutes to 30 seconds. System successfully flagged 3 significant market corrections in the testing period, allowing for a 15% reduction in potential drawdowns.",
      imageUrl: "https://images.unsplash.com/photo-1611974717525-587da9430cca?auto=format&fit=crop&w=800&q=80",
      externalLink: "https://github.com/ejevuvor/risk-vector"
    }
  ]

  for (const p of projects) {
    await prisma.project.create({ data: p })
  }

  console.log('Seed: Created admin and 3 high-impact tactical projects.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
