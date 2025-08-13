import { Sequelize } from 'sequelize';
import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({
    tableName: 'travelguru', 
    freezeTableName: true,
    timestamps: false,
})
export class Travelguru extends Model {
    @Column({
        allowNull: false,
          unique: true,
          autoIncrement: true,
          primaryKey: true,
          type: DataType.BIGINT,
    })
    id: number;

    @Column({
        allowNull: false,
                unique: true,
                type: DataType.STRING(500),  
          
    })
    hotel_id: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    name?: string;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    images_json?: Record<string, any>;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    address_json?: Record<string, any>;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    roomTypes_json?: Record<string, any>;

    @Column({
        type: DataType.TEXT("long"),
        defaultValue: null,
    })
    description?: Record<string, any>;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    checkIn?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    checkOut?: string;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    contact_json?: Record<string, any>;

    @Column({
        type: DataType.INTEGER,
        defaultValue: null,
    })
    starRating?: Number;

    @Column({
        type: DataType.INTEGER,
        defaultValue: null,
    })
    totalRooms?: Number;

    @Column({
        type: DataType.INTEGER,
        defaultValue: null,
    })
    totalFloors?: Number;

    @Column({
        type: DataType.INTEGER,
        defaultValue: null,
    })
    carParkingSlots?: Number;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    landmarks_json?: Record<string, any>;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    amenities_json?: Record<string, any>;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    policies_json?: Record<string, any>;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    themes_json?: Record<string, any>;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    rank_json?: Record<string, any>;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: null,
    })
    anyTimeCheckIn?: Boolean;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    googleReviewInfo_json?: Record<string, any>;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    nCtgs_json?: Record<string, any>;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    extraInfo_json?: Record<string, any>;

}