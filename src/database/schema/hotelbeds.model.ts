import { Table, Column, Model, DataType, AutoIncrement, PrimaryKey, ForeignKey, Default, Unique } from 'sequelize-typescript';
import { HotelBedContent } from './hotelbedcontent.model';

@Table({
  tableName: 'hotelbedsRoom',
  timestamps: false, // Set to true if you want createdAt and updatedAt columns
  // underscored: true,
  freezeTableName: true,
})
export class HotelBedsRoomModel extends Model {
  @AutoIncrement
  @PrimaryKey
  @Column(DataType.INTEGER)
  id: number;

  @Default(null)
  @Unique(true)
  @Column(DataType.STRING(255))
  code: string;

  @Default(null)
  @Column(DataType.STRING(255))
  type: string;
  
  @Default(null)
  @Column(DataType.JSON)
  description: string;

  @Default(null)
  @Column(DataType.JSON)
  typeDescription: string;

  @Default(null)
  @Column(DataType.JSON)
  characteristicDescription: string;
}