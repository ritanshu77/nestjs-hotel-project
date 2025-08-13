import { ConsoleLogger, Inject, Injectable } from '@nestjs/common';
import { Ratehawk } from 'src/database/schema/ratehawk.model';
import { Statistics, } from 'src/database/schema/statistics.model';
import {createReadStream, existsSync, readFileSync, writeFileSync} from "fs";
import readline from "readline";
import { MongoClient ,Collection} from 'mongodb';
import { Contentscript } from 'src/database/schema/contentScript.model';
const uri = 'mongodb://localhost:27017';
const dbName = 'hotels';

import {globStreamSync} from 'glob';
import path  from "path";

const client = new MongoClient(uri);

// async function mongodDataFatch(limit,skip) {
//     try {
//         await client.connect();

//         console.log('Connected to MongoDB server');

//         const db = client.db(dbName);
//             const collection = db.collection('radhwk');
//            let getData = await collection.find().skip(skip).limit(limit).toArray();;

//         return getData;
//     } catch (error) {
//         console.error('Error:', error);
//     } finally {
//         // Close the connection
//         await client.close();
//     }
// }
@Injectable()
export class RatehawkService {
    private collection: Collection<any>;
 
    
     
    constructor(@Inject('MONGO_CLIENT') private readonly client: MongoClient) {
      this.collection = this.client.db('hotels').collection('radhwk');
    }

