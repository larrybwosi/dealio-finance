import { getServerAuthContext } from "@/actions/auth";
import { createExpenseCategory, getExpenseCategories } from "@/actions/expenses/expense-setup";
import { errorHandler } from "@/lib/api-error-handler";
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

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const { organizationId } = await getServerAuthContext();
    const onlyActive = searchParams.get('onlyActive') !== 'false'; // defaults to true

    if (!organizationId) {
      return NextResponse.json({ error: 'organizationId is required' }, { status: 400 });
    }

    console.log("Fetching categories for org:", organizationId, "onlyActive:", onlyActive);

    const categories = await getExpenseCategories(organizationId, onlyActive);
    console.log(categories)
    return NextResponse.json(categories);
  } catch (error) {
    return errorHandler(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, description, code } = body;

    const { organizationId } = await getServerAuthContext();
    if (!name) {
      return NextResponse.json(
        { error: "organizationId and name are required" },
        { status: 400 }
      );
    }

    const newCategory = await createExpenseCategory(
      organizationId,
      name,
      description,
      code
    );
    return NextResponse.json(newCategory, { status: 201 });
  } catch (error) {
    return errorHandler(error);
  }
}

