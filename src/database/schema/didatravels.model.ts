import { Table, Column, Model, DataType, AutoIncrement, PrimaryKey, Unique, BelongsTo } from 'sequelize-typescript';

@Table({
  tableName: 'didatravels',
  timestamps: false, 
})
export class DidaTravels extends Model {
  @AutoIncrement
  @PrimaryKey
  @Column(DataType.BIGINT)
  id: number;

  @Unique
  @Column(DataType.BIGINT)
  HotelID: number;

  @Column(DataType.STRING(15))
  tsId: string;

  @Column(DataType.STRING(255))
  Name: string;

  @Column(DataType.STRING(900))
  Address: string;

  @Column(DataType.INTEGER)
  CityCode: number;

  @Column(DataType.STRING(150))
  CityName: string;

  @Column(DataType.STRING(150))
  StateCode: string;

  @Column(DataType.STRING(150))
  CountryCode: string;

  @Column(DataType.STRING(150))
  CountryName: string;

  @Column(DataType.STRING(150))
  ZipCode: string;

  @Column(DataType.STRING(150))
  Longitude: string;

  @Column(DataType.STRING(150))
  Latitude: string;

  @Column(DataType.STRING(150))
  StarRating: string;

  @Column(DataType.STRING(150))
  Telephone: string;

  @Column(DataType.STRING(150))
  AirportCode: string;

  @Column(DataType.STRING(150))
  PropertyCategory: string;

  @Column(DataType.STRING(150))
  DestinationID: string;

  @Column(DataType.STRING(150))
  DestinationName: string;

  @Column(DataType.DATE)
  UpdateDate: Date;

  @Column(DataType.STRING(100))
  email: string;
}