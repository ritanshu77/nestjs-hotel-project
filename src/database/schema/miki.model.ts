import { Sequelize } from 'sequelize';
import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({
    tableName: 'miki', 
    freezeTableName: true,
    timestamps: false,
})
export class Miki extends Model {
    @Column({
        allowNull: false,
          unique: true,
          autoIncrement: true,
          primaryKey: true,
          type: DataType.BIGINT,
    })
    id: number;

    @Column({
        type: DataType.STRING(500),
        unique: true,
        allowNull: false,
    })
    product_code?: string;


    @Column({
        type: DataType.INTEGER,
        defaultValue: null,
    })
    giata_code?: number;
   
    @Column({
        type: DataType.INTEGER,
        defaultValue: null,
    })
    destination_city?: number;

    @Column({
        type: DataType.STRING(500),
        defaultValue: null,
    })
    city_name?: string;

    @Column({
        type: DataType.STRING(500),
        defaultValue: null,
    })
    country_name?: string;


    @Column({
        type: DataType.INTEGER,
        defaultValue: null,
    })
    supplier_code?: number;

    @Column({
        type: DataType.STRING(900),
        defaultValue: null,
    })
    product_name?: string;


    @Column({
        type: DataType.STRING(900),
        defaultValue: null,
    })
    address_1?: string;

    @Column({
        type: DataType.STRING(900),
        defaultValue: null,
    })
    address_2?: string;

    @Column({
        type: DataType.STRING(900),
        defaultValue: null,
    })
    address_3?: string;

    @Column({
        type: DataType.STRING(500),
        defaultValue: null,
    })
    latitude?: string;

    @Column({
        type: DataType.STRING(500),
        defaultValue: null,
    })
    longitude?: string;

    @Column({
        type: DataType.STRING(900),
        defaultValue: null,
    })
    telephone?: string;

    @Column({
        type: DataType.STRING(500),
        defaultValue: null,
    })
    fax?: string;

    @Column({
        type: DataType.STRING(50),
        defaultValue: null,
    })
    available_in_mapped_file?: string;
}