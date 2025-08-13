import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import { createHash } from "crypto"
import { Cron } from '@nestjs/schedule';
import { Miki } from './database/schema/miki.model';
import { Mapping } from './database/schema/mapping.model';
import { Op, where } from 'sequelize';
import { Dotw } from './database/schema/dotw.model';
import { Supplier } from './database/schema/supplier.model';
import { TboSupplier } from './database/schema/tboSupplier.model';
import { TravelGuruSupplier } from './database/schema/travelguruSupplier.model';
import { DidaTravels } from './database/schema/didatravels.model';
import { SmyroomContent } from './database/schema/smyroomContent.model';
import { HotelBedContent } from './database/schema/hotelbedcontent.model';
import { Statistics } from './database/schema/statistics.model';
import { Expedia } from './database/schema/expedia.model';
import { Contentscript } from './database/schema/contentScript.model';
import { Sequelize } from 'sequelize-typescript';
import sequelize from 'sequelize';
import { Travelguru } from './database/schema/travelguru.model';
import { Tbo } from './database/schema/tbo.model';
import {writeFileSync} from 'node:fs';

@Injectable()
export class AppService {
  getHello(): string {
    return 'api test';
  }
  async mikiUpdate() {
    try {
      let updateObjMiki = {};
      updateObjMiki["supplierName"] = "Miki";
      let mikiCount = await Miki.count();
      updateObjMiki["total"] = mikiCount;
      let mappedmiki = await Miki.count({
        where: { tsId: { [Op.ne]: null } }
      });
      updateObjMiki["mapped"] = mappedmiki;
      updateObjMiki["mappedPer"] = parseFloat(((mappedmiki / mikiCount) * 100).toFixed(1));
      let unmappedmiki = await Miki.count({
        where: { tsId: { [Op.eq]: null } }
      });
      updateObjMiki["unmapped"] = unmappedmiki;
      updateObjMiki["unmappedPer"] = parseFloat(((unmappedmiki / mikiCount) * 100).toFixed(1));
      let validCount = await Miki.count({
        where: {
          product_name: { [Op.ne]: null },
          address_1: { [Op.ne]: null },
          city_name: { [Op.ne]: null },
          latitude: { [Op.ne]: null },
          longitude: { [Op.ne]: null }
        }
      })
      updateObjMiki["valid"] = validCount;
      updateObjMiki["validPer"] = (validCount / mikiCount) * 100;
      return updateObjMiki;
    } catch (error) {
      console.log("===miki==", error);
    }
  }
  async tboUpdate() {
    try {
      let updateObjtbo = {};
      updateObjtbo["supplierName"] = "TBO";
      let tbo_supplierCount = await TboSupplier.count();
      let tbo_supplierValidCount = await TboSupplier.count({
        where: {
          name: { [Op.ne]: null },
          address: { [Op.ne]: null },
          city: { [Op.ne]: null },
          lat: { [Op.ne]: null },
          lng: { [Op.ne]: null }
        }
      });
      let mappedTboSupplier = await TboSupplier.count({
        where: { tsId: { [Op.ne]: null } }
      });
      let unmappedTboSupplier = await TboSupplier.count({
        where: { tsId: { [Op.eq]: null } }
      });
      updateObjtbo["total"] = tbo_supplierCount;
      updateObjtbo["mapped"] = mappedTboSupplier;
      updateObjtbo["mappedPer"] = parseFloat(((mappedTboSupplier / tbo_supplierCount) * 100).toFixed(1));
      updateObjtbo["unmapped"] = unmappedTboSupplier;
      updateObjtbo["unmappedPer"] = parseFloat(((unmappedTboSupplier / tbo_supplierCount) * 100).toFixed(1));
      updateObjtbo["valid"] = tbo_supplierValidCount;
      updateObjtbo["validPer"] = parseFloat(((tbo_supplierValidCount / tbo_supplierCount) * 100).toFixed(1));
      return updateObjtbo ;

    } catch (error) {
      console.log("===tbo==", error);
    }
  }
  async travelguruUpdate() {
    try {
      let updateObjtravelguru = {};
      updateObjtravelguru["supplierName"] = "Travel Guru";
      let TravelGuruSupplierCount = await TravelGuruSupplier.count();
      let TravelGuruSupplierValidCount = await TravelGuruSupplier.count({
        where: {
          name: { [Op.ne]: null },
          address: { [Op.ne]: null },
          city: { [Op.ne]: null },
          lat: { [Op.ne]: null },
          lng: { [Op.ne]: null }
        }
      });
      let mappedTboSupplier = await TboSupplier.count({
        where: { tsId: { [Op.ne]: null } }
      });
      let unmappedTboSupplier = await TboSupplier.count({
        where: { tsId: { [Op.eq]: null } }
      });
      updateObjtravelguru["total"] = TravelGuruSupplierCount;
      updateObjtravelguru["mapped"] = mappedTboSupplier;
      updateObjtravelguru["mappedPer"] = parseFloat(((mappedTboSupplier / TravelGuruSupplierCount) * 100).toFixed(1));
      updateObjtravelguru["unmapped"] = unmappedTboSupplier;
      updateObjtravelguru["unmappedPer"] = parseFloat(((unmappedTboSupplier / TravelGuruSupplierCount) * 100).toFixed(1));
      updateObjtravelguru["valid"] = TravelGuruSupplierValidCount;
      updateObjtravelguru["validPer"] = parseFloat(((TravelGuruSupplierValidCount / TravelGuruSupplierCount) * 100).toFixed(1));
      return updateObjtravelguru;
    } catch (error) {
      console.log("===travel guru==", error);
    }
  }
  async DidaTravelsUpdate() {
    try {
      let updateObjDidaTravel = {};
      updateObjDidaTravel["supplierName"] = "Dida Travels";
      let DidaTravelsCount = await DidaTravels.count();
      let DidaTravelsValidCount = await DidaTravels.count({
        where: {
          Name: { [Op.ne]: null },
          Address: { [Op.ne]: null },
          CityName: { [Op.ne]: null },
          Longitude: { [Op.ne]: null },
          Latitude: { [Op.ne]: null }
        }
      });
      let mappedDidaTravelsupplier = await DidaTravels.count({
        where: { tsId: { [Op.ne]: null } }
      });
      let unmappedDidaTravelsSupplier = await DidaTravels.count({
        where: { tsId: { [Op.eq]: null } }
      });

      updateObjDidaTravel["total"] = DidaTravelsCount;
      updateObjDidaTravel["mapped"] = mappedDidaTravelsupplier;
      updateObjDidaTravel["mappedPer"] = parseFloat(((mappedDidaTravelsupplier / DidaTravelsCount) * 100).toFixed(1));
      updateObjDidaTravel["unmapped"] = unmappedDidaTravelsSupplier;
      updateObjDidaTravel["unmappedPer"] = parseFloat(((unmappedDidaTravelsSupplier / DidaTravelsCount) * 100).toFixed(1));;
      updateObjDidaTravel["valid"] = DidaTravelsValidCount;
      updateObjDidaTravel["validPer"] = parseFloat(((DidaTravelsValidCount / DidaTravelsCount) * 100).toFixed(1));
      return updateObjDidaTravel;
    } catch (error) {
      console.log("===DidaTravelsUpdate==", error);
    }
  }
  async SmyroomContentUpdate() {
    try {
      let smyroomContentUpdateObj = {};
      smyroomContentUpdateObj["supplierName"] = "Smyroom Content";
      let SmyroomContentCount = await SmyroomContent.count();
      let SmyroomContentValidCount = await SmyroomContent.count({
        where: {
          hotel_name: { [Op.ne]: null },
          address: { [Op.ne]: null },
          town: { [Op.ne]: null },
          latitude: { [Op.ne]: null },
          longitude: { [Op.ne]: null }
        }
      });
      let mappedSmyroomContentsupplier = await SmyroomContent.count({
        where: { tsId: { [Op.ne]: null } }
      });
      let unmappedSmyroomContentsSupplier = await SmyroomContent.count({
        where: { tsId: { [Op.eq]: null } }
      });
      smyroomContentUpdateObj["total"] = SmyroomContentCount;
      smyroomContentUpdateObj["mapped"] = mappedSmyroomContentsupplier;
      smyroomContentUpdateObj["mappedPer"] = parseFloat(((mappedSmyroomContentsupplier / SmyroomContentCount) * 100).toFixed(1));
      smyroomContentUpdateObj["unmapped"] = unmappedSmyroomContentsSupplier;
      smyroomContentUpdateObj["unmappedPer"] = parseFloat(((unmappedSmyroomContentsSupplier / SmyroomContentCount) * 100).toFixed(1));
      smyroomContentUpdateObj["valid"] = SmyroomContentValidCount;
      smyroomContentUpdateObj["validPer"] = parseFloat(((SmyroomContentValidCount / SmyroomContentCount) * 100).toFixed(1));;
      return smyroomContentUpdateObj;

    } catch (error) {
      console.log("===SmyroomContentUpadte==", error);
    }
  }
  async HotelBedContentUpdate() {
    try {
      let HotelBedContentUpdateObj = {};
      HotelBedContentUpdateObj["supplierName"] = "Hotel Bed Content";
      let HotelBedContentCount = await HotelBedContent.count();
      let HotelBedContentValidCount = await HotelBedContent.count({
        where: {
          name: { [Op.ne]: null },
          address_json: { [Op.ne]: null },
          city_json: { [Op.ne]: null },
          coordinates_json: { [Op.ne]: null }
        }
      });
      let mappedHotelBedContentsupplier = await HotelBedContent.count({
        where: { tsId: { [Op.ne]: null } }
      });
      let unmappedHotelBedContentsSupplier = await HotelBedContent.count({
        where: { tsId: { [Op.eq]: null } }
      });
      console.log("==HotelBedContentCount==", HotelBedContentCount, "=HotelBedContentValidCount=", HotelBedContentValidCount);
      HotelBedContentUpdateObj["total"] = HotelBedContentCount;
      HotelBedContentUpdateObj["mapped"] = mappedHotelBedContentsupplier;
      HotelBedContentUpdateObj["mappedPer"] = parseFloat(((mappedHotelBedContentsupplier / HotelBedContentCount) * 100).toFixed(1));
      HotelBedContentUpdateObj["unmapped"] = unmappedHotelBedContentsSupplier;
      HotelBedContentUpdateObj["unmappedPer"] = parseFloat(((unmappedHotelBedContentsSupplier / HotelBedContentCount) * 100).toFixed(1));
      HotelBedContentUpdateObj["valid"] = HotelBedContentValidCount;
      HotelBedContentUpdateObj["validPer"] = parseFloat(((HotelBedContentValidCount / HotelBedContentCount) * 100).toFixed(1));
      return HotelBedContentUpdateObj;


    } catch (error) {
      console.log("===HotelBedContentUpdate==", error);
    }
  }

