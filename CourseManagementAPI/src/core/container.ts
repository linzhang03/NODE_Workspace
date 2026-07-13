import { Course, Lesson, User } from '../models';
import sequelize from './database';
import { generateToken, verifyToken, extractToken } from './auth';
import typeDefs from '../graphql/typeDefs';
import resolvers from '../graphql/resolvers';

/**
 * Simple dependency injection container.
 * Registers all application dependencies and provides them
 * as a single source of truth for the application.
 */
class Container {
  private dependencies: Map<string, any> = new Map();

  constructor() {
    this.register('sequelize', sequelize);
    this.register('Course', Course);
    this.register('Lesson', Lesson);
    this.register('User', User);
    this.register('generateToken', generateToken);
    this.register('verifyToken', verifyToken);
    this.register('extractToken', extractToken);
    this.register('typeDefs', typeDefs);
    this.register('resolvers', resolvers);
  }

  register(name: string, instance: any): void {
    this.dependencies.set(name, instance);
  }

  resolve<T>(name: string): T {
    if (!this.dependencies.has(name)) {
      throw new Error(`Dependency "${name}" not found in container`);
    }
    return this.dependencies.get(name) as T;
  }

  getSequelize() {
    return this.resolve<typeof sequelize>('sequelize');
  }

  getCourseModel() {
    return this.resolve<typeof Course>('Course');
  }

  getLessonModel() {
    return this.resolve<typeof Lesson>('Lesson');
  }

  getUserModel() {
    return this.resolve<typeof User>('User');
  }
}

const container = new Container();
export default container;
