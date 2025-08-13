import { Sequelize } from 'sequelize';
import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({
    tableName: 'xyxz', // Specify the table name here
    freezeTableName: true,    // Freeze the table name (optional, prevents pluralization)
})
export class Xyxz extends Model {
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
    UnicaId: number;

    @Column({
        defaultValue: null,
        type: DataType.STRING(255),
    })
    Name?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    ProviderHotelId?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    ProviderFamily?: string;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    GeoCode_json?: any;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    GeoPoint?: string;
    
    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    ProviderGeocodes_json?: string;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    Contact_json?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    Rating?: string;
    
    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    Reviews?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    BrandName?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    BrandCode?: string;


    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    ChainCode?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    ChainName?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    MasterPropertyType?: string;


    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    PropertyType?: string;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    Facilities_json?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    HeroImage?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    ProviderHeroImageHref?: string;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    Images_json?: string;

    @Column({
        type: DataType.STRING(255),
          defaultValue: null,
    })
    Descriptions?: string;

    @Column({
        type: DataType.JSON,
          defaultValue: null,
    })
    OpinionatedFields_json?: string;

    @Column({
        type: DataType.DATE,
        defaultValue: null,
    })
    DateEntered?: string;

    @Column({
        type: DataType.DATE,
        defaultValue: null,
    })
    LastModified?: string;

    @Column({
        type: DataType.DATE,
          defaultValue: null,
    })
    LastModifiedDateTime?: string;

    @Column({
        type: DataType.DATE,
        defaultValue: null,
    })
    Checkin?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    LanguageCode?: string;

    @Column({
        type: DataType.DATE,
          defaultValue: null,
    })
    Checkout?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    Fees?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    Policies?: string;

    @Column({
        type: DataType.BOOLEAN,
          defaultValue: null,
    })
    Disabled?: Boolean;

    @Column({
        type: DataType.BOOLEAN,
          defaultValue: null,
    })
    MatchSuspect?: Boolean;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    Rooms?: string;

    @Column({
        type: DataType.STRING(255),
          defaultValue: null,
    })
    PointOfInterests?: string;

    @Column({
        type: DataType.STRING(255),
          defaultValue: null,
    })
    MatchBy?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    MasterChainName?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    MasterChainCode?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    MasterBrandName?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    MasterBrandCode?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    ExtMasterId?: string;


    @Column({
        type: DataType.INTEGER,
        defaultValue: null,
    })
    PopularityScore?: number;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    HotelSummary?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    RunId?: string;

    @Column({
        type: DataType.INTEGER,
        defaultValue: null,
    })
    ContentScore?: Number;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    UPKey?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    LicenseNumber?: string;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    Attributes_json?: any;


    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    Tags?: string;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    ChannelIds_json?: any;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    RatePlanTypes_json?: any;

    @Column({
        type: DataType.JSON,
        defaultValue: null,
    })
    Statistics_json?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    GooglePlusCode?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    IsVerifiedCuratedHotel?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    GooglePlaceId?: string;

    @Column({
        type: DataType.STRING(255),
        defaultValue: null,
    })
    IsTopProperty?: string;
}

