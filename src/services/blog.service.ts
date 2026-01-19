import prisma from "../db/prisma.db";
import type { CreateInput } from "../schema/blog.schema";

const blogService = {
  create: async (data: CreateInput, userId: string) => {
    const blog = await prisma.blog.create({
      data: {
        title: data.title,
        content: data.content,
        userId,
      },
    });
    return blog;
  },
  getAll: async () => {
    const blogs = await prisma.blog.findMany({
      include: {
        user: {
          select: {
            username: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return blogs;
  },
  getById: async (id: string) => {
    const blog = await prisma.blog.findUnique({
      where: {
        id,
      },
      include: {
        user: {
          select: {
            username: true,
          },
        },
      },
    });
    return blog;
  },

  getByUserId: async (userId: string) => {
    const blogs = await prisma.blog.findMany({
      where: {
        userId,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return blogs;
  },

  update: async (id: string, data: CreateInput) => {
    const blog = await prisma.blog.findUnique({
      where: {
        id,
      },
    });
    if (!blog) {
      return null;
    }

    const updateBlog = await prisma.blog.update({
      where: {
        id: blog.id,
      },
      data: {
        title: data.title,
        content: data.content,
      },
    });
    return updateBlog;
  },

  delete: async (id: string) => {
    const blog = await prisma.blog.delete({
      where: {
        id,
      },
    });
    return blog;
  },
};

export default blogService;
