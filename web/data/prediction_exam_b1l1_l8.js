// Prediction Exam Dataset for Shidai Huayu (時代華語) Book 1 Lessons 1 to 8
// Strictly uses vocabulary and grammar structures taught in Bab 1 - Bab 8
// Includes full Pinyin & Indonesian meanings for prompts, passages, dialogues, and options
window.PREDICTION_EXAM_DATA = {
  "metadata": {
    "title": "Ujian Prediksi Hari Kamis — 時代華語 Buku 1 (Bab 1–8)",
    "subtitle": "15 Soal Mendengarkan (聽力) + 15 Soal Membaca (閱讀) · Aksara Tradisional",
    "listeningTotal": 15,
    "readingTotal": 15,
    "recommendedMinutes": 40,
    "lessonsMeta": [
      { "num": 1, "id": "b1l1", "title": "新同學", "topic": "Perkenalan, Marga & Kebangsaan" },
      { "num": 2, "id": "b1l2", "title": "你幾點去學校？", "topic": "Waktu, Tanggal & Rutinitas" },
      { "num": 3, "id": "b1l3", "title": "買生日禮物", "topic": "Belanja, Kata Bantu & Warna" },
      { "num": 4, "id": "b1l4", "title": "你要咖啡還是茶？", "topic": "Makanan, Pilihan 還是 & Angka" },
      { "num": 5, "id": "b1l5", "title": "我的錢包在哪裡？", "topic": "Lokasi, Posisi & Perabot Rumah" },
      { "num": 6, "id": "b1l6", "title": "週末去打網球吧！", "topic": "Hobi, Olahraga & Komplemen 得" },
      { "num": 7, "id": "b1l7", "title": "怎麼到飯店去？", "topic": "Transportasi, Rute & 又...又..." },
      { "num": 8, "id": "b1l8", "title": "這條裙子真好看", "topic": "Pakaian, 因為...所以... & 好/難+V" }
    ]
  },
  "listeningQuestions": [
    {
      "id": "pl1",
      "lessonRefs": [1],
      "lessonLabel": "Bab 1 · 新同學",
      "section": "第一部分：問答理解 (Tanya Jawab Singkat)",
      "audioText": "請問您貴姓？",
      "dialogue": [
        { "speaker": "問", "text": "請問您貴姓？", "pinyin": "Qǐngwèn nín guìxìng?" }
      ],
      "meaning": "Permisi, apa marga Anda?",
      "prompt": "請聽問題，選出最合適的回答：",
      "promptPinyin": "Qǐng tīng wèntí, xuǎn chū zuì héshì de huídá:",
      "promptMeaning": "Dengarkan pertanyaan, lalu pilih jawaban yang paling tepat:",
      "options": [
        "(A) 我姓王，叫王宜文。",
        "(B) 她是我們的新同學。",
        "(C) 不客氣，謝謝你。"
      ],
      "optionsMeta": [
        { "pinyin": "Wǒ xìng Wáng, jiào Wáng Yíwén.", "meaning": "Marga saya Wang, nama saya Wang Yiwen." },
        { "pinyin": "Tā shì wǒmen de xīn tóngxué.", "meaning": "Dia adalah teman sekelas baru kami." },
        { "pinyin": "Bú kèqì, xièxie nǐ.", "meaning": "Sama-sama, terima kasih." }
      ],
      "answer": 0,
      "explanation": "Pertanyaan '請問您貴姓？' menanyakan marga secara sopan. Jawaban yang tepat adalah menyebutkan marga dengan '姓' lalu nama lengkap dengan '叫': '我姓王，叫王宜文。'"
    },
    {
      "id": "pl2",
      "lessonRefs": [2],
      "lessonLabel": "Bab 2 · 你幾點去學校？",
      "section": "第一部分：問答理解 (Tanya Jawab Singkat)",
      "audioText": "你今天下午有中文課嗎？",
      "dialogue": [
        { "speaker": "問", "text": "你今天下午有中文課嗎？", "pinyin": "Nǐ jīntiān xiàwǔ yǒu Zhōngwén kè ma?" }
      ],
      "meaning": "Apakah kamu sore ini ada kelas bahasa Mandarin?",
      "prompt": "請聽問題，選出最合適的回答：",
      "promptPinyin": "Qǐng tīng wèntí, xuǎn chū zuì héshì de huídá:",
      "promptMeaning": "Dengarkan pertanyaan, lalu pilih jawaban yang paling tepat:",
      "options": [
        "(A) 我每天早上七點起床。",
        "(B) 沒有，我今天下午沒有課。",
        "(C) 今天是五月十七號星期四。"
      ],
      "optionsMeta": [
        { "pinyin": "Wǒ měi tiān zǎoshàng qī diǎn qǐchuáng.", "meaning": "Setiap pagi saya bangun tidur pukul 07:00." },
        { "pinyin": "Méiyǒu, wǒ jīntiān xiàwǔ méiyǒu kè.", "meaning": "Tidak ada, sore ini saya tidak ada kelas." },
        { "pinyin": "Jīntiān shì wǔ yuè shíqī hào xīngqísì.", "meaning": "Hari ini tanggal 17 Mei hari Kamis." }
      ],
      "answer": 1,
      "explanation": "Pertanyaan dengan kata kerja kepemilikan/jadwal '有...嗎？' wajib dinegasikan menggunakan '沒有' (bukan '不有'). Opsi (B) menjawab langsung jadwal sore ini."
    },
    {
      "id": "pl3",
      "lessonRefs": [4, 5],
      "lessonLabel": "Bab 4 · 你要咖啡還是茶？",
      "section": "第一部分：問答理解 (Tanya Jawab Singkat)",
      "audioText": "今天天氣好熱，你想喝紅茶還是綠茶？",
      "dialogue": [
        { "speaker": "問", "text": "今天天氣好熱，你想喝紅茶還是綠茶？", "pinyin": "Jīntiān tiānqì hǎo rè, nǐ xiǎng hē hóngchá háishì lǜchá?" }
      ],
      "meaning": "Hari ini cuacanya sangat panas, kamu ingin minum teh merah atau teh hijau?",
      "prompt": "請聽問題，選出最合適的回答：",
      "promptPinyin": "Qǐng tīng wèntí, xuǎn chū zuì héshì de huídá:",
      "promptMeaning": "Dengarkan pertanyaan, lalu pilih jawaban yang paling tepat:",
      "options": [
        "(A) 我現在很餓，想吃牛肉麵。",
        "(B) 是啊，那家餐廳賣很多飲料。",
        "(C) 請給我一杯綠茶吧，謝謝！"
      ],
      "optionsMeta": [
        { "pinyin": "Wǒ xiànzài hěn è, xiǎng chī niúròumiàn.", "meaning": "Sekarang saya sangat lapar, ingin makan mi daging sapi." },
        { "pinyin": "Shì ā, nà jiā cāntīng mài hěn duō yǐnliào.", "meaning": "Benar, restoran itu menjual banyak minuman." },
        { "pinyin": "Qǐng gěi wǒ yì bēi lǜchá ba, xièxie!", "meaning": "Tolong beri saya segelas teh hijau, terima kasih!" }
      ],
      "answer": 2,
      "explanation": "Pola 'A 還是 B？' meminta lawan bicara memilih salah satu dari dua opsi (紅茶 atau 綠茶). Opsi (C) memilih '綠茶' secara tepat."
    },
    {
      "id": "pl4",
      "lessonRefs": [6],
      "lessonLabel": "Bab 6 · 週末去打網球吧！",
      "section": "第一部分：問答理解 (Tanya Jawab Singkat)",
      "audioText": "你哥哥網球打得怎麼樣？",
      "dialogue": [
        { "speaker": "問", "text": "你哥哥網球打得怎麼樣？", "pinyin": "Nǐ gēge wǎngqiú dǎ de zěnmeyàng?" }
      ],
      "meaning": "Bagaimana permainan tenis kakak laki-lakimu?",
      "prompt": "請聽問題，選出最合適的回答：",
      "promptPinyin": "Qǐng tīng wèntí, xuǎn chū zuì héshì de huídá:",
      "promptMeaning": "Dengarkan pertanyaan, lalu pilih jawaban yang paling tepat:",
      "options": [
        "(A) 他網球打得很好。",
        "(B) 他週末常去學校打籃球。",
        "(C) 他想買一個新的網球。"
      ],
      "optionsMeta": [
        { "pinyin": "Tā wǎngqiú dǎ de hěn hǎo.", "meaning": "Dia bermain tenis dengan sangat bagus." },
        { "pinyin": "Tā zhōumò cháng qù xuéxiào dǎ lánqiú.", "meaning": "Akhir pekan dia sering pergi ke sekolah bermain basket." },
        { "pinyin": "Tā xiǎng mǎi yí ge xīn de wǎngqiú.", "meaning": "Dia ingin membeli sebuah bola tenis baru." }
      ],
      "answer": 0,
      "explanation": "Pertanyaan '網球打得怎麼樣？' menanyakan kualitas/kemampuan tindakan menggunakan komplemen '得'. Jawaban harus menggunakan pola 'V + 得 + Vs': '他網球打得很好。'"
    },
    {
      "id": "pl5",
      "lessonRefs": [8, 4],
      "lessonLabel": "Bab 8 · 這條裙子真好看",
      "section": "第一部分：問答理解 (Tanya Jawab Singkat)",
      "audioText": "為什麼你不買那條褲子？",
      "dialogue": [
        { "speaker": "問", "text": "為什麼你不買那條褲子？", "pinyin": "Wèishénme nǐ bù mǎi nà tiáo kùzi?" }
      ],
      "meaning": "Mengapa kamu tidak membeli celana itu?",
      "prompt": "請聽問題，選出最合適的回答：",
      "promptPinyin": "Qǐng tīng wèntí, xuǎn chū zuì héshì de huídá:",
      "promptMeaning": "Dengarkan pertanyaan, lalu pilih jawaban yang paling tepat:",
      "options": [
        "(A) 那個牌子的衣服很有名。",
        "(B) 因為那條褲子太貴了。",
        "(C) 我喜歡穿白色的裙子。"
      ],
      "optionsMeta": [
        { "pinyin": "Nàge páizi de yīfu hěn yǒumíng.", "meaning": "Pakaian merek itu sangat terkenal." },
        { "pinyin": "Yīnwèi nà tiáo kùzi tài guì le.", "meaning": "Karena celana itu terlalu mahal." },
        { "pinyin": "Wǒ xǐhuān chuān báisè de qúnzi.", "meaning": "Saya suka memakai rok warna putih." }
      ],
      "answer": 1,
      "explanation": "Pertanyaan '為什麼' (mengapa) dijawab dengan kata penghubung alasan '因為...' (karena celana itu terlalu mahal)."
    },
    {
      "id": "pl6",
      "lessonRefs": [2],
      "lessonLabel": "Bab 2 · 你幾點去學校？",
      "section": "第二部分：短對話理解 (Dialog Singkat)",
      "audioText": "男：友美，妳每天早上幾點去學校？ 女：我早上六點半起床，七點吃早飯，八點十分去學校。 請問：友美幾點去學校？",
      "dialogue": [
        { "speaker": "男", "text": "友美，妳每天早上幾點去學校？", "pinyin": "Yǒuměi, nǐ měi tiān zǎoshàng jǐ diǎn qù xuéxiào?" },
        { "speaker": "女", "text": "我早上六點半起床，七點吃早飯，八點十分去學校。", "pinyin": "Wǒ zǎoshàng liù diǎn bàn qǐchuáng, qī diǎn chī zǎofàn, bā diǎn shí fēn qù xuéxiào." },
        { "speaker": "問", "text": "請問：友美幾點去學校？", "pinyin": "Qǐngwèn: Yǒuměi jǐ diǎn qù xuéxiào?" }
      ],
      "meaning": "Pria: Tomomi, setiap pagi jam berapa kamu pergi ke sekolah? Wanita: Saya bangun jam 06:30, sarapan jam 07:00, jam 08:10 pergi ke sekolah.",
      "prompt": "請問：友美幾點去學校？",
      "promptPinyin": "Qǐngwèn: Yǒuměi jǐ diǎn qù xuéxiào?",
      "promptMeaning": "Jam berapa Tomomi pergi ke sekolah?",
      "options": [
        "(A) 六點三十分",
        "(B) 七點鐘",
        "(C) 八點十分"
      ],
      "optionsMeta": [
        { "pinyin": "liù diǎn sānshí fēn", "meaning": "Pukul 06:30" },
        { "pinyin": "qī diǎnzhōng", "meaning": "Pukul 07:00 tepat" },
        { "pinyin": "bā diǎn shí fēn", "meaning": "Pukul 08:10" }
      ],
      "answer": 2,
      "explanation": "Perhatikan jebakan tiga waktu: 06:30 bangun tidur (起床), 07:00 sarapan (吃早飯), dan 08:10 pergi ke sekolah (八點十分去學校)."
    },
    {
      "id": "pl7",
      "lessonRefs": [3, 4],
      "lessonLabel": "Bab 3 & 4 · 買生日禮物 / 價錢",
      "section": "第二部分：短對話理解 (Dialog Singkat)",
      "audioText": "女：請問，一本中文書和一枝鉛筆多少錢？ 男：中文書一本兩百塊，鉛筆一枝三十塊。 女：好，我要買一本中文書和兩枝鉛筆。 請問：這位小姐一共要給多少錢？",
      "dialogue": [
        { "speaker": "女", "text": "請問，一本中文書和一枝鉛筆多少錢？", "pinyin": "Qǐngwèn, yì běn Zhōngwén shū hé yì zhī qiānbǐ duōshǎo qián?" },
        { "speaker": "男", "text": "中文書一本兩百塊，鉛筆一枝三十塊。", "pinyin": "Zhōngwén shū yì běn liǎng bǎi kuài, qiānbǐ yì zhī sānshí kuài." },
        { "speaker": "女", "text": "好，我要買一本中文書和兩枝鉛筆。", "pinyin": "Hǎo, wǒ yào mǎi yì běn Zhōngwén shū hé liǎng zhī qiānbǐ." },
        { "speaker": "問", "text": "請問：這位小姐一共要給多少錢？", "pinyin": "Qǐngwèn: Zhè wèi xiǎojiě yígòng yào gěi duōshǎo qián?" }
      ],
      "meaning": "Buku Mandarin 200塊 per jilid, pensil 30塊 per batang. Wanita membeli 1 buku Mandarin dan 2 batang pensil.",
      "prompt": "請問：這位小姐一共要給多少錢？",
      "promptPinyin": "Qǐngwèn: Zhè wèi xiǎojiě yígòng yào gěi duōshǎo qián?",
      "promptMeaning": "Berapa total uang yang harus dibayar nona ini?",
      "options": [
        "(A) 兩百三十塊",
        "(B) 兩百六十塊",
        "(C) 四百三十塊"
      ],
      "optionsMeta": [
        { "pinyin": "liǎng bǎi sānshí kuài", "meaning": "230 yuan/kuai" },
        { "pinyin": "liǎng bǎi liùshí kuài", "meaning": "260 yuan/kuai" },
        { "pinyin": "sì bǎi sānshí kuài", "meaning": "430 yuan/kuai" }
      ],
      "answer": 1,
      "explanation": "1 buku Mandarin (200塊) + 2 batang pensil (2 × 30塊 = 60塊) = 一共 260塊 (兩百六十塊)."
    },
    {
      "id": "pl8",
      "lessonRefs": [5],
      "lessonLabel": "Bab 5 · 我的錢包在哪裡？",
      "section": "第二部分：短對話理解 (Dialog Singkat)",
      "audioText": "男：媽媽，妳知道我的錢包在哪裡嗎？桌子上面沒有。 女：不在你的房間裡嗎？啊，你看，在客廳沙發的下面！ 請問：他的錢包在哪裡？",
      "dialogue": [
        { "speaker": "男", "text": "媽媽，妳知道我的錢包在哪裡嗎？桌子上面沒有。", "pinyin": "Māma, nǐ zhīdào wǒ de qiánbāo zài nǎlǐ ma? Zhuōzi shàngmiàn méiyǒu." },
        { "speaker": "女", "text": "不在你的房間裡嗎？啊，你看，在客廳沙發的下面！", "pinyin": "Bú zài nǐ de fángjiān lǐ ma? Ā, nǐ kàn, zài kètīng shāfā de xiàmiàn!" },
        { "speaker": "問", "text": "請問：他的錢包在哪裡？", "pinyin": "Qǐngwèn: Tā de qiánbāo zài nǎlǐ?" }
      ],
      "meaning": "Dompet tidak ada di atas meja kamar, lalu ibu melihatnya berada di bawah sofa ruang tamu.",
      "prompt": "請問：他的錢包在哪裡？",
      "promptPinyin": "Qǐngwèn: Tā de qiánbāo zài nǎlǐ?",
      "promptMeaning": "Di mana dompetnya berada?",
      "options": [
        "(A) 桌子上面",
        "(B) 房間裡面",
        "(C) 沙發下面"
      ],
      "optionsMeta": [
        { "pinyin": "zhuōzi shàngmiàn", "meaning": "Di atas meja" },
        { "pinyin": "fángjiān lǐmiàn", "meaning": "Di dalam kamar" },
        { "pinyin": "shāfā xiàmiàn", "meaning": "Di bawah sofa" }
      ],
      "answer": 2,
      "explanation": "Ibu menemukan dompetnya dengan berkata: '啊，你看，在客廳沙發的下面！' (di bawah sofa ruang tamu)."
    },
    {
      "id": "pl9",
      "lessonRefs": [6],
      "lessonLabel": "Bab 6 · 週末去打網球吧！",
      "section": "第二部分：短對話理解 (Dialog Singkat)",
      "audioText": "男：今天天氣真好，我們下午一起去游泳，好不好？ 女：對不起，我不會游泳。我們去學校打羽毛球吧！ 男：好啊，沒問題！ 請問：他們今天下午要做什麼？",
      "dialogue": [
        { "speaker": "男", "text": "今天天氣真好，我們下午一起去游泳，好不好？", "pinyin": "Jīntiān tiānqì zhēn hǎo, wǒmen xiàwǔ yìqǐ qù yóuyǒng, hǎo bù hǎo?" },
        { "speaker": "女", "text": "對不起，我不會游泳。我們去學校打羽毛球吧！", "pinyin": "Duìbuqǐ, wǒ bú huì yóuyǒng. Wǒmen qù xuéxiào dǎ yǔmáoqiú ba!" },
        { "speaker": "男", "text": "好啊，沒問題！", "pinyin": "Hǎo ā, méi wèntí!" },
        { "speaker": "問", "text": "請問：他們今天下午要做什麼？", "pinyin": "Qǐngwèn: Tāmen jīntiān xiàwǔ yào zuò shénme?" }
      ],
      "meaning": "Pria mengajak berenang, tetapi wanita tidak bisa berenang dan mengusulkan bermain bulu tangkis di sekolah; pria menyetujuinya.",
      "prompt": "請問：他們今天下午要做什麼？",
      "promptPinyin": "Qǐngwèn: Tāmen jīntiān xiàwǔ yào zuò shénme?",
      "promptMeaning": "Apa yang akan mereka lakukan sore ini?",
      "options": [
        "(A) 一起去游泳",
        "(B) 去學校打羽毛球",
        "(C) 在家看電視休息"
      ],
      "optionsMeta": [
        { "pinyin": "yìqǐ qù yóuyǒng", "meaning": "Pergi berenang bersama" },
        { "pinyin": "qù xuéxiào dǎ yǔmáoqiú", "meaning": "Pergi ke sekolah bermain bulu tangkis" },
        { "pinyin": "zài jiā kàn diànshì xiūxí", "meaning": "Menonton TV dan beristirahat di rumah" }
      ],
      "answer": 1,
      "explanation": "Ajakan awal '去游泳' ditolak karena '我不會游泳', lalu mereka sepakat '去學校打羽毛球'."
    },
    {
      "id": "pl10",
      "lessonRefs": [7],
      "lessonLabel": "Bab 7 · 怎麼到飯店去？",
      "section": "第二部分：短對話理解 (Dialog Singkat)",
      "audioText": "女：中明，明天早上我們坐公車去機場嗎？ 男：坐公車太慢了，坐計程車有點兒貴。我們坐捷運去吧，又快又方便！ 女：好，我們坐捷運去！ 請問：他們明天要怎麼去機場？",
      "dialogue": [
        { "speaker": "女", "text": "中明，明天早上我們坐公車去機場嗎？", "pinyin": "Zhōngmíng, míngtiān zǎoshàng wǒmen zuò gōngchē qù jīchǎng ma?" },
        { "speaker": "男", "text": "坐公車太慢了，坐計程車有點兒貴。我們坐捷運去吧，又快又方便！", "pinyin": "Zuò gōngchē tài màn le, zuò jìchéngchē yǒudiǎnr guì. Wǒmen zuò jiéyùn qù ba, yòu kuài yòu fāngbiàn!" },
        { "speaker": "女", "text": "好，我們坐捷運去！", "pinyin": "Hǎo, wǒmen zuò jiéyùn qù!" },
        { "speaker": "問", "text": "請問：他們明天要怎麼去機場？", "pinyin": "Qǐngwèn: Tāmen míngtiān yào zěnme qù jīchǎng?" }
      ],
      "meaning": "Bus terlalu lambat, taksi agak mahal, akhirnya mereka memilih naik MRT ke bandara karena cepat dan praktis.",
      "prompt": "請問：他們明天要怎麼去機場？",
      "promptPinyin": "Qǐngwèn: Tāmen míngtiān yào zěnme qù jīchǎng?",
      "promptMeaning": "Bagaimana cara mereka pergi ke bandara besok?",
      "options": [
        "(A) 坐公車去",
        "(B) 坐計程車去",
        "(C) 坐捷運去"
      ],
      "optionsMeta": [
        { "pinyin": "zuò gōngchē qù", "meaning": "Naik bus" },
        { "pinyin": "zuò jìchéngchē qù", "meaning": "Naik taksi" },
        { "pinyin": "zuò jiéyùn qù", "meaning": "Naik MRT" }
      ],
      "answer": 2,
      "explanation": "Tiga transportasi disebutkan, tetapi keputusan akhirnya adalah '我們坐捷運去吧，又快又方便！'."
    },
    {
      "id": "pl11",
      "lessonRefs": [8, 3],
      "lessonLabel": "Bab 8 · 這條裙子真好看",
      "section": "第二部分：短對話理解 (Dialog Singkat)",
      "audioText": "男：這條藍色的裙子真好看，妳買這條吧！ 女：我最近愛吃甜點，胖了三公斤。這條裙子太小了，我想買大的。 請問：這位小姐為什麼不買這條裙子？",
      "dialogue": [
        { "speaker": "男", "text": "這條藍色的裙子真好看，妳買這條吧！", "pinyin": "Zhè tiáo lánsè de qúnzi zhēn hǎokàn, nǐ mǎi zhè tiáo ba!" },
        { "speaker": "女", "text": "我最近愛吃甜點，胖了三公斤。這條裙子太小了，我想買大的。", "pinyin": "Wǒ zuìjìn ài chī tiándiǎn, pàng le sān gōngjīn. Zhè tiáo qúnzi tài xiǎo le, wǒ xiǎng mǎi dà de." },
        { "speaker": "問", "text": "請問：這位小姐為什麼不買這條裙子？", "pinyin": "Qǐngwèn: Zhè wèi xiǎojiě wèishénme bù mǎi zhè tiáo qúnzi?" }
      ],
      "meaning": "Akhir-akhir ini dia suka makan makanan manis sehingga naik 3 kg, jadi rok itu terlalu kecil dan dia ingin membeli ukuran besar.",
      "prompt": "請問：這位小姐為什麼不買這條裙子？",
      "promptPinyin": "Qǐngwèn: Zhè wèi xiǎojiě wèishénme bù mǎi zhè tiáo qúnzi?",
      "promptMeaning": "Mengapa nona ini tidak membeli rok tersebut?",
      "options": [
        "(A) 因為裙子太貴了",
        "(B) 因為她不喜歡藍色",
        "(C) 因為這條裙子太小了"
      ],
      "optionsMeta": [
        { "pinyin": "yīnwèi qúnzi tài guì le", "meaning": "Karena roknya terlalu mahal" },
        { "pinyin": "yīnwèi tā bù xǐhuān lánsè", "meaning": "Karena dia tidak suka warna biru" },
        { "pinyin": "yīnwèi zhè tiáo qúnzi tài xiǎo le", "meaning": "Karena rok ini terlalu kecil" }
      ],
      "answer": 2,
      "explanation": "Wanita tersebut menjelaskan: '胖了三公斤。這條裙子太小了，我想買大的。' (rok ini terlalu kecil)."
    },
    {
      "id": "pl12",
      "lessonRefs": [5, 7, 8],
      "lessonLabel": "Bab 5 & 7 · 位置與問路",
      "section": "第三部分：長對話與短文聽解 (Dialog Panjang & Monolog)",
      "audioText": "女：請問，這附近有郵局嗎？我要去寄信。 男：有。郵局在百貨公司的後面，超級市場的旁邊。 女：從這裡走路去遠不遠？ 男：不遠，很近，妳可以走路去。 請問：郵局在哪裡？",
      "dialogue": [
        { "speaker": "女", "text": "請問，這附近有郵局嗎？我要去寄信。", "pinyin": "Qǐngwèn, zhè fùjìn yǒu yóujú ma? Wǒ yào qù jì xìn." },
        { "speaker": "男", "text": "有。郵局在百貨公司的後面，超級市場的旁邊。", "pinyin": "Yǒu. Yóujú zài bǎihuò gōngsī de hòumiàn, chāojí shìchǎng de pángbiān." },
        { "speaker": "女", "text": "從這裡走路去遠不遠？", "pinyin": "Cóng zhèlǐ zǒulù qù yuǎn bù yuǎn?" },
        { "speaker": "男", "text": "不遠，很近，妳可以走路去。", "pinyin": "Bù yuǎn, hěn jìn, nǐ kěyǐ zǒulù qù." },
        { "speaker": "問", "text": "請問：郵局在哪裡？", "pinyin": "Qǐngwèn: Yóujú zài nǎlǐ?" }
      ],
      "meaning": "Kantor pos berada di belakang department store dan di samping supermarket, dekat sehingga bisa ditempuh berjalan kaki.",
      "prompt": "請問：郵局在哪裡？",
      "promptPinyin": "Qǐngwèn: Yóujú zài nǎlǐ?",
      "promptMeaning": "Di mana letak kantor pos?",
      "options": [
        "(A) 百貨公司的後面",
        "(B) 學校的前面",
        "(C) 捷運站的裡面"
      ],
      "optionsMeta": [
        { "pinyin": "bǎihuò gōngsī de hòumiàn", "meaning": "Di belakang department store" },
        { "pinyin": "xuéxiào de qiánmiàn", "meaning": "Di depan sekolah" },
        { "pinyin": "jiéyùnzhàn de lǐmiàn", "meaning": "Di dalam stasiun MRT" }
      ],
      "answer": 0,
      "explanation": "Pria menjelaskan lokasi kantor pos: '郵局在百貨公司的後面，超級市場的旁邊。'"
    },
    {
      "id": "pl13",
      "lessonRefs": [3, 6, 8],
      "lessonLabel": "Bab 3 & 8 · 送禮物與好/難+V",
      "section": "第三部分：長對話與短文聽解 (Dialog Panjang & Monolog)",
      "audioText": "男：後天是宜文的生日，妳想送她什麼禮物？ 女：她很喜歡看電影，也很愛喝咖啡。我想送她一個好看的杯子，你呢？ 男：她常說英文很難學，我想送她兩本英文書。 請問：男的想送宜文什麼生日禮物？",
      "dialogue": [
        { "speaker": "男", "text": "後天是宜文的生日，妳想送她什麼禮物？", "pinyin": "Hòutiān shì Yíwén de shēngrì, nǐ xiǎng sòng tā shénme lǐwù?" },
        { "speaker": "女", "text": "她很喜歡看電影，也很愛喝咖啡。我想送她一個好看的杯子，你呢？", "pinyin": "Tā hěn xǐhuān kàn diànyǐng, yě hěn ài hē kāfēi. Wǒ xiǎng sòng tā yí ge hǎokàn de bēizi, nǐ ne?" },
        { "speaker": "男", "text": "她常說英文很難學，我想送她兩本英文書。", "pinyin": "Tā cháng shuō Yīngwén hěn nán xué, wǒ xiǎng sòng tā liǎng běn Yīngwén shū." },
        { "speaker": "問", "text": "請問：男的想送宜文什麼生日禮物？", "pinyin": "Qǐngwèn: Nán de xiǎng sòng Yíwén shénme shēngrì lǐwù?" }
      ],
      "meaning": "Wanita ingin memberi cangkir bagus, sedangkan pria ingin memberi dua buku bahasa Inggris.",
      "prompt": "請問：男的想送宜文什麼生日禮物？",
      "promptPinyin": "Qǐngwèn: Nán de xiǎng sòng Yíwén shénme shēngrì lǐwù?",
      "promptMeaning": "Hadiah ulang tahun apa yang ingin diberikan si pria kepada Yiwen?",
      "options": [
        "(A) 一個好看的杯子",
        "(B) 兩本英文書",
        "(C) 一杯熱咖啡"
      ],
      "optionsMeta": [
        { "pinyin": "yí ge hǎokàn de bēizi", "meaning": "Sebuah gelas/cangkir yang bagus" },
        { "pinyin": "liǎng běn Yīngwén shū", "meaning": "Dua jilid buku bahasa Inggris" },
        { "pinyin": "yì bēi rè kāfēi", "meaning": "Secangkir kopi panas" }
      ],
      "answer": 1,
      "explanation": "Perhatikan siapa yang ditanyakan ('男的' = penutur laki-laki). Penutur wanita memberi cangkir, sedangkan penutur laki-laki berkata: '我想送她兩本英文書。'"
    },
    {
      "id": "pl14",
      "lessonRefs": [4, 6, 8],
      "lessonLabel": "Bab 4 · 數字（萬、千、百、零）",
      "section": "第三部分：長對話與短文聽解 (Dialog Panjang & Monolog)",
      "audioText": "昨天我跟姐姐一起去百貨公司買東西。姐姐買了一支新手機，一萬兩千五百塊。我買了一件白衣服和一條褲子，一共一千零八十塊。我們都很高興。 請問：姐姐的新手機多少錢？",
      "dialogue": [
        { "speaker": "女", "text": "昨天我跟姐姐一起去百貨公司買東西。姐姐買了一支新手機，一萬兩千五百塊。我買了一件白衣服和一條褲子，一共一千零八十塊。我們都很高興。", "pinyin": "Zuótiān wǒ gēn jiějie yìqǐ qù bǎihuò gōngsī mǎi dōngxi. Jiějie mǎi le yì zhī xīn shǒujī, yí wàn liǎng qiān wǔ bǎi kuài. Wǒ mǎi le yí jiàn bái yīfu hé yì tiáo kùzi, yígòng yì qiān líng bāshí kuài. Wǒmen dōu hěn gāoxìng." },
        { "speaker": "問", "text": "請問：姐姐的新手機多少錢？", "pinyin": "Qǐngwèn: Jiějie de xīn shǒujī duōshǎo qián?" }
      ],
      "meaning": "Kemarin kakak perempuan membeli ponsel baru seharga 12.500塊, sedangkan saya membeli baju putih dan celana total 1.080塊.",
      "prompt": "請問：姐姐的新手機多少錢？",
      "promptPinyin": "Qǐngwèn: Jiějie de xīn shǒujī duōshǎo qián?",
      "promptMeaning": "Berapa harga ponsel baru kakak perempuan?",
      "options": [
        "(A) 一千零八十塊",
        "(B) 一萬兩千零五十塊",
        "(C) 一萬兩千五百塊"
      ],
      "optionsMeta": [
        { "pinyin": "yì qiān líng bāshí kuài", "meaning": "1.080 kuai" },
        { "pinyin": "yí wàn liǎng qiān líng wǔshí kuài", "meaning": "12.050 kuai" },
        { "pinyin": "yí wàn liǎng qiān wǔ bǎi kuài", "meaning": "12.500 kuai" }
      ],
      "answer": 2,
      "explanation": "Sistem angka Bab 4: '一萬' (10.000) + '兩千' (2.000) + '五百' (500) = 12.500塊. Sedangkan 1.080塊 adalah harga pakaian adiknya."
    },
    {
      "id": "pl15",
      "lessonRefs": [1, 2, 6, 8],
      "lessonLabel": "Bab 2 & 6 · 作息時間與運動",
      "section": "第三部分：長對話與短文聽解 (Dialog Panjang & Monolog)",
      "audioText": "大家好，我叫李中明。平常我每天早上九點上課，下午四點下課，所以沒有時間運動。可是每個週末我都跟美國朋友一起去學校踢足球。他踢足球踢得很快，也踢得很好。 請問：李中明什麼時候去踢足球？",
      "dialogue": [
        { "speaker": "男", "text": "大家好，我叫李中明。平常我每天早上九點上課，下午四點下課，所以沒有時間運動。可是每個週末我都跟美國朋友一起去學校踢足球。他踢足球踢得很快，也踢得很好。", "pinyin": "Dàjiā hǎo, wǒ jiào Lǐ Zhōngmíng. Píngcháng wǒ měi tiān zǎoshàng jiǔ diǎn shàngkè, xiàwǔ sì diǎn xiàkè, suǒyǐ méiyǒu shíjiān yùndòng. Kěshì měi ge zhōumò wǒ dōu gēn Měiguó péngyǒu yìqǐ qù xuéxiào tī zúqiú. Tā tī zúqiú tī de hěn kuài, yě tī de hěn hǎo." },
        { "speaker": "問", "text": "請問：李中明什麼時候去踢足球？", "pinyin": "Qǐngwèn: Lǐ Zhōngmíng shénme shíhòu qù tī zúqiú?" }
      ],
      "meaning": "Hari biasa Zhongming kuliah pukul 09:00–16:00 sehingga tidak sempat berolahraga, tetapi setiap akhir pekan dia bermain sepak bola di kampus bersama teman Amerikanya.",
      "prompt": "請問：李中明什麼時候去踢足球？",
      "promptPinyin": "Qǐngwèn: Lǐ Zhōngmíng shénme shíhòu qù tī zúqiú?",
      "promptMeaning": "Kapan Li Zhongming pergi bermain sepak bola?",
      "options": [
        "(A) 每天早上九點",
        "(B) 每天下午四點",
        "(C) 每個週末"
      ],
      "optionsMeta": [
        { "pinyin": "měi tiān zǎoshàng jiǔ diǎn", "meaning": "Setiap hari pukul 09:00 pagi" },
        { "pinyin": "měi tiān xiàwǔ sì diǎn", "meaning": "Setiap hari pukul 04:00 sore" },
        { "pinyin": "měi ge zhōumò", "meaning": "Setiap akhir pekan" }
      ],
      "answer": 2,
      "explanation": "Hari biasa tidak ada waktu olahraga ('平常...沒有時間運動'), dan dia bermain sepak bola setiap akhir pekan ('可是每個週末我都跟美國朋友一起去學校踢足球')."
    }
  ],
  "readingQuestions": [
    {
      "id": "pr1",
      "lessonRefs": [3, 8],
      "lessonLabel": "Bab 3 & 8 · 量詞（條 / 件）",
      "section": "第一部分：語法與詞彙填空 (Tata Bahasa & Kosakata)",
      "sentence": "百貨公司的衣服很漂亮，媽媽買了兩____裙子和一____白衣服。",
      "pinyin": "Bǎihuò gōngsī de yīfu hěn piàoliàng, māma mǎi le liǎng ____ qúnzi hé yí ____ bái yīfu.",
      "meaning": "Pakaian di department store sangat cantik, ibu membeli dua helai rok dan sehelai baju putih.",
      "prompt": "請選出正確的答案填入空格：",
      "promptPinyin": "Qǐng xuǎn chū zhèngquè de dá'àn tián rù kònggé:",
      "promptMeaning": "Pilih kata bantu bilangan yang tepat untuk mengisi bagian kosong:",
      "options": [
        "(A) 件、條",
        "(B) 條、件",
        "(C) 張、本"
      ],
      "optionsMeta": [
        { "pinyin": "jiàn, tiáo", "meaning": "helai (baju atasan), helai (rok/celana)" },
        { "pinyin": "tiáo, jiàn", "meaning": "helai (rok/celana), helai (baju atasan)" },
        { "pinyin": "zhāng, běn", "meaning": "buah (meja/kertas), jilid (buku)" }
      ],
      "answer": 1,
      "explanation": "Kata bantu bilangan untuk rok (裙子) dan celana (褲子) adalah '條' (tiáo), sedangkan untuk baju/pakaian atasan (衣服) adalah '件' (jiàn)."
    },
    {
      "id": "pr2",
      "lessonRefs": [4],
      "lessonLabel": "Bab 4 · 概數「多」的位置",
      "section": "第一部分：語法與詞彙填空 (Tata Bahasa & Kosakata)",
      "sentence": "我們學校很大，有兩千____學生。",
      "pinyin": "Wǒmen xuéxiào hěn dà, yǒu liǎng qiān ____ xuéshēng.",
      "meaning": "Sekolah kami sangat besar, ada lebih dari dua ribu orang murid.",
      "prompt": "請選出正確的答案填入空格：",
      "promptPinyin": "Qǐng xuǎn chū zhèngquè de dá'àn tián rù kònggé:",
      "promptMeaning": "Pilih susunan kata yang tepat untuk mengisi bagian kosong:",
      "options": [
        "(A) 個多",
        "(B) 多個",
        "(C) 多本"
      ],
      "optionsMeta": [
        { "pinyin": "ge duō", "meaning": "dipakai setelah angka satuan (misal: 三個多月)" },
        { "pinyin": "duō ge", "meaning": "lebih dari ... orang/buah (setelah puluhan/ratusan/ribuan)" },
        { "pinyin": "duō běn", "meaning": "lebih dari ... jilid buku" }
      ],
      "answer": 1,
      "explanation": "Aturan Bab 4: Untuk angka kelipatan puluhan/ratusan/ribuan (seperti 20, 100, 2.000), kata '多' diletakkan SEBELUM kata bantu bilangan: 'Angka + 多 + Measure Word + Noun' -> '兩千多個學生'."
    },
    {
      "id": "pr3",
      "lessonRefs": [4, 6],
      "lessonLabel": "Bab 4 & 6 · 有點兒 vs 一點兒",
      "section": "第一部分：語法與詞彙填空 (Tata Bahasa & Kosakata)",
      "sentence": "這家咖啡廳的蛋糕很好吃，可是____貴，我只想喝____紅茶。",
      "pinyin": "Zhè jiā kāfēitīng de dàngāo hěn hǎochī, kěshì ____ guì, wǒ zhǐ xiǎng hē ____ hóngchá.",
      "meaning": "Kue di kafe ini sangat enak, tetapi agak mahal, saya hanya ingin minum sedikit teh merah.",
      "prompt": "請選出正確的答案填入空格：",
      "promptPinyin": "Qǐng xuǎn chū zhèngquè de dá'àn tián rù kònggé:",
      "promptMeaning": "Pilih pasangan kata yang tepat untuk mengisi bagian kosong:",
      "options": [
        "(A) 一點兒、有點兒",
        "(B) 有點兒、一點兒",
        "(C) 太、有點兒"
      ],
      "optionsMeta": [
        { "pinyin": "yìdiǎnr, yǒudiǎnr", "meaning": "sedikit (sebelum kata benda), agak (sebelum kata sifat)" },
        { "pinyin": "yǒudiǎnr, yìdiǎnr", "meaning": "agak (+ kata sifat 貴), sedikit (+ kata benda 紅茶)" },
        { "pinyin": "tài, yǒudiǎnr", "meaning": "terlalu, agak" }
      ],
      "answer": 1,
      "explanation": "Perbedaan penting Bab 4 & Bab 6: '有點兒' adalah adverbia sebelum kata sifat/Vs ('有點兒貴' = agak mahal), sedangkan '(一)點兒' diletakkan sebelum kata benda sebagai kuantitas sedikit ('喝一點兒紅茶')."
    },
    {
      "id": "pr4",
      "lessonRefs": [6, 8],
      "lessonLabel": "Bab 6 & 8 · 狀態補語「得」",
      "section": "第一部分：語法與詞彙填空 (Tata Bahasa & Kosakata)",
      "sentence": "我妹妹很喜歡音樂，她____，大家都愛聽。",
      "pinyin": "Wǒ mèimei hěn xǐhuān yīnyuè, tā ____, dàjiā dōu ài tīng.",
      "meaning": "Adik perempuan saya sangat suka musik, dia menyanyi dengan sangat merdu, semua orang suka mendengarnya.",
      "prompt": "請選出語法正確的句子填入空格：",
      "promptPinyin": "Qǐng xuǎn chū yǔfǎ zhèngquè de jùzi tián rù kònggé:",
      "promptMeaning": "Pilih susunan tata bahasa yang benar untuk mengisi bagian kosong:",
      "options": [
        "(A) 唱歌唱得很好聽",
        "(B) 唱歌得很好聽",
        "(C) 很會唱得好聽歌"
      ],
      "optionsMeta": [
        { "pinyin": "chànggē chàng de hěn hǎotīng", "meaning": "menyanyi dengan sangat merdu (pola V+O+V+得+Vs)" },
        { "pinyin": "chànggē de hěn hǎotīng", "meaning": "salah tata bahasa (得 tidak boleh langsung setelah objek 歌)" },
        { "pinyin": "hěn huì chàng de hǎotīng gē", "meaning": "urutan kata tidak tepat" }
      ],
      "answer": 0,
      "explanation": "Pada kata kerja berobjek seperti '唱歌' (V+O), partikel komplemen '得' wajib mengikuti kata kerja langsung sehingga kata kerjanya diulang: '唱歌唱得很好聽' (tidak boleh '*唱歌得很好聽')."
    },
    {
      "id": "pr5",
      "lessonRefs": [7],
      "lessonLabel": "Bab 7 · 「又……又……」結構",
      "section": "第一部分：語法與詞彙填空 (Tata Bahasa & Kosakata)",
      "sentence": "台北的捷運____，所以我每天都坐捷運去學校上課。",
      "pinyin": "Táiběi de jiéyùn ____, suǒyǐ wǒ měi tiān dōu zuò jiéyùn qù xuéxiào shàngkè.",
      "meaning": "MRT di Taipei cepat sekaligus praktis, jadi setiap hari saya naik MRT pergi ke sekolah untuk kuliah.",
      "prompt": "請選出語法正確的答案填入空格：",
      "promptPinyin": "Qǐng xuǎn chū yǔfǎ zhèngquè de dá'àn tián rù kònggé:",
      "promptMeaning": "Pilih struktur kalimat yang tepat untuk mengisi bagian kosong:",
      "options": [
        "(A) 又快又方便",
        "(B) 又捷運又公車",
        "(C) 太快和方便了"
      ],
      "optionsMeta": [
        { "pinyin": "yòu kuài yòu fāngbiàn", "meaning": "cepat sekaligus praktis (又 + Vs + 又 + Vs)" },
        { "pinyin": "yòu jiéyùn yòu gōngchē", "meaning": "salah karena 又 tidak boleh diikuti kata benda" },
        { "pinyin": "tài kuài hé fāngbiàn le", "meaning": "salah karena kata sifat tidak digabung dengan 和 dalam 太...了" }
      ],
      "answer": 0,
      "explanation": "Pola Bab 7 '又 + Vs1 + 又 + Vs2' menggabungkan dua sifat yang setara ('又快又方便' = cepat sekaligus praktis). '又' tidak boleh diikuti kata benda seperti pada opsi (B)."
    },
    {
      "id": "pr6",
      "lessonRefs": [4, 6],
      "lessonLabel": "Bab 4 · 主題句與「都」",
      "section": "第二部分：單句與訊息理解 (Pemahaman Kalimat & Pesan)",
      "sentence": "紅茶、綠茶，我弟弟都不愛喝，他只喜歡喝牛奶和果汁。",
      "pinyin": "Hóngchá, lǜchá, wǒ dìdi dōu bú ài hē, tā zhǐ xǐhuān hē niúnǎi hé guǒzhī.",
      "meaning": "Teh merah maupun teh hijau adik laki-laki saya sama-sama tidak suka minum, dia hanya suka minum susu dan jus buah.",
      "prompt": "請問：弟弟喜歡喝什麼飲料？",
      "promptPinyin": "Qǐngwèn: Dìdi xǐhuān hē shénme yǐnliào?",
      "promptMeaning": "Minuman apa yang disukai adik laki-laki?",
      "options": [
        "(A) 紅茶和綠茶",
        "(B) 牛奶和果汁",
        "(C) 茶、牛奶和果汁都喜歡"
      ],
      "optionsMeta": [
        { "pinyin": "hóngchá hé lǜchá", "meaning": "Teh merah dan teh hijau" },
        { "pinyin": "niúnǎi hé guǒzhī", "meaning": "Susu sapi dan jus buah" },
        { "pinyin": "chá, niúnǎi hé guǒzhī dōu xǐhuān", "meaning": "Suka semuanya: teh, susu, dan jus" }
      ],
      "answer": 1,
      "explanation": "Kalimat menggunakan topik di awal ('紅茶、綠茶，我弟弟都不愛喝' = keduanya tidak disukai) lalu menegaskan dengan '只喜歡喝牛奶和果汁' (hanya suka susu dan jus)."
    },
    {
      "id": "pr7",
      "lessonRefs": [2, 7],
      "lessonLabel": "Bab 7 · 從……到……與變化「了」",
      "section": "第二部分：單句與訊息理解 (Pemahaman Kalimat & Pesan)",
      "sentence": "今天早上爸爸八點從家裡開車到機場去，八點四十五分到了機場，九點半飛機起飛了。",
      "pinyin": "Jīntiān zǎoshàng bàba bā diǎn cóng jiālǐ kāichē dào jīchǎng qù, bā diǎn sìshíwǔ fēn dào le jīchǎng, jiǔ diǎn bàn fēijī qǐfēi le.",
      "meaning": "Pagi ini pukul 08:00 ayah menyetir mobil dari rumah menuju bandara, pukul 08:45 tiba di bandara, dan pukul 09:30 pesawat lepas landas.",
      "prompt": "請問：飛機幾點起飛？",
      "promptPinyin": "Qǐngwèn: Fēijī jǐ diǎn qǐfēi?",
      "promptMeaning": "Jam berapa pesawat lepas landas?",
      "options": [
        "(A) 早上八點",
        "(B) 早上八點四十五分",
        "(C) 早上九點半"
      ],
      "optionsMeta": [
        { "pinyin": "zǎoshàng bā diǎn", "meaning": "Pukul 08:00 pagi" },
        { "pinyin": "zǎoshàng bā diǎn sìshíwǔ fēn", "meaning": "Pukul 08:45 pagi" },
        { "pinyin": "zǎoshàng jiǔ diǎn bàn", "meaning": "Pukul 09:30 pagi" }
      ],
      "answer": 2,
      "explanation": "08:00 berangkat dari rumah ('從家裡開車'), 08:45 tiba di bandara ('到了機場'), dan 09:30 pesawat lepas landas ('九點半飛機起飛了')."
    },
    {
      "id": "pr8",
      "lessonRefs": [7, 8],
      "lessonLabel": "Bab 8 · 「好 / 難 + V」用法",
      "section": "第二部分：單句與訊息理解 (Pemahaman Kalimat & Pesan)",
      "sentence": "因為那家有名的飯店在大馬路旁邊，前面也有捷運站，所以很好找。",
      "pinyin": "Yīnwèi nà jiā yǒumíng de fàndiàn zài dà mǎlù pángbiān, qiánmiàn yě yǒu jiéyùnzhàn, suǒyǐ hěn hǎozhǎo.",
      "meaning": "Karena hotel terkenal itu berada di pinggir jalan raya besar dan di depannya juga ada stasiun MRT, maka sangat mudah dicari.",
      "prompt": "根據這句話，請問那家飯店怎麼樣？",
      "promptPinyin": "Gēnjù zhè jù huà, qǐngwèn nà jiā fàndiàn zěnmeyàng?",
      "promptMeaning": "Berdasarkan kalimat ini, bagaimana kondisi hotel tersebut?",
      "options": [
        "(A) 很容易找，不難找",
        "(B) 很遠，也很難找",
        "(C) 東西太貴了，不好吃"
      ],
      "optionsMeta": [
        { "pinyin": "hěn róngyì zhǎo, bù nán zhǎo", "meaning": "Sangat mudah dicari, tidak sulit dicari" },
        { "pinyin": "hěn yuǎn, yě hěn nán zhǎo", "meaning": "Sangat jauh dan sangat sulit dicari" },
        { "pinyin": "dōngxi tài guì le, bù hǎochī", "meaning": "Makanannya terlalu mahal dan tidak enak" }
      ],
      "answer": 0,
      "explanation": "Tata bahasa Bab 8: '好 + Kata Kerja' menyatakan mudah dilakukan ('好找' = 容易找 / mudah dicari, lawan kata dari '難找')."
    },
    {
      "id": "pr9",
      "lessonRefs": [2, 4, 5, 7],
      "lessonLabel": "Bab 5 · 空間方位與日常留言",
      "section": "第二部分：單句與訊息理解 (Pemahaman Kalimat & Pesan)",
      "sentence": "【媽媽給中明的信】中明：媽媽今天晚上跟朋友去餐廳吃晚飯，七點半不回家。廚房的桌子上有牛肉麵和水果，你可以先吃。",
      "pinyin": "Zhōngmíng: Māma jīntiān wǎnshàng gēn péngyǒu qù cāntīng chī wǎnfàn, qī diǎn bàn bù huíjiā. Chúfáng de zhuōzi shàng yǒu niúròumiàn hé shuǐguǒ, nǐ kěyǐ xiān chī.",
      "meaning": "[Pesan Ibu untuk Zhongming] Zhongming: Malam ini Ibu makan malam di restoran bersama teman, jam 07:30 tidak pulang. Di atas meja dapur ada mi daging sapi dan buah, kamu boleh makan duluan.",
      "prompt": "請問：牛肉麵在哪裡？",
      "promptPinyin": "Qǐngwèn: Niúròumiàn zài nǎlǐ?",
      "promptMeaning": "Di mana mi daging sapinya berada?",
      "options": [
        "(A) 在餐廳裡面",
        "(B) 在房間的椅子上",
        "(C) 在廚房的桌子上"
      ],
      "optionsMeta": [
        { "pinyin": "zài cāntīng lǐmiàn", "meaning": "Di dalam restoran" },
        { "pinyin": "zài fángjiān de yǐzi shàng", "meaning": "Di atas kursi kamar" },
        { "pinyin": "zài chúfáng de zhuōzi shàng", "meaning": "Di atas meja dapur" }
      ],
      "answer": 2,
      "explanation": "Dalam pesan tertulis jelas: '廚房的桌子上有牛肉麵和水果' (Di atas meja dapur ada mi daging sapi dan buah)."
    },
    {
      "id": "pr10",
      "lessonRefs": [1, 2, 4, 7],
      "lessonLabel": "Bab 1–6 · 短文一（友美的生日）",
      "section": "第三部分：短文閱讀理解 — Wacana 1 (Soal 10–12)",
      "passageTitle": "友美在台灣的生活",
      "passage": "小林友美是日本人，今年十九歲。她現在在台灣學中文，她有兩個台灣朋友，一個叫李中明，一個叫王宜文。平常他們早上九點上課，中午十二點一起去學校附近的餐廳吃午飯。這個星期六是友美的生日，中明和宜文請友美去咖啡廳喝下午茶、聽音樂。中明送友美一隻可愛的小貓，宜文送她一本好看的中文書和一朵紅色的花。友美真開心！",
      "pinyin": "Xiǎolín Yǒuměi shì Rìběn rén, jīnnián shíjiǔ suì. Tā xiànzài zài Táiwān xué Zhōngwén, tā yǒu liǎng ge Táiwān péngyǒu, yí ge jiào Lǐ Zhōngmíng, yí ge jiào Wáng Yíwén. Píngcháng tāmen zǎoshàng jiǔ diǎn shàngkè, zhōngwǔ shí'èr diǎn yìqǐ qù xuéxiào fùjìn de cāntīng chī wǔfàn. Zhège xīngqíliù shì Yǒuměi de shēngrì, Zhōngmíng hé Yíwén qǐng Yǒuměi qù kāfēitīng hē xiàwǔchá, tīng yīnyuè. Zhōngmíng sòng Yǒuměi yì zhī kě'ài de xiǎomāo, Yíwén sòng tā yì běn hǎokàn de Zhōngwén shū hé yì duǒ hóngsè de huā. Yǒuměi zhēn kāixīn!",
      "meaning": "Kobayashi Tomomi adalah orang Jepang, tahun ini berusia 19 tahun. Dia sekarang belajar bahasa Mandarin di Taiwan dan punya dua teman Taiwan: Li Zhongming dan Wang Yiwen. Biasanya mereka masuk kelas pukul 09:00 pagi, dan pukul 12:00 siang makan siang bersama di restoran sekitar kampus. Sabtu ini ulang tahun Tomomi, Zhongming dan Yiwen mentraktir Tomomi ke kafe minum teh sore dan mendengarkan musik. Zhongming memberi Tomomi seekor anak kucing lucu, Yiwen memberinya sebuah buku Mandarin yang bagus dan sekuntum bunga merah. Tomomi sungguh senang!",
      "prompt": "請問：友美平常中午去哪裡吃午飯？",
      "promptPinyin": "Qǐngwèn: Yǒuměi píngcháng zhōngwǔ qù nǎlǐ chī wǔfàn?",
      "promptMeaning": "Biasanya siang hari Tomomi pergi ke mana untuk makan siang?",
      "options": [
        "(A) 回她的房間做飯",
        "(B) 去學校附近的餐廳",
        "(C) 去百貨公司的咖啡廳"
      ],
      "optionsMeta": [
        { "pinyin": "huí tā de fángjiān zuòfàn", "meaning": "Kembali ke kamarnya untuk memasak" },
        { "pinyin": "qù xuéxiào fùjìn de cāntīng", "meaning": "Pergi ke restoran di sekitar sekolah" },
        { "pinyin": "qù bǎihuò gōngsī de kāfēitīng", "meaning": "Pergi ke kafe di department store" }
      ],
      "answer": 1,
      "explanation": "Wacana menyebutkan: '平常他們早上九點上課，中午十二點一起去學校附近的餐廳吃午飯。'"
    },
    {
      "id": "pr11",
      "lessonRefs": [3, 5],
      "lessonLabel": "Bab 3 & 5 · 短文一（友美的生日）",
      "section": "第三部分：短文閱讀理解 — Wacana 1 (Soal 10–12)",
      "passageTitle": "友美在台灣的生活",
      "passage": "小林友美是日本人，今年十九歲。她現在在台灣學中文，她有兩個台灣朋友，一個叫李中明，一個叫王宜文。平常他們早上九點上課，中午十二點一起去學校附近的餐廳吃午飯。這個星期六是友美的生日，中明和宜文請友美去咖啡廳喝下午茶、聽音樂。中明送友美一隻可愛的小貓，宜文送她一本好看的中文書和一朵紅色的花。友美真開心！",
      "pinyin": "Xiǎolín Yǒuměi shì Rìběn rén, jīnnián shíjiǔ suì. Tā xiànzài zài Táiwān xué Zhōngwén, tā yǒu liǎng ge Táiwān péngyǒu, yí ge jiào Lǐ Zhōngmíng, yí ge jiào Wáng Yíwén. Píngcháng tāmen zǎoshàng jiǔ diǎn shàngkè, zhōngwǔ shí'èr diǎn yìqǐ qù xuéxiào fùjìn de cāntīng chī wǔfàn. Zhège xīngqíliù shì Yǒuměi de shēngrì, Zhōngmíng hé Yíwén qǐng Yǒuměi qù kāfēitīng hē xiàwǔchá, tīng yīnyuè. Zhōngmíng sòng Yǒuměi yì zhī kě'ài de xiǎomāo, Yíwén sòng tā yì běn hǎokàn de Zhōngwén shū hé yì duǒ hóngsè de huā. Yǒuměi zhēn kāixīn!",
      "meaning": "Kobayashi Tomomi adalah orang Jepang, tahun ini berusia 19 tahun. Dia sekarang belajar bahasa Mandarin di Taiwan dan punya dua teman Taiwan: Li Zhongming dan Wang Yiwen. Biasanya mereka masuk kelas pukul 09:00 pagi, dan pukul 12:00 siang makan siang bersama di restoran sekitar kampus. Sabtu ini ulang tahun Tomomi, Zhongming dan Yiwen mentraktir Tomomi ke kafe minum teh sore dan mendengarkan musik. Zhongming memberi Tomomi seekor anak kucing lucu, Yiwen memberinya sebuah buku Mandarin yang bagus dan sekuntum bunga merah. Tomomi sungguh senang!",
      "prompt": "請問：這個星期六他們一起去哪裡？",
      "promptPinyin": "Qǐngwèn: Zhège xīngqíliù tāmen yìqǐ qù nǎlǐ?",
      "promptMeaning": "Hari Sabtu ini mereka pergi ke mana bersama-sama?",
      "options": [
        "(A) 去圖書館看書",
        "(B) 去海邊曬太陽",
        "(C) 去咖啡廳喝下午茶、聽音樂"
      ],
      "optionsMeta": [
        { "pinyin": "qù túshūguǎn kànshū", "meaning": "Pergi ke perpustakaan membaca buku" },
        { "pinyin": "qù hǎibiān shài tàiyáng", "meaning": "Pergi ke tepi pantai berjemur" },
        { "pinyin": "qù kāfēitīng hē xiàwǔchá, tīng yīnyuè", "meaning": "Pergi ke kafe minum teh sore dan mendengar musik" }
      ],
      "answer": 2,
      "explanation": "Wacana menyebutkan: '這個星期六是友美的生日，中明和宜文請友美去咖啡廳喝下午茶、聽音樂。'"
    },
    {
      "id": "pr12",
      "lessonRefs": [3, 5],
      "lessonLabel": "Bab 3 & 5 · 短文一（友美的生日）",
      "section": "第三部分：短文閱讀理解 — Wacana 1 (Soal 10–12)",
      "passageTitle": "友美在台灣的生活",
      "passage": "小林友美是日本人，今年十九歲。她現在在台灣學中文，她有兩個台灣朋友，一個叫李中明，一個叫王宜文。平常他們早上九點上課，中午十二點一起去學校附近的餐廳吃午飯。這個星期六是友美的生日，中明和宜文請友美去咖啡廳喝下午茶、聽音樂。中明送友美一隻可愛的小貓，宜文送她一本好看的中文書和一朵紅色的花。友美真開心！",
      "pinyin": "Xiǎolín Yǒuměi shì Rìběn rén, jīnnián shíjiǔ suì. Tā xiànzài zài Táiwān xué Zhōngwén, tā yǒu liǎng ge Táiwān péngyǒu, yí ge jiào Lǐ Zhōngmíng, yí ge jiào Wáng Yíwén. Píngcháng tāmen zǎoshàng jiǔ diǎn shàngkè, zhōngwǔ shí'èr diǎn yìqǐ qù xuéxiào fùjìn de cāntīng chī wǔfàn. Zhège xīngqíliù shì Yǒuměi de shēngrì, Zhōngmíng hé Yíwén qǐng Yǒuměi qù kāfēitīng hē xiàwǔchá, tīng yīnyuè. Zhōngmíng sòng Yǒuměi yì zhī kě'ài de xiǎomāo, Yíwén sòng tā yì běn hǎokàn de Zhōngwén shū hé yì duǒ hóngsè de huā. Yǒuměi zhēn kāixīn!",
      "meaning": "Kobayashi Tomomi adalah orang Jepang, tahun ini berusia 19 tahun. Dia sekarang belajar bahasa Mandarin di Taiwan dan punya dua teman Taiwan: Li Zhongming dan Wang Yiwen. Biasanya mereka masuk kelas pukul 09:00 pagi, dan pukul 12:00 siang makan siang bersama di restoran sekitar kampus. Sabtu ini ulang tahun Tomomi, Zhongming dan Yiwen mentraktir Tomomi ke kafe minum teh sore dan mendengarkan musik. Zhongming memberi Tomomi seekor anak kucing lucu, Yiwen memberinya sebuah buku Mandarin yang bagus dan sekuntum bunga merah. Tomomi sungguh senang!",
      "prompt": "請問：誰送友美一隻可愛的小貓？",
      "promptPinyin": "Qǐngwèn: Shéi sòng Yǒuměi yì zhī kě'ài de xiǎomāo?",
      "promptMeaning": "Siapa yang memberi Tomomi seekor anak kucing yang lucu?",
      "options": [
        "(A) 李中明",
        "(B) 王宜文",
        "(C) 友美的媽媽"
      ],
      "optionsMeta": [
        { "pinyin": "Lǐ Zhōngmíng", "meaning": "Li Zhongming" },
        { "pinyin": "Wáng Yíwén", "meaning": "Wang Yiwen" },
        { "pinyin": "Yǒuměi de māma", "meaning": "Ibunya Tomomi" }
      ],
      "answer": 0,
      "explanation": "Wacana menyebutkan: '中明送友美一隻可愛的小貓，宜文送她一本好看的中文書和一朵紅色的花。'"
    },
    {
      "id": "pr13",
      "lessonRefs": [7, 8],
      "lessonLabel": "Bab 7 & 8 · 短文二（週末去百貨公司）",
      "section": "第三部分：短文閱讀理解 — Wacana 2 (Soal 13–15)",
      "passageTitle": "週末去百貨公司買東西",
      "passage": "這個週末天氣不冷也不熱，很舒服。星期天下午，宜文跟她的韓國同學一起去那家有名的百貨公司買衣服。因為坐公車去太慢了，路上也有很多車，所以她們坐捷運藍線去。那家百貨公司的衣服又好看又不貴。韓國同學買了一條白色的褲子，八百五十塊。宜文覺得那裡的一件紅衣服真漂亮，可是有點兒小，所以她沒有買衣服，只去旁邊的超級市場買了一些水果和一瓶牛奶。",
      "pinyin": "Zhège zhōumò tiānqì bù lěng yě bú rè, hěn shūfu. Xīngqítiān xiàwǔ, Yíwén gēn tā de Hánguó tóngxué yìqǐ qù nà jiā yǒumíng de bǎihuò gōngsī mǎi yīfu. Yīnwèi zuò gōngchē qù tài màn le, lù shàng yě yǒu hěn duō chē, suǒyǐ tāmen zuò jiéyùn lán xiàn qù. Nà jiā bǎihuò gōngsī de yīfu yòu hǎokàn yòu bú guì. Hánguó tóngxué mǎi le yì tiáo báisè de kùzi, bā bǎi wǔshí kuài. Yíwén juéde nàlǐ de yí jiàn hóng yīfu zhēn piàoliàng, kěshì yǒudiǎnr xiǎo, suǒyǐ tā méiyǒu mǎi yīfu, zhǐ qù pángbiān de chāojí shìchǎng mǎi le yìxiē shuǐguǒ hé yì píng niúnǎi.",
      "meaning": "Akhir pekan ini cuacanya tidak dingin dan tidak panas, sangat nyaman. Minggu sore, Yiwen bersama teman sekelas Koreanya pergi ke department store terkenal itu untuk membeli baju. Karena naik bus terlalu lambat dan di jalan juga ada banyak kendaraan, maka mereka naik MRT jalur biru. Pakaian di department store itu bagus sekaligus tidak mahal. Teman Koreanya membeli sehelai celana putih seharga 850塊. Yiwen merasa sehelai baju merah di sana sungguh cantik, tetapi agak kecil, sehingga dia tidak membeli baju dan hanya pergi ke supermarket di sebelahnya membeli beberapa buah dan sebotol susu.",
      "prompt": "請問：為什麼她們不坐公車去百貨公司？",
      "promptPinyin": "Qǐngwèn: Wèishénme tāmen bú zuò gōngchē qù bǎihuò gōngsī?",
      "promptMeaning": "Mengapa mereka tidak naik bus pergi ke department store?",
      "options": [
        "(A) 因為坐公車太貴了",
        "(B) 因為坐公車太慢，路上車很多",
        "(C) 因為她們家附近沒有公車站"
      ],
      "optionsMeta": [
        { "pinyin": "yīnwèi zuò gōngchē tài guì le", "meaning": "Karena naik bus terlalu mahal" },
        { "pinyin": "yīnwèi zuò gōngchē tài màn, lù shàng chē hěn duō", "meaning": "Karena naik bus terlalu lambat dan jalanan ramai mobil" },
        { "pinyin": "yīnwèi tāmen jiā fùjìn méiyǒu gōngchēzhàn", "meaning": "Karena di dekat rumah mereka tidak ada halte bus" }
      ],
      "answer": 1,
      "explanation": "Kalimat ketiga menyebutkan alasan jelas: '因為坐公車去太慢了，路上也有很多車，所以她們坐捷運藍線去。'"
    },
    {
      "id": "pr14",
      "lessonRefs": [3, 4, 8],
      "lessonLabel": "Bab 4 & 8 · 短文二（週末去百貨公司）",
      "section": "第三部分：短文閱讀理解 — Wacana 2 (Soal 13–15)",
      "passageTitle": "週末去百貨公司買東西",
      "passage": "這個週末天氣不冷也不熱，很舒服。星期天下午，宜文跟她的韓國同學一起去那家有名的百貨公司買衣服。因為坐公車去太慢了，路上也有很多車，所以她們坐捷運藍線去。那家百貨公司的衣服又好看又不貴。韓國同學買了一條白色的褲子，八百五十塊。宜文覺得那裡的一件紅衣服真漂亮，可是有點兒小，所以她沒有買衣服，只去旁邊的超級市場買了一些水果和一瓶牛奶。",
      "pinyin": "Zhège zhōumò tiānqì bù lěng yě bú rè, hěn shūfu. Xīngqítiān xiàwǔ, Yíwén gēn tā de Hánguó tóngxué yìqǐ qù nà jiā yǒumíng de bǎihuò gōngsī mǎi yīfu. Yīnwèi zuò gōngchē qù tài màn le, lù shàng yě yǒu hěn duō chē, suǒyǐ tāmen zuò jiéyùn lán xiàn qù. Nà jiā bǎihuò gōngsī de yīfu yòu hǎokàn yòu bú guì. Hánguó tóngxué mǎi le yì tiáo báisè de kùzi, bā bǎi wǔshí kuài. Yíwén juéde nàlǐ de yí jiàn hóng yīfu zhēn piàoliàng, kěshì yǒudiǎnr xiǎo, suǒyǐ tā méiyǒu mǎi yīfu, zhǐ qù pángbiān de chāojí shìchǎng mǎi le yìxiē shuǐguǒ hé yì píng niúnǎi.",
      "meaning": "Akhir pekan ini cuacanya tidak dingin dan tidak panas, sangat nyaman. Minggu sore, Yiwen bersama teman sekelas Koreanya pergi ke department store terkenal itu untuk membeli baju. Karena naik bus terlalu lambat dan di jalan juga ada banyak kendaraan, maka mereka naik MRT jalur biru. Pakaian di department store itu bagus sekaligus tidak mahal. Teman Koreanya membeli sehelai celana putih seharga 850塊. Yiwen merasa sehelai baju merah di sana sungguh cantik, tetapi agak kecil, sehingga dia tidak membeli baju dan hanya pergi ke supermarket di sebelahnya membeli beberapa buah dan sebotol susu.",
      "prompt": "請問：韓國同學買了什麼東西？多少錢？",
      "promptPinyin": "Qǐngwèn: Hánguó tóngxué mǎi le shénme dōngxi? Duōshǎo qián?",
      "promptMeaning": "Barang apa yang dibeli teman Korea tersebut dan berapa harganya?",
      "options": [
        "(A) 一件紅衣服，八百五十塊",
        "(B) 一條白色的褲子，八百五十塊",
        "(C) 一些水果和牛奶，八百零五塊"
      ],
      "optionsMeta": [
        { "pinyin": "yí jiàn hóng yīfu, bā bǎi wǔshí kuài", "meaning": "Sehelai baju merah, 850 kuai" },
        { "pinyin": "yì tiáo báisè de kùzi, bā bǎi wǔshí kuài", "meaning": "Sehelai celana putih, 850 kuai" },
        { "pinyin": "yìxiē shuǐguǒ hé niúnǎi, bā bǎi líng wǔ kuài", "meaning": "Beberapa buah dan susu, 805 kuai" }
      ],
      "answer": 1,
      "explanation": "Wacana menyebutkan: '韓國同學買了一條白色的褲子，八百五十塊。'"
    },
    {
      "id": "pr15",
      "lessonRefs": [4, 6, 7, 8],
      "lessonLabel": "Bab 6–8 · 短文二（週末去百貨公司）",
      "section": "第三部分：短文閱讀理解 — Wacana 2 (Soal 13–15)",
      "passageTitle": "週末去百貨公司買東西",
      "passage": "這個週末天氣不冷也不熱，很舒服。星期天下午，宜文跟她的韓國同學一起去那家有名的百貨公司買衣服。因為坐公車去太慢了，路上也有很多車，所以她們坐捷運藍線去。那家百貨公司的衣服又好看又不貴。韓國同學買了一條白色的褲子，八百五十塊。宜文覺得那裡的一件紅衣服真漂亮，可是有點兒小，所以她沒有買衣服，只去旁邊的超級市場買了一些水果和一瓶牛奶。",
      "pinyin": "Zhège zhōumò tiānqì bù lěng yě bú rè, hěn shūfu. Xīngqítiān xiàwǔ, Yíwén gēn tā de Hánguó tóngxué yìqǐ qù nà jiā yǒumíng de bǎihuò gōngsī mǎi yīfu. Yīnwèi zuò gōngchē qù tài màn le, lù shàng yě yǒu hěn duō chē, suǒyǐ tāmen zuò jiéyùn lán xiàn qù. Nà jiā bǎihuò gōngsī de yīfu yòu hǎokàn yòu bú guì. Hánguó tóngxué mǎi le yì tiáo báisè de kùzi, bā bǎi wǔshí kuài. Yíwén juéde nàlǐ de yí jiàn hóng yīfu zhēn piàoliàng, kěshì yǒudiǎnr xiǎo, suǒyǐ tā méiyǒu mǎi yīfu, zhǐ qù pángbiān de chāojí shìchǎng mǎi le yìxiē shuǐguǒ hé yì píng niúnǎi.",
      "meaning": "Akhir pekan ini cuacanya tidak dingin dan tidak panas, sangat nyaman. Minggu sore, Yiwen bersama teman sekelas Koreanya pergi ke department store terkenal itu untuk membeli baju. Karena naik bus terlalu lambat dan di jalan juga ada banyak kendaraan, maka mereka naik MRT jalur biru. Pakaian di department store itu bagus sekaligus tidak mahal. Teman Koreanya membeli sehelai celana putih seharga 850塊. Yiwen merasa sehelai baju merah di sana sungguh cantik, tetapi agak kecil, sehingga dia tidak membeli baju dan hanya pergi ke supermarket di sebelahnya membeli beberapa buah dan sebotol susu.",
      "prompt": "請問：宜文買了什麼東西？",
      "promptPinyin": "Qǐngwèn: Yíwén mǎi le shénme dōngxi?",
      "promptMeaning": "Barang apa yang dibeli oleh Yiwen?",
      "options": [
        "(A) 一件漂亮的紅衣服",
        "(B) 一條白色的褲子",
        "(C) 一些水果和一瓶牛奶"
      ],
      "optionsMeta": [
        { "pinyin": "yí jiàn piàoliàng de hóng yīfu", "meaning": "Sehelai baju merah yang cantik" },
        { "pinyin": "yì tiáo báisè de kùzi", "meaning": "Sehelai celana putih" },
        { "pinyin": "yìxiē shuǐguǒ hé yì píng niúnǎi", "meaning": "Beberapa buah dan sebotol susu" }
      ],
      "answer": 2,
      "explanation": "Jebakan bacaan: Yiwen menyukai baju merah tetapi ukurannya agak kecil ('可是有點兒小，所以她沒有買衣服'), dan akhirnya hanya membeli buah serta susu ('只去旁邊的超級市場買了一些水果和一瓶牛奶')."
    }
  ]
};
