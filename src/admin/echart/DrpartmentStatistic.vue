<template>
<div ref="div" class="MyDiv"></div>
</template>
<script setup>
import axios from 'axios';
import { onMounted, ref } from 'vue';
import { AdminAuth } from '../../AdminAuth';
import { ElMessage } from 'element-plus';
import * as echarts from 'echarts';
onMounted(()=>{
    DrpartmentStatistic();
});
const div=ref(null);
const Drpartment=ref([]);
const DrpartmentStatistic=async()=>{
    try
    {
        const res=await axios.get("/EMSEmployee/DrpartmentStatistic");
        if(res.data.message==="統計員工各部門人數成功"){
            Drpartment.value=res.data.statistic;
            const Chart=echarts.init(div.value);
            Chart.setOption({    
            title: {
            text: '員工部門統計',
            subtext: '是使用echart統計的'
            },
             tooltip: {
            },
            xAxis: {
                type: 'category',
                data:  Drpartment.value.map(item=>item.Department),
                axisLabel: {
                interval: 0,
                // rotate: 10
            }
            },
            yAxis: {
                type: 'value',
                minInterval: 1
            },
            series: [
                {
                data: Drpartment.value.map(item=>item.Count),
                type: 'bar'
                }
            ],
            
            });
        }
    }catch(error){
        if(AdminAuth(error)){
            return;
        }
        ElMessage.error(error.response.data.message);
    }
}
</script>
<style scoped>
.MyDiv{
    width: 100%;
    height: 400px;
}
</style>