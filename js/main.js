
/* ============ DATA ============ */
const VOCAB = [
  {ru:'привет', translit:'privet', uz:"salom (do'stona)", cat:'Salomlashish', lvl:'Boshlang\u2019ich'},
  {ru:'здравствуйте', translit:'zdravstvuyte', uz:'assalomu alaykum (rasmiy)', cat:'Salomlashish', lvl:'Boshlang\u2019ich'},
  {ru:'до свидания', translit:'do svidaniya', uz:'xayr (rasmiy)', cat:'Salomlashish', lvl:'Boshlang\u2019ich'},
  {ru:'пока', translit:'poka', uz:'hozircha, xayr', cat:'Salomlashish', lvl:'Boshlang\u2019ich'},
  {ru:'спасибо', translit:'spasibo', uz:'rahmat', cat:'Salomlashish', lvl:'Boshlang\u2019ich'},
  {ru:'пожалуйста', translit:'pozhaluysta', uz:'marhamat / iltimos', cat:'Salomlashish', lvl:'Boshlang\u2019ich'},
  {ru:'извините', translit:'izvinite', uz:'kechirasiz', cat:'Salomlashish', lvl:'Boshlang\u2019ich'},
  {ru:'как дела?', translit:'kak dela?', uz:'ishlar qalay?', cat:'Salomlashish', lvl:"O'rta"},

  {ru:'мама', translit:'mama', uz:'ona', cat:'Oila', lvl:'Boshlang\u2019ich'},
  {ru:'папа', translit:'papa', uz:'ota', cat:'Oila', lvl:'Boshlang\u2019ich'},
  {ru:'сестра', translit:'sestra', uz:'opa / singil', cat:'Oila', lvl:'Boshlang\u2019ich'},
  {ru:'брат', translit:'brat', uz:'aka / uka', cat:'Oila', lvl:'Boshlang\u2019ich'},
  {ru:'бабушка', translit:'babushka', uz:'buvi', cat:'Oila', lvl:'Boshlang\u2019ich'},
  {ru:'дедушка', translit:'dedushka', uz:'bobo', cat:'Oila', lvl:'Boshlang\u2019ich'},
  {ru:'семья', translit:'sem\u2019ya', uz:'oila', cat:'Oila', lvl:'Boshlang\u2019ich'},
  {ru:'сын', translit:'syn', uz:"o'g'il", cat:'Oila', lvl:"O'rta"},
  {ru:'дочь', translit:'doch\u2019', uz:'qiz (farzand)', cat:'Oila', lvl:"O'rta"},

  {ru:'хлеб', translit:'khleb', uz:'non', cat:'Ovqat', lvl:'Boshlang\u2019ich'},
  {ru:'вода', translit:'voda', uz:'suv', cat:'Ovqat', lvl:'Boshlang\u2019ich'},
  {ru:'чай', translit:'chay', uz:'choy', cat:'Ovqat', lvl:'Boshlang\u2019ich'},
  {ru:'мясо', translit:'myaso', uz:'go\u2019sht', cat:'Ovqat', lvl:'Boshlang\u2019ich'},
  {ru:'яблоко', translit:'yabloko', uz:'olma', cat:'Ovqat', lvl:'Boshlang\u2019ich'},
  {ru:'молоко', translit:'moloko', uz:'sut', cat:'Ovqat', lvl:'Boshlang\u2019ich'},
  {ru:'суп', translit:'sup', uz:'sho\u2019rva / sup', cat:'Ovqat', lvl:"O'rta"},
  {ru:'вкусно', translit:'vkusno', uz:'mazali', cat:'Ovqat', lvl:"O'rta"},

  {ru:'один', translit:'odin', uz:'bir', cat:'Raqamlar', lvl:'Boshlang\u2019ich'},
  {ru:'два', translit:'dva', uz:'ikki', cat:'Raqamlar', lvl:'Boshlang\u2019ich'},
  {ru:'три', translit:'tri', uz:'uch', cat:'Raqamlar', lvl:'Boshlang\u2019ich'},
  {ru:'четыре', translit:'chetyre', uz:"to'rt", cat:'Raqamlar', lvl:'Boshlang\u2019ich'},
  {ru:'пять', translit:'pyat\u2019', uz:'besh', cat:'Raqamlar', lvl:'Boshlang\u2019ich'},
  {ru:'десять', translit:'desyat\u2019', uz:"o'n", cat:'Raqamlar', lvl:'Boshlang\u2019ich'},
  {ru:'сто', translit:'sto', uz:'yuz', cat:'Raqamlar', lvl:"O'rta"},

  {ru:'говорить', translit:'govorit\u2019', uz:'gapirmoq', cat:"Fe'llar", lvl:"O'rta"},
  {ru:'читать', translit:'chitat\u2019', uz:"o'qimoq", cat:"Fe'llar", lvl:"O'rta"},
  {ru:'писать', translit:'pisat\u2019', uz:'yozmoq', cat:"Fe'llar", lvl:"O'rta"},
  {ru:'работать', translit:'rabotat\u2019', uz:'ishlamoq', cat:"Fe'llar", lvl:"O'rta"},
  {ru:'идти', translit:'idti', uz:"(piyoda) bormoq", cat:"Fe'llar", lvl:"O'rta"},
  {ru:'знать', translit:'znat\u2019', uz:'bilmoq', cat:"Fe'llar", lvl:"O'rta"},
  {ru:'любить', translit:'lyubit\u2019', uz:'yaxshi ko\u2019rmoq', cat:"Fe'llar", lvl:"O'rta"},
  {ru:'понимать', translit:'ponimat\u2019', uz:'tushunmoq', cat:"Fe'llar", lvl:"O'rta"},

  {ru:'красивый', translit:'krasivyy', uz:'chiroyli', cat:'Sifatlar', lvl:"O'rta"},
  {ru:'большой', translit:'bol\u2019shoy', uz:'katta', cat:'Sifatlar', lvl:"O'rta"},
  {ru:'маленький', translit:'malen\u2019kiy', uz:'kichkina', cat:'Sifatlar', lvl:"O'rta"},
  {ru:'хороший', translit:'khoroshiy', uz:'yaxshi', cat:'Sifatlar', lvl:"O'rta"},
  {ru:'новый', translit:'novyy', uz:'yangi', cat:'Sifatlar', lvl:"O'rta"},
  {ru:'быстро', translit:'bystro', uz:'tez', cat:'Sifatlar', lvl:'Ilg\u2019or'},
  {ru:'медленно', translit:'medlenno', uz:'sekin', cat:'Sifatlar', lvl:'Ilg\u2019or'},
  {ru:'старый', translit:'staryy', uz:'eski / keksa', cat:'Sifatlar', lvl:"O'rta"},
  {ru:'молодой', translit:'molodoy', uz:'yosh', cat:'Sifatlar', lvl:"O'rta"},
  {ru:'холодный', translit:'kholodnyy', uz:'sovuq', cat:'Sifatlar', lvl:"O'rta"},
  {ru:'тёплый', translit:'tyoplyy', uz:'issiq (iliq)', cat:'Sifatlar', lvl:"O'rta"},
  {ru:'дорогой', translit:'dorogoy', uz:'qimmat', cat:'Sifatlar', lvl:'Ilg\u2019or'},
  {ru:'дешёвый', translit:'deshyovyy', uz:'arzon', cat:'Sifatlar', lvl:'Ilg\u2019or'},
  {ru:'лёгкий', translit:'lyogkiy', uz:'yengil / oson', cat:'Sifatlar', lvl:'Ilg\u2019or'},
  {ru:'трудный', translit:'trudnyy', uz:'qiyin', cat:'Sifatlar', lvl:'Ilg\u2019or'},

  {ru:'шесть', translit:'shest\u2019', uz:'olti', cat:'Raqamlar', lvl:'Boshlang\u2019ich'},
  {ru:'семь', translit:'sem\u2019', uz:'yetti', cat:'Raqamlar', lvl:'Boshlang\u2019ich'},
  {ru:'восемь', translit:'vosem\u2019', uz:'sakkiz', cat:'Raqamlar', lvl:'Boshlang\u2019ich'},
  {ru:'девять', translit:'devyat\u2019', uz:'to\u2019qqiz', cat:'Raqamlar', lvl:'Boshlang\u2019ich'},
  {ru:'двадцать', translit:'dvadtsat\u2019', uz:'yigirma', cat:'Raqamlar', lvl:"O'rta"},
  {ru:'тысяча', translit:'tysyacha', uz:'ming', cat:'Raqamlar', lvl:'Ilg\u2019or'},
  {ru:'миллион', translit:'million', uz:'million', cat:'Raqamlar', lvl:'Ilg\u2019or'},

  {ru:'слушать', translit:'slushat\u2019', uz:'tinglamoq', cat:"Fe'llar", lvl:"O'rta"},
  {ru:'смотреть', translit:'smotret\u2019', uz:'qaramoq / tomosha qilmoq', cat:"Fe'llar", lvl:"O'rta"},
  {ru:'есть', translit:'yest\u2019', uz:'yemoq', cat:"Fe'llar", lvl:'Boshlang\u2019ich'},
  {ru:'пить', translit:'pit\u2019', uz:'ichmoq', cat:"Fe'llar", lvl:'Boshlang\u2019ich'},
  {ru:'спать', translit:'spat\u2019', uz:'uxlamoq', cat:"Fe'llar", lvl:'Boshlang\u2019ich'},
  {ru:'жить', translit:'zhit\u2019', uz:'yashamoq', cat:"Fe'llar", lvl:"O'rta"},
  {ru:'учиться', translit:'uchit\u2019sya', uz:"o'qimoq (ta'lim olmoq)", cat:"Fe'llar", lvl:"O'rta"},
  {ru:'помогать', translit:'pomogat\u2019', uz:'yordam bermoq', cat:"Fe'llar", lvl:'Ilg\u2019or'},
  {ru:'покупать', translit:'pokupat\u2019', uz:'sotib olmoq', cat:"Fe'llar", lvl:'Ilg\u2019or'},
  {ru:'продавать', translit:'prodavat\u2019', uz:'sotmoq', cat:"Fe'llar", lvl:'Ilg\u2019or'},
  {ru:'открывать', translit:'otkryvat\u2019', uz:'ochmoq', cat:"Fe'llar", lvl:'Ilg\u2019or'},
  {ru:'закрывать', translit:'zakryvat\u2019', uz:'yopmoq', cat:"Fe'llar", lvl:'Ilg\u2019or'},

  {ru:'сегодня', translit:'segodnya', uz:'bugun', cat:'Vaqt', lvl:'Boshlang\u2019ich'},
  {ru:'завтра', translit:'zavtra', uz:'ertaga', cat:'Vaqt', lvl:'Boshlang\u2019ich'},
  {ru:'вчера', translit:'vchera', uz:'kecha', cat:'Vaqt', lvl:'Boshlang\u2019ich'},
  {ru:'утро', translit:'utro', uz:'ertalab', cat:'Vaqt', lvl:'Boshlang\u2019ich'},
  {ru:'день', translit:'den\u2019', uz:'kun / peshin', cat:'Vaqt', lvl:'Boshlang\u2019ich'},
  {ru:'вечер', translit:'vecher', uz:'kechqurun', cat:'Vaqt', lvl:'Boshlang\u2019ich'},
  {ru:'ночь', translit:'noch\u2019', uz:'tun', cat:'Vaqt', lvl:'Boshlang\u2019ich'},
  {ru:'неделя', translit:'nedelya', uz:'hafta', cat:'Vaqt', lvl:"O'rta"},
  {ru:'месяц', translit:'mesyats', uz:'oy', cat:'Vaqt', lvl:"O'rta"},
  {ru:'год', translit:'god', uz:'yil', cat:'Vaqt', lvl:"O'rta"},
  {ru:'сейчас', translit:'seychas', uz:'hozir', cat:'Vaqt', lvl:"O'rta"},
  {ru:'потом', translit:'potom', uz:'keyin', cat:'Vaqt', lvl:"O'rta"},

  {ru:'красный', translit:'krasnyy', uz:'qizil', cat:'Ranglar', lvl:'Boshlang\u2019ich'},
  {ru:'синий', translit:'siniy', uz:'ko\u2019k', cat:'Ranglar', lvl:'Boshlang\u2019ich'},
  {ru:'жёлтый', translit:'zhyoltyy', uz:'sariq', cat:'Ranglar', lvl:'Boshlang\u2019ich'},
  {ru:'зелёный', translit:'zelyonyy', uz:'yashil', cat:'Ranglar', lvl:'Boshlang\u2019ich'},
  {ru:'чёрный', translit:'chyornyy', uz:'qora', cat:'Ranglar', lvl:'Boshlang\u2019ich'},
  {ru:'белый', translit:'belyy', uz:'oq', cat:'Ranglar', lvl:'Boshlang\u2019ich'},
  {ru:'серый', translit:'seryy', uz:'kulrang', cat:'Ranglar', lvl:"O'rta"},
  {ru:'розовый', translit:'rozovyy', uz:'pushti', cat:'Ranglar', lvl:"O'rta"},

  {ru:'собака', translit:'sobaka', uz:'it', cat:'Hayvonlar', lvl:'Boshlang\u2019ich'},
  {ru:'кошка', translit:'koshka', uz:'mushuk', cat:'Hayvonlar', lvl:'Boshlang\u2019ich'},
  {ru:'лошадь', translit:'loshad\u2019', uz:'ot', cat:'Hayvonlar', lvl:'Boshlang\u2019ich'},
  {ru:'птица', translit:'ptitsa', uz:'qush', cat:'Hayvonlar', lvl:'Boshlang\u2019ich'},
  {ru:'рыба', translit:'ryba', uz:'baliq', cat:'Hayvonlar', lvl:'Boshlang\u2019ich'},
  {ru:'корова', translit:'korova', uz:'sigir', cat:'Hayvonlar', lvl:"O'rta"},
  {ru:'волк', translit:'volk', uz:'bo\u2019ri', cat:'Hayvonlar', lvl:"O'rta"},
  {ru:'медведь', translit:'medved\u2019', uz:'ayiq', cat:'Hayvonlar', lvl:"O'rta"},

  {ru:'дом', translit:'dom', uz:'uy', cat:'Uy-ro\u2019zg\u2019or', lvl:'Boshlang\u2019ich'},
  {ru:'стол', translit:'stol', uz:'stol', cat:'Uy-ro\u2019zg\u2019or', lvl:'Boshlang\u2019ich'},
  {ru:'стул', translit:'stul', uz:'stul', cat:'Uy-ro\u2019zg\u2019or', lvl:'Boshlang\u2019ich'},
  {ru:'окно', translit:'okno', uz:'deraza', cat:'Uy-ro\u2019zg\u2019or', lvl:'Boshlang\u2019ich'},
  {ru:'дверь', translit:'dver\u2019', uz:'eshik', cat:'Uy-ro\u2019zg\u2019or', lvl:'Boshlang\u2019ich'},
  {ru:'кровать', translit:'krovat\u2019', uz:'karavot', cat:'Uy-ro\u2019zg\u2019or', lvl:"O'rta"},
  {ru:'кухня', translit:'kukhnya', uz:'oshxona', cat:'Uy-ro\u2019zg\u2019or', lvl:"O'rta"},
  {ru:'комната', translit:'komnata', uz:'xona', cat:'Uy-ro\u2019zg\u2019or', lvl:"O'rta"},

  {ru:'рубашка', translit:'rubashka', uz:'ko\u2019ylak (erkak)', cat:'Kiyim', lvl:"O'rta"},
  {ru:'платье', translit:'plat\u2019ye', uz:'ko\u2019ylak (ayol)', cat:'Kiyim', lvl:"O'rta"},
  {ru:'куртка', translit:'kurtka', uz:'kurtka', cat:'Kiyim', lvl:"O'rta"},
  {ru:'обувь', translit:'obuv\u2019', uz:'poyabzal', cat:'Kiyim', lvl:'Ilg\u2019or'},
  {ru:'шапка', translit:'shapka', uz:'qalpoq / telpak', cat:'Kiyim', lvl:'Ilg\u2019or'},

  {ru:'врач', translit:'vrach', uz:'shifokor', cat:'Kasblar', lvl:"O'rta"},
  {ru:'учитель', translit:'uchitel\u2019', uz:'o\u2019qituvchi', cat:'Kasblar', lvl:"O'rta"},
  {ru:'инженер', translit:'inzhener', uz:'muhandis', cat:'Kasblar', lvl:'Ilg\u2019or'},
  {ru:'студент', translit:'student', uz:'talaba', cat:'Kasblar', lvl:"O'rta"},
  {ru:'водитель', translit:'voditel\u2019', uz:'haydovchi', cat:'Kasblar', lvl:'Ilg\u2019or'},

  {ru:'улица', translit:'ulitsa', uz:'ko\u2019cha', cat:'Shahar', lvl:"O'rta"},
  {ru:'машина', translit:'mashina', uz:'mashina', cat:'Shahar', lvl:'Boshlang\u2019ich'},
  {ru:'автобус', translit:'avtobus', uz:'avtobus', cat:'Shahar', lvl:'Boshlang\u2019ich'},
  {ru:'магазин', translit:'magazin', uz:'do\u2019kon', cat:'Shahar', lvl:"O'rta"},
  {ru:'школа', translit:'shkola', uz:'maktab', cat:'Shahar', lvl:'Boshlang\u2019ich'},
  {ru:'больница', translit:'bol\u2019nitsa', uz:'kasalxona', cat:'Shahar', lvl:'Ilg\u2019or'},
  {ru:'аэропорт', translit:'aeroport', uz:'aeroport', cat:'Shahar', lvl:'Ilg\u2019or'},

  {ru:'счастье', translit:'schast\u2019ye', uz:'baxt', cat:'His-tuyg\u2019u', lvl:'Ilg\u2019or'},
  {ru:'грусть', translit:'grust\u2019', uz:'g\u2019am / xafalik', cat:'His-tuyg\u2019u', lvl:'Ilg\u2019or'},
  {ru:'радость', translit:'radost\u2019', uz:'quvonch', cat:'His-tuyg\u2019u', lvl:'Ilg\u2019or'},
  {ru:'страх', translit:'strakh', uz:'qo\u2019rquv', cat:'His-tuyg\u2019u', lvl:'Ilg\u2019or'},
  {ru:'любовь', translit:'lyubov\u2019', uz:'sevgi', cat:'His-tuyg\u2019u', lvl:'Ilg\u2019or'},
];

