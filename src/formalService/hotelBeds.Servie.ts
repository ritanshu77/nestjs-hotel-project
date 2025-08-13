import { Injectable } from "@nestjs/common";
import { Cron } from "@nestjs/schedule";
import axios from "axios";
import { HOTELBEDS_CRE } from "src/config/constant";
import * as crypto from 'crypto';
import { HotelBedsRoomModel } from "src/database/schema/hotelbeds.model";

@Injectable()
export class HotelsBedsCron {
    async signature() {
        let sec = HOTELBEDS_CRE.SEC

        return crypto.createHash("sha256").update(sec).digest("hex");
    }
    //   @Cron('0 1 * * * *')
    async hotelBedDataUpdate({ to, from }): Promise<any> {
        try {
            to = to ? to : 2000
            from = from ? from : 1001

            let config = {
                method: 'get',
                maxBodyLength: Infinity,
                url: `https://api.hotelbeds.com/hotel-content-api/1.0/types/rooms?fields=all&language=ENG&from=${from}&useSecondaryLanguage=True&to=${to}`,
                headers: {
                    'Api-key': HOTELBEDS_CRE.API_KEY,
                    'X-Signature': await this.signature(),
                    'Accept-Encoding': 'gzip'
                }
            };
            console.log("=======config=========================", config);

            let resonseData = await axios.request(config)
            if (resonseData?.data?.rooms) {
                let resData = resonseData.data.rooms;
                let insertHotelBedObj = [];
                await Promise.all(resData.map(x => {
                    insertHotelBedObj.push({
                        code: x?.code,
                        type: x?.type,
                        description: x?.description,
                        typeDescription: x?.typeDescription,
                        characteristicDescription: x?.characteristicDescription
                    })
                }))
                if (!insertHotelBedObj?.length) {
                    return true;
                }
                let insertHoetlBeds = await HotelBedsRoomModel.bulkCreate(insertHotelBedObj, {
                    updateOnDuplicate: [
                        "type",
                        "description",
                        "typeDescription",
                        "characteristicDescription"
                    ]
                })
                console.log("=======insert=Hotel=Beds=======", insertHoetlBeds);

            }
            to += 1000
            from += 1000
            await this.hotelBedDataUpdate({ to, from })
            //    return resonseData.data

        } catch (error) {
            console.log("=====error=======", error);
            console.log("=====HOTELBEDS_CRE.API_KEY=======", HOTELBEDS_CRE.API_KEY);
            console.log("=====HOTELBEDS_CRE.SEC=======", await this.signature());
            if (error.response) {
                return error.response.data
            } else if (error.request) {
                return error.request
            } else {
                return error.message
            }
        }
    }
}
