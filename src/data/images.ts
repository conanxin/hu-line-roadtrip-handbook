export type TravelImage = {
  id: string
  title: string
  src: string
  author: string
  license: string
  source: string
  caption: string
}

export const fallbackImage = '/og-image.svg'

export const images: Record<string, TravelImage> = {
  heihe: {
    id: 'heihe',
    title: '黑龙江两岸的黑河与布拉戈维申斯克',
    src: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Blagoveshchensk%2C_Russia_and_Heihe%2C_China_%2812771812143%29.jpg',
    author: 'Sharon Hahn Darlin',
    license: 'CC BY 2.0',
    source:
      'https://commons.wikimedia.org/wiki/File:Blagoveshchensk,_Russia_and_Heihe,_China_(12771812143).jpg',
    caption:
      '从黑龙江边看边境城市尺度，适合把胡焕庸线的北端与水系、边贸和低密度聚落联系起来。',
  },
  wudalianchi: {
    id: 'wudalianchi',
    title: '五大连池一带的寒地景观',
    src: 'https://upload.wikimedia.org/wikipedia/commons/2/2b/2011.9_%E9%87%91%E7%A7%8B%E6%B2%BE%E6%B2%B3_QQ696847_-_panoramio_%281%29.jpg',
    author: 'funcn',
    license: 'CC BY 3.0',
    source:
      'https://commons.wikimedia.org/wiki/File:2011.9_%E9%87%91%E7%A7%8B%E6%B2%BE%E6%B2%B3_QQ696847_-_panoramio_(1).jpg',
    caption:
      '火山、森林和寒地农业共同塑造东北北部的土地利用，是从自然承载力进入人口线的第一课。',
  },
  qiqihar: {
    id: 'qiqihar',
    title: '齐齐哈尔扎龙湿地丹顶鹤',
    src: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Grus_japonensis_Qiqihar.jpg',
    author: 'KongFu Wang',
    license: 'CC BY-SA 2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Grus_japonensis_Qiqihar.jpg',
    caption:
      '嫩江平原、湿地保护和老工业城市并置，帮助观察人口集中区如何依赖水系和平原。',
  },
  ulanhot: {
    id: 'ulanhot',
    title: '葛根庙历史影像',
    src: 'https://upload.wikimedia.org/wikipedia/commons/3/35/Gegen-miao_circa_1940.JPG',
    author: 'Ihei Kimura',
    license: 'Public domain',
    source: 'https://commons.wikimedia.org/wiki/File:Gegen-miao_circa_1940.JPG',
    caption:
      '从农田进入草原边缘后，宗教、旗县制度和农牧边界开始成为理解空间差异的关键词。',
  },
  tongliao: {
    id: 'tongliao',
    title: '内蒙古那达慕草原场景',
    src: 'https://upload.wikimedia.org/wikipedia/commons/5/5c/Zhurihe_Ranch_at_Naadam_1.jpg',
    author: 'Yoshi Canopus',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Zhurihe_Ranch_at_Naadam_1.jpg',
    caption:
      '草原生产方式、节庆和城市服务半径，能把科尔沁农牧交错带的生态约束具体化。',
  },
  chifeng: {
    id: 'chifeng',
    title: '赤峰城市与草原南缘',
    src: 'https://upload.wikimedia.org/wikipedia/commons/f/fb/Chifeng_Stadium_Interior.jpg',
    author: 'CurtNeiMeng',
    license: 'CC BY 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Chifeng_Stadium_Interior.jpg',
    caption:
      '赤峰把北方古文化、燕山山地和草原南缘放在同一节点上，适合观察生态边界上的城市化。',
  },
  chengde: {
    id: 'chengde',
    title: '承德避暑山庄',
    src: 'https://upload.wikimedia.org/wikipedia/commons/f/f2/Chengde_Mountain_Resort_1.jpg',
    author: 'takwing.kwong',
    license: 'CC BY-SA 2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Chengde_Mountain_Resort_1.jpg',
    caption:
      '承德不是普通避暑地，而是长城内外、多民族政治空间和山地入口叠合的节点。',
  },
  datongZhangjiakou: {
    id: 'datongZhangjiakou',
    title: '大同云冈石窟',
    src: 'https://upload.wikimedia.org/wikipedia/commons/e/e9/61010-Yungang-Grottoes_%2827959807184%29.jpg',
    author: 'xiquinhosilva',
    license: 'CC BY 2.0',
    source: 'https://commons.wikimedia.org/wiki/File:61010-Yungang-Grottoes_(27959807184).jpg',
    caption:
      '云冈和晋北高原提示这里长期是农耕、草原、能源和交通走廊交汇的门槛。',
  },
  taiyuan: {
    id: 'taiyuan',
    title: '晋祠建筑群',
    src: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Lingshi_Jinci_Miao_2013.08.24_16-12-22.jpg',
    author: 'Zhangzhugang',
    license: 'CC BY-SA 3.0',
    source: 'https://commons.wikimedia.org/wiki/File:Lingshi_Jinci_Miao_2013.08.24_16-12-22.jpg',
    caption:
      '汾河谷地和山西盆地说明黄土高原内部的人口并不均匀，而是沿河谷和资源节点集中。',
  },
  lvliangLinfen: {
    id: 'lvliangLinfen',
    title: '吕梁山地与黄土高原',
    src: 'https://upload.wikimedia.org/wikipedia/commons/e/e9/L%C3%BCliang.jpg',
    author: '螺钉',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:L%C3%BCliang.jpg',
    caption:
      '黄土沟壑、河谷和村落位置，是理解可耕土地、生态脆弱性与人口承载的现场教材。',
  },
  yanan: {
    id: 'yanan',
    title: '延安宝塔山',
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Baota_Mountain_4.jpg/960px-Baota_Mountain_4.jpg',
    author: 'Wikimedia Commons contributors',
    license: 'Wikimedia free media, see source page',
    source: "https://en.wikipedia.org/wiki/Yan'an",
    caption:
      '延安把黄土高原生态治理、革命历史和能源开发放在同一地理空间里观察。',
  },
  xian: {
    id: 'xian',
    title: '西安城墙',
    src: 'https://upload.wikimedia.org/wikipedia/commons/3/32/City_wall_of_Xi%27an_51550-Xian_%2827959363326%29.jpg',
    author: 'xiquinhosilva',
    license: 'CC BY 2.0',
    source: "https://commons.wikimedia.org/wiki/File:City_wall_of_Xi'an_51550-Xian_(2795936326).jpg",
    caption:
      '关中平原和秦岭北麓让古都、农业剩余、交通转换和国家空间组织同时可见。',
  },
  hanzhong: {
    id: 'hanzhong',
    title: '汉中城市天际线',
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/The_Skyline_of_West_Hanzhong.jpg/960px-The_Skyline_of_West_Hanzhong.jpg',
    author: 'Wikimedia Commons contributors',
    license: 'Wikimedia free media, see source page',
    source: 'https://en.wikipedia.org/wiki/Hanzhong',
    caption:
      '翻越秦岭进入汉水谷地，气候、植被、饮食和交通逻辑会同时改变。',
  },
  guangyuan: {
    id: 'guangyuan',
    title: '剑门关',
    src: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Jianmenguan.JPG',
    author: 'Wikimedia Commons contributors',
    license: 'Wikimedia free media, see source page',
    source: 'https://en.wikipedia.org/wiki/Jianmen_Pass',
    caption:
      '剑门关展示山地门户如何决定道路、关隘和盆地入口城市的位置。',
  },
  chengdu: {
    id: 'chengdu',
    title: '都江堰水利工程',
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Dujiang_Weir.jpg/960px-Dujiang_Weir.jpg',
    author: 'Wikimedia Commons contributors',
    license: 'Wikimedia free media, see source page',
    source: 'https://en.wikipedia.org/wiki/Dujiangyan',
    caption:
      '成都平原的高密度聚落离不开水利、平原、农业剩余和城市体系共同作用。',
  },
  yaan: {
    id: 'yaan',
    title: '雅安山地雨城',
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Ya%27an%2C_August_2020.jpg/960px-Ya%27an%2C_August_2020.jpg',
    author: 'Wikimedia Commons contributors',
    license: 'Wikimedia free media, see source page',
    source: "https://en.wikipedia.org/wiki/Ya'an",
    caption:
      '盆地西缘的高降水和茶马古道，提示水热条件和山地贸易如何改变聚落节奏。',
  },
  xichang: {
    id: 'xichang',
    title: '西昌邛海',
    src: 'https://upload.wikimedia.org/wikipedia/commons/e/e8/00_Xichang_Qionghai_Lake.jpg',
    author: 'Wikimedia Commons contributors',
    license: 'Wikimedia free media, see source page',
    source: 'https://en.wikipedia.org/wiki/Xichang',
    caption:
      '山地中的湖盆和河谷，让人口在横断山前缘呈现明显的局部集中。',
  },
  panzhihua: {
    id: 'panzhihua',
    title: '攀枝花河谷地貌',
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Baguanhe_near_Hemenkou.jpg/960px-Baguanhe_near_Hemenkou.jpg',
    author: 'Wikimedia Commons contributors',
    license: 'Wikimedia free media, see source page',
    source: 'https://en.wikipedia.org/wiki/Panzhihua',
    caption:
      '干热河谷、金沙江和资源工业说明山地边缘城市并不只由农业决定。',
  },
  lijiang: {
    id: 'lijiang',
    title: '丽江古城',
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Lijiang_-_panoramio_%286%29.jpg/960px-Lijiang_-_panoramio_%286%29.jpg',
    author: 'Wikimedia Commons contributors',
    license: 'Wikimedia free media, see source page',
    source: 'https://en.wikipedia.org/wiki/Old_Town_of_Lijiang',
    caption:
      '横断山中的河谷古城把民族文化、旅游经济和茶马古道连接到同一条通道上。',
  },
  dali: {
    id: 'dali',
    title: '大理洱海',
    src: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/Erhai_lake%2C_Yunnan%2C_China.jpg',
    author: 'Wikimedia Commons contributors',
    license: 'Wikimedia free media, see source page',
    source: 'https://en.wikipedia.org/wiki/Erhai_Lake',
    caption:
      '洱海湖盆解释了为什么西南山地中的人口和城市会集中在少数盆地与走廊。',
  },
  baoshan: {
    id: 'baoshan',
    title: '保山玉皇阁',
    src: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/Jade_Emperor_Pavilion_06.jpg',
    author: 'Wikimedia Commons contributors',
    license: 'Wikimedia free media, see source page',
    source: 'https://en.wikipedia.org/wiki/Baoshan%2C_Yunnan',
    caption:
      '保山是滇西通道节点，边地城市的腹地往往沿河谷、口岸和区域交通组织起来。',
  },
  tengchong: {
    id: 'tengchong',
    title: '腾冲火山群',
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Tengchong_Volcano_Cluster_02.jpg/960px-Tengchong_Volcano_Cluster_02.jpg',
    author: 'Wikimedia Commons contributors',
    license: 'Wikimedia free media, see source page',
    source: 'https://en.wikipedia.org/wiki/Tengchong_volcanic_field',
    caption:
      '腾冲作为胡焕庸线南端，把火山热海、侨乡、滇缅通道和边地社会合为终点回望。',
  },
}