const GRAMMAR = [
  {
    icon:'gender',
    title:"Ot jinsi (Род существительных)", lvl:"Boshlang'ich",
    body:`Rus tilida har bir ot uch jinsdan biriga tegishli: erkak, ayol yoki o'rta jins. Jinsni odatda otning oxirgi harfiga qarab bilib olsa bo'ladi.
    <table>
      <tr><th>Jins</th><th>Oxiri</th><th>Misol</th></tr>
      <tr><td>Erkak (муж.)</td><td>undosh harf</td><td class="ex">стол (stol) — stol</td></tr>
      <tr><td>Ayol (жен.)</td><td>-а / -я</td><td class="ex">книга (kniga) — kitob</td></tr>
      <tr><td>O'rta (ср.)</td><td>-о / -е</td><td class="ex">окно (okno) — deraza</td></tr>
    </table>
    Jinsni bilish muhim, chunki sifatlar va olmoshlar otning jinsiga qarab o'zgaradi.`
  },
  {
    icon:'clock',
    title:"Fe'l zamonlari — hozirgi, o'tgan, kelasi", lvl:"Boshlang'ich",
    body:`Rus fe'llari uch asosiy zamonda ishlatiladi.
    <ul>
      <li><b>Hozirgi zamon:</b> я говорю (men gapiraman)</li>
      <li><b>O'tgan zamon:</b> я говорил / говорила (men gapirdim) — jinsga qarab -л, -ла, -ло qo'shimchasi qo'shiladi</li>
      <li><b>Kelasi zamon:</b> я буду говорить (men gapiraman / gapirib turaman) — "быть" fe'li yordamida yasaladi</li>
    </ul>
    Diqqat: o'tgan zamonda fe'l gapiruvchining shaxsiga emas, balki jinsiga qarab o'zgaradi.`
  },
  {
    icon:'people',
    title:"Shaxs olmoshlari va fe' tuslanishi", lvl:"Boshlang'ich",
    body:`Asosiy shaxs olmoshlari: я (men), ты (sen), он/она/оно (u), мы (biz), вы (siz), они (ular).
    <table>
      <tr><th>Olmosh</th><th>говорить (gapirmoq)</th></tr>
      <tr><td>я</td><td class="ex">говорю</td></tr>
      <tr><td>ты</td><td class="ex">говоришь</td></tr>
      <tr><td>он/она</td><td class="ex">говорит</td></tr>
      <tr><td>мы</td><td class="ex">говорим</td></tr>
      <tr><td>вы</td><td class="ex">говорите</td></tr>
      <tr><td>они</td><td class="ex">говорят</td></tr>
    </table>`
  },
  {
    icon:'table',
    title:"Kelishiklar (Падежи) — umumiy ko'rinish", lvl:"O'rta",
    body:`Rus tilida 6 ta kelishik bor va har biri otning oxirini o'zgartiradi. Bu o'zbek tilidagi kelishik qo'shimchalariga o'xshaydi, lekin qo'shimchalar otning jinsiga ham bog'liq.
    <table>
      <tr><th>Kelishik</th><th>Savoli</th><th>Vazifasi</th></tr>
      <tr><td>Именительный</td><td>kim? nima?</td><td>ega (bosh kelishik)</td></tr>
      <tr><td>Родительный</td><td>kimning? nimaning?</td><td>egalik / yo'qlik</td></tr>
      <tr><td>Дательный</td><td>kimga? nimaga?</td><td>jo'nalish</td></tr>
      <tr><td>Винительный</td><td>kimni? nimani?</td><td>tushum</td></tr>
      <tr><td>Творительный</td><td>kim bilan? nima bilan?</td><td>vosita</td></tr>
      <tr><td>Предложный</td><td>kim haqida? nima haqida?</td><td>o'rin / mavzu</td></tr>
    </table>`
  },
  {
    icon:'numbers',
    title:"Sonlar bilan otlar ishlatilishi", lvl:"O'rta",
    body:`Son otning shaklini o'zgartiradi:
    <ul>
      <li><b>1</b> dan keyin — ot bosh kelishikda: один стол (bitta stol)</li>
      <li><b>2, 3, 4</b> dan keyin — ot родительный kelishikda birlikda: два стола</li>
      <li><b>5 va undan ko'p</b> — ot родительный kelishikda ko'plikda: пять столов</li>
    </ul>
    Bu qoida rus tilida raqamlarni to'g'ri ishlatish uchun juda muhim.`
  },
  {
    icon:'star',
    title:"Sifatlarning jins va kelishikka moslashuvi", lvl:"Ilg'or",
    body:`Sifat har doim bog'langan otning jinsi, soni va kelishigiga moslashadi.
    <table>
      <tr><th>Jins</th><th>Sifat oxiri</th><th>Misol</th></tr>
      <tr><td>Erkak</td><td>-ый / -ий</td><td class="ex">красивый дом</td></tr>
      <tr><td>Ayol</td><td>-ая / -яя</td><td class="ex">красивая книга</td></tr>
      <tr><td>O'rta</td><td>-ое / -ее</td><td class="ex">красивое окно</td></tr>
      <tr><td>Ko'plik</td><td>-ые / -ие</td><td class="ex">красивые дома</td></tr>
    </table>`
  },
];

