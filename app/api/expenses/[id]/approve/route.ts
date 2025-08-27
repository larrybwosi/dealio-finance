import { type NextRequest, NextResponse } from "next/server"

// Mock expenses data (replace with database in real app)
const expenses = [
  {
    id: "1",
    description: "Hotel Stay",
    amount: 200,
    status: "pending",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    comments: [],
  },
  {
    id: "2",
    description: "Flight to Conference",
    amount: 500,
    status: "pending",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    comments: [],
  },
]

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const { comment, approverId } = body

    // Find expense (mock implementation)
    const expenseIndex = expenses.findIndex((exp) => exp.id === params.id)

    if (expenseIndex === -1) {
      return NextResponse.json({ error: "Expense not found" }, { status: 404 })
    }

    const expense = expenses[expenseIndex]

    // Update expense status
    expense.status = "approved"
    expense.updatedAt = new Date().toISOString()

    // Add comment if provided
    if (comment) {
      expense.comments.push({
        id: Date.now().toString(),
        author: "Current User", // In real app, get from auth
        authorRole: "Manager",
        message: comment,
        timestamp: new Date().toISOString(),
        type: "approval",
      })
    }

    return NextResponse.json(expense)
  } catch (error) {
    return NextResponse.json({ error: "Failed to approve expense" }, { status: 500 })
  }
}
