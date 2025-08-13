import { Table, Column, Model, DataType, AutoIncrement, PrimaryKey, Default, Unique, AllowNull } from 'sequelize-typescript';

@Table({
  tableName: 'ratehawk',
  timestamps: false,
  freezeTableName: true,
})
export class Ratehawk extends Model {
  @AutoIncrement
  @PrimaryKey
  @Column(DataType.BIGINT)
  id: any;

  @AllowNull(false)
  @Unique(true)
  @Column(DataType.STRING)
  Hotel_id: any;

  @Default(null)
  @Column(DataType.JSON)
  address: any;

  @Default(null)
  @Column(DataType.JSON)
  amenity_groups_json: any;

  @Default(null)
  @Column(DataType.JSON)
  check_in_time: any;

  @Default(null)
  @Column(DataType.JSON)
  check_out_time: any;

  @Default(null)
  @Column(DataType.JSON)
  description_struct_json: any;

  @Default(null)
  @Column(DataType.JSON)
  images_json: any;

  @Default(null)
  @Column(DataType.JSON)
  kind: any;

  @Default(null)
  @Column(DataType.JSON)
  latitude: any;

  @Default(null)
  @Column(DataType.JSON)
  longitude: any;

  @Default(null)
  @Column(DataType.JSON)
  name: any;

  @Default(null)
  @Column(DataType.JSON)
  phone: any;

  @Default(null)
  @Column(DataType.JSON)
  policy_struct_json: any;

  @Default(null)
  @Column(DataType.JSON)
  postal_code: any;

  @Default(null)
  @Column(DataType.JSON)
  room_groups_json: any;

  @Default(null)
  @Column(DataType.JSON)
  region_json: any;

  @Default(null)
  @Column(DataType.JSON)
  star_rating: any;

  @Default(null)
  @Column(DataType.JSON)
  email: any;

  @Default(null)
  @Column(DataType.JSON)
  serp_filters_json: any;

  @Default(null)
  @Column(DataType.JSON)
  is_closed: any;

  @Default(null)
  @Column(DataType.JSON)
  is_gender_specification_required: any;


  @Default(null)
  @Column(DataType.JSON)
  metapolicy_struct_json: any;

  @Default(null)
  @Column(DataType.JSON)
  metapolicy_extra_info_json: any;
  
  @Default(null)
  @Column(DataType.JSON)
  star_certificate: any;

  @Default(null)
  @Column(DataType.JSON)
  facts_json: any;

  @Default(null)
  @Column(DataType.JSON)
  payment_methods_json: any;

  @Default(null)
  @Column(DataType.JSON)
  hotel_chain: any;

  @Default(null)
  @Column(DataType.JSON)
  front_desk_time_start: any;

  @Default(null)
  @Column(DataType.JSON)
  front_desk_time_end: any;

  @Default(null)
  @Column(DataType.JSON)
  semantic_version: any;
}