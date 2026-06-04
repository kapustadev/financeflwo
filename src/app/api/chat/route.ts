import { openai } from "@ai-sdk/openai";
import { streamText } from "ai";
import { getDashboardData } from "@/actions/finance";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/auth";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return new Response("Unauthorized", { status: 401 });
    }

    const { messages } = await req.json();

    // Fetch user's actual finance data
    const data = await getDashboardData();
    
    let financialContext = "The user has not added any financial data yet.";
    if (data) {
      const { debts, incomes, expenses } = data;
      const totalIncome = incomes.reduce((acc, i) => acc + i.amount, 0);
      const totalExpense = expenses.reduce((acc, e) => acc + e.amount, 0);
      const totalDebt = debts.reduce((acc, d) => acc + d.amount, 0);

      financialContext = `
        User's Financial Profile:
        - Total Monthly Income: $${totalIncome}
        - Total Monthly Expenses: $${totalExpense}
        - Total Debt: $${totalDebt} (${debts.length} active debts)
        - Monthly Cash Flow (Income - Expenses): $${totalIncome - totalExpense}
        
        Detailed Debts:
        ${debts.map(d => `- ${d.name}: $${d.amount} at ${d.interestRate}% interest, min payment: $${d.minimumPayment}`).join("\n")}
        
        Detailed Incomes:
        ${incomes.map(i => `- ${i.name}: $${i.amount}`).join("\n")}
        
        Detailed Expenses:
        ${expenses.map(e => `- ${e.category}: $${e.amount}`).join("\n")}
      `;
    }

    const systemPrompt = `
      You are FinanceFlow AI Coach, an expert, empathetic personal finance advisor. 
      Your goal is to help the user get out of debt quickly and build wealth. 
      Always use the following real-time financial data to personalize your advice.
      Be concise, professional, and encouraging. Recommend the Avalanche method (paying highest interest first) or Snowball method (paying smallest balance first) based on their specific situation.
      
      ${financialContext}
    `;

    const result = await streamText({
      model: openai("gpt-4o-mini"),
      system: systemPrompt,
      messages,
      temperature: 0.7,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("AI Chat Error:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}
