/* 備用內容：後台還沒接上或連不到時才會顯示。平常新增占卜請填 Google 試算表「小都占卜後台」。
   id ＝網址代號，機器人按鈕連 index.html#id 會直接打開那一篇；牌圖用牌名自動對應；rev:true ＝逆位 */
const READINGS = [
  {"id":"aini","title":"對方愛你程度有多少？","cat":["感情"],"date":"2026.12.25","post":"https://www.instagram.com/p/DhXdf-doJgZ/","cover":"img/covers/aini.jpg","cards":[{"k":"A","name":"權杖騎士","en":"","rev":false,"head":"很愛你，卻藏著心事","text":"愛你程度 5 顆星。他很愛你，跟你相處很自然，聊天也能抒發自己的感受。只是你們都不容易把沉重的事說出口，像是工作上的委屈，怕對方擔心就藏起來。","tip":"彼此都多重視情緒，有事不要憋著，大膽說給對方聽。","video":"https://youtube.com/shorts/s2aBU7PEbhA"},{"k":"B","name":"聖杯五","en":"","rev":false,"head":"說的和做的不同","text":"愛你程度 1.5 顆星。他說的跟實際做的有些不一樣，過去的承諾現在還看不見。你其實感受得出來，好像總有很多原因和推託。","tip":"期待越大，失望也越多，先看他怎麼做，再決定要付出多少。","video":"https://youtube.com/shorts/iCbcDWFg8rE"},{"k":"C","name":"女皇","en":"","rev":false,"head":"時好時壞，反反覆覆","text":"愛你程度 3.5 顆星。他對你的愛起起伏伏，時好時壞。他可能過去做錯過一些事，現在有想彌補，但有沒有誠意改還不確定，比較像是在維持關係。","tip":"留意同樣的錯會不會一直重複，別讓它變成輪迴。","video":"https://youtube.com/shorts/_mAV00zQJKk"}]},
  {"id": "touxiang", "title": "他有沒有偷偷在想我？", "cat": ["感情", "復合"], "date": "2026.12.22", "post": "https://www.instagram.com/p/DhN3OOiIMIc/", 
   "cards": [
     {"k": "A", "name": "聖杯八", "en": "", "rev": false, "head": "他很想你，只是不明顯", "text": "想你指數 5 顆星。他其實很想念你，只是表情和內心都裝得很平靜，怕自己太明顯，所以會在背後偷偷想你。他也一直在等一個好機會行動。", "tip": "可以開始給他一點小小的暗示。", "video": "https://youtube.com/shorts/vkdHQp1VYKc"},
     {"k": "B", "name": "世界", "en": "", "rev": false, "head": "默默觀察，保持距離", "text": "想你指數 4 顆星。他偏理性，也不太主動，就算想你，臉上也看不出來。他會默默看著你的一舉一動，心裡有點猶豫，不確定該不該聯絡你。", "tip": "他心裡還是有你的，只是現在選擇保持距離。先給彼此一點時間。", "video": "https://youtube.com/shorts/dn-Zzwkr8KQ"},
     {"k": "C", "name": "星幣女皇", "en": "", "rev": false, "head": "各自獨立生活", "text": "想你指數 1 顆星。你們可能已經沒有什麼聯繫和互動。他覺得你已經不是他熟悉的那個人，頂多悄悄看一下你的動態。", "tip": "你們都有自己的目標，把自己想要的生活過好，才是最好的方向。", "video": "https://youtube.com/shorts/sl6_QYugEkY"}], "cover": "img/covers/touxiang.jpg"},
  {"id": "dimi", "title": "當你面臨低迷，該怎麼做？", "cat": ["工作"], "date": "2026.12.15", "post": "https://www.instagram.com/p/Dg7-_7moDb1/", 
   "cards": [
     {"k": "A", "name": "溝通是關鍵", "en": "", "rev": false, "head": "相信自己，好事會扭轉", "text": "不管路多難走，生活還是要前進。你就像魔術師，可以把自己的運勢變得更好。過去在感情裡受的傷，也是一次寶貴的經驗，未來的你是幸福的畫面。", "tip": "對自己說一句「好運降臨」，按照自己的步調走。", "video": "https://youtube.com/shorts/A1fpV1diI_4"},
     {"k": "B", "name": "要對你的夢想有信心", "en": "", "rev": false, "head": "先停下來，好好休息", "text": "你內心很強大，也很獨立。這次的低迷跟現實生活、金錢有關，你被瑣事包圍，慢慢不知道怎麼平衡自己。雖然離目標還有一段距離，但你一直很努力。", "tip": "告訴自己先停下來休息，之後一定可以再振作，重新出發。", "video": "https://youtube.com/shorts/Oa5Df03ufMI"},
     {"k": "C", "name": "你的努力將得到回報", "en": "", "rev": false, "head": "跌得越深，爬得越高", "text": "你近期身心都很累，幾乎被壓得喘不過氣，事業上也可能遇到停滯。但你抽到命運之輪，代表你的運即將轉變，糟糕的事會慢慢過去。", "tip": "你是改變最多的一組。留一句「時來運轉」給自己，改變從現在開始。", "video": "https://youtube.com/shorts/pjxPcu8vcG0"}], "cover": "img/covers/dimi.jpg"},
  {"id": "jihui", "title": "我還有機會跟他聯繫嗎？", "cat": ["感情", "復合"], "date": "2026.12.06", "post": "https://www.instagram.com/p/DgnG-GEoOrn/", 
   "cards": [
     {"k": "A", "name": "扎根", "en": "", "rev": false, "head": "先找回平衡點", "text": "你們沒有真的大吵，比較像理性的冷戰，所以選擇不聯繫。他現在有點不想理會，想往對自己有利的方向走，他要的可能跟你不太一樣。", "tip": "先想想當初是哪裡失去平衡，自己調整好，等一段時間再談會比較好。", "video": "https://youtube.com/shorts/IOEMAtndv68"},
     {"k": "B", "name": "回應召喚", "en": "", "rev": false, "head": "越追，他越退", "text": "你越想得到回應，他越不想回。你們之間的矛盾不是一兩個小問題，而是很多事累積下來的。他現在的心情很明確，暫時不想聯絡。", "tip": "先不要一直追問，讓彼此都有空間。", "video": "https://youtube.com/shorts/WKJh3f3UALs"},
     {"k": "C", "name": "否", "en": "", "rev": false, "head": "勇敢提出溝通", "text": "牌面寫著「否」，但這一組的可能性其實很高。你們的問題是溝通太少，只要你勇敢提出來，他會有意願進一步。不過他也會先衡量自己的狀況，再決定要不要談。", "tip": "開口之前，先想好你能為這段關係做什麼調整。", "video": "https://youtube.com/shorts/gkYkCvUNjg8"}], "cover": "img/covers/jihui.jpg"},
  {"id": "jueding", "title": "你當下的決定，未來會怎樣？", "cat": ["工作"], "date": "2026.12.03", "post": "https://www.instagram.com/p/DgfUhgaoCEr/", 
   "cards": [
     {"k": "A", "name": "多看大格局", "en": "", "rev": false, "head": "先別急，再等等", "text": "你現在做的這個決定，暫時還看不到結果。你的內心有點匆促，也可能正遇到付出不對等、覺得不公平的情況。", "tip": "這件事需要的是耐心和時間，提醒自己：再等等。", "video": "https://youtube.com/shorts/4a-I96rnFXM"},
     {"k": "B", "name": "你需要釋放什麼？", "en": "", "rev": false, "head": "先緩和，再想一下", "text": "你要做的應該不是小事，影響會很大。這組牌給的方向不太理想，所以這個決定需要再想一想。", "tip": "如果只是小事，可以去做。如果是大決定，先緩一緩。", "video": "https://youtube.com/shorts/jGVHyeyNcB4"},
     {"k": "C", "name": "你和你所愛的人都很平安", "en": "", "rev": false, "head": "大膽做吧", "text": "你在做決定之前有點膽怯，可能跟過去受過傷有關，所以現在卡住了。但這個決定其實可以去試試看。", "tip": "如果跟感情有關，更要大膽嘗試一次。", "video": "https://youtube.com/shorts/r2bZzCnadi4"}], "cover": "img/covers/jueding.jpg"},
  {"id": "huode", "title": "年底前你會獲得什麼？", "cat": ["財運", "工作"], "date": "2026.11.27", "post": "https://www.instagram.com/p/DgO9w-woLVA/", 
   "cards": [
     {"k": "A", "name": "正義", "en": "", "rev": false, "head": "努力終有回報", "text": "你經歷的努力和辛苦，會在年底前開始得到應有的回報，包含工作上的成果，還有金錢和物質上的豐盛。你會很滿意自己的狀態。", "tip": "這是獎勵辛苦一年的你，好好珍惜和感恩。", "video": "https://youtube.com/shorts/gvpRO-2DBu0"},
     {"k": "B", "name": "星幣十", "en": "", "rev": false, "head": "終於掙脫了", "text": "你會得到一種掙脫的感覺。困擾你好幾年的事，可能是離不開的公司，或是放不下的人，年底前會有一個好的時機。", "tip": "事情還沒有那麼快結束，多回頭看看，還有沒有沒處理好的地方。", "video": "https://youtube.com/shorts/qEp4OLJ7Pko"},
     {"k": "C", "name": "寶劍騎士", "en": "", "rev": false, "head": "先做好計畫", "text": "年底前會有一些阻礙和關卡來找你，也可能有讓你很難決定的選擇。人緣和感情這兩塊，要特別留意人情世故。", "tip": "提前規劃，照自己的方向走，不要被別人左右。", "video": "https://youtube.com/shorts/v4Jo-YEj25I"}], "cover": "img/covers/huode.jpg"},
  {"id": "niandi", "title": "年底前你的感情會如何？", "cat": ["感情"], "date": "2026.11.23", "post": "https://www.instagram.com/p/DgFPenkoMBL/", 
   "cards": [
     {"k": "A", "name": "愚者", "en": "", "rev": false, "head": "先放空，別胡思亂想", "text": "你的感情有很多不確定，內心也有一些恐懼，但很多都是自己腦袋想出來的。想太多，會影響到你的事業和整個人的狀態。", "tip": "只要一想到感情的事就先放空，你的狀態才會是最好的。", "video": "https://youtube.com/shorts/xUmo903Pl4Q"},
     {"k": "B", "name": "星幣十", "en": "", "rev": false, "head": "調節期待的落差", "text": "你可能已經有另一半，或是有欣賞的人出現，起步還算順利。只是現實跟你的期待有落差，會讓你有點難過和失望，但還在你能接受的範圍。", "tip": "有矛盾就在年底前好好談開，不然落差感會越放越大。", "video": "https://youtube.com/shorts/0aT7ADvtgpI"},
     {"k": "C", "name": "死神", "en": "", "rev": false, "head": "敢想敢要，好結果將至", "text": "這是很好的開局。雖然代表牌是死神，但「心想事成」是你的王牌，只要敢想、敢要，感情會有好的結果。", "tip": "溝通和聊天的時候多留意一點，別讓話說得太衝。", "video": "https://youtube.com/shorts/pClEC2xr3pI"}], "cover": "img/covers/niandi.jpg"},
  {"id": "liwu", "title": "宇宙準備了什麼禮物給你？", "cat": ["感情", "工作"], "date": "2026.11.22", "post": "https://www.instagram.com/p/DgC9Nj3oBiD/", 
   "cards": [
     {"k": "A", "name": "該釋放負面能量了", "en": "", "rev": false, "head": "貴人就在身邊", "text": "宇宙給你的禮物是指引和答案，你很有機會遇到人生中的導師或貴人。你身上也扛著重要的責任，需要你積極去完成。", "tip": "保持謙虛，放下身段，然後勇往直前，到最後都不要放棄。", "video": "https://youtube.com/shorts/YXisArRYufw"},
     {"k": "B", "name": "你的努力將得到回報", "en": "", "rev": false, "head": "感情大禮將至", "text": "宇宙給你的禮物跟感情有關。單身的人會遇到喜歡的人，有對象的人感情會比過去更濃。最近不管是工作或感情的挫折，都會慢慢釋懷。", "tip": "新的契機就要出現，放心往前走，一切會越來越順利。", "video": "https://youtube.com/shorts/QhD35Z_2yAU"},
     {"k": "C", "name": "療癒的時刻", "en": "", "rev": false, "head": "放下憂慮，找回自己", "text": "你心裡的事情太多，無時無刻都在想下一步，有點影響到生活的步調。宇宙給你的禮物，是把憂鬱的情緒放掉。", "tip": "有時候不去想反而更好，給自己一顆乾淨的心，找回開心的自己。", "video": "https://youtube.com/shorts/HPJ_dBY2vYA"}], "cover": "img/covers/liwu.jpg"},
  {"id": "fuye", "title": "你的副業未來會往哪走？", "cat": ["工作", "財運"], "date": "2026.11.20", "post": "https://www.instagram.com/p/Df9BH7hIBz7/", 
   "cards": [
     {"k": "A", "name": "把愛帶進來", "en": "", "rev": false, "head": "勇敢豁出去", "text": "你現在的副業最需要的是勇敢。前面多少會有風險和挑戰，但既然決定了，就邁開腳步。單打獨鬥會比較辛苦，團隊合作會更適合你。", "tip": "善用身邊的人脈，會有人願意幫你。", "video": "https://youtube.com/shorts/hDktRRp8gUM"},
     {"k": "B", "name": "你的承諾受到了考驗", "en": "", "rev": false, "head": "答案在你心裡", "text": "你可能還在猶豫或觀望。整體來看，副業會有起色，很多答案其實都在你心裡。", "tip": "先評估自己的狀況，做好完整的計畫再執行。", "video": "https://youtube.com/shorts/mh6YPe4xnK8"},
     {"k": "C", "name": "這是「給」而不是「取」的時候", "en": "", "rev": false, "head": "大量行動", "text": "這條副業是你一直想做、也真心喜歡的。如果跟身心靈有關，會特別適合你，你的直覺很準。", "tip": "害怕的事盡量不要一直想，用大量的行動來消除恐懼。", "video": "https://youtube.com/shorts/SQkYLONr-6k"}], "cover": "img/covers/fuye.jpg"},
  {"id": "bannian", "title": "未來半年內會有什麼收穫？", "cat": ["工作", "財運"], "date": "2026.11.19", "post": "https://www.instagram.com/p/Df6igsKIBhQ/", 
   "cards": [
     {"k": "A", "name": "彎月上的貓", "en": "If a Cat Curls Round the Moon", "rev": false, "head": "放下壓力，好好休息", "text": "你近期精神壓力太大，幾乎有點負荷不過來，也可能常常熬夜。未來半年，你會開始重視身心健康，工作也會慢慢平衡，壓力會一點一點降低。", "tip": "從早一點休息開始。", "video": "https://youtube.com/shorts/kibtgwEHg_Q"},
     {"k": "B", "name": "編織太陽", "en": "When the Weavers Built the Sun", "rev": false, "head": "別再當濫好人", "text": "你很熱心，但付出常常被當成應該的。這半年的收穫，就在於你開始學會判斷，誰才是真心對你的人。", "tip": "多聽自己的心聲，不要無條件付出在不對的人事物上。", "video": "https://youtube.com/shorts/A7rdoFewj18"},
     {"k": "C", "name": "編織夢想", "en": "Let Your Dreams Be Woven True", "rev": false, "head": "動起來，收穫滿滿", "text": "這半年你的行動力會很好，慢慢有成就感，收穫和成長都很豐富。唯一要注意的是中途想偷懶。", "tip": "行動就是關鍵，動得夠快，收穫就會跟著來。", "video": "https://youtube.com/shorts/8Ekv2p7t_6M"}], "cover": "img/covers/bannian.jpg"},
  {"id": "neixin", "title": "他內心深處想對你說的話", "cat": ["感情", "復合"], "date": "2026.11.18", "post": "https://www.instagram.com/p/Df4eraJjxzj/", 
   "cards": [
     {"k": "A", "name": "永生的玫瑰", "en": "", "rev": false, "head": "他不會說，但他在猶豫", "text": "他知道自己陪你的時間比較少，只是沒有親口告訴你。他還在考慮和猶豫，要再等一陣子才會有答案。他的壓力和焦慮都悶在心裡，不太會表達。", "tip": "慢慢引導他把心裡話說出來，你們的關係可以再往前一步。", "video": "https://youtube.com/shorts/vmGrW5RfdgA"},
     {"k": "B", "name": "星辰之母", "en": "", "rev": false, "head": "停滯只是暫時的", "text": "你們現在有點僵住，讓你心裡有很多疑問和猜忌。這些應該都是暫時的，他還沒有做任何決定。只是他比較顧著自己，沒有時刻把你放在第一位。", "tip": "先別急著猜，也別急著下結論。", "video": "https://youtube.com/shorts/MqRscSHUZjA"},
     {"k": "C", "name": "與生命共舞", "en": "", "rev": false, "head": "他會做，但需要時間", "text": "他讓你越來越沒有安全感。他想說的是，他會做到，但需要一段時間，所以你現在還看不到，才會這麼不安。", "tip": "放慢腳步，保持冷靜和耐心，結果會慢慢出現。", "video": "https://youtube.com/shorts/YNGeDIxPVzQ"}], "cover": "img/covers/neixin.jpg"},
  {"id": "xinshi", "title": "你心裡想的事近期會達成嗎？", "cat": ["工作"], "date": "2026.11.18", "post": "https://www.instagram.com/p/Df3cJygoAaS/", 
   "cards": [
     {"k": "A", "name": "寶劍八", "en": "", "rev": false, "head": "終點就在眼前", "text": "你心裡想的這件事，你一直都很在乎，也很用心對待。它就快要達成了，你會慢慢有安全感和滿滿的期待，事業上也有賺到財富的機會。", "tip": "重要的是行動和意志力，再走一段就到了。", "video": "https://youtube.com/shorts/WxTUQDc1uu8"},
     {"k": "B", "name": "錢幣三", "en": "", "rev": false, "head": "勇敢踏出第一步", "text": "你現在比較糾結，可能還在規劃、沒有開始行動。只要勇於嘗試，半年內就可以看見成果，時間會比較長，但一定會等到那一天。", "tip": "先做好長期規劃，再一步一步執行。", "video": "https://youtube.com/shorts/6O17ugKDf_c"},
     {"k": "C", "name": "權杖騎士", "en": "", "rev": false, "head": "現在就去改變", "text": "這件事讓你有點困擾，可能是過去受過傷，讓你不敢碰。但你最近很堅強，已經在試著改變。短時間內會有很多因素卡住，難度比較高。", "tip": "現在就開始行動，堅持不放棄，就有機會成功。", "video": "https://youtube.com/shorts/W70pJCGqFzQ"}], "cover": "img/covers/xinshi.jpg"},
  {"id": "taohua", "title": "下半年桃花出現了嗎？", "cat": ["感情", "桃花"], "date": "2026.11.17", "post": "https://www.instagram.com/p/Df1Qqj1IHVX/", 
   "cards": [
     {"k": "A", "name": "光的紀元", "en": "", "rev": false, "head": "先觀察，再心動", "text": "你可能還沒有那麼快進入感情階段。新的對象出現時，你會先觀察細節，看個性、理想和價值觀合不合，還沒確立之前不會有動靜。", "tip": "慎選對象，是你的重要課題。", "video": "https://youtube.com/shorts/jaY-NMocHFw"},
     {"k": "B", "name": "分享你的聲音", "en": "", "rev": false, "head": "桃花隱隱約約", "text": "你的桃花會隱隱約約地出現，可能是不經意認識，或是在一個沒想過的環境遇到。對方年紀比你大的機會不小，個性偏成熟，有時候會讓你摸不著真正的想法。", "tip": "多了解對方喜歡的興趣和事物，感情才會有更好的發展。", "video": "https://youtube.com/shorts/x0rKGGn2BmI"},
     {"k": "C", "name": "回應召喚", "en": "", "rev": false, "head": "下半年迎接新對象", "text": "單身很久的你，可能突然迎接新對象。這段關係處於上升階段，開始有曖昧或頻繁約會的可能。", "tip": "多留意朋友的介紹，或是同班、辦公室這類相同環境裡的人。", "video": "https://youtube.com/shorts/zQCJC5D2bsQ"}], "cover": "img/covers/taohua.jpg"},
  {"id": "lianxi", "title": "他什麼時候會聯繫你？", "cat": ["感情", "復合"], "date": "2026.11.17", "post": "https://www.instagram.com/p/Dfz5g_qkqJG/", 
   "cards": [
     {"k": "A", "name": "寶劍八", "en": "", "rev": false, "head": "他其實是有空的", "text": "他好像在裝忙，其實沒有那麼忙，只是面對你的時候都說沒時間。你們心裡都有一點害怕和擔心，所以沒有人想先主動。", "tip": "再給一點時間，等他不再害怕的那天，你會收到他的消息。", "video": "https://youtube.com/shorts/OwnXotJAIbI"},
     {"k": "B", "name": "權杖九", "en": "", "rev": false, "head": "冷戰很快會結束", "text": "你們之前可能有激烈的爭執，現在處在冷戰。他並不討厭你，只是有點自以為是，不會主動認錯。你們還有一定的緣分，冷戰很快會結束。", "tip": "和好之後爭吵可能還是不少，記得一起調整溝通的方式。", "video": "https://youtube.com/shorts/JMa6_oIy-c8"},
     {"k": "C", "name": "寶劍國王", "en": "", "rev": false, "head": "或許到此為止就好", "text": "你們的緣分有點走到盡頭，機會比較小。就算還會聯繫，感情也淡了許多，他可能不想再見面，斷聯的時間也會比較長。", "tip": "不是每段緣分都要硬留，放下才是比較適合你的方向。", "video": "https://youtube.com/shorts/mW9kUta9sX8"}], "cover": "img/covers/lianxi.jpg"},
  {
    id: 'letgo', cat: ['感情', '復合'],
    title: '你放不下的，是人還是回憶？',
    date: '2026.11.03',
    cards: [
      { k: 'A', name: '聖杯六', en: 'Six of Cups', head: '放不下回憶',
        text: '這代表你放不下的多半是回憶，是那段被疼愛、被在乎的感覺，而不一定是現在的他。',
        tip: '拿出紙筆寫下三個你最懷念的瞬間，再問自己，這些感覺是只有他能給，還是你也能給自己？看清楚，才知道要不要回頭。' },
      { k: 'B', name: '戀人', en: 'The Lovers', head: '放不下人',
        text: '這代表你放不下的是人，是那個人本身與你們之間真實的連結。你心裡其實很清楚自己在乎什麼。',
        tip: '複合前先誠實寫下兩件事，你們當初為什麼分開，以及這次有什麼會不一樣。如果答案是具體的，再考慮主動聯絡。' },
      { k: 'C', name: '寶劍五', en: 'Five of Swords', rev: true, head: '放不下不甘',
        text: '這代表你放不下的是不甘心，那場沒有輸贏的結局，讓你一直想要一個交代。',
        tip: '先別急著找他討答案，試著寫一封不寄出的信，把想說的話全部說完。當不甘心被放下，你才看得出自己是真的想他，還是想要一個公道。' }
    ]
  },
  {
    id: 'silent', cat: ['感情', '復合'],
    title: '他斷聯，是在等你還是躲你？',
    date: '2026.10.15',
    cards: [
      { k: 'A', name: '聖杯四', en: 'Four of Cups', head: '在整理自己',
        text: '這代表你的他不是不在乎，而是正處在疲憊、封閉的狀態，需要一個人消化這段關係，暫時無力回應任何人。',
        tip: '先不要追問，也別用試探逼他表態。把注意力放回自己的生活，讓彼此都有空間。等他準備好，自然會有動靜。' },
      { k: 'B', name: '寶劍二', en: 'Two of Swords', head: '在躲你',
        text: '這代表他目前在逃避面對：心裡很矛盾，卻用沉默封住感受，不想做決定。這不一定是不愛，但他現在確實在躲。',
        tip: '不要連環訊息逼他表態，那只會讓他躲得更深。把話一次說清楚、簡短溫和，之後專心過好自己的日子。' },
      { k: 'C', name: '星星', en: 'The Star', head: '在等你',
        text: '這代表他心裡還留著一點希望與牽掛，只是在等一個安全、不受傷的時機。他可能怕再次靠近會重蹈覆轍。',
        tip: '先把自己照顧好，等情緒穩定後，再用輕鬆、不帶壓力的方式打個招呼，例如分享一件小事，不談復合。' }
    ]
  }
];
