import { type NextRequest, NextResponse } from "next/server"

// Mock database - same as above
const expenses = [
  // ... same data as in route.ts
]

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const expense = expenses.find((exp) => exp.id === params.id)

    if (!expense) {
      return NextResponse.json({ error: "Expense not found" }, { status: 404 })
    }

    return NextResponse.json(expense)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch expense" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const expenseIndex = expenses.findIndex((exp) => exp.id === params.id)

    if (expenseIndex === -1) {
      return NextResponse.json({ error: "Expense not found" }, { status: 404 })
    }

    expenses[expenseIndex] = {
      ...expenses[expenseIndex],
      ...body,
      updatedAt: new Date().toISOString(),
    }

    return NextResponse.json(expenses[expenseIndex])
  } catch (error) {
    return NextResponse.json({ error: "Failed to update expense" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const expenseIndex = expenses.findIndex((exp) => exp.id === params.id)

    if (expenseIndex === -1) {
      return NextResponse.json({ error: "Expense not found" }, { status: 404 })
    }

    expenses.splice(expenseIndex, 1)

    return NextResponse.json({ message: "Expense deleted successfully" })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete expense" }, { status: 500 })
  }
}
