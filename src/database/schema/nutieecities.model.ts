import { Table, Column, Model, DataType, AutoIncrement, PrimaryKey, Unique, Default } from 'sequelize-typescript';

@Table({
  tableName: 'nutiee_cities',
  timestamps: false, // Set to true if you want createdAt and updatedAt columns
  // underscored: true,
  freezeTableName: true,
})
export class NutieeCities extends Model {
  @AutoIncrement
  @PrimaryKey
  @Column(DataType.BIGINT)
  id: number;

  @Unique
  @Column(DataType.STRING(50))
  city_code: string;

  @Default(null)
  @Column(DataType.STRING(100))
  city_name: string;

  @Default(null)
  @Column(DataType.STRING(10))
  country_code: string;

  @Default(null)
  @Column(DataType.STRING(100))
  country_name: string;

  @Default(null)
  @Column(DataType.STRING(50))
  state_code: string;

  @Default(null)
  @Column(DataType.STRING(100))
  state_name: string;

  @Default(null)
  @Column(DataType.STRING(1))
  status: string;
}
