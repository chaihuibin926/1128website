# 初奈精密工厂网站源码

完整解压后，双击 index.html 打开首页。各栏目、产品分类、分页和详情可直接打开对应的 HTML 文件。部署时将整个目录上传到静态站点，保留 assets 路径。

## 文件结构

- index.html 是首页。根目录中的其他 HTML 文件各自包含对应页面的内容。
- 分类文件如 electric-category-eggs.html，第二页为 electric-category-eggs-page-2.html，型号详情如 electric-cn-e001.html。
- 全站复用 assets/css 和 assets/js。图片和首页原视频位于 assets/images 与 assets/video。
- 联系表单填写 contact.html 中的 action。产品详情询价表单填写对应 HTML 的 data-endpoint。采购清单可在浏览器内生成与复制。
- WhatsApp 可在 assets/js/site-navigation.js 中填写 whatsappNumber。第三方地图链接需要联网。
