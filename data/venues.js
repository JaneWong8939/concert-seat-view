// 场馆几何配置（示意真实比例，单位：米）
// rx/rz：看台椭圆碗的 X/Z 半轴；stageW/stageD/stageH：舞台宽/深/高
// ring：看台环总进深（从内场边缘到最外排）；tiers：看台分层高度与配色
window.VENUES = {
  nest:           { name:"国家体育场（鸟巢）", city:"北京", rx:155, rz:120, stageW:60, stageD:26, stageH:16, ring:60, cap:"约9.1万" },
  suzhou:         { name:"苏州奥林匹克体育中心体育场", city:"苏州", rx:140, rz:100, stageW:52, stageD:22, stageH:14, ring:52, cap:"约4.5万" },
  shanghai:       { name:"上海体育场", city:"上海", rx:162, rz:122, stageW:58, stageD:24, stageH:15, ring:58, cap:"约7.2万" },
  hangzhou:       { name:"杭州奥体中心体育场（大莲花）", city:"杭州", rx:165, rz:122, stageW:58, stageD:24, stageH:15, ring:58, cap:"约8万" },
  shenzhendayan:  { name:"深圳大运中心体育场", city:"深圳", rx:150, rz:110, stageW:54, stageD:22, stageH:14, ring:54, cap:"约6万" },
  shenzhenbay:    { name:"深圳湾体育中心春茧体育馆", city:"深圳", rx:72,  rz:58,  stageW:34, stageD:16, stageH:10, ring:26, cap:"约1.2万" },
  shenzhenbaoan:  { name:"深圳宝安体育中心体育场", city:"深圳", rx:140, rz:105, stageW:52, stageD:22, stageH:14, ring:52, cap:"约4万" },
  nanjing:        { name:"南京奥体中心体育场", city:"南京", rx:150, rz:110, stageW:54, stageD:22, stageH:14, ring:54, cap:"约6万" },
  qingdao:        { name:"青岛奥体中心主体育场", city:"青岛", rx:145, rz:105, stageW:52, stageD:22, stageH:14, ring:52, cap:"约5万" },
  qingdaoguoxin:  { name:"青岛国信体育场", city:"青岛", rx:120, rz:85,  stageW:44, stageD:18, stageH:12, ring:42, cap:"约4.5万" },
  guangzhou:      { name:"广东奥林匹克体育中心", city:"广州", rx:150, rz:110, stageW:54, stageD:22, stageH:14, ring:54, cap:"约8万" },
  wuhan:          { name:"武汉体育中心体育场", city:"武汉", rx:140, rz:100, stageW:52, stageD:22, stageH:14, ring:52, cap:"约5.4万" },
  chengdu:        { name:"成都东安湖体育公园主体育场", city:"成都", rx:155, rz:115, stageW:56, stageD:24, stageH:15, ring:56, cap:"约5万" },
  chongqing:      { name:"重庆奥体中心", city:"重庆", rx:140, rz:100, stageW:52, stageD:22, stageH:14, ring:52, cap:"约5.8万" },
  xian:           { name:"西安奥体中心", city:"西安", rx:155, rz:115, stageW:56, stageD:24, stageH:15, ring:56, cap:"约6万" },
  tianjin:        { name:"天津奥体中心", city:"天津", rx:140, rz:100, stageW:52, stageD:22, stageH:14, ring:52, cap:"约5.4万" },
  shenyang:       { name:"沈阳奥体中心", city:"沈阳", rx:140, rz:100, stageW:52, stageD:22, stageH:14, ring:52, cap:"约6万" },
  kunming:        { name:"昆明拓东体育场", city:"昆明", rx:120, rz:85,  stageW:44, stageD:18, stageH:12, ring:42, cap:"约4.2万" },
  fuzhou:         { name:"福州海峡奥体中心", city:"福州", rx:145, rz:105, stageW:52, stageD:22, stageH:14, ring:52, cap:"约6万" },
  guangxi:        { name:"广西体育中心主体育场", city:"南宁", rx:140, rz:100, stageW:52, stageD:22, stageH:14, ring:52, cap:"约6万" },
  linyi:          { name:"临沂奥体公园体育场", city:"临沂", rx:135, rz:95,  stageW:50, stageD:20, stageH:13, ring:50, cap:"约4万" },
  jinan:          { name:"济南奥体中心", city:"济南", rx:145, rz:105, stageW:52, stageD:22, stageH:14, ring:52, cap:"约5.6万" },
  xiamen:         { name:"厦门体育中心", city:"厦门", rx:130, rz:95,  stageW:48, stageD:20, stageH:13, ring:48, cap:"约3.2万" },
  singapore:      { name:"新加坡国家体育场", city:"新加坡", rx:150, rz:115, stageW:56, stageD:24, stageH:15, ring:56, cap:"约5.5万" },
  zhengzhou:      { name:"郑州奥体中心", city:"郑州", rx:148, rz:108, stageW:54, stageD:22, stageH:14, ring:54, cap:"约6万" }
};
