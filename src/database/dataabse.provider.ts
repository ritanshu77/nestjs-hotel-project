import { Sequelize } from 'sequelize-typescript';
import { Statistics } from './schema/statistics.model';
import { Dotw } from './schema/dotw.model';
import { Tbo } from './schema/tbo.model';
import { Miki } from './schema/miki.model';
import { Travelguru } from './schema/travelguru.model';
import { HotelBedContent } from './schema/hotelbedcontent.model';
import { W2M } from './schema/w2m.model';
import { TravelGuruSupplier } from './schema/travelguruSupplier.model';
import { TboSupplier } from './schema/tboSupplier.model';
import { Supplier } from './schema/supplier.model';
import { SmyroomContent } from './schema/smyroomContent.model';
import { NutieeHotel } from './schema/nutieehotel.model';
import { NutieeCities } from './schema/nutieecities.model';
import { Mapping } from './schema/mapping.model';
import { HotelBedContentSupplier } from './schema/hotelbedcontentSupplier.model';
import { DidaTravels } from './schema/didatravels.model';
import { Xyxz } from './schema/xyxz.model';
import { Expedia } from './schema/expedia.model';
import { Contentscript } from './schema/contentScript.model';
import { Ratehawk } from './schema/ratehawk.model';
import { HotelBedsRoomModel } from './schema/hotelbeds.model';

//mongodb
import { MongoClient } from 'mongodb';

export const databaseProviders = [
  {
    provide: 'SEQUELIZE',
    useFactory: async () => {
      const sequelize = new Sequelize({
        dialect: 'mysql',
        host: '192.168.0.235',
        port: 3306,
        username: 'vervo',
        password: 'vervo@123',
        database: 'vervo',
      
        logging: false,
        // benchmark: true 
      });
      sequelize.addModels(
        [
          Statistics,
          Dotw,
          Tbo,
          Miki,
          Travelguru,
          HotelBedContent,
          HotelBedContentSupplier,
          Mapping,
          NutieeCities,
          NutieeHotel,
          SmyroomContent,
          Supplier,
          TboSupplier,
          TravelGuruSupplier,
          W2M,
          DidaTravels,
          Expedia,
          Contentscript,
          Ratehawk,
          HotelBedsRoomModel
        ]
      );
      // { alter: true }
      // await Contentscript.sync( { alter: true })
      await sequelize.sync().then(() => {
        console.log("=======================Database connection successfully==================================");
      }).catch((error) => {
        console.log("=======================Database connection ERROR===================S===============");
        console.error(error);
        console.log("=======================Database connection ERROR===================T===============");
      });
      return sequelize;
    },
  },
  {
    provide: 'MONGO_CLIENT',
    useFactory: async () => {
      const uri = 'mongodb://localhost:27017/hotels';
      const client = new MongoClient(uri, {});
      await client.connect();
      console.log("----Mongodb Connection Successfully--")
      return client;
    },
  }
];