// ============================================================
//  这棵树的全部内容都在这里改，不用碰其他代码。
// ============================================================

export const SITE = {
    // 浏览器标签页上的名字
    title: '今年，我想记住这些',
    // 树顶星星点亮时出现的一句话（写给自己或某个人）
    // 如果是通过贺卡链接打开的，会换成链接里的祝福语
    starMessage: '谢谢这一年，所有不期而遇的小事',
};

// 挂在树上的照片：照片放进 images/ 文件夹，然后在下面加一行。
// 建议挑 6–10 张有故事的。日期印在拍立得下边，点开照片时下面浮出那句话。
// 下面是示例照片（来自 Unsplash，免费可商用，已统一调成暖色胶片感），换成你自己的就好：
// 01 Snowy forest path illuminated by warm string lights · unsplash.com/photos/4IXCwCaj1gY
// 02 A snowy night in a park with street lights · unsplash.com/photos/qqX7i6uowLA
// 03 A cup of hot chocolate on a wooden board · unsplash.com/photos/7GkyzWeM0eg
// 04 Cozy restaurant with christmas tree and warm lights · unsplash.com/photos/RaTyNpy5_0o
// 05 A house is lit up at night in the snow · unsplash.com/photos/aKuWBsO4meY
// 06 Blurred christmas tree with glowing lights at night · unsplash.com/photos/G886vCZEQ2s
// 07 Person holding fire cracker, shallow focus · unsplash.com/photos/PAykYb-8Er8
// 08 A book on a blanket in front of a christmas tree · unsplash.com/photos/PU7Zq1LyuEA
export const MEMORIES = [
    { src: './images/01-snow-path.jpg',     date: '12 月 1 日',  text: '第一场雪，有人在路边挂好了小灯' },
    { src: './images/02-street-lamp.jpg',   date: '12 月 6 日',  text: '下班路上，雪落得很安静' },
    { src: './images/03-cocoa.jpg',         date: '12 月 9 日',  text: '热可可要趁热喝，话要趁早说' },
    { src: './images/04-cafe-tree.jpg',     date: '12 月 13 日', text: '常去的那家店，也摆上了小圣诞树' },
    { src: './images/05-cabin.jpg',         date: '12 月 17 日', text: '走了很远，看到一扇亮着灯的窗' },
    { src: './images/06-city-tree.jpg',     date: '12 月 20 日', text: '街角那棵大树，终于亮起来了' },
    { src: './images/07-sparklers.jpg',     date: '12 月 22 日', text: '一人一根仙女棒，许了同一个愿望' },
    { src: './images/08-christmas-eve.jpg', date: '12 月 24 日', text: '平安夜，毯子、旧书，还有你' },
];