  @Cron('0 1 * * * *')
  async handleCron() {
    try {
      console.log('Called when the current second is 1min');
      // let supplierData=await Supplier.findAll();
      // let supplierStatistics ={};
      // supplierStatistics["totalSuuplier"] = supplierData;
      let supplierDash = [];

      // miki
      supplierDash[0] = await this.mikiUpdate();
      console.log("=================", JSON.stringify(supplierDash))
      // tbo
      supplierDash[1] = await this.tboUpdate();
      console.log("=================", JSON.stringify(supplierDash))
      // travel guru
      supplierDash[2] = await this.travelguruUpdate();
      console.log("=================", JSON.stringify(supplierDash))
      // DidaTravels
      supplierDash[3] = await this.DidaTravelsUpdate();
      console.log("=================", JSON.stringify(supplierDash))
      // SmyroomContent
      supplierDash[4] = await this.SmyroomContentUpdate();
      console.log("=================", JSON.stringify(supplierDash))
      // HotelBedContent
      supplierDash[5] = await this.HotelBedContentUpdate();
      console.log("=================", JSON.stringify(supplierDash))

      let supplierDataupdate = await Statistics.bulkCreate(supplierDash, {
        updateOnDuplicate: [
          "total",
          "mapped",
          "mappedPer",
          "unmapped",
          "unmappedPer",
          "valid",
          "validPer",
        ]
      });
      console.log("========supplierDataupdate=========");

    } catch (error) {
      throw error
    }

  }