const QUIZ = [
  {q:'"Rahmat" so\u2019zi rus tilida qanday aytiladi?', opts:['привет','спасибо','пожалуйста','извините'], a:1},
  {q:'"Мама" so\u2019zining o\u2019zbekcha tarjimasi qaysi?', opts:['ota','opa','ona','buvi'], a:2},
  {q:'"Bir" sonining ruscha varianti qaysi?', opts:['два','один','три','пять'], a:1},
  {q:'"Хлеб" so\u2019zi nimani anglatadi?', opts:['suv','non','sut','choy'], a:1},
  {q:'"Men gapiraman" — to\u2019g\u2019ri variantni tanlang.', opts:['я говорю','ты говоришь','он говорит','мы говорим'], a:0},
  {q:'Ayol jinsidagi otlar odatda qaysi harf bilan tugaydi?', opts:['undosh','-о','-а','-е'], a:2},
  {q:'"Работать" fe\u2019li nimani anglatadi?', opts:["o'qimoq","yozmoq","ishlamoq","bilmoq"], a:2},
  {q:'"2, 3, 4" sonlaridan keyin ot qaysi kelishikda keladi?', opts:['именительный','родительный (birlik)','дательный','творительный'], a:1},
  {q:'"Kimga? nimaga?" savoliga javob beruvchi kelishik qaysi?', opts:['родительный','винительный','дательный','предложный'], a:2},
  {q:'"Katta" so\u2019zining ruscha tarjimasi qaysi?', opts:['маленький','большой','новый','быстро'], a:1},
  {q:'"Do svidaniya" iborasi qanday holatda ishlatiladi?', opts:['tanishuvda','xayrlashuvda (rasmiy)','tashakkurda','uzr so\u2019rashda'], a:1},
  {q:'Erkak jinsidagi sifat (мужской род) qanday tugaydi?', opts:['-ая','-ое','-ый / -ий','-ые'], a:2},
  {q:'"Bugun" so\u2019zi rus tilida qanday aytiladi?', opts:['завтра','вчера','сегодня','сейчас'], a:2},
  {q:'"Собака" so\u2019zi nimani anglatadi?', opts:['mushuk','it','ot','qush'], a:1},
  {q:'"Qizil" rangining ruscha varianti qaysi?', opts:['синий','жёлтый','красный','зелёный'], a:2},
  {q:'"Врач" so\u2019zi qaysi kasbni anglatadi?', opts:['o\u2019qituvchi','shifokor','muhandis','haydovchi'], a:1},
  {q:'"Uy" so\u2019zining ruscha tarjimasi qaysi?', opts:['стол','окно','дом','дверь'], a:2},
];

