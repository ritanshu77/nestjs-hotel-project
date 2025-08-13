import { Table, Column, Model, DataType, AutoIncrement, PrimaryKey, Default } from 'sequelize-typescript';

@Table({
  tableName: 'travelguru_supplier',
  timestamps: false, 
  // underscored: true,
  freezeTableName: true,
})
export class TravelGuruSupplier extends Model {
  @AutoIncrement
  @PrimaryKey
  @Column(DataType.INTEGER)
  id: number;

  @Default(null)
  @Column(DataType.STRING(255))
  name?: string;

  @Default(null)
  @Column(DataType.STRING(255))
  country?: string;

  @Default(null)
  @Column(DataType.STRING(10))
  country_code?: string;

  @Default(null)
  @Column(DataType.STRING(255))
  city?: string;

  @Default(null)
  @Column(DataType.TEXT)
  address?: string;

  @Default(null)
  @Column(DataType.STRING(20))
  phone?: string;

  @Default(null)
  @Column(DataType.STRING(255))
  email?: string;

  @Default(null)
  @Column(DataType.STRING(20))
  postalCode?: string;

  @Default(null)
  @Column(DataType.STRING(20))
  lat?: string;

  @Default(null)
  @Column(DataType.STRING(20))
  lng?: string;

  @Default(null)
  @Column(DataType.STRING(20))
  tsId?: string;

  @Default(null)
  @Column(DataType.STRING(20))
  hotel_id?: string;
}
