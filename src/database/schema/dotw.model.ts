import { Sequelize } from 'sequelize';
import { BelongsTo, Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({
    tableName: 'dotw', // Specify the table name here
    freezeTableName: true,    // Freeze the table name (optional, prevents pluralization)
})
export class Dotw extends Model {
    @Column({
        allowNull: false,
          unique: true,
          autoIncrement: true,
          primaryKey: true,
          type: DataType.BIGINT,
    })
    id: number;

    @Column({
        unique: true,
        allowNull: false,
        type: DataType.BIGINT
    })
    hotelid: string;

    @Column({
        defaultValue: null,
        type: DataType.STRING(255),
    })
    preferred?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    builtYear?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    renovationYear?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    floors?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    noOfRooms?: string;
    
    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    luxury?: string;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    fullAddress_json?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    hotelName?: string;
    
    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    address?: string;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    location_json?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    locationId?: string;


    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    cityName?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    cityCode?: string;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    stateName_json?: string;


    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    countryName?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    countryCode?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    regionName?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    regionCode?: string;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    attraction_json?: string;

    @Column({
        type: DataType.JSON,
          defaultValue: null,
    })
    business_json?: string;

    @Column({
        type: DataType.JSON,
          defaultValue: null,
    })
    transportation_json?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    hotelPhone?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    hotelCheckIn?: string;

    @Column({
        type: DataType.STRING(255),
          defaultValue: null,
    })
    hotelCheckOut?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    minAge?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    rating?: string;

    @Column({
        type: DataType.JSON,
          defaultValue: null,
    })
    images_json?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    fireSafety?: string;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    hotelPreference_json?: string;

    @Column({
        type: DataType.STRING(255),
          defaultValue: null,
    })
    direct?: string;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    geoPoint_json?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    chain?: string;

    @Column({
        type: DataType.STRING(255),
          defaultValue: null,
    })
    lastUpdated?: string;

    @Column({
        type: DataType.STRING(255),
          defaultValue: null,
    })
    priority?: string;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    rooms_json?: string;
  
}