const ALPHABET = [
  ['А','а','o\u2019zbekcha "a" ga yaqin'], ['Б','be','"b" tovushi'], ['В','ve','"v" tovushi'],
  ['Г','ge','"g" tovushi'], ['Д','de','"d" tovushi'], ['Е','ye','"ye" (йе)'],
  ['Ё','yo','"yo" tovushi'], ['Ж','zhe','yumshoq "j"'], ['З','ze','"z" tovushi'],
  ['И','i','"i" tovushi'], ['Й','i kratkoye','qisqa "y"'], ['К','ka','"k" tovushi'],
  ['Л','el','"l" tovushi'], ['М','em','"m" tovushi'], ['Н','en','"n" tovushi'],
  ['О','o','"o" tovushi'], ['П','pe','"p" tovushi'], ['Р','er','til uchi "r"'],
  ['С','es','"s" tovushi'], ['Т','te','"t" tovushi'], ['У','u','"u" tovushi'],
  ['Ф','ef','"f" tovushi'], ['Х','kha','"x" tovushi'], ['Ц','tse','"ts" birikmasi'],
  ['Ч','che','"ch" tovushi'], ['Ш','sha','qattiq "sh"'], ['Щ','shcha','yumshoq "shch"'],
  ['Ъ','tvyordy znak','qattiqlik belgisi (tovushsiz)'], ['Ы','y','o\u2019ziga xos "i"'],
  ['Ь','myagky znak','yumshoqlik belgisi (tovushsiz)'], ['Э','e','"e" tovushi'],
  ['Ю','yu','"yu" tovushi'], ['Я','ya','"ya" tovushi'],
];

