import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../core/database';
import Course from './Course';

interface LessonAttributes {
  id: number;
  description: string;
  duration: string;
  seqNo: number;
  courseId: number;
  videoId: string | null;
}

interface LessonCreationAttributes extends Optional<LessonAttributes, 'id'> {}

class Lesson extends Model<LessonAttributes, LessonCreationAttributes> implements LessonAttributes {
  public id!: number;
  public description!: string;
  public duration!: string;
  public seqNo!: number;
  public courseId!: number;
  public videoId!: string | null;
}

Lesson.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING(145),
      allowNull: false,
    },
    duration: {
      type: DataTypes.STRING(45),
      allowNull: false,
    },
    seqNo: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    courseId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Course,
        key: 'id',
      },
    },
    videoId: {
      type: DataTypes.STRING(245),
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'lesson_table',
    timestamps: false,
  }
);

// Associations
Course.hasMany(Lesson, { foreignKey: 'courseId', as: 'lessons' });
Lesson.belongsTo(Course, { foreignKey: 'courseId', as: 'course' });

export default Lesson;
