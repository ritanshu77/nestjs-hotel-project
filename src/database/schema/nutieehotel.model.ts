import { Table, Column, Model, DataType, AutoIncrement, PrimaryKey, Unique, Default } from 'sequelize-typescript';

@Table({
  tableName: 'nutiee_hotel',
  timestamps: false, // Set to true if you want createdAt and updatedAt columns
  // underscored: true,
  freezeTableName: true,
})
export class NutieeHotel extends Model {
  @AutoIncrement
  @PrimaryKey
  @Column(DataType.BIGINT)
  id: number;

  @Unique
  @Column(DataType.STRING(50))
  hotel_id: string;

  @Default(null)
  @Column(DataType.STRING(300))
  name: string;

  @Default(null)
  @Column(DataType.STRING(500))
  address1: string;

  @Default(null)
  @Column(DataType.STRING(200))
  address2: string;

  @Default(null)
  @Column(DataType.STRING(100))
  city: string;

  @Default(null)
  @Column(DataType.STRING(300))
  state_province: string;

  @Default(null)
  @Column(DataType.STRING(100))
  postal_code: string;

  @Default(null)
  @Column(DataType.STRING(3))
  country: string;

  @Default(null)
  @Column(DataType.STRING(100))
  latitude: string;

  @Default(null)
  @Column(DataType.STRING(100))
  longitude: string;

  @Default(null)
  @Column(DataType.STRING(50))
  airport_code: string;

  @Default(null)
  @Column(DataType.STRING(10))
  property_category: string;

  @Default(null)
  @Column(DataType.STRING(50))
  property_currency: string;

  @Default(null)
  @Column(DataType.STRING(100))
  property_category_name: string;

  @Default(null)
  @Column(DataType.STRING(10))
  star_rating: string;

  @Default(null)
  @Column(DataType.STRING(10))
  confidence: string;

  @Default(null)
  @Column(DataType.STRING(10))
  supplierType: string;

  @Default(null)
  @Column(DataType.STRING(200))
  location: string;

  @Default(null)
  @Column(DataType.STRING(100))
  high_rate: string;

  @Default(null)
  @Column(DataType.STRING(100))
  low_rate: string;

  @Default(null)
  @Column(DataType.STRING(20))
  check_in_time: string;

  @Default(null)
  @Column(DataType.STRING(20))
  check_out_time: string;

  @Default(null)
  @Column(DataType.STRING(20))
  chain_code_id: string;

  @Default(null)
  @Column(DataType.STRING(100))
  city_code: string;

  @Default(null)
  @Column(DataType.TEXT)
  hotel_description: string;

  @Default(null)
  @Column(DataType.TEXT)
  hotel_dining_description: string;

  @Default(null)
  @Column(DataType.TEXT)
  hotel_attraction: string;

  @Default(null)
  @Column(DataType.TEXT)
  hotel_location_description: string;

  @Default(null)
  @Column(DataType.TEXT)
  hotel_features: string;

  @Default(null)
  @Column(DataType.TEXT)
  hotel_amenities_description: string;

  @Default(null)
  @Column(DataType.JSON)
  room_infos: any;

  @Default(null)
  @Column(DataType.JSON)
  hotel_attributeses: any;

  @Default(null)
  @Column(DataType.JSON)
  hotelImages: any;

  @Default(null)
  @Column(DataType.STRING(1))
  status: string;
}
