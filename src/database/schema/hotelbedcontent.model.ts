import { Table, Column, Model, DataType, AutoIncrement, PrimaryKey, Unique, ForeignKey, Default } from 'sequelize-typescript';

@Table({
  tableName: 'hotelbedcontent',
  timestamps: false, // Set to true if you want createdAt and updatedAt columns
  // underscored: true,
  freezeTableName: true,
})
export class HotelBedContent extends Model {
  @AutoIncrement
  @PrimaryKey
  @Column(DataType.BIGINT)
  id: number;

  @Unique
  @Column(DataType.INTEGER)
  code: number;

  @Default(null)
  @Column(DataType.STRING(15))
  tsId: string;

  @Default(null)
  @Column(DataType.STRING(150))
  name: string;

  @Default(null)
  @Column(DataType.JSON)
  description_json: any;

  @Default(null)
  @Column(DataType.STRING(10))
  countryCode: string;

  @Default(null)
  @Column(DataType.STRING(100))
  stateCode: string;

  @Default(null)
  @Column(DataType.STRING(10))
  destinationCode: string;

  @Default(null)
  @Column(DataType.STRING(10))
  zoneCode: string;

  @Default(null)
  @Column(DataType.TEXT)
  coordinates_json: string;

  @Default(null)
  @Column(DataType.STRING(100))
  categoryCode: string;

  @Default(null)
  @Column(DataType.STRING(100))
  categoryGroupCode: string;

  @Default(null)
  @Column(DataType.STRING(10))
  accommodationTypeCode: string;

  @Default(null)
  @Column(DataType.JSON)
  boards_json: any;

  @Default(null)
  @Column(DataType.JSON)
  segments_json: any;

  @Default(null)
  @Column(DataType.JSON)
  address_json: any;

  @Default(null)
  @Column(DataType.STRING(100))
  postalCode: string;

  @Default(null)
  @Column(DataType.JSON)
  city_json: any;

  @Default(null)
  @Column(DataType.STRING(150))
  email: string;

  @Default(null)
  @Column(DataType.INTEGER)
  giataCode: number;

  @Default(null)
  @Column(DataType.JSON)
  phones_json: any;

  @Default(null)
  @Column(DataType.JSON)
  rooms_json: any;

  @Default(null)
  @Column(DataType.JSON)
  facilities_json: any;

  @Default(null)
  @Column(DataType.JSON)
  interestPoints_json: any;

  @Default(null)
  @Column(DataType.JSON)
  images_json: any;

  @Default(null)
  @Column(DataType.JSON)
  wildcards_json: any;

  @Default(null)
  @Column(DataType.STRING(900))
  web: string;

  @Default(null)
  @Column(DataType.DATE)
  lastUpdate: Date;

  @Default(null)
  @Column(DataType.STRING(150))
  S2C: string;

  @Default(null)
  @Column(DataType.INTEGER)
  ranking: number;

  @Default(null)
  @Column(DataType.BOOLEAN)
  sync: boolean;
}