    async mongodDataFatch(limit,skip): Promise<any> {
       
    //    await globStreamSync(process.cwd()+'/partner_feed_en_v3_split', function (er: Error | null, files: string[]) {
    //         files.forEach(function (file) {
    //           console.log("----error---",er)
    //           console.log("----error---",file)
    //         })
    //     })
        let getData = await this.collection.find().skip(skip).limit(limit).toArray();
        // const pattern = process.cwd() + '/partner_feed_en_v3_split/*' // Your glob pattern
        // const options = {};
        // console.log("--v---", pattern)
        // const stream = globStreamSync(pattern, options);
        // console.log("--stream---",stream)
        // // Use the stream to process the matching file paths
        // stream.on('data', (filePath: string) => {
            // console.log('File found:', filePath);
            // let filePaths = process.cwd() + '/' + "partner_feed_en_v3_split/1.json";
            // var stream2 = createReadStream(filePaths, { flags: 'r', encoding: 'utf-8' });
            // var buf = '';
            // let i = 0;
            // let Array = [];
            // await stream2.on('data', function (d) {
            //     console.log("---------------dddddddddddd----------",d)
            //     Array.push(d)
            // });
            // await this.collection.B
            // console.log("--------------Array--------------------------------",Array)
        // });

        // stream.on('end', () => {
        //     console.log('Stream ended');
        // });

        // stream.on('error', (error: Error) => {
        //     console.error('Error:', error);
        // });
        return getData;
    }
    async mongodDataupdate(data): Promise<any> {
        let idArray = data.map(x=>{
            return  x._id;
        })
        let getData = await this.collection.updateMany({_id:{$in:idArray}},{ $set: { status: 1 } });
    }
    async ratehawkDataInsertStatic(limit=400,skip=78000):Promise<any>{
        try{
            let contentScriptData = await Contentscript.findOne({where:{supplier:"ratehawk"}}).catch(err=>console.log(err));
            
            if(contentScriptData && contentScriptData?.json){
                if(contentScriptData?.json > skip){
                    skip = contentScriptData?.json
                }
            }
            let db = await this.mongodDataFatch(limit,skip);
                if(db?.length){
                    let insertDataMap = await db.map(obj => {
                        return {
                            Hotel_id: obj?.id,
                            address: obj?.address,
                            amenity_groups_json: obj?.amenity_groups,
                            check_in_time: obj?.check_in_time,
                            check_out_time: obj?.check_out_time,
                            description_struct_json: obj?.description_struct,
                            images_json: obj?.images,
                            kind: obj?.kind,
                            latitude: obj?.latitude,
                            longitude: obj?.longitude,
                            name: obj?.name,
                            phone: obj?.phone,
                            policy_struct_json: obj?.policy_struct,
                            postal_code: obj?.postal_code,
                            room_groups_json: obj?.room_groups,
                            region_json: obj?.region,
                            star_rating: obj?.star_rating,
                            email: obj?.email,
                            serp_filters_json: obj?.serp_filters,
                            is_closed: obj?.is_closed,
                            is_gender_specification_required: obj?.is_gender_specification_required,
                            metapolicy_struct_json: obj?.metapolicy_struct,
                            metapolicy_extra_info_json: obj?.metapolicy_extra_info,
                            star_certificate: obj?.star_certificate,
                            facts_json: obj?.facts,
                            payment_methods_json: obj?.payment_methods,
                            hotel_chain: obj?.hotel_chain,
                            front_desk_time_start: obj?.front_desk_time_start,
                            front_desk_time_end: obj?.front_desk_time_end,
                            semantic_version: obj?.semantic_version
                        }
                    })
                    await Ratehawk.bulkCreate(insertDataMap, {
                        // updateOnDuplicate: [
                        //     "address",
                        //     "amenity_groups_json",
                        //     "check_in_time",
                        //     "check_out_time",
                        //     "description_struct_json",
                        //     "images_json",
                        //     "kind",
                        //     "latitude",
                        //     "longitude",
                        //     "name",
                        //     "phone",
                        //     "policy_struct_json",
                        //     "postal_code",
                        //     "room_groups_json",
                        //     "region_json",
                        //     "star_rating",
                        //     "email",
                        //     "serp_filters_json",
                        //     "is_closed",
                        //     "is_gender_specification_required",
                        //     "metapolicy_struct_json",
                        //     "metapolicy_extra_info_json",
                        //     "star_certificate",
                        //     "facts_json",
                        //     "payment_methods_json",
                        //     "hotel_chain",
                        //     "front_desk_time_start",
                        //     "front_desk_time_end",
                        //     "semantic_version",
                        // ],
                        ignoreDuplicates:true
                    }).then(async()=>{
                        skip = skip + limit ; 
                        await Contentscript.update({json:skip},{where:{supplier:"ratehawk"}}).catch(err=>console.log(err))
                        this.mongodDataupdate(db)
                    }).catch(err=>console.log(err));
                    // await new Promise(resolve => setTimeout(resolve, 1000));//wait for a bit to not overload
                    console.log("-------db-------",db.length,"==skip==",skip,"==limit==",limit)
                    await this.ratehawkDataInsertStatic(limit,skip)
                }
        }catch(error){
            console.log("====error==",error);
        }
    }
}
// let oobj={
//     Hotel_id: obj?.id,
//     address: obj?.address,
//     amenity_groups_json: obj?.amenity_groups,
//     check_in_time: obj?.check_in_time,
//     check_out_time: obj?.check_out_time,
//     description_struct_json: obj?.description_struct,
//     images_json: obj?.images,
//     kind: obj?.kind,
//     latitude: obj?.latitude,
//     longitude: obj?.longitude,
//     name: obj?.name,
//     phone: obj?.phone,
//     policy_struct_json: obj?.policy_struct,
//     postal_code: obj?.postal_code,
//     room_groups_json: obj?.room_groups,
//     region_json: obj?.region,
//     star_rating: obj?.star_rating,
//     email: obj?.email,
//     serp_filters_json: obj?.serp_filters,
//     is_closed: obj?.is_closed,
//     is_gender_specification_required: obj?.is_gender_specification_required,
//     metapolicy_struct_json: obj?.metapolicy_struct,
//     metapolicy_extra_info_json: obj?.metapolicy_extra_info,
//     star_certificate: obj?.star_certificate,
//     facts_json: obj?.facts,
//     payment_methods_json: obj?.payment_methods,
//     hotel_chain: obj?.hotel_chain,
//     front_desk_time_start: obj?.front_desk_time_start,
//     front_desk_time_end: obj?.front_desk_time_end,
//     semantic_version: obj?.semantic_version
// }

  //        let insertbulk= await  Ratehawk.bulkCreate(aaraInsert,{updateOnDuplicate:[
            //             "address",
            //             "amenity_groups_json",
            //             "check_in_time",
            //             "check_out_time",
            //             "description_struct_json",
            //             "images_json",
            //             "kind",
            //             "latitude",
            //             "longitude",
            //             "name",
            //             "phone",
            //             "policy_struct_json",
            //             "postal_code",
            //             "room_groups_json",
            //             "region_json",
            //             "star_rating",
            //             "email",
            //             "serp_filters_json",
            //             "is_closed",
            //             "is_gender_specification_required",
            //             "metapolicy_struct_json",
            //             "metapolicy_extra_info_json",
            //             "star_certificate",
            //             "facts_json",
            //             "payment_methods_json",
            //             "hotel_chain",
            //             "front_desk_time_start",
            //             "front_desk_time_end",
            //             "semantic_version",
            //         ]});