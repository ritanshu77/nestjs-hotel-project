import { Table, Column, Model, DataType, AutoIncrement, PrimaryKey, Default } from 'sequelize-typescript';

@Table({
  tableName: 'suppliers',
  timestamps: false, // Set to true if you want createdAt and updatedAt columns
  // underscored: true,
  freezeTableName: true,
})
export class Supplier extends Model {
  @AutoIncrement
  @PrimaryKey
  @Column(DataType.INTEGER)
  id: number;

  @Default(null)
  @Column(DataType.STRING(50))
  tableName: string;

  @Default(null)
  @Column(DataType.STRING(50))
  hotelCode: string;

  @Default(null)
  @Column(DataType.STRING(200))
  name: string;

  @Default(null)
  @Column(DataType.STRING(50))
  country: string;

  @Default(null)
  @Column(DataType.STRING(50))
  city: string;

  @Default(null)
  @Column(DataType.STRING(50))
  phone: string;

  @Default(null)
  @Column(DataType.STRING(200))
  address: string;

  @Default(null)
  @Column(DataType.STRING(100))
  email: string;

  @Default(null)
  @Column(DataType.STRING(100))
  postalCode: string;

  @Default(null)
  @Column(DataType.STRING(100))
  lat_lng: string;

  @Default(null)
  @Column(DataType.STRING(100))
  tsId: string;

  @Default(null)
  @Column(DataType.STRING(100))
  supplierName: string;
}