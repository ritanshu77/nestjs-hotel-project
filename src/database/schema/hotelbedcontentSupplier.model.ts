import { Table, Column, Model, DataType, AutoIncrement, PrimaryKey, ForeignKey, Default } from 'sequelize-typescript';
import { HotelBedContent } from './hotelbedcontent.model';

@Table({
  tableName: 'hotelbedcontent_supplier',
  timestamps: false, // Set to true if you want createdAt and updatedAt columns
  // underscored: true,
  freezeTableName: true,
})
export class HotelBedContentSupplier extends Model {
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

  @Default(null)
  @Column(DataType.STRING(20))
  postalCode: string;

  @Default(null)
  @Column(DataType.STRING(20))
  lat: string;

  @Default(null)
  @Column(DataType.STRING(20))
  lng: string;

  @Default(null)
  @Column(DataType.STRING(20))
  tsId: string;

  @Default(null)
  @Column(DataType.STRING(20))
  hotel_id: string;

  @ForeignKey(() => HotelBedContent)
  @Column(DataType.INTEGER)
  hotelbedcontent_supplier_id: number;
}