/* ============ ICONS (original line-art SVGs) ============ */
const ICONS = {
  'Barchasi': `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/></svg>`,
  'Salomlashish': `<svg viewBox="0 0 24 24"><path d="M8 12c0-3 2-5 4-6 0 2 1 3 2 3 1-2 2-2 3-1 1 1 0 3-1 4"/><path d="M4 18c2-3 4-4 7-4s6 2 9 1"/><path d="M4 20.5c1.5-1 3-1 4 0"/></svg>`,
  'Oila': `<svg viewBox="0 0 24 24"><circle cx="8" cy="7" r="2.6"/><circle cx="16" cy="7" r="2.6"/><path d="M3.5 19c0-3.5 2-5.5 4.5-5.5s4.5 2 4.5 5.5"/><path d="M11.5 19c0-3.5 2-5.5 4.5-5.5s4.5 2 4.5 5.5"/></svg>`,
  'Ovqat': `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/></svg>`,
  'Raqamlar': `<svg viewBox="0 0 24 24"><path d="M5 8l2-2v12M12 6h4a2 2 0 0 1 0 4l-4 6h6M4 15h4v4H4z"/></svg>`,
  "Fe'llar": `<svg viewBox="0 0 24 24"><path d="M4 12h13M12 6l7 6-7 6"/></svg>`,
  'Sifatlar': `<svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"/></svg>`,
  'Vaqt': `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/></svg>`,
  'Ranglar': `<svg viewBox="0 0 24 24"><path d="M12 3.5A8.5 8.5 0 1 0 12 20.5c1.2 0 2-1 2-2.1 0-.6-.2-1-.5-1.4-.3-.4-.5-.8-.5-1.4 0-1.1.9-2 2-2h1.9c1.8 0 3.1-1.6 3.1-3.5C20 6 16.4 3.5 12 3.5z"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="9.5" cy="7" r="1"/><circle cx="14.5" cy="7" r="1"/><circle cx="16.7" cy="10.3" r="1"/></svg>`,
  'Hayvonlar': `<svg viewBox="0 0 24 24"><ellipse cx="12" cy="15" rx="5" ry="4"/><circle cx="7" cy="8" r="1.6"/><circle cx="11" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="17.5" cy="9" r="1.6"/></svg>`,
  'Uy-ro\u2019zg\u2019or': `<svg viewBox="0 0 24 24"><path d="M4 11l8-6.5L20 11"/><path d="M6 10v9h12v-9"/><path d="M10 19v-5h4v5"/></svg>`,
  'Kiyim': `<svg viewBox="0 0 24 24"><path d="M9 4l3 2 3-2 4 3-2.5 3L15 9v11H9V9l-1.5 1L5 7z"/></svg>`,
  'Kasblar': `<svg viewBox="0 0 24 24"><rect x="3.5" y="8" width="17" height="11" rx="1.5"/><path d="M8.5 8V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2"/><path d="M3.5 13h17"/></svg>`,
  'Shahar': `<svg viewBox="0 0 24 24"><path d="M4 20V9l4-3v3l4-3v3l4-3v14z"/><path d="M16 20V6l4 3v11z"/></svg>`,
  'His-tuyg\u2019u': `<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10.2C5 6.6 7 5 9.2 5c1.3 0 2.4.7 2.8 1.7C12.4 5.7 13.5 5 14.8 5 17 5 19 6.6 19 9.8 19 15.6 12 20 12 20z"/></svg>`,
  'gender': `<svg viewBox="0 0 24 24"><circle cx="9" cy="14" r="5.2"/><path d="M12.7 10.3L18 5M18 5h-4M18 5v4"/></svg>`,
  'clock': `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/></svg>`,
  'people': `<svg viewBox="0 0 24 24"><circle cx="8.5" cy="8" r="3"/><circle cx="16" cy="9" r="2.4"/><path d="M3 19c0-3.6 2.5-5.6 5.5-5.6S14 15.4 14 19"/><path d="M14.5 19c0-2.7 1.7-4.5 4-4.5S22 16.3 22 19"/></svg>`,
  'table': `<svg viewBox="0 0 24 24"><rect x="3.5" y="4.5" width="17" height="15" rx="1.5"/><path d="M3.5 9.5h17M9 4.5v15M15 4.5v15"/></svg>`,
  'numbers': `<svg viewBox="0 0 24 24"><path d="M5 8l2-2v12M12 6h4a2 2 0 0 1 0 4l-4 6h6M4 15h4v4H4z"/></svg>`,
  'star': `<svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"/></svg>`,
};
function icon(name, cls){ return `<span class="${cls}">${ICONS[name] || ICONS['Barchasi']}</span>`; }

