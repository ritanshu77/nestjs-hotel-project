import { Table, Column, Model, DataType, Unique, Default, PrimaryKey, AutoIncrement, CreatedAt, UpdatedAt } from 'sequelize-typescript';

@Table({
  tableName: 'w2m',
  timestamps: true,
  // underscored: true,
  freezeTableName: true,
})
export class W2M extends Model {
  @AutoIncrement
  @PrimaryKey
  @Column(DataType.BIGINT)
  id: number;

  @Unique
  @Column(DataType.STRING(500))
  hotelid: string;

  @Default(null)
  @Column(DataType.STRING(255))
  HotelName?: string;

  @Default(null)
  @Column(DataType.STRING(255))
  HotelChain?: string;

  @Default(null)
  @Column(DataType.JSON)
  Zone_json?: any;

  @Default(null)
  @Column(DataType.STRING(255))
  HotelCategory?: string;

  @Default(null)
  @Column(DataType.JSON)
  HotelType_json?: any;

  @Default(null)
  @Column(DataType.JSON)
  Address_json?: any;

  @Default(null)
  @Column(DataType.JSON)
  Images_json?: any;

  @Default(null)
  @Column(DataType.JSON)
  Description_json?: any;

  @Default(null)
  @Column(DataType.JSON)
  Feature_json?: any;

  @Default(null)
  @Column(DataType.JSON)
  PointsOfInterest_json?: any;

  @Default(null)
  @Column(DataType.JSON)
  HotelRoom_json?: any;

  @Default(null)
  @Column(DataType.JSON)
  JPRoom_json?: any;

  @CreatedAt
  @Column(DataType.DATE)
  createdAt?: Date;

  
  @UpdatedAt
  @Column(DataType.DATE)
  updatedAt?: Date;
}
