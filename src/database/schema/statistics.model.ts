import { Column, DataType, Model, Table, Unique } from 'sequelize-typescript';

@Table({
    tableName: 'statistics', // Specify the table name here
    freezeTableName: true,    // Freeze the table name (optional, prevents pluralization)
    
})
export class Statistics extends Model {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
        type: DataType.BIGINT,
    })
    id: number;

    
    @Column({ unique:true,allowNull: false ,type: DataType.STRING,})
    supplierName: string;

    @Column({ defaultValue: 0,type: DataType.INTEGER })
    total?: number;

    @Column({ defaultValue: 0,type: DataType.INTEGER })
    mapped?: number;
    @Column({ defaultValue: 0,type: DataType.FLOAT, })
    mappedPer?: number;

    @Column({ defaultValue: 0,type: DataType.INTEGER })
    valid?: number;
    @Column({ defaultValue: 0,type: DataType.FLOAT, })
    validPer?: number;

    @Column({ defaultValue: 0,type: DataType.INTEGER })
    unmapped?: number;
    @Column({ defaultValue: 0,type: DataType.FLOAT, })
    unmappedPer?: number;

    @Column({ defaultValue: 0,type: DataType.INTEGER })
    exclusive?: number;
    @Column({ defaultValue: 0,type: DataType.FLOAT, })
    exclusivePer?: number;

    @Column({ defaultValue: 0,type: DataType.INTEGER })
    duplicate?: number;
    @Column({ defaultValue: 0,type: DataType.FLOAT, })
    duplicatePer?: number;

}