import { Injectable } from '@nestjs/common';
import { Statistics, } from 'src/database/schema/statistics.model';

@Injectable()
export class DashboardService {
    async dashboardDetails():Promise<any>{
        try{
                        
            let statistics = await Statistics.findAll();
            let totalSupplierData=0;
            for await(let key of statistics){
                totalSupplierData += Number(key.total);
            }
            let data={};
            data["statistics"]=statistics;
            data["totalHotels"]=totalSupplierData;

            return {
                status:true,
                data
            }
        }catch(error){
            console.log("====error==",error);
        }
    }
}
