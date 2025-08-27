import { type NextRequest, NextResponse } from "next/server"

// Mock expenses data (replace with your actual data source)
const expenses = [
  {
    id: "1",
    amount: 100,
    description: "Test expense",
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

    if (!comment || comment.trim() === "") {
      return NextResponse.json({ error: "Comment is required for rejection" }, { status: 400 })
    }

    // Find expense (mock implementation)
    const expenseIndex = expenses.findIndex((exp) => exp.id === params.id)

    if (expenseIndex === -1) {
      return NextResponse.json({ error: "Expense not found" }, { status: 404 })
    }

    const expense = expenses[expenseIndex]

    // Update expense status
    expense.status = "rejected"
    expense.updatedAt = new Date().toISOString()

    // Add mandatory comment
    expense.comments.push({
      id: Date.now().toString(),
      author: "Current User", // In real app, get from auth
      authorRole: "Manager",
      message: comment,
      timestamp: new Date().toISOString(),
      type: "rejection",
    })

    return NextResponse.json(expense)
  } catch (error) {
    return NextResponse.json({ error: "Failed to reject expense" }, { status: 500 })
  }
}
