
/* =================================
   FASHION SHOWCASE 商品资料
   新增商品只需要在 PRODUCTS 增加资料
================================= */

const PRODUCTS = [

    {
        id: 1,
        brand: "马牌",
        name: "马牌 3万9 金玫瑰礼炮 5/1",
        category: "礼炮",
        image: "https://cdn.phototourl.com/anon/2026-12-16-64320b27-39cb-4f24-890c-a9417b7a9e43.jpg",
        price: "RM 259.00",
        description: "Nike 经典运动鞋款，适合日常穿搭及运动参考。设计时尚，颜色鲜明。",
        video: ""
    },

    {
        id: 2,
        brand: "马牌",
        name: "马牌 心想事成（70尺）橙色 5/1",
        category: "礼炮",
        image: "https://cdn.phototourl.com/anon/2026-12-16-02f741df-754e-464c-a239-1fd6e0fef63d.jpg",
        price: "RM 999.00",
        description: "70尺 全中炮",
        video: ""
    },

    {
        id: 3,
        brand: "马牌",
        name: "大老板888 玫瑰红（70尺）5/1",
        category: "礼炮",
        image: "https://cdn.phototourl.com/anon/2026-12-16-361f8ef9-7135-4d0b-9b3d-6a2a2e670f23.jpg",
        price: "RM 999.00",
        description: "70尺 全中炮",
        video: ""
    },

    {
        id: 4,
        brand: "马牌",
        name: "超级大富豪 （70尺） 1/1",
        category: "礼炮",
        image: "https://cdn.phototourl.com/anon/2026-12-16-fb706f8d-06db-481f-b1d6-fcae52319849.jpg",
        price: "RM 999.00",
        description: "100尺 特红礼炮",
        video: ""
    },

    {
        id: 5,
        brand: "金牛",
        name: "金牛 金玉满堂 （70尺） 3/1",
        category: "礼炮",
        image: "https://cdn.phototourl.com/anon/2026-12-16-059b4d68-a81b-42f5-9bb0-ed47a457f659.jpg",
        price: "RM 999.00",
        description: "70尺 988礼炮 喜庆吉祥 财源广进",
        video: ""
    },

    {
        id: 6,
        brand: "马牌",
        name: "超级大哥大 45/12",
        category: "礼炮",
        image: "https://cdn.phototourl.com/anon/2026-12-16-6ae4cb2e-3ff6-4342-be2f-7aaed17b2a4c.jpg",
        price: "RM 999.00",
        description: "",
        video: ""
    },

    {
        id: 7,
        brand: "其他",
        name: "狼嚎火箭 18/6",
        category: "其他",
        image: "https://cdn.phototourl.com/anon/2026-12-16-4e390f6a-b624-42cf-a300-f0e036d85676.jpg",
        price: "RM 999.00",
        description: "",
        video: ""
    },

    {
        id: 8,
        brand: "财神",
        name: "金牛 1.75寸 小炮弹 12/12",
        category: "其他",
        image: "https://i.postimg.cc/kX0xyGS4/jin-niu-1-75-12.jpg",
        price: "RM 99.00",
        description: "",
        video: ""
    },

    {
        id: 9,
        brand: "财神",
        name: "100发 八方来财 8/1",
        category: "烟花",
        image: "https://i.postimg.cc/sgZ97SHN/mmexport1797433093860.jpg",
        price: "RM 119.00",
        description: "5寸高0.8寸 双层紫+紫蓝效果",
        video: ""
    },

    {
        id: 10,
        brand: "招财",
        name: "招财 观澜天下/观澜盛世/花绕九州 583发 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/1ztwmFh9/mmexport1797433078795.jpg",
        price: "RM 159.00",
        description: "0.8寸+1寸+1.2寸+1.5寸+2寸 西型+扇形+双层效果+网红高级效果",
        video: ""
    },

    {
        id: 11,
        brand: "财神",
        name: "财神 118万 红红火火 （118尺） 4/1",
        category: "礼炮",
        image: "https://i.postimg.cc/7LDtmm2j/mmexport1797433083059.jpg",
        price: "RM 79.00",
        description: "特红全中炮+足心大炮旦+10尺大布条",
        video: ""
    },

    {
        id: 12,
        brand: "红鸟",
        name: "红鸟 399万 好运来（20尺） 5/1",
        category: "礼炮",
        image: "https://i.postimg.cc/YqHXpdX2/mmexport1797433085192.jpg",
        price: "RM 109.00",
        description: "399万 特红礼炮",
        video: ""
    },
    
    {
        id: 13,
        brand: "金牛",
        name: "金牛 踩雷王 100/20",
        category: "摔炮",
        image: "https://i.postimg.cc/7L5vgBrC/mmexport1797433091467.jpg",
        price: "RM 159.00",
        description: "",
        video: ""
    },
    
    {
        id: 14,
        brand: "其他",
        name: "三角炮",
        category: "摔炮",
        image: "https://i.postimg.cc/Sxz7C81P/mmexport1797433096004.jpg",
        price: "RM 159.00",
        description: "",
        video: ""
    },
    
    {
        id: 15,
        brand: "其他",
        name: "欧美 踩雷王 100/20",
        category: "摔炮",
        image: "https://i.postimg.cc/Hk74X5vq/mmexport1797433098265.jpg",
        price: "RM 159.00",
        description: "",
        video: ""
    },
    
    {
        id: 16,
        brand: "VIP",
        name: "VIP 惊喜双色 18/1",
        category: "花筒",
        image: "https://i.postimg.cc/x1byMHFr/mmexport1797433100945.jpg",
        price: "RM 159.00",
        description: "喷泉花筒",
        video: ""
    },
    
    {
        id: 17,
        brand: "VIP",
        name: "VIP 雨打芭蕉 24/6",
        category: "花筒",
        image: "https://i.postimg.cc/fR0jmXgV/mmexport1797433104253.jpg",
        price: "RM 159.00",
        description: "小型礼花弹",
        video: ""
    },
    
    {
        id: 18,
        brand: "金牛",
        name: "金牛 炸珠响天雷 20/20/3",
        category: "其他",
        image: "https://i.postimg.cc/fR0jmXgV/mmexport1797433104253.jpg",
        price: "RM 159.00",
        description: "炸珠响天雷",
        video: ""
    },
    
    {
        id: 19,
        brand: "财神",
        name: "3399头 玫瑰喜炮 15尺",
        category: "礼炮",
        image: "https://i.postimg.cc/zfh7ZQsM/mmexport1797433108814.jpg",
        price: "RM 159.00",
        description: "老朱精品 福运到 20粒大炮+小炮+2尺布条",
        video: ""
    },
    
    {
        id: 20,
        brand: "红鸟",
        name: "4寸高 100发 瑞兽祥腾 8/1",
        category: "烟花",
        image: "https://i.postimg.cc/KYTfSW6W/mmexport1797433112666.jpg",
        price: "RM 159.00",
        description: "4寸高 0.8寸孔洞",
        video: ""
    },
    
    {
        id: 21,
        brand: "发财",
        name: "108尺 富贵红 3/1",
        category: "礼炮",
        image: "https://i.postimg.cc/Xq9hxJ8D/mmexport1797433141842.jpg",
        price: "RM 159.00",
        description: "",
        video: ""
    },
    
    {
        id: 22,
        brand: "发财",
        name: "89尺 鸿运 4/1",
        category: "礼炮",
        image: "https://i.postimg.cc/NFRVbM4J/mmexport1797433143927.jpg",
        price: "RM 159.00",
        description: "",
        video: ""
    },
    
    {
        id: 23,
        brand: "发财",
        name: "68尺 满堂红 4/1",
        category: "礼炮",
        image: "https://i.postimg.cc/GtvNz2Qg/mmexport1797433146027.jpg",
        price: "RM 159.00",
        description: "",
        video: ""
    },
    
    {
        id: 24,
        brand: "发财",
        name: "165尺 天地龙鳞 1/1",
        category: "礼炮",
        image: "https://i.postimg.cc/vT5jXBzN/mmexport1797433148067.jpg",
        price: "RM 159.00",
        description: "",
        video: ""
    },
    
    {
        id: 25,
        brand: "VIP",
        name: "9寸高 七彩筋斗云 138发 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/c4wgMSNN/mmexport1797433152629.jpg",
        price: "RM 159.00",
        description: "9寸高 0.8寸孔洞",
        video: ""
    },
    
    {
        id: 26,
        brand: "VIP",
        name: "万花之王 258发 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/SNC27hpq/mmexport1797433155788.jpg",
        price: "RM 159.00",
        description: "",
        video: ""
    },
    
    {
        id: 27,
        brand: "VIP",
        name: "6寸高 百花争艳 300发 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/jdPwQbrT/mmexport1797433162389.jpg",
        price: "RM 159.00",
        description: "6寸高 0.8寸孔洞",
        video: ""
    },
    
    {
        id: 28,
        brand: "VIP",
        name: "彩蝶飞舞 136发 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/wTLycpdg/mmexport1797433164620.jpg",
        price: "RM 159.00",
        description: "1.2寸孔洞",
        video: ""
    },
    
    {
        id: 29,
        brand: "VIP",
        name: "9寸高 松球 130发 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/rFx0CkLF/mmexport1797433166471.jpg",
        price: "RM 159.00",
        description: "9寸高 1.2寸孔洞",
        video: ""
    },
    
    {
        id: 30,
        brand: "VIP",
        name: "5寸 混合盆花A（2款） 138发 4/1",
        category: "烟花",
        image: "https://i.postimg.cc/CLkBHgVd/mmexport1797433168837.jpg",
        price: "RM 159.00",
        description: "5寸高 0.8寸孔洞 扇形混合盆花",
        video: ""
    },
    
    {
        id: 31,
        brand: "VIP",
        name: "9寸高 芭蕾盛宴 188发 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/65n2LXNy/mmexport1797433171595.jpg",
        price: "RM 159.00",
        description: "9寸高 1.2寸孔洞",
        video: ""
    },
    
    {
        id: 32,
        brand: "VIP",
        name: "空中芭蕾 218发 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/DyLJdTKJ/mmexport1797433174170.jpg",
        price: "RM 159.00",
        description: "1寸+1.2寸孔洞",
        video: ""
    },
    
    {
        id: 33,
        brand: "其他",
        name: "4寸孔洞 锦绣山河 16发 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/QN4G49hp/mmexport1797433177947.jpg",
        price: "RM 159.00",
        description: "",
        video: ""
    },
    
    {
        id: 34,
        brand: "其他",
        name: "3寸孔洞 麒麟送福 36发 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/jqg0gwt4/mmexport1797433181856.jpg",
        price: "RM 159.00",
        description: "",
        video: ""
    },
    
    {
        id: 35,
        brand: "财神",
        name: "幻彩礼炮 4/1",
        category: "礼炮",
        image: "https://i.postimg.cc/VsGQGrm4/mmexport1797433183941.jpg",
        price: "RM 159.00",
        description: "蓝紫金橙 随机颜色",
        video: ""
    },
    
    {
        id: 36,
        brand: "财神",
        name: "发财炮（30米）2/1",
        category: "礼炮",
        image: "https://i.postimg.cc/DfjkjJnB/mmexport1797433186252.jpg",
        price: "RM 159.00",
        description: "30米 全大炮！！",
        video: ""
    },
    
    {
        id: 37,
        brand: "财神",
        name: "99万红遍天下 （70尺） 5/1",
        category: "礼炮",
        image: "https://i.postimg.cc/05WRWMPX/mmexport1797433188242.jpg",
        price: "RM 159.00",
        description: "",
        video: ""
    },
    
    {
        id: 38,
        brand: "财神",
        name: "118万红红火火 （88尺） 4/1",
        category: "礼炮",
        image: "https://i.postimg.cc/1RChCnsj/mmexport1797433190322.jpg",
        price: "RM 159.00",
        description: "",
        video: ""
    },
    
    {
        id: 39,
        brand: "财神",
        name: "50万 第一桶金（满地黄金） 6/1",
        category: "礼炮",
        image: "https://i.postimg.cc/nzVVmyGK/mmexport1797433247498.jpg",
        price: "RM 159.00",
        description: "",
        video: "https://screenapp.io/app/share/F3V4dATZJQIQarVJpUoPtWsL"
    },
    
    {
        id: 40,
        brand: "财神",
        name: "50万 第一桶金（特红） 6/1",
        category: "礼炮",
        image: "https://i.postimg.cc/fLWWdGfc/mmexport1797433257037.jpg",
        price: "RM 159.00",
        description: "",
        video: ""
    },
    
    {
        id: 41,
        brand: "财神",
        name: "50万 第一桶金（大红大紫） 6/1",
        category: "礼炮",
        image: "https://i.postimg.cc/vB88nJtW/mmexport1797433250489.jpg",
        price: "RM 159.00",
        description: "",
        video: ""
    },
];


/* 品牌排列顺序 */

const BRANDS = [
    
    "财神",
    "VIP",
    "财神爷",
    "金牛",
    "马牌"
];


/* 联系方式：记得替换成自己的资料 */

const CONTACT_INFO = [

    {
        name: "WhatsApp",
        value: "+60 12-345 6789",
        icon: "📱",
        link: "https://wa.me/60123456789"
    },

    {
        name: "Instagram",
        value: "@your_instagram",
        icon: "📸",
        link: "https://www.instagram.com/"
    },
    
    {
        name: "Facebook",
        value: "Fashion Showcase",
        icon: "📘",
        link: "https://www.facebook.com/"
    },

    {
        name: "Email",
        value: "hello@example.com",
        icon: "✉️",
        link: "mailto:hello@example.com"
    }

];