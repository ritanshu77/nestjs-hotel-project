import { Sequelize } from 'sequelize';
import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({
    tableName: 'expedia', // Specify the table name here
    freezeTableName: true,    // Freeze the table name (optional, prevents pluralization)
    timestamps:false
})
export class Expedia extends Model {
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
    property_id: string;

    @Column({
        defaultValue: null,
        type: DataType.STRING(255),
    })
    name?: string;

    @Column({
        defaultValue: null,
        type: DataType.JSON,
    })
    address_json?: any;

    @Column({
        defaultValue: null,
        type: DataType.JSON,
    })
    ratings_json?: any;

    @Column({
        defaultValue: null,
        type: DataType.JSON,
    })
    location_json?: any;

    @Column({
        defaultValue: null,
        type: DataType.STRING(255),
    })
    phone?: string;

    @Column({
        defaultValue: null,
        type: DataType.STRING(255),
    })
    fax?: string;

    @Column({
        defaultValue: null,
        type: DataType.JSON,
    })
    category_json?: any;

    @Column({
        defaultValue: null,
        type: DataType.JSON,
    })
    business_model_json?: any;

    @Column({
        defaultValue: null,
        type: DataType.STRING(255),
    })
    rank?: string;

    @Column({
        defaultValue: null,
        type: DataType.JSON,
    })
    checkin_json?: any;

    @Column({
        defaultValue: null,
        type: DataType.JSON,
    })
    checkout_json?: any;

    @Column({
        defaultValue: null,
        type: DataType.JSON,
    })
    policies_json?: any;

    @Column({
        defaultValue: null,
        type: DataType.JSON,
    })
    attributes_json?: any;

    @Column({
        defaultValue: null,
        type: DataType.JSON,
    })
    amenities_json?: any;

    @Column({
        defaultValue: null,
        type: DataType.JSON,
    })
    images_json?: any;

    @Column({
        defaultValue: null,
        type: DataType.JSON,
    })
    onsite_payments_json?: any;

    @Column({
        defaultValue: null,
        type: DataType.JSON,
    })
    rooms_json?: any;

    @Column({
        defaultValue: null,
        type: DataType.JSON,
    })
    rates_json?: any;

    @Column({
        defaultValue: null,
        type: DataType.JSON,
    })
    dates_json?: any;

    @Column({
        defaultValue: null,
        type: DataType.JSON,
    })
    descriptions_json?: any;

    @Column({
        defaultValue: null,
        type: DataType.JSON,
    })
    statistics_json?: any;


    @Column({
        defaultValue: null,
        type: DataType.JSON,
    })
    themes_json?: any;


    @Column({
        defaultValue: null,
        type: DataType.JSON,
    })
    chain_json?: any;

    
    @Column({
        defaultValue: null,
        type: DataType.JSON,
    })
    brand_json?: any;

    @Column({
        defaultValue: null,
        type: DataType.JSON,
    })
    spoken_languages_json?: any;

    @Column({
        defaultValue: null,
        type: DataType.BOOLEAN,
    })
    multi_unit?: boolean;


    @Column({
        defaultValue: null,
        type: DataType.BOOLEAN,
    })
    payment_registration_recommended?: boolean;

    @Column({
        defaultValue: null,
        type: DataType.JSON,
    })
    vacation_rental_details_json?: any;


    @Column({
        defaultValue: null,
        type: DataType.STRING(255),
    })
    supply_source?: string;
}