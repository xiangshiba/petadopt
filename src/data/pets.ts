export interface Pet {
  id: string;
  name: string;
  type: string;
  breed: string;
  age: string;
  gender: string;
  location: string;
  health: string;
  story: string;
  imageUrl: string;
  tags: string[];
}

export const initialPets: Pet[] = [
  {
    id: "1",
    name: "Max",
    type: "狗",
    breed: "比格犬",
    age: "2岁",
    gender: "公",
    location: "上海市浦东新区",
    health: "已免疫/绝育",
    story: "Max 是一个充满活力和爱心的小家伙。他在一个寒冷的早晨被我们的志愿者发现，虽然起初有些胆怯，但他很快就展现出了他温柔的天性。\n\n他非常喜欢在阳光下打盹，也热爱玩飞盘。Max 对人类非常友好，尤其是对小朋友，他总是能耐心地陪伴他们。他已经准备好迎接一个充满爱的家庭了。",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuC8ADon1mIuMp9_5_o_Ox9jwgdHgk59kj7c5TBZiAPVJ2VKPDb2fjl7RYzm80QRwZZId6mIimCuEGRKcTXcu5KLA8OxIycg8BQJSRDPoQl8w6aMenpm3ISEs-kLkxupyhWctgOlhKq414ogvxVt3tBpPI9tkNlu5zNap8IqBoXuOTWo0UTtPk0yesAo-TUYKiJJMrxD3ZiZw4mkQDRHJv9KlQ_zQFzgUwZNZfkwmaEUY2eYJIpH4yBRW9yIW0jT0DEtumypzKVn",
    tags: ["亲人", "活泼", "适应力强"]
  },
  {
    id: "2",
    name: "Luna",
    type: "猫",
    breed: "橘猫",
    age: "1.5岁",
    gender: "母",
    location: "北京市朝阳区",
    health: "已免疫",
    story: "Luna 是一只性格温柔的小橘猫。她喜欢安静地躺在窗台上晒太阳，对逗猫棒有无法抗拒的喜爱。",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdynrifVJtOe8ggmJaEFMj8wgMjbLrv-Ky3CkgbEo5Vx2bbErKQYzip25B87IR1LIH3eBseT_Nh1IUxIhj8BS7LuiCWAJD7sgCWGIeuDABTQ_EEYCHRzYojpF_7o9MxRqpImxbQNsvWLXikTA_LRilUB5PID5su7qtGclG5h-cpeLf9Qrel8n_0fNv-iychaBfyecgNr0dKPA7OuVVwQnJ7ENqhBdxaFWIMMl1F4RyA_TFy9WQJYh9AiAGRo6jrZxXb_oM1Q05",
    tags: ["安静", "亲人"]
  },
  {
    id: "3",
    name: "Buddy",
    type: "狗",
    breed: "金毛寻回犬",
    age: "3岁",
    gender: "公",
    location: "广州市天河区",
    health: "已免疫/绝育",
    story: "Buddy 是个非常快乐的大男孩，热爱户外运动和游泳。他聪明听话，已经掌握了一些基本指令。",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0LVcFIdHMJqddDHhfb5TwoJCBQFu2krf4mvg2XAKmg_eMH76SEykNnVqdMnDNRvZRkcdJQvtND1Lekut54y-_xM4rN2DX1-SPBjmqpefGB3PCD0X9uPc_djSbp4-NMgP61vSzreEhxfReikM1DBqZeBmA5ddTk1wghsBYYR_hvdgTkiRPhR82aiF9iLJaPVWqOCp_qYGZhvC9UAmj9_oX0NcUIG0E3eXFDlcNktDnBWlKeZyLnEgwsB7zoQ_ljxjiywDrxgxo",
    tags: ["运动健将", "聪明", "需要大空间"]
  }
];
