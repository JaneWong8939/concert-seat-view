// 场馆几何与真实分区配置（按真实场馆类型建模，分区名取自各馆真实命名）
window.VENUES = (function(){
  const V = {};
  V['birdnest'] = { name:'国家体育场(鸟巢)', type:'stadium', rx:168, rz:132, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台下层', '看台上层', '看台顶层'] } };
  V['bj-cadillac'] = { name:'北京凯迪拉克中心', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['cd-dongan-hall'] = { name:'成都东安湖体育公园多功能体育馆', type:'arena', rx:95, rz:78, stageW:52, stageH:16, stageD:16, ring:38,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台一层', '看台二层', '看台三层'] } };
  V['cd-dongan-stadium'] = { name:'东安湖体育公园主体育场', type:'stadium', rx:158, rz:124, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['cd-finance'] = { name:'成都金融城演艺中心', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['cq-ao-stadium'] = { name:'重庆奥体中心体育场', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['cq-huaxi'] = { name:'重庆华熙LIVE·鱼洞文体中心', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['cs-helong'] = { name:'长沙贺龙体育场', type:'stadium', rx:135, rz:106, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['cz-stadium'] = { name:'常州奥体中心体育场', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['fz-tbd'] = { name:'福州（场馆待定）', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['gd-ao-stadium'] = { name:'广东奥林匹克中心体育场', type:'stadium', rx:158, rz:124, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['guangzhou-ao'] = { name:'广州奥体中心体育场', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['gy-stadium'] = { name:'贵阳奥林匹克体育中心体育场', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['gz-baoneng'] = { name:'广州宝能观致文化中心', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['gz-tianhe'] = { name:'广州天河体育中心体育场', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['hf-binhu'] = { name:'合肥滨湖国际会展中心', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['hz-ao-hall'] = { name:'杭州奥体中心体育馆', type:'arena', rx:95, rz:78, stageW:52, stageH:16, stageD:16, ring:38,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台一层', '看台二层', '看台三层'] } };
  V['hz-ao-stadium'] = { name:'杭州奥体中心体育场', type:'stadium', rx:162, rz:127, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台一层', '看台二层', '看台三层'] } };
  V['jn-stadium'] = { name:'济南奥林匹克体育中心体育场', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['kl'] = { name:'武吉加里尔国家体育场', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['ly-stadium'] = { name:'洛阳奥体中心体育场', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['lz-stadium'] = { name:'兰州奥体中心玫瑰体育场', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['melbourne'] = { name:'Marvel Stadium', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['nanjing'] = { name:'南京奥体中心体育场', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['nc-stadium'] = { name:'南昌国际体育中心体育场', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['nn-stadium'] = { name:'广西体育中心主体育场', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['other-'] = { name:'长沙贺龙体育中心', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['qd-guoxin-hall'] = { name:'青岛国信体育中心体育馆', type:'arena', rx:95, rz:78, stageW:52, stageH:16, stageD:16, ring:38,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台一层', '看台二层', '看台三层'] } };
  V['qingdao-citizen'] = { name:'青岛市民健身中心体育场', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['sanya'] = { name:'三亚白鹭体育场', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['sh-hongkou'] = { name:'上海虹口足球场', type:'football', rx:119, rz:78, stageW:64, stageH:20, stageD:18, ring:48,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['sh-mercedes'] = { name:'上海梅赛德斯-奔驰文化中心', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['shanghai-stadium'] = { name:'上海体育场', type:'stadium', rx:158, rz:124, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台一层', '看台二层', '看台三层'] } };
  V['singapore'] = { name:'新加坡国家体育场', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['suzhou-hall'] = { name:'苏州奥林匹克体育中心体育馆', type:'arena', rx:95, rz:78, stageW:52, stageH:16, stageD:16, ring:38,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台一层', '看台二层', '看台三层'] } };
  V['sy-stadium'] = { name:'沈阳奥林匹克体育中心体育场', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['sydney'] = { name:'ENGIE Stadium', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['sz-bay-stadium'] = { name:'深圳湾体育中心体育场', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['sz-chunjian'] = { name:'深圳湾体育中心“春茧”体育馆', type:'arena', rx:95, rz:78, stageW:52, stageH:16, stageD:16, ring:38,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台一层', '看台二层', '看台三层'] } };
  V['sz-dayun'] = { name:'深圳大运中心体育场', type:'stadium', rx:158, rz:124, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['tj-ao-hall'] = { name:'天津奥林匹克中心体育馆', type:'arena', rx:95, rz:78, stageW:52, stageH:16, stageD:16, ring:38,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台一层', '看台二层', '看台三层'] } };
  V['tj-ao-stadium'] = { name:'天津奥林匹克中心体育场', type:'stadium', rx:153, rz:120, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['tz-stadium'] = { name:'台州市体育中心体育场', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['wh-guanggu'] = { name:'武汉光谷国际网球中心', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['wh-stadium'] = { name:'武汉体育中心主体育场', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['wlmq-stadium'] = { name:'乌鲁木齐奥体中心体育场', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['xa-stadium'] = { name:'西安奥体中心体育场', type:'stadium', rx:158, rz:124, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  V['zz-stadium'] = { name:'郑州奥林匹克体育中心', type:'stadium', rx:150, rz:118, stageW:70, stageH:22, stageD:20, ring:55,
    zones:{ inner:['内场A区', '内场B区', '内场C区'], stand:['看台100区', '看台200区', '看台300区'] } };
  return V;
})();
