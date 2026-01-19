import prisma from "../db/prisma.db";
import type { LoginInput, RegisterInput } from "../schema/auth.schema";

const authService = {
  register: async (data: RegisterInput) => {
    const hashPassword = await Bun.password.hash(data.password);
    await prisma.user.create({
      data: {
        username: data.username,
        password: hashPassword,
        ...(data.role && { role: data.role }),
      },
    });
  },
  login: async (data: LoginInput) => {
    const user = await prisma.user.findUnique({
      where: {
        username: data.username,
      },
    });
    if (!user) {
      throw new Error("User not found");
    }
    const isPasswordValid = await Bun.password.verify(
      data.password,
      user.password,
    );
    if (!isPasswordValid) {
      throw new Error("Invalid password");
    }
    return {
      id: user.id,
      username: user.username,
      role: user.role,
    };
  },
  me: async (id: string) => {
    const user = await prisma.user.findUnique({
      where: {
        id,
      },
    });
    if (!user) {
      throw new Error("User not found");
    }
    return {
      id: user.id,
      username: user.username,
      role: user.role,
    };
  },
};

export default authService;
