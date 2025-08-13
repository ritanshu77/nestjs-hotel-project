import { Table, Column, Model, DataType, AutoIncrement, PrimaryKey, Unique } from 'sequelize-typescript';

@Table({
  tableName: 'content_script',
  timestamps: false, 
})
export class Contentscript extends Model {
  @AutoIncrement
  @PrimaryKey
  @Column(DataType.BIGINT)
  id: number;

  
  @Unique
  @Column(DataType.STRING)
  supplier: string;

  @Column(DataType.INTEGER)
  json: number;

  @Column(DataType.STRING)
  token: string;

}