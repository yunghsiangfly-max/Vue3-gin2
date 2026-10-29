<template>
<RouterView></RouterView>
</template>
<script >
import { RouterView } from 'vue-router';
</script>
<style>
/* 移除瀏覽器預設外距 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 讓整個網頁寬高填滿視窗 */
html,
body,
#app {
  width: 100%;
  min-height: 100%;
}

/* 讓 App 至少填滿整個瀏覽器視窗高度 */
#app {
  min-height: 100vh;
}
</style>