  // async expediaAuthantication() {
  //   try {

  //     const testApiKey = "vrkna1e3hsv5ptlmf174bn6p6";
  //     const testSecreatKey = "5hpmmnk5pq34g";
  //     let expediaTestApiKey = testApiKey;
  //     let expediaTestSecreatKey = testSecreatKey;
  //     let timestamp = Math.round(new Date().getTime() / 1000);

  //     let hash = createHash("sha512")
  //       .update(expediaTestApiKey + expediaTestSecreatKey + timestamp)
  //       .digest("hex");

  //     return (
  //       " EAN APIKey=" +
  //       expediaTestApiKey +
  //       ",Signature=" +
  //       hash +
  //       ",timestamp=" +
  //       timestamp
  //     );
  //   } catch (error) {
  //     throw error;
  //   }
  // }

  // @Cron('*/30 * * * * *')
  // async expediaFunction() {
  //   try {
  //     console.log("==expediaFunction===", new Date());
  //     let token = ""
  //     let tokenData = await Contentscript.findOne({ where: { supplier: "expedia" } })
  //     if (tokenData && tokenData?.token) {
  //       token = tokenData?.token
  //     }
  //     let expLink = `https://test.ean.com/v3/properties/content?language=en-US&supply_source=expedia`
  //     if (token) {
  //       expLink += `&token=${token}`
  //     }
  //     let config = {
  //       method: 'get',
  //       maxBodyLength: Infinity,
  //       url: expLink,
  //       headers: {
  //         'Authorization': await this.expediaAuthantication(),
  //         'Customer-Ip': '5.5.5.5',
  //         'Accept': 'application/json',
  //         'Accept-Encoding': 'gzip'
  //       }
  //     };

