// ===== Places Data (Italy Version - 14 Places) =====
const PLACES = [
  {
    id: "colosseum",
    name: "โคลอสเซียม",
    area: "โรม",
    category: "ประวัติศาสตร์",
    tags: ["โบราณสถาน", "มรดกโลก", "ถ่ายรูป"],
    desc: "สนามกีฬากลางแจ้งโบราณ สัญลักษณ์ของกรุงโรม",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLiN5dBwjvTXQ-y1qvg10gMjFeds-ZnK1vdw&s",
    gallery: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLiN5dBwjvTXQ-y1qvg10gMjFeds-ZnK1vdw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTGZpuGQjzSomF8o2p-_yYFdFFOz4LC2sNBA&s",
      "https://static.thairath.co.th/media/dFQROr7oWzulq5Fa4V4lboe9HuKGWGL58eS7oXxwwzfPEPuJztoCLobL4RKs0abulOS.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWUY_gyfamEQsi5yu9V4PnP3priTIZ7bAikQ&s"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Colosseum+Rome"
  },
  {
    id: "vatican",
    name: "นครวาติกัน",
    area: "โรม",
    category: "ศาสนา & วัฒนธรรม",
    tags: ["โบสถ์", "ศิลปะ", "มรดกโลก"],
    desc: "รัฐอิสระที่เล็กที่สุดในโลก แหล่งรวมศิลปะระดับโลก",
    img: "https://www.angelstartravel.com/backend/images/ContentPhoto/Xdd3zJYR2209202315174009.jpg",
    gallery: [
      "https://www.angelstartravel.com/backend/images/ContentPhoto/Xdd3zJYR2209202315174009.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb9GRlnMDenCBIxFhRV3ZhzqniCVZP2-V7Ww&s",
      "https://www.thoongtongtour.com/wp-content/uploads/2019/08/4089554_1920-%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%AB%E0%B8%B2%E0%B8%A3%E0%B9%80%E0%B8%8B%E0%B8%99%E0%B8%95%E0%B9%8C%E0%B8%9B%E0%B8%B5%E0%B9%80%E0%B8%95%E0%B8%AD%E0%B8%A3%E0%B9%8C-Photo-By-Anajim-pixabay.jpg",
      "https://image.makewebeasy.net/makeweb/m_1920x0/dnoIu0R92/attachfile/st_peter_s_basilica_8.jpg"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Vatican+City"
  },
  {
    id: "trevi-fountain",
    name: "น้ำพุเทรวี",
    area: "โรม",
    category: "แลนด์มาร์ก",
    tags: ["น้ำพุ", "โรแมนติก", "ถ่ายรูป"],
    desc: "น้ำพุชื่อดัง โยนเหรียญเพื่อขอพรให้ได้กลับมาอีก",
    img: "https://res.klook.com/images/fl_lossy.progressive,q_65/c_fill,w_1295,h_777/w_80,x_15,y_15,g_south_west,l_Klook_water_br_trans_yhcmh3/activities/yk0tbkrej30pzd7lv82s/TreviDistrictUndergroundTicketinRome.webp",
    gallery: [
      "https://res.klook.com/images/fl_lossy.progressive,q_65/c_fill,w_1295,h_777/w_80,x_15,y_15,g_south_west,l_Klook_water_br_trans_yhcmh3/activities/yk0tbkrej30pzd7lv82s/TreviDistrictUndergroundTicketinRome.webp",
      "https://www.wonderfulpackage.com/uploads/moxie/Trevi.jpg",
      "https://www.noomsaotours.co.th/image/upload/20170410_193730(1).jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh4At_THt_eNe_jzMDIPyVx2rAbdDWlN8cOLR5DhqQGopz0dw0oUMBIfMi80h2DtdQ8yWITRIfNTawzVqlg1bHjhuziWLTqM4M4Fr3IGxU9zmC03wgqrnw2Obzh7EoPQC0WSgf0YPmx9w/s1600/Trevi-Fountain-1.jpg"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Trevi+Fountain"
  },
  {
    id: "venice-canal",
    name: "คลองเวนิส",
    area: "เวนิส",
    category: "เมือง",
    tags: ["คลอง", "เรือกอนโดลา", "โรแมนติก"],
    desc: "เมืองแห่งสายน้ำ บรรยากาศสุดโรแมนติก",
    img: "https://mushroomtravelpage.b-cdn.net/wp-content/uploads/2017/10/venice-g728c9f322_1280-1024x682.jpg",
    gallery: [
      "https://mushroomtravelpage.b-cdn.net/wp-content/uploads/2017/10/venice-g728c9f322_1280-1024x682.jpg",
      "https://media.readthecloud.co/wp-content/uploads/2023/10/29024535/canal-in-italy-3.webp",
      "https://media-prod.twbits.com/agency_galleries/52935/venice-canal-travel-guide-3_content.webp",
      "https://image.makewebcdn.com/makeweb/m_1920x0/oF1Vfw37q/DefaultData/iTopPlus633892026454.jpg"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Venice+Canals"
  },
  {
    id: "piazza-san-marco",
    name: "จัตุรัสซานมาร์โค",
    area: "เวนิส",
    category: "แลนด์มาร์ก",
    tags: ["จัตุรัส", "สถาปัตยกรรม", "ถ่ายรูป"],
    desc: "จัตุรัสหลักของเวนิส รายล้อมด้วยสถาปัตยกรรมงดงาม",
    img: "https://cdn.getyourguide.com/img/location/5c34e7b960dc6.jpeg/99.jpg",
    gallery: [
      "https://cdn.getyourguide.com/img/location/5c34e7b960dc6.jpeg/99.jpg",
      "https://a.travel-assets.com/findyours-php/viewfinder/images/res70/32000/32927-St-Marks-Square-Piazza-San-Marco.jpg",
      "https://media.istockphoto.com/id/913722652/th/%E0%B8%A3%E0%B8%B9%E0%B8%9B%E0%B8%96%E0%B9%88%E0%B8%B2%E0%B8%A2/%E0%B8%88%E0%B8%B1%E0%B8%95%E0%B8%B8%E0%B8%A3%E0%B8%B1%E0%B8%AA%E0%B9%80%E0%B8%8B%E0%B8%99%E0%B8%95%E0%B9%8C%E0%B8%A1%E0%B8%B2%E0%B8%A3%E0%B9%8C%E0%B8%84-%E0%B9%80%E0%B8%A7%E0%B8%99%E0%B8%B4%E0%B8%AA-%E0%B8%AD%E0%B8%B4%E0%B8%95%E0%B8%B2%E0%B8%A5%E0%B8%B5.jpg?s=612x612&w=0&k=20&c=Dof9FuWflCXxb5DHwVtyDs9OjMsolusgvcTk5EG1hYE=",
      "https://taloneurope.com/wp-content/uploads/2020/04/%E0%B8%88%E0%B8%B1%E0%B8%95%E0%B8%B8%E0%B8%A3%E0%B8%B1%E0%B8%AA%E0%B8%8B%E0%B8%B2%E0%B8%99%E0%B8%A1%E0%B8%B2%E0%B8%A3%E0%B9%8C%E0%B9%82%E0%B8%84-St.-Marks-Square.jpg"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Piazza+San+Marco"
  },
  {
    id: "duomo-milan",
    name: "มหาวิหารดูโอโม มิลาน",
    area: "มิลาน",
    category: "โบสถ์ & สถาปัตยกรรม",
    tags: ["โบสถ์", "โกธิค", "วิวเมือง"],
    desc: "มหาวิหารโกธิคขนาดใหญ่ ใจกลางเมืองมิลาน",
    img: "https://thoongtongtour.com/wp-content/uploads/2019/12/215095285-%E0%B8%94%E0%B8%B9%E0%B9%82%E0%B8%AD%E0%B9%82%E0%B8%A1-%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%AB%E0%B8%B2%E0%B8%A3%E0%B9%81%E0%B8%AB%E0%B9%88%E0%B8%87%E0%B8%A1%E0%B8%B4%E0%B8%A5%E0%B8%B2%E0%B8%99-%E0%B8%AD%E0%B8%B4%E0%B8%95%E0%B8%B2%E0%B8%A5%E0%B8%B5_800x501.jpg.webp",
    gallery: [
      "https://thoongtongtour.com/wp-content/uploads/2019/12/215095285-%E0%B8%94%E0%B8%B9%E0%B9%82%E0%B8%AD%E0%B9%82%E0%B8%A1-%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%AB%E0%B8%B2%E0%B8%A3%E0%B9%81%E0%B8%AB%E0%B9%88%E0%B8%87%E0%B8%A1%E0%B8%B4%E0%B8%A5%E0%B8%B2%E0%B8%99-%E0%B8%AD%E0%B8%B4%E0%B8%95%E0%B8%B2%E0%B8%A5%E0%B8%B5_800x501.jpg.webp",
      "https://www.noomsaotours.co.th/image/upload/TON03779.jpg",
      "https://www.planetholidaystravel.com/wp-content/uploads/2025/01/%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%AB%E0%B8%B2%E0%B8%A3%E0%B8%94%E0%B8%B9%E0%B9%82%E0%B8%AD%E0%B9%82%E0%B8%A1%E0%B9%88-6.jpg",
      "https://leelawadeeholiday.files.wordpress.com/2018/01/duomo-of-milan-5.jpg"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Duomo+di+Milano"
  },
];

