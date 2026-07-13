import 'reflect-metadata';
import { ApolloServer, AuthenticationError } from 'apollo-server';
import container from './core/container';
import { verifyToken, extractToken, TokenPayload } from './core/auth';
import sequelize from './core/database';
import typeDefs from './graphql/typeDefs';
import resolvers from './graphql/resolvers';
import './models'; // Ensure models are loaded and associations set up

interface Context {
  user?: TokenPayload;
}

async function startServer() {
  try {
    // Authenticate database connection
    await sequelize.authenticate();
    console.log('✓ Database connection established successfully.');

    // Create ApolloServer
    const server = new ApolloServer({
      typeDefs,
      resolvers,
      context: ({ req }): Context => {
        const token = extractToken(req.headers.authorization);
        if (token) {
          try {
            const payload = verifyToken(token);
            return { user: payload };
          } catch {
            throw new AuthenticationError('Invalid or expired JWT token');
          }
        }
        return {};
      },
    });

    // Start the server
    const { url } = await server.listen({ port: 4002 });
    console.log(`✓ CourseManagementAPI running at ${url}`);
    console.log(`✓ GraphQL Playground available at ${url}graphql`);

    // Log dependency injection container status
    console.log('✓ Dependency Injection Container initialized');
    console.log(`  - Sequelize: ${container.getSequelize() ? 'OK' : 'FAIL'}`);
    console.log(`  - Course Model: ${container.getCourseModel() ? 'OK' : 'FAIL'}`);
    console.log(`  - Lesson Model: ${container.getLessonModel() ? 'OK' : 'FAIL'}`);
    console.log(`  - User Model: ${container.getUserModel() ? 'OK' : 'FAIL'}`);
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