  //     let reponseData = await axios.request(config)
  //       .then(async (response) => {
  //         // console.log(JSON.stringify(response.data));
  //         let headerToken = response?.headers ? response.headers : [];
  //         if (headerToken) {
  //           let expLink2 = (headerToken as any)?.link
  //           const linkRegex = /<([^>]*)>/;
  //           const match = expLink2.match(linkRegex);
  //           const link = match[1].replace(/\s/g, ''); // Removing spaces
  //           function extractToken(url) {
  //             const urlObject = new URL(url);
  //             return urlObject.searchParams.get('token');
  //           }
  //           const token = extractToken(link);
  //           let updateObj = [{
  //             supplier: "expedia",
  //             token: token
  //           }]
  //           await Contentscript.bulkCreate(updateObj, {
  //             updateOnDuplicate: [
  //               "token"
  //             ]
  //           })
  //         }
  //         return response?.data ? response.data : []
  //       })
  //       .catch((error) => {
  //         console.log(error);
  //         return null
  //       });
  //     if (reponseData && Object.keys(reponseData).length) {

  //       let ArrayOfExpedia = await Promise.all(Object.entries(reponseData).map(([key, value]) => {
  //         return {
  //           property_id: (value as any)?.property_id,
  //           name: (value as any)?.name,
  //           address_json: (value as any)?.address,
  //           ratings_json: (value as any)?.ratings,
  //           location_json: (value as any)?.location,
  //           phone: (value as any)?.phone,
  //           fax: (value as any)?.fax,
  //           category_json: (value as any)?.category,
  //           business_model_json: (value as any)?.business_model,
  //           rank: (value as any)?.rank,
  //           checkin_json: (value as any)?.checkin,
  //           checkout_json: (value as any)?.checkout,
  //           policies_json: (value as any)?.policies,
  //           attributes_json: (value as any)?.attributes,
  //           amenities_json: (value as any)?.amenities,
  //           images_json: (value as any)?.images,
  //           onsite_payments_json: (value as any)?.onsite_payments,
  //           rooms_json: (value as any)?.rooms,
  //           rates_json: (value as any)?.rates,
  //           dates_json: (value as any)?.dates,
  //           descriptions_json: (value as any)?.descriptions,
  //           statistics_json: (value as any)?.statistics,
  //           themes_json: (value as any)?.themes,
  //           chain_json: (value as any)?.chain,
  //           brand_json: (value as any)?.brand,
  //           spoken_languages_json: (value as any)?.spoken_languages,
  //           multi_unit: (value as any)?.multi_unit,
  //           payment_registration_recommended: (value as any)?.payment_registration_recommended,
  //           vacation_rental_details_json: (value as any)?.vacation_rental_details_json,
  //           supply_source: (value as any)?.supply_source,
  //         }
  //       }));
  //       //  return ArrayOfExpedia
  //       if (ArrayOfExpedia.length) {
  //         await Expedia.bulkCreate(ArrayOfExpedia, {
  //           updateOnDuplicate: [
  //             "name",
  //             "address_json",
  //             "ratings_json",
  //             "location_json",
  //             "phone",
  //             "fax",
  //             "category_json",
  //             "business_model_json",
  //             "rank",
  //             "checkin_json",
  //             "checkout_json",
  //             "policies_json",
  //             "attributes_json",
  //             "amenities_json",
  //             "images_json",
  //             "onsite_payments_json",
  //             "rooms_json",
  //             "rates_json",
  //             "dates_json",
  //             "descriptions_json",
  //             "statistics_json",
  //             "themes_json",
  //             "chain_json",
  //             "brand_json",
  //             "spoken_languages_json",
  //             "multi_unit",
  //             "payment_registration_recommended",
  //             "vacation_rental_details_json",
  //             "supply_source",
  //           ]
  //         })
  //       }
  //       return ArrayOfExpedia;
  //     }
  //   } catch (error) {
  //     throw error
  //   }
  // }