/* ============ NAV ============ */
const tabs = document.querySelectorAll('#tabs button');
tabs.forEach(btn=>btn.addEventListener('click', ()=>goTo(btn.dataset.view)));
function goTo(view){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  document.getElementById('view-'+view).classList.add('active');
  tabs.forEach(b=>b.classList.toggle('active', b.dataset.view===view));
  window.scrollTo({top:0, behavior:'smooth'});
}

/* ============ STATS ============ */
document.getElementById('stat-words').textContent = VOCAB.length;
document.getElementById('stat-topics').textContent = GRAMMAR.length;
document.getElementById('stat-questions').textContent = QUIZ.length;

/* ============ FLASHCARDS ============ */
let activeCat = 'Barchasi';
let activeLvl = 'Barchasi';
let deck = [...VOCAB];
let idx = 0;

const cats = ['Barchasi', ...new Set(VOCAB.map(v=>v.cat))];
const lvls = ['Barchasi', ...new Set(VOCAB.map(v=>v.lvl))];

function renderFilters(){
  const catBox = document.getElementById('cat-filters');
  catBox.innerHTML = cats.map(c=>`<button class="chip ${c===activeCat?'active':''}" data-cat="${c}">${icon(c,'chip-icon')}${c}</button>`).join('');
  catBox.querySelectorAll('.chip').forEach(ch=>ch.onclick=()=>{ activeCat=ch.dataset.cat; buildDeck(); renderFilters(); });

  const lvlBox = document.getElementById('lvl-filters');
  lvlBox.innerHTML = lvls.map(l=>`<button class="chip ${l===activeLvl?'active':''}" data-lvl="${l}">${l}</button>`).join('');
  lvlBox.querySelectorAll('.chip').forEach(ch=>ch.onclick=()=>{ activeLvl=ch.dataset.lvl; buildDeck(); renderFilters(); });
}

