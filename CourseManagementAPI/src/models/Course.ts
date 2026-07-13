import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../core/database';

interface CourseAttributes {
  id: number;
  longDescription: string;
  iconUrl: string;
  lessonsCount: number;
  category: string;
  seqNo: number;
  url: string;
  price: number | null;
  description: string;
  promo: boolean | null;
}

interface CourseCreationAttributes extends Optional<CourseAttributes, 'id'> {}

class Course extends Model<CourseAttributes, CourseCreationAttributes> implements CourseAttributes {
  public id!: number;
  public longDescription!: string;
  public iconUrl!: string;
  public lessonsCount!: number;
  public category!: string;
  public seqNo!: number;
  public url!: string;
  public price!: number | null;
  public description!: string;
  public promo!: boolean | null;
}

Course.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    longDescription: {
      type: DataTypes.STRING(245),
      allowNull: false,
    },
    iconUrl: {
      type: DataTypes.STRING(245),
      allowNull: false,
    },
    lessonsCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    category: {
      type: DataTypes.STRING(45),
      allowNull: false,
    },
    seqNo: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    url: {
      type: DataTypes.STRING(145),
      allowNull: false,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    description: {
      type: DataTypes.STRING(145),
      allowNull: false,
    },
    promo: {
      type: DataTypes.TINYINT,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'course_table',
    timestamps: false,
  }
);

export default Course;
