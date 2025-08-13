import { Table, Column, Model, DataType, AutoIncrement, PrimaryKey,Default } from 'sequelize-typescript';

@Table({
  tableName: 'mappings',
  timestamps: false, // Set to true if you want createdAt and updatedAt columns
  // underscored: true,
  freezeTableName: true,
})
export class Mapping extends Model {
  @AutoIncrement
  @PrimaryKey
  @Column(DataType.INTEGER)
  id: number;

  @Default(null)
  @Column(DataType.STRING())
  supplierId: string;

  @Default(null)
  @Column(DataType.STRING())
  hotelId: string;

  @Default(null)
  @Column(DataType.STRING())
  tsId: string;

  @Default(null)
  @Column(DataType.STRING())
  vervo_id: string;
}