function buildDeck(){
  deck = VOCAB.filter(v =>
    (activeCat==='Barchasi' || v.cat===activeCat) &&
    (activeLvl==='Barchasi' || v.lvl===activeLvl)
  );
  idx = 0;
  showCard();
}

function showCard(){
  const flash = document.getElementById('flash');
  flash.classList.remove('flipped');
  if(deck.length===0){
    document.getElementById('frontWord').textContent = '—';
    document.getElementById('backWord').textContent = '—';
    document.getElementById('backTranslit').textContent = '';
    document.getElementById('cardProgress').textContent = '0 / 0';
    document.getElementById('frontTag').textContent = "TOPILMADI";
    document.getElementById('frontIcon').innerHTML = ICONS['Barchasi'];
    document.getElementById('backIcon').innerHTML = ICONS['Barchasi'];
    return;
  }
  const item = deck[idx];
  document.getElementById('frontTag').textContent = item.cat.toUpperCase();
  document.getElementById('frontIcon').innerHTML = ICONS[item.cat] || ICONS['Barchasi'];
  document.getElementById('backIcon').innerHTML = ICONS[item.cat] || ICONS['Barchasi'];
  document.getElementById('frontWord').textContent = item.ru;
  document.getElementById('backWord').textContent = item.uz;
  document.getElementById('backTranslit').textContent = item.translit;
  document.getElementById('cardProgress').textContent = `${idx+1} / ${deck.length}`;
}