  async jsonfileupdate() {
    try {
      let m = 0,j=0,k = 0
      const mappedData = await Mapping.findAll();
      console.log("=========mappedData=========111===========",mappedData.length);
      let insertJson = await Promise.all(mappedData.map(async (x, i) => {
        let hotelwhere;
        let ModelName;
        if (x.supplierId == "didatravels") {
          ModelName = DidaTravels
          hotelwhere = { where: { HotelID: x.hotelId } }
        } else
          if (x.supplierId == "hotelbedcontent") {
            ModelName = HotelBedContent
            hotelwhere = { where: { code: x.hotelId } }
          } else
            if (x.supplierId == "smyroomContent") {
              ModelName = SmyroomContent
              hotelwhere = { where: { supplier_id: x.hotelId } }
            } else
              if (x.supplierId == 'travelguru_supplier') {
                ModelName = Travelguru
                hotelwhere = { where: { hotel_id: x.hotelId } }
              } else
                if (x.supplierId == "miki") {
                  ModelName = Miki
                  hotelwhere = { where: { hotel_id: x.hotelId } }
                } else
                  if (x.supplierId == "tbo_supplier") {
                    ModelName = Tbo
                    hotelwhere = { where: { hotel_id: x.hotelId } }
                  }
                  else { }
        // console.log("===ModelName==",ModelName,"===ModelName===",ModelName,"==x.hotelId==",x.hotelId,"==x.supplierId==",x.supplierId);
        if (ModelName && ModelName) {
          m++;
          let xx = await ModelName.findOne({ hotelwhere });
          if (xx) {
            j++
            let UnicaId = null,
              Name = null,
              ProviderHotelId = null,
              ProviderFamily = null;
            let GeoCode_json = null
            let ProviderGeocodes_json = null;
            let GeoPoint = null;
            let Contact_json = null
            let Rating = null
            let Reviews = null
            let BrandName = null
            let BrandCode = null
            let ChainName = null
            let PropertyType = null
            let Facilities_json = null
            let HeroImage = null
            let ProviderHeroImageHref = null
            let MasterPropertyType = null
            let Images_json = null
            let Descriptions = null
            let OpinionatedFields_json = null
            let DateEntered = null
            let LastModified = null
            let LastModifiedDateTime = null
            let Checkin = null
            let LanguageCode = null
            let Checkout = null
            let Fees = null
            let Policies = null;
            let Disabled = null,
              MatchSuspect = null,
              Rooms = null,
              PointOfInterests = null,
              MatchBy = null,
              MasterChainName = null,
              MasterChainCode = null,
              MasterBrandName = null,
              MasterBrandCode = null,
              ExtMasterId = null,
              PopularityScore = null,
              HotelSummary = null,
              RunId = null,
              ContentScore = null,
              UPKey = null,
              LicenseNumber = null,
              Attributes_json = null,
              Tags = null,
              ChannelIds_json = null,
              RatePlanTypes_json = null,
              Statistics_json = null,
              GooglePlusCode = null,
              IsVerifiedCuratedHotel = null,
              GooglePlaceId = null,
              IsTopProperty = null;
            if (x.supplierId == "didatravels") {
              UnicaId = xx?.tsId
              Name = xx?.Name
              ProviderHotelId = xx?.HotelID
              ProviderFamily = x?.supplierId
              GeoCode_json = {
                "Longitude": xx.Longitude,
                "Latitude": xx.Latitude
              }
              ProviderGeocodes_json={
                "Longitude": xx.Longitude,
                "Latitude": xx.Latitude
              }
              Contact_json = {
                "Address": {
                  "Line1": xx.Address,
                  "Line2": null,
                  "City": xx.CityName,
                  "Code": xx.CityCode,
                  "Locality": xx.DestinationName,
                  "DestinationCode": xx.DestinationID,
                  "State": null,
                  "StateCode": xx.StateCode,
                  "Country": xx.CountryName,
                  "CountryCode": xx.CountryCode,
                  "PostalCode": xx.ZipCode,
                  "LocationIds": null,
                  "CityCode": xx.CityCode,
                  "CityLocationId": null,
                  "MasterCityLocationName": null,
                  "Airports": null,
                  "PointOfInterests": null,
                  "ConnectedLocations": null,
                  "TrainStations": null,
                  "Stadiums": null,
                  "Neighbourhoods": null,
                  "AirportCodes": xx.AirportCode
                },
                "Phones": null,
                "Fax": null,
                "Emails": xx.email,
                "Web": null,
                "FormattedAddress": null
              }
              Rating = xx?.StarRating;

            } 
            else if (x.supplierId == "hotelbedcontent") {
              UnicaId = xx?.tsId;
              Name = xx?.name;
              ProviderHotelId = xx?.code
              ProviderFamily =x?.supplierId
              let cor_Jon= JSON.parse(xx?.coordinates_json)
              GeoCode_json = {
                "Longitude": cor_Jon.latitude,
                "Latitude": cor_Jon.longitude
              }
              ProviderGeocodes_json={
                "Longitude": cor_Jon.latitude,
                "Latitude": cor_Jon.longitude
              }
              
              let address_json = xx?.address_json;
              let city_json = xx?.city_json
              Contact_json= {
                "Address": {
                  "Line1": address_json?.street,
                  "Line2": null,
                  "City": city_json.content,
                  "Code": null,
                  "Locality": null,
                  "DestinationCode": xx.destinationCode,
                  "State": null,
                  "StateCode": xx.stateCode,
                  "Country":null,
                  "CountryCode": xx.countryCode,
                  "PostalCode": xx.postalCode,
                  "LocationIds": null,
                  "CityCode": null,
                  "CityLocationId": null,
                  "MasterCityLocationName": null,
                  "Airports": null,
                  "PointOfInterests": null,
                  "ConnectedLocations": null,
                  "TrainStations": null,
                  "Stadiums": null,
                  "Neighbourhoods": null,
                  "AirportCodes": null
                },
                "Phones": null,
                "Fax": null,
                "Emails": xx.email,
                "Web": xx.web,
                "FormattedAddress": null
              }
              Rating=xx.ranking;
              
              
              let Images = xx.images_json;
              let images_jsonn =[];
              for await(let key of Images){
                if(key?.path){
                  images_jsonn.push(key?.path)
                }
              }
              Images_json = images_jsonn;
              Descriptions = xx?.description_json?.content;
            }
             else if (x.supplierId == "smyroomContent") {
              UnicaId = xx?.tsId;
              Name = xx?.hotel_name;
              ProviderHotelId = xx?.supplier_id;
              ProviderFamily = x.supplierId;
              GeoCode_json={
                "Longitude": xx.latitude,
                "Latitude": xx.longitude
              }
              ProviderGeocodes_json={
                "Longitude": xx.latitude,
                "Latitude": xx.longitude
              }
              Contact_json={
                "Address": {
                  "Line1": xx.address,
                  "Line2": null,
                  "City": xx.town,
                  "Code": null,
                  "Locality": null,
                  "DestinationCode": xx?.avail_destination?.Code,
                  "State": null,
                  "StateCode": null,
                  "Country": null,
                  "CountryCode": xx?.country_iso_code,
                  "PostalCode": xx?.zip_code,
                  "LocationIds": null,
                  "CityCode": null,
                  "CityLocationId": null,
                  "MasterCityLocationName": null,
                  "Airports": null,
                  "PointOfInterests": null,
                  "ConnectedLocations": null,
                  "TrainStations": null,
                  "Stadiums": null,
                  "Neighbourhoods": null,
                  "AirportCodes": null
                },
                "Phones": null,
                "Fax": null,
                "Emails": xx?.email,
                "Web": null,
                "FormattedAddress": null
              }
              let imagesArray = xx?.images
              
              let newImgArray = [];
              for await(let key of imagesArray){
                
                newImgArray.push(key.Url)
              }
              Images_json = newImgArray; 
              Descriptions = xx?.description;
            }
             else if (x.supplierId == 'travelguru_supplier') {
              UnicaId = x?.tsId;
              Name = xx?.name;
              ProviderHotelId = xx?.hotel_id;
              ProviderFamily = x.supplierId;
              let address_jsonn = xx.address_json;

              GeoCode_json = {
                "Longitude": address_jsonn?.latitude,
                "Latitude": address_jsonn?.longitude
              };
              ProviderGeocodes_json = {
                "Longitude": address_jsonn?.latitude,
                "Latitude": address_jsonn?.longitude
              };
             
              Contact_json = {
                "Address": {
                  "Line1": address_jsonn?.area,
                  "Line2": null,
                  "City": address_jsonn?.city,
                  "Code": null,
                  "Locality": null,
                  "DestinationCode": null,
                  "State": address_jsonn?.state,
                  "StateCode": null,
                  "Country": address_jsonn?.country,
                  "CountryCode": null,
                  "PostalCode": address_jsonn?.pincode,
                  "LocationIds": null,
                  "CityCode": null,
                  "CityLocationId": null,
                  "MasterCityLocationName": null,
                  "Airports": null,
                  "PointOfInterests": null,
                  "ConnectedLocations": null,
                  "TrainStations": null,
                  "Stadiums": null,
                  "Neighbourhoods": null,
                  "AirportCodes": null
                },
                "Phones": xx?.phone,
                "Fax": null,
                "Emails": xx?.email,
                "Web": null,
                "FormattedAddress": null
              }
              let images_jsonnn = [];
              let imgJosn = xx?.images_json;
              for await(let key of imgJosn){
                if(key?.url){
                  images_jsonnn.push(key.url)
                }
              }
              Images_json = images_jsonnn
            }
            if (UnicaId) {
              return {
                UnicaId,
                Name,
                ProviderHotelId,
                ProviderFamily,
                GeoCode_json,
                GeoPoint,
                ProviderGeocodes_json: ProviderGeocodes_json,
                Contact_json: Contact_json,
                Rating: Rating,
                Reviews: Reviews,
                BrandName: BrandName,
                BrandCode: BrandCode,
                ChainCode: BrandCode,
                ChainName: ChainName,
                MasterPropertyType: MasterPropertyType,
                PropertyType: PropertyType,
                Facilities_json: Facilities_json,
                HeroImage: HeroImage,
                ProviderHeroImageHref: ProviderHeroImageHref,
                Images_json: Images_json,
                Descriptions: Descriptions,
                OpinionatedFields_json: OpinionatedFields_json,
                DateEntered: DateEntered,
                LastModified: LastModified,
                LastModifiedDateTime: LastModifiedDateTime,
                Checkin: Checkin,
                LanguageCode: LanguageCode,
                Checkout: Checkout,
                Fees: Fees,
                Policies,
                Disabled,
                MatchSuspect,
                Rooms,
                PointOfInterests,
                MatchBy,
                MasterChainName,
                MasterChainCode,
                MasterBrandName,
                MasterBrandCode,
                ExtMasterId,
                PopularityScore,
                HotelSummary,
                RunId,
                ContentScore,
                UPKey,
                LicenseNumber,
                Attributes_json,
                Tags,
                ChannelIds_json,
                RatePlanTypes_json,
                Statistics_json,
                GooglePlusCode,
                IsVerifiedCuratedHotel,
                GooglePlaceId,
                IsTopProperty,
              }
            }
          }
        }else{
          console.log("===ModelName==",ModelName,"===ModelName===",ModelName,"==x.hotelId==",x.hotelId,"==x.supplierId==",x.supplierId)
        }
      }));
      
      writeFileSync('xxyx.json', JSON.stringify(insertJson));

      return insertJson;

    } catch (error) {
      console.log("==error", error);

    }
  }
}
