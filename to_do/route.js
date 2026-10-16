import { connectDB } from "@/lib/mongodb";
import Todo from "@/models/Todo";

export async function POST(request) {
  try {
    // Connect to MongoDB
    await connectDB();

    // Get data from request body
    const body = await request.json();

    // Create new Todo
    const newTodo = await Todo.create({
      title: body.title,
    });

    // Send created Todo back
    return Response.json(
      {
        message: "Todo created successfully",
        todo: newTodo,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        message: "Failed to create todo",
      },
      {
        status: 500,
      }
    );
  }
}