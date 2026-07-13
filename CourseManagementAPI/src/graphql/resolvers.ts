import { Course, Lesson, User } from '../models';
import { generateToken, verifyToken, TokenPayload } from '../core/auth';
import { AuthenticationError } from 'apollo-server';

interface AuthContext {
  user?: TokenPayload;
}

const resolvers = {
  Query: {
    courses: async (_: any, __: any, context: AuthContext) => {
      if (!context.user) {
        throw new AuthenticationError('Invalid or missing JWT token');
      }
      return await Course.findAll({ include: [{ model: Lesson, as: 'lessons' }] });
    },
    course: async (_: any, { id }: { id: string }, context: AuthContext) => {
      if (!context.user) {
        throw new AuthenticationError('Invalid or missing JWT token');
      }
      return await Course.findByPk(id, { include: [{ model: Lesson, as: 'lessons' }] });
    },
    lessons: async (_: any, { courseId }: { courseId: string }, context: AuthContext) => {
      if (!context.user) {
        throw new AuthenticationError('Invalid or missing JWT token');
      }
      return await Lesson.findAll({ where: { courseId }, include: [{ model: Course, as: 'course' }] });
    },
    users: async (_: any, __: any, context: AuthContext) => {
      if (!context.user) {
        throw new AuthenticationError('Invalid or missing JWT token');
      }
      return await User.findAll();
    },
  },
  Mutation: {
    login: async (_: any, { email, password }: { email: string; password: string }) => {
      const user = await User.findOne({ where: { email, password } });
      if (!user) {
        throw new AuthenticationError('Invalid email or password');
      }
      const token = generateToken({ email, password });
      return {
        token,
        user,
      };
    },
    updateCourse: async (
      _: any,
      { id, longDescription, category }: { id: string; longDescription?: string; category?: string },
      context: AuthContext
    ) => {
      if (!context.user) {
        throw new AuthenticationError('Invalid or missing JWT token');
      }
      const course = await Course.findByPk(id);
      if (!course) {
        throw new Error('Course not found');
      }
      if (longDescription !== undefined) course.longDescription = longDescription;
      if (category !== undefined) course.category = category;
      await course.save();
      return course;
    },
  },
  Course: {
    lessons: async (course: any) => {
      return await Lesson.findAll({ where: { courseId: course.id } });
    },
  },
  Lesson: {
    course: async (lesson: any) => {
      return await Course.findByPk(lesson.courseId);
    },
  },
};

export default resolvers;
