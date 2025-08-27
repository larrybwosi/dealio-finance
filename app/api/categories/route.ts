import { type NextRequest, NextResponse } from "next/server"

const categories = [
  {
    id: "CAT-001",
    name: "Office Supplies",
    code: "OFF",
    description: "General office supplies and stationery",
    color: "#3b82f6",
    isActive: true,
    requiresApproval: false,
    defaultBudget: 5000,
    expenseCount: 45,
    totalSpent: 2400,
    createdBy: "Admin",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "CAT-002",
    name: "Travel & Transportation",
    code: "TRV",
    description: "Business travel, flights, hotels, and transportation",
    color: "#ef4444",
    isActive: true,
    requiresApproval: true,
    defaultBudget: 12000,
    expenseCount: 28,
    totalSpent: 8500,
    createdBy: "Sarah Wilson",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
]

export async function GET() {
  try {
    return NextResponse.json({
      data: categories,
      total: categories.length,
    })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const newCategory = {
      id: `CAT-${String(categories.length + 1).padStart(3, "0")}`,
      ...body,
      expenseCount: 0,
      totalSpent: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    categories.push(newCategory)

    return NextResponse.json(newCategory, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create category" }, { status: 500 })
  }
}
