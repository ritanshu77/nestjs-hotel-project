import { Sequelize } from 'sequelize';
import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({
    tableName: 'tbo', 
    freezeTableName: true,
    timestamps: false,
})
export class Tbo extends Model {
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
        type: DataType.BIGINT,
    })
    hotelid: string;

    @Column({
        allowNull: false,
        unique: true,
        type: DataType.BIGINT,
    })
    BrandId?: string;

    @Column({
        type: DataType.STRING,
        defaultValue: null,
    })
    ChainId?: string;

    @Column({
        type: DataType.STRING,
        defaultValue: null,
    })
    BrandCode?: string;

    @Column({
        type: DataType.STRING,
        defaultValue: null,
    })
    HotelCityCode?: string;

    @Column({
        type: DataType.STRING,
        defaultValue: null,
    })
    HotelName?: string;

    @Column({
        type: DataType.STRING,
        defaultValue: null,
    })
    LocationCategoryCode?: string;

    @Column({
        type: DataType.STRING,
        defaultValue: null,
    })
    HotelCategoryId?: string;

    @Column({
        type: DataType.STRING,
        defaultValue: null,
    })
    HotelCategoryName?: string;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: null,
    })
    IsHalal?: Boolean;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    Description_json?: Record<string, any>;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    Position_json?: Record<string, any>;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    Address_json?: Record<string, any>;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    Award_json?: Record<string, any>;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    Policy_json?: Record<string, any>;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    Attributes_json?: Record<string, any>;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    AmenityIds_json?: Record<string, any>;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: null,
    })
    IsTopHotel?: Boolean;
}