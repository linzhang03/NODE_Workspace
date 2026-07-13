import { Sequelize } from 'sequelize';

const sequelize = new Sequelize('lin_db', 'dev', 'Aldenham#4145', {
  host: 'localhost',
  port: 3306,
  dialect: 'mysql',
  logging: false,
  pool: {
    max: 10,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
});

export default sequelize;
