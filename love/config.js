/* 試算表後台的網址（部署後以 /exec 結尾）。空白＝先用 readings.js 裡的內容 */
const API_URL = '';
/* 訂單後台「收訂單用」的網址（後台/訂單後台，部署後以 /exec 結尾）。空白＝訂單只傳 LINE，不存後台 */
const ORDER_API = 'https://script.google.com/macros/s/AKfycbwtHNr2xWGe9vDeF72fuQECXdXmeFkvQAjHYluRTD9GMub6vRpLPsp17ZmASaWQDD34/exec';
/* LINE 登入的頻道編號（LINE Developers 的 Channel ID，不是密鑰）。空白＝會員只能用 Email 登入 */
const LINE_LOGIN_ID = '2004808771';
/* 登入頁、購物車寫的「加入會員送多少折價券」。真正的金額以訂單後台「設定」分頁為準，兩邊要一樣；0＝不送 */
const MEMBER_GIFT = 50;
/* 後台連不到時的備用選單；平常以試算表「選單」分頁為準 */
const MENU = [
  { en: 'TAROT', zh: '大眾占卜', url: '#readings' },
  { en: 'READING', zh: '線上占卜', url: '#price' },
  { en: 'CANDLE', zh: '蠟燭代燒', url: '#candle' },
  { en: 'SHOP', zh: '魔法商品', url: '#goods' },
  { en: 'CRYSTAL', zh: '靈數水晶', url: '#crystal' },
  { en: 'REVIEWS', zh: '客人回饋', url: '#feedback' },
  { en: 'CONTACT', zh: '找小都', url: '#contact' },
  { zh: '查訂單', url: 'member.html#find', under: '找小都' },
  { zh: 'LINE 問小都', url: 'https://lin.ee/RNGOLzO', under: '找小都' },
  { zh: 'Instagram', url: 'https://www.instagram.com/urban_legend_magic/', under: '找小都' }
];