function flipCard(){
  if(deck.length===0) return;
  document.getElementById('flash').classList.toggle('flipped');
}
function nextCard(e){ e.stopPropagation(); if(deck.length===0) return; idx=(idx+1)%deck.length; showCard(); }
function prevCard(e){ e.stopPropagation(); if(deck.length===0) return; idx=(idx-1+deck.length)%deck.length; showCard(); }

renderFilters();
buildDeck();

/* ============ GRAMMAR ============ */
const grammarList = document.getElementById('grammarList');
grammarList.innerHTML = GRAMMAR.map((g,i)=>`
  <div class="acc-item" id="acc-${i}">
    <div class="acc-head" onclick="toggleAcc(${i})">
      <div style="display:flex; align-items:center;">
        ${icon(g.icon,'acc-icon')}
        <span class="n mono" style="margin-left:12px">${String(i+1).padStart(2,'0')}</span>
        <h3 style="display:inline">${g.title}</h3><span class="lvl">${g.lvl}</span>
      </div>
      <span class="plus">+</span>
    </div>
    <div class="acc-body"><div class="acc-body-in">${g.body}</div></div>
  </div>
`).join('');
function toggleAcc(i){
  document.getElementById('acc-'+i).classList.toggle('open');
}

/* ============ QUIZ ============ */
let qIndex = 0, qScore = 0, qAnswered = false;
function renderQuiz(){
  const box = document.getElementById('quizBox');
  if(qIndex >= QUIZ.length){
    box.innerHTML = `
      <div class="result">
        <div class="big">${qScore} / ${QUIZ.length}</div>
        <p>${qScore===QUIZ.length ? "Zo'r natija! Barcha savollarga to'g'ri javob berdingiz." : "Yaxshi urinish! Yana bir bor mashq qilib ko'ring."}</p>
        <div class="quiz-footer" style="justify-content:center; margin-top:22px;">
          <button class="btn primary" onclick="restartQuiz()">Qayta boshlash</button>
        </div>
      </div>`;
    return;
  }
  const item = QUIZ[qIndex];
  qAnswered = false;
  box.innerHTML = `
    <div class="quiz-top">
      <span class="qn mono">SAVOL ${qIndex+1} / ${QUIZ.length}</span>
      <span class="score mono">BALL: ${qScore}</span>
    </div>
    <div class="qbar"><div class="qbar-fill" style="width:${(qIndex/QUIZ.length)*100}%"></div></div>
    <div class="qtext">${item.q}</div>
    <div class="options">
      ${item.opts.map((o,i)=>`<button class="opt" data-i="${i}" onclick="answerQuiz(${i})">${o}</button>`).join('')}
    </div>
    <div class="quiz-footer">
      <button class="btn ghost" id="nextQBtn" style="display:none" onclick="nextQuiz()">Keyingi →</button>
    </div>
  `;
}
function answerQuiz(i){
  if(qAnswered) return;
  qAnswered = true;
  const item = QUIZ[qIndex];
  const opts = document.querySelectorAll('.opt');
  opts.forEach((o,idx2)=>{
    o.disabled = true;
    if(idx2===item.a) o.classList.add('correct');
    else if(idx2===i) o.classList.add('wrong');
  });
  if(i===item.a) qScore++;
  document.getElementById('nextQBtn').style.display = 'inline-block';
  document.querySelector('.score').textContent = 'BALL: '+qScore;
}
function nextQuiz(){ qIndex++; renderQuiz(); }
function restartQuiz(){ qIndex=0; qScore=0; renderQuiz(); }
renderQuiz();

/* ============ ALPHABET ============ */
document.getElementById('alphaGrid').innerHTML = ALPHABET.map(([up,name,note])=>`
  <div class="letter-card">
    <div class="lg">${up}${up.toLowerCase()!==up ? '' : ''}</div>
    <div class="lname mono">${name}</div>
    <div class="lnote">${note}</div>
  </div>
`).join('');