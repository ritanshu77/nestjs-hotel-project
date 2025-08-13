import { Table, Column, Model, DataType, AutoIncrement, PrimaryKey, Default } from 'sequelize-typescript';

@Table({
  tableName: 'smyroomContent',
  timestamps: false, // Set to true if you want createdAt and updatedAt columns
  // underscored: true,
  freezeTableName: true,
})
export class SmyroomContent extends Model {
  @AutoIncrement
  @PrimaryKey
  @Column(DataType.BIGINT)
  id: number;

  @Default(null)
  @Column(DataType.STRING(100))
  supplier_id: string;

  @Default(null)
  @Column(DataType.STRING(15))
  tsId: string;

  @Default(null)
  @Column(DataType.STRING(900))
  address: string;

  @Default(null)
  @Column(DataType.STRING(900))
  hotel_name: string;

  @Default(null)
  @Column(DataType.STRING(50))
  zip_code: string;

  @Default(null)
  @Column(DataType.STRING(50))
  latitude: string;

  @Default(null)
  @Column(DataType.STRING(50))
  longitude: string;

  @Default(null)
  @Column(DataType.STRING(300))
  town: string;

  @Default(null)
  @Column(DataType.STRING(4))
  country_iso_code: string;

  @Default(null)
  @Column(DataType.STRING(20))
  category_code: string;

  @Default(null)
  @Column(DataType.JSON)
  avail_destination: any;

  @Default(null)
  @Column(DataType.JSON)
  geographic_destination: any;

  @Default(null)
  @Column(DataType.JSON)
  contact: any;

  @Default(null)
  @Column(DataType.TEXT)
  description: string;

  @Default(null)
  @Column(DataType.STRING(30))
  check_in: string;

  @Default(null)
  @Column(DataType.STRING(30))
  check_out: string;

  @Default(null)
  @Column(DataType.JSON)
  services: any;

  @Default(null)
  @Column(DataType.JSON)
  images: any;

  @Default(null)
  @Column(DataType.JSON)
  property_category: any;

  @Default(null)
  @Column(DataType.JSON)
  room_types: any;

  @Default(null)
  @Column(DataType.STRING(100))
  email: string;
}