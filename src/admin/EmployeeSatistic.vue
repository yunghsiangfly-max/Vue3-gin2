<template>
<!-- 圖表統計 -->
<el-card>
<el-row :gutter="5">
  <!-- 員工薪資統計 -->
  <el-col :lg="12" :xs="24" :sm="12">
  <DrpartmentStatistic></DrpartmentStatistic>
  </el-col>
  <el-col :lg="12" :xs="24" :sm="12"></el-col>
  <el-col :lg="12" :xs="24" :sm="12"></el-col>
</el-row>    
</el-card>
</template>
<script setup>
import DrpartmentStatistic from './echart/DrpartmentStatistic.vue';
</script>