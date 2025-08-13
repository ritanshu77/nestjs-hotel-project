import { Table, Column, Model, DataType, AutoIncrement, PrimaryKey, ForeignKey, Default } from 'sequelize-typescript';
import { Tbo } from './tbo.model';

@Table({
  tableName: 'tbo_supplier',
  timestamps: false, // Set to true if you want createdAt and updatedAt columns
  // underscored: true,
  freezeTableName: true,
})
export class TboSupplier extends Model {
  @AutoIncrement
  @PrimaryKey
  @Column(DataType.INTEGER)
  id: number;

  @Default(null)
  @Column(DataType.STRING(255))
  name: string;

  @Default(null)
  @Column(DataType.STRING(255))
  country: string;

  @Default(null)
  @Column(DataType.STRING(10))
  country_code: string;

  @Default(null)
  @Column(DataType.STRING(255))
  city: string;

  @Default(null)
  @Column(DataType.STRING(255))
  address: string;

  @Default(null)
  @Column(DataType.STRING(20))
  phone: string;

  @Default(null)
  @Column(DataType.STRING(255))
  email: string;

  
  @Column({ type: DataType.STRING(100),  defaultValue: null })
  postalCode: string;

  @Column({ type: DataType.TEXT,  defaultValue: null })
  lat: string;

  @Column({ type: DataType.TEXT,  defaultValue: null })
  lng: string;

  @Default(null)
  @Column(DataType.STRING(20))
  tsId: string;

  @Default(null)
  @Column(DataType.STRING(20))
  hotel_id: string;

  @ForeignKey(() => Tbo)
  @Column(DataType.INTEGER)
  tbo_supplier_id: number;
}
