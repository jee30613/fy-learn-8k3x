# -*- coding: utf-8 -*-
# 產生 src/banks/en7gept.json：全民英檢初級說寫（舊稱複試）練習，七個單元。
# 題型依 LTTC 公布的初級說寫測驗：寫作＝句子改寫、句子合併、重組、看圖寫作（三張連環圖約 50 字）；
# 口說＝複誦、朗讀句子與短文、回答問題。題目全部自編，沒有抄官方或書商試題。
# 用法：python3 src/tools/gen_gept.py
import json, os

H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
units = []

def U(i, name, tag, qs, **k):
    u = {"id": i, "grade": 7, "name": name, "tag": tag, "solo": 1, "qs": qs}
    u.update(k)
    units.append(u)

# ---------- 寫作一：句子改寫（打字） ----------
# (原句, 要求, 提示開頭, [可接受答案], 解說)
RW = [
 ("Amy goes to school by bus.", "改成問句", "Does ___?", ["Does Amy go to school by bus?"], "一般動詞現在式問句：Does ＋ 主詞 ＋ 原形動詞。goes 要改回 go。"),
 ("Tom plays basketball every day.", "用 yesterday 改成過去式", "Tom ___ yesterday.", ["Tom played basketball yesterday."], "yesterday 是過去時間，plays 改成過去式 played，every day 拿掉。"),
 ("My sister likes cats.", "改成否定句", "My sister ___.", ["My sister does not like cats.", "My sister doesn't like cats."], "第三人稱單數否定：does not（doesn't）＋ 原形動詞 like。"),
 ("They are watching TV now.", "改成問句", "Are ___?", ["Are they watching TV now?"], "現在進行式問句：把 be 動詞 Are 移到句首。"),
 ("He is reading a book.", "用 at eight last night 改寫", "He ___ at eight last night.", ["He was reading a book at eight last night."], "過去某個時間點正在做的事，用過去進行式 was ＋ V-ing。"),
 ("There is a cat under the table.", "把 a cat 改成 two cats", "There ___.", ["There are two cats under the table."], "There is ＋ 單數；There are ＋ 複數。cat 要加 s。"),
 ("Mary has three pencils.", "針對 three 提問", "How many ___?", ["How many pencils does Mary have?"], "問數量：How many ＋ 複數名詞 ＋ does ＋ 主詞 ＋ have？has 要改回 have。"),
 ("The movie starts at seven.", "針對 at seven 提問", "What time ___?", ["What time does the movie start?"], "問時間：What time ＋ does ＋ 主詞 ＋ 原形動詞？starts 改回 start。"),
 ("They went to the zoo last Sunday.", "改成問句", "Did ___?", ["Did they go to the zoo last Sunday?"], "過去式問句：Did ＋ 主詞 ＋ 原形動詞。went 要改回 go。"),
 ("Peter is taller than John.", "用 John 開頭，意思不變", "John ___.", ["John is shorter than Peter."], "Peter 比 John 高，就是 John 比 Peter 矮：shorter than。"),
 ("This book is very interesting.", "用 What 寫感嘆句", "What ___!", ["What an interesting book this is!", "What an interesting book!"], "What ＋ a/an ＋ 形容詞 ＋ 名詞（＋ 主詞 ＋ 動詞）！interesting 母音開頭用 an。"),
 ("Lisa will visit her grandma tomorrow.", "改成問句", "Will ___?", ["Will Lisa visit her grandma tomorrow?"], "未來式問句：把 Will 移到句首。"),
 ("Jack is going to buy a new bike.", "針對 a new bike 提問", "What ___?", ["What is Jack going to buy?"], "問「要買什麼」：What ＋ is ＋ 主詞 ＋ going to ＋ 原形動詞？"),
 ("Sam ate dinner at home.", "改成否定句", "Sam ___.", ["Sam did not eat dinner at home.", "Sam didn't eat dinner at home."], "過去式否定：did not（didn't）＋ 原形動詞，ate 改回 eat。"),
 ("You should be quiet in the library.", "改成祈使句", "Please ___.", ["Please be quiet in the library."], "祈使句用原形動詞開頭，be 動詞的原形就是 be。"),
 ("Don't run in the classroom.", "用 must not 改寫", "You ___.", ["You must not run in the classroom.", "You mustn't run in the classroom."], "must not（mustn't）＋ 原形動詞，表示「不可以」。"),
 ("Linda is fourteen years old.", "針對 fourteen years old 提問", "How old ___?", ["How old is Linda?"], "問年紀：How old ＋ be 動詞 ＋ 主詞？"),
 ("The shoes are 900 dollars.", "針對價錢提問", "How much ___?", ["How much are the shoes?"], "問價錢：How much ＋ be 動詞 ＋ 主詞？shoes 是複數用 are。"),
 ("The children are in the park.", "針對 in the park 提問", "Where ___?", ["Where are the children?"], "問地點：Where ＋ be 動詞 ＋ 主詞？"),
 ("Mr. Wang teaches English.", "改成問句", "Does ___?", ["Does Mr. Wang teach English?"], "Does ＋ 主詞 ＋ 原形動詞，teaches 改回 teach。"),
 ("It rained yesterday.", "改成否定句", "It ___.", ["It did not rain yesterday.", "It didn't rain yesterday."], "過去式否定：did not ＋ 原形動詞 rain。"),
 ("My mother is cooking dinner.", "針對 cooking dinner 提問（問「妳媽媽在做什麼」）", "What ___?", ["What is your mother doing?"], "問正在做什麼：What ＋ is ＋ 主詞 ＋ doing？對方說 my mother，問的人要說 your mother。"),
 ("Ann was at the library last night.", "改成問句", "Was ___?", ["Was Ann at the library last night?"], "be 動詞過去式問句：把 Was 移到句首。"),
 ("This bag is mine.", "改成 This is ___ 的句子", "This is ___.", ["This is my bag."], "mine 等於 my bag，所以 This is my bag。"),
 ("He usually walks to school.", "針對 walks 提問（問怎麼上學）", "How ___?", ["How does he usually go to school?", "How does he go to school?"], "問交通方式：How ＋ does ＋ 主詞 ＋ go to school？"),
 ("Bob can play the guitar.", "改成問句", "Can ___?", ["Can Bob play the guitar?"], "助動詞 can 的問句：把 Can 移到句首，動詞不變。"),
 ("The weather is nice today.", "用 How 寫感嘆句", "How ___!", ["How nice the weather is today!", "How nice the weather is!"], "How ＋ 形容詞 ＋ 主詞 ＋ 動詞！"),
 ("She bought some apples.", "改成問句", "Did ___?", ["Did she buy any apples?", "Did she buy some apples?"], "Did ＋ 主詞 ＋ 原形動詞 buy；問句裡 some 通常改成 any。"),
 ("Eric is the tallest boy in the class.", "用 than 改寫，意思不變", "Eric is taller ___.", ["Eric is taller than any other boy in the class.", "Eric is taller than the other boys in the class.", "Eric is taller than all the other boys in the class."], "最高級可以改成比較級：taller than any other ＋ 單數名詞。"),
 ("I watch TV after dinner.", "用 last night 改成過去式", "I ___ last night.", ["I watched TV after dinner last night."], "last night 是過去時間，watch 改成 watched。"),
 ("Let's go to the beach.", "用 Why don't we 改寫", "Why don't we ___?", ["Why don't we go to the beach?"], "Why don't we ＋ 原形動詞？也是「我們要不要…」的提議。"),
]
qs = []
for s, ins, h, a, ex in RW:
    qs.append({"t": "wr", "k": "改寫", "q": s, "ins": ins, "h": h, "a": a, "ex": ex})
U("gw1", "英檢・寫作 句子改寫", "全民英檢初級說寫・依題目要求改寫句子（打字）", qs)

# ---------- 寫作二：句子合併（打字） ----------
CB = [
 ("I was tired.", "I went to bed early.", "so", ["I was tired, so I went to bed early."], "so 前面是原因，後面是結果：我累了，所以早睡。"),
 ("Amy likes dogs.", "She doesn't like cats.", "but", ["Amy likes dogs, but she doesn't like cats.", "Amy likes dogs, but she does not like cats.", "Amy likes dogs but not cats."], "but 連接意思相反的兩句。"),
 ("It was raining.", "We stayed at home.", "because", ["We stayed at home because it was raining.", "Because it was raining, we stayed at home."], "because 後面接原因：因為下雨，我們待在家。"),
 ("I have a friend.", "He lives in Japan.", "who", ["I have a friend who lives in Japan."], "who 代替前面的人（a friend），把 He 換成 who。"),
 ("Ken plays the piano.", "Ken sings songs.", "and", ["Ken plays the piano and sings songs.", "Ken plays the piano, and he sings songs.", "Ken plays the piano and he sings songs."], "主詞一樣時，and 可以直接連接兩個動作。"),
 ("You can take a bus.", "You can take a taxi.", "or", ["You can take a bus or a taxi.", "You can take a bus or take a taxi."], "or 表示「或」，相同的部分不用重複。"),
 ("I finished my homework.", "I watched TV.", "after", ["I watched TV after I finished my homework.", "After I finished my homework, I watched TV."], "after 後面接先發生的事：寫完功課之後才看電視。"),
 ("Wash your hands.", "You eat.", "before", ["Wash your hands before you eat.", "Before you eat, wash your hands."], "before 後面接後發生的事：吃飯前先洗手。"),
 ("Mary is tall.", "Her sister is tall, too.", "Both ... and", ["Both Mary and her sister are tall.", "Both Mary and Mary's sister are tall."], "Both A and B 是兩個人，be 動詞用複數 are。"),
 ("I don't like carrots.", "My brother doesn't like carrots.", "either", ["I don't like carrots, and my brother doesn't either.", "I don't like carrots, and my brother doesn't like them either.", "I don't like carrots, and my brother doesn't like carrots either."], "否定句的「也不」用 either，肯定句的「也」才用 too。"),
 ("My mom came home.", "I was doing my homework.", "when", ["I was doing my homework when my mom came home.", "When my mom came home, I was doing my homework."], "when 接「那時候發生的事」，正在做的事用過去進行式。"),
 ("This is the book.", "I bought it yesterday.", "that", ["This is the book that I bought yesterday.", "This is the book which I bought yesterday."], "that 代替 the book，所以後面的 it 要拿掉。"),
 ("Jack runs fast.", "Bill runs faster.", "than", ["Bill runs faster than Jack.", "Bill runs faster than Jack does."], "比較兩個人：比較級 ＋ than。"),
 ("It is cold today.", "Put on your coat.", "so", ["It is cold today, so put on your coat.", "It's cold today, so put on your coat."], "so 後面接結果：今天很冷，所以穿上外套。"),
 ("The test was hard.", "I passed it.", "but", ["The test was hard, but I passed it."], "考試很難，但是我通過了：意思轉折用 but。"),
 ("Do you want tea?", "Do you want coffee?", "or", ["Do you want tea or coffee?"], "選擇疑問句：A or B？"),
 ("He was sick.", "He didn't go to school.", "so", ["He was sick, so he didn't go to school.", "He was sick, so he did not go to school."], "生病是原因，沒上學是結果，用 so。"),
 ("I will call you.", "I get home.", "when", ["I will call you when I get home.", "When I get home, I will call you.", "I'll call you when I get home.", "When I get home, I'll call you."], "when 子句說未來的事，用現在式 get，不用 will get。"),
 ("Sally is a girl.", "She has long hair.", "with", ["Sally is a girl with long hair."], "with 表示「有…的」：a girl with long hair。"),
 ("The boy is my cousin.", "The boy is playing soccer.", "who", ["The boy who is playing soccer is my cousin."], "who 放在 the boy 後面說明是哪個男生。"),
 ("We can go to the park.", "It doesn't rain tomorrow.", "if", ["We can go to the park if it doesn't rain tomorrow.", "If it doesn't rain tomorrow, we can go to the park.", "We can go to the park if it does not rain tomorrow."], "if 表示「如果」，後面說未來的事也用現在式。"),
 ("Lucy is kind.", "Lucy is smart.", "and", ["Lucy is kind and smart."], "兩個形容詞用 and 連接，Lucy is 不用重複。"),
 ("Ben didn't eat breakfast.", "He got up late.", "because", ["Ben didn't eat breakfast because he got up late.", "Because he got up late, Ben didn't eat breakfast.", "Ben did not eat breakfast because he got up late."], "because 後面接原因：起床太晚。"),
 ("Peter bought a hat.", "It is red.", "把形容詞放進第一句", ["Peter bought a red hat."], "形容詞放在名詞前面：a red hat。"),
 ("There is a park near my house.", "It is big.", "把形容詞放進第一句", ["There is a big park near my house."], "形容詞放在名詞前面：a big park。"),
 ("Can you tell me?", "Where is the station?", "合併成一句問句", ["Can you tell me where the station is?"], "問句放在另一句裡面時，要改成直述句的順序：where the station is。"),
 ("My dad is a doctor.", "My mom is a doctor, too.", "Both ... and", ["Both my dad and my mom are doctors.", "Both my mom and my dad are doctors."], "兩個人都是醫生，doctor 要改複數 doctors。"),
 ("I like summer.", "I can swim in summer.", "because", ["I like summer because I can swim.", "I like summer because I can swim in summer."], "because 後面接喜歡的原因。"),
 ("Jane went to the store.", "She wanted to buy some milk.", "to", ["Jane went to the store to buy some milk."], "to ＋ 原形動詞表示目的：去商店「為了」買牛奶。"),
 ("The bus was late.", "We waited for an hour.", "so", ["The bus was late, so we waited for an hour."], "公車遲到是原因，等了一小時是結果。"),
]
qs = []
for s1, s2, w, a, ex in CB:
    qs.append({"t": "wr", "k": "合併", "q": s1 + " " + s2, "ins": "用 " + w + " 合併" if not w.startswith("把") and not w.startswith("合併") else w, "h": "", "a": a, "ex": ex})
U("gw2", "英檢・寫作 句子合併", "全民英檢初級說寫・把兩句合併成一句（打字）", qs)

# ---------- 寫作三：重組（點字卡） ----------
# (情境句, 字卡（正確順序）, 句尾標點, 其他也對的排法)
OD = [
 ("Amy is hungry.", ["She", "wants", "something", "to eat"], ".", [], "something to eat：一些吃的東西，to eat 放在 something 後面。"),
 ("Tom is a good student.", ["He", "is", "never", "late for school"], ".", [], "頻率副詞 never 放在 be 動詞後面。"),
 ("What are you doing?", ["I", "am", "looking for", "my keys"], ".", [], "現在進行式 am looking for：正在找。"),
 ("Is the park far?", ["It", "takes", "ten minutes", "to walk", "there"], ".", [], "It takes ＋ 時間 ＋ to ＋ 動詞：做某事要花多久。"),
 ("Can I help you?", ["I", "would like", "a cup of", "hot tea"], ".", [], "would like 是「想要」的禮貌說法；a cup of ＋ 飲料。"),
 ("How was the movie?", ["It", "was", "more exciting", "than", "I thought"], ".", [], "比較級 more exciting than：比我想的更刺激。"),
 ("Ben has a new bike.", ["His father", "bought", "it", "for him", "last week"], ".", [], "buy something for someone：買東西給某人。"),
 ("Why are you late?", ["I", "missed", "the bus", "this morning"], ".", [], "miss the bus：沒趕上公車。"),
 ("Let's play outside.", ["It", "is", "too hot", "to go", "out now"], ".", [], "too ＋ 形容詞 ＋ to ＋ 動詞：太…而不能…。"),
 ("Do you know Mr. Lee?", ["He", "is", "the teacher", "who", "teaches", "us music"], ".", [], "who teaches us music 說明是哪一位老師。"),
 ("Where did you go yesterday?", ["I", "went", "to the museum", "with my class"], ".", ["I went with my class to the museum"], "過去式 went；地點和同伴的位置可以互換。"),
 ("Who is that girl?", ["She", "is", "the new student", "from Japan"], ".", [], "from Japan 放在名詞後面說明是哪裡來的。"),
 ("What do you want to be?", ["I", "want", "to be", "a nurse", "in the future"], ".", [], "want to be ＋ 職業：想當…。"),
 ("How often do you exercise?", ["I", "jog", "in the park", "three times", "a week"], ".", ["I jog three times a week in the park"], "three times a week：一週三次，通常放句尾。"),
 ("This box is heavy.", ["Could you", "help me", "carry", "it", "upstairs"], "?", [], "help ＋ 人 ＋ 原形動詞：幫某人做某事。"),
 ("It's Mom's birthday tomorrow.", ["Let's", "make", "a card", "for her"], ".", [], "Let's ＋ 原形動詞：我們一起…吧。"),
 ("The test is next Monday.", ["I", "have to", "study", "hard", "this weekend"], ".", [], "have to ＋ 原形動詞：必須。"),
 ("Your room is so clean!", ["I", "cleaned", "it", "all morning"], ".", [], "all morning：一整個早上。"),
 ("Is Kevin home?", ["No,", "he", "went", "to the library", "an hour ago"], ".", [], "an hour ago：一小時前，配過去式 went。"),
 ("What happened to your leg?", ["I", "fell down", "when I was", "riding", "my bike"], ".", [], "when I was riding：騎車的時候（過去進行式）。"),
 ("Which season do you like?", ["I", "like", "winter", "best", "because", "it is cool"], ".", [], "like ... best：最喜歡；because 接原因。"),
 ("How do you go to school?", ["My mother", "drives", "me", "to school", "every day"], ".", [], "drive someone to school：開車送某人上學。"),
 ("Did you finish the book?", ["Not yet.", "I", "will finish", "it", "tonight"], ".", [], "Not yet：還沒；will finish 表示等一下會做。"),
 ("Where is the bookstore?", ["It is", "across from", "the post office", "on Main Street"], ".", [], "across from：在…對面。"),
 ("What time is it?", ["It is", "a quarter", "to", "eight"], ".", [], "a quarter to eight：差十五分八點，就是 7:45。"),
 ("Whose umbrella is this?", ["I", "think", "it", "is", "Jenny's"], ".", [], "I think ＋ 句子：我想…；Jenny's 是「Jenny 的」。"),
 ("What's the weather like?", ["It", "is", "going to", "rain", "this afternoon"], ".", [], "be going to ＋ 原形動詞：快要、打算。"),
 ("Do you have any pets?", ["I", "have", "two dogs", "and", "a bird"], ".", ["I have a bird and two dogs"], "and 連接兩樣東西，順序可以互換。"),
 ("Why do you like Mr. Chen?", ["He", "always", "tells", "us", "funny stories"], ".", [], "tell ＋ 人 ＋ 事：告訴某人某事；always 放在一般動詞前。"),
 ("What did you buy?", ["I", "bought", "a pair of", "shoes", "for my brother"], ".", [], "a pair of shoes：一雙鞋。"),
]
qs = []
for ctx, w, end, alt, ex in OD:
    qs.append({"t": "order", "q": ctx, "zh": ctx, "w": w, "end": end, "alt": alt, "ex": ex})
U("gw3", "英檢・寫作 重組", "全民英檢初級說寫・看前一句，把字卡排成回應的句子", qs)

# ---------- 寫作四：看圖寫作（連環圖，約 50 字） ----------
PW = [
 ("上週日，Ben 和家人開車去海邊。", ["一家人坐車到海邊", "Ben 和妹妹一起堆了一個大沙堡", "一個大浪把沙堡沖走，大家都笑了"],
  "Last Sunday, Ben and his family went to the beach by car. When they got there, Ben and his sister built a big sandcastle together. They were very proud of it. Suddenly, a big wave came and washed it away. Everyone laughed, and they decided to build a new one."),
 ("昨天放學時，Amy 在路上看到一隻小狗。", ["下雨天，一隻小狗在路邊發抖", "穿黃色雨衣的 Amy 用雨傘幫牠遮雨，把牠抱回家", "媽媽幫小狗洗澡，大家都很開心"],
  "Yesterday after school, it was raining. Amy was wearing her yellow raincoat. On her way home, she saw a little dog on the street. It was wet and cold. Amy held her umbrella over the dog and carried it home. Her mother gave the dog a warm bath. The dog looked happy, and so did Amy."),
 ("上週六早上，Tom 要去參加朋友的生日派對。", ["鬧鐘響了，Tom 還在睡", "他醒來發現快遲到了，匆忙跑出門", "到了派對才發現禮物忘在家裡，他很不好意思"],
  "Last Saturday morning, Tom was going to his friend's birthday party. His alarm clock rang, but he didn't hear it. When he woke up, it was almost ten. He ran out of the house in a hurry. At the party, he found that he forgot the gift at home. He felt embarrassed."),
 ("上個月，Lisa 的班上在園遊會擺攤。", ["同學們一起做珍珠奶茶", "很多人排隊來買", "飲料全部賣完，他們把錢捐給動物之家"],
  "Last month, Lisa's class had a stand at the school fair. Lisa and her classmates made bubble tea together. Their bubble tea was very popular, and many people waited in line to buy it. In the end, they sold all of it. They gave the money to an animal shelter."),
 ("昨天晚上，Ken 在寫功課。", ["Ken 在書桌前寫功課", "突然停電，四周一片黑", "全家點了蠟燭，一起聊天說故事"],
  "Last night, Ken was doing his homework at his desk. Suddenly, all the lights went out because there was no power. It was very dark, and Ken couldn't see anything. His father found some candles. The whole family sat together, talked, and told stories. They had a good time."),
 ("上週末，Jenny 和爸爸去公園騎腳踏車。", ["Jenny 和爸爸在公園騎腳踏車", "Jenny 跌倒了，膝蓋受傷", "爸爸照顧她的膝蓋，兩人坐在長椅上吃冰淇淋"],
  "Last weekend, Jenny and her father rode their bikes in the park. Jenny rode too fast and fell down. She hurt her knee and started to cry. Her father took care of her knee. Then they sat on a bench and ate ice cream together. Jenny felt much better and smiled again."),
]
qs = []
for i, (zh, p, m) in enumerate(PW):
    qs.append({"t": "pw", "zh": zh, "p": p, "img": "pw%d" % (i + 1), "m": m,
               "ex": "三張圖都要寫到、用過去式、約 50 字。範文只是參考，意思對、句子通順就好。"})
U("gw4", "英檢・寫作 看圖寫作", "全民英檢初級說寫・看三張連環圖寫約 50 字短文（自己對照範文）", qs)

# ---------- 口說一：複誦 ----------
REP = ["I have a math test tomorrow.", "Please close the window.", "My brother is good at drawing.", "What time does the store open?",
 "We are going to the beach this weekend.", "She usually walks to school.", "Don't forget to bring your umbrella.", "How much is this T-shirt?",
 "My grandma lives in the countryside.", "Can you help me carry this box?", "The library is next to the post office.", "I ate noodles for lunch today.",
 "It is cold and windy outside.", "Let's meet at the train station.", "He plays basketball after school.", "Turn left at the next corner.",
 "Where did you buy that hat?", "My favorite subject is science.", "The movie was really exciting.", "Could you speak more slowly, please?",
 "There are thirty students in my class.", "We had a great time at the party.", "I'm going to visit my uncle.", "Is this seat taken?",
 "Remember to turn off the lights.", "My dog likes to sleep on the sofa.", "Which bus goes to the zoo?", "The cake smells sweet.",
 "I will call you later tonight.", "Happy birthday! Here is a gift for you."]
qs = [{"t": "sp", "m": "rep", "s": s, "ex": "考試時每句會播兩次，聽完馬上照著說。注意句尾語調：問句（Yes/No 問句）尾音上揚。"} for s in REP]
U("gs1", "英檢・口說 複誦", "全民英檢初級說寫・聽一句，照著說一次", qs)

# ---------- 口說二：朗讀句子與短文 ----------
RD = ["My family usually eats dinner together at seven.", "Kevin forgot his homework, so the teacher was unhappy.", "Would you like some more rice?",
 "The weather report says it will rain this afternoon.", "Lisa practices the piano for an hour every day.", "Excuse me, how can I get to the nearest bus stop?",
 "We should recycle bottles and paper to protect the earth.", "My cousin is two years older than I am.", "What a beautiful day it is!",
 "Thank you for inviting me to your birthday party.", "The museum is closed on Mondays.", "I'm sorry, but I can't go with you tomorrow.",
 "Our school sports day is next Friday.", "Grandpa told us an interesting story last night.", "Please wash your hands before you eat.",
 "How long does it take to get there by train?", "My little sister is afraid of big dogs.", "There is a convenience store across the street.",
 "Peter was taking a shower when the phone rang.", "If you are tired, you should take a break.", "Jenny bought a pair of new shoes for the trip.",
 "Do you know who broke the window?", "The night market is always crowded on weekends.", "I would like to be a pilot in the future.",
 "Mom asked me to clean my room this morning.", "Which do you like better, summer or winter?", "The students are planting trees in the school garden.",
 "Ben's father works at a hospital in the city.", "It's dangerous to swim in the river alone.", "We moved to a new city when I was eight years old."]
PS = [
 "Every Saturday morning, I go to the park with my grandfather. He likes to walk around the lake, and I like to feed the ducks. After that, we buy breakfast from a small shop near the park. My grandfather always orders a cup of hot soy milk. I really enjoy our Saturday mornings.",
 "Last summer, my family took a trip to Hualien. We went by train because it was fast and comfortable. The mountains and the ocean were very beautiful. We rode bikes along the coast and ate fresh seafood. It was the best trip I have ever had.",
 "Our class has a pet fish named Bubbles. It lives in a big tank at the back of the classroom. Every day, one student feeds it and checks the water. Last week, it was my turn. I was careful not to give it too much food.",
 "Do you like to read? Our school library has many kinds of books. There are storybooks, comic books, and science books. Students can borrow three books at a time for two weeks. If you return a book late, you have to help clean the library.",
 "My mother is a nurse. She works at a hospital near our house. Sometimes she works at night, so she sleeps during the day. When she is busy, my brother and I help with the housework. We want to make her life easier.",
 "Yesterday was a rainy day, so we could not play outside. Our teacher let us play games in the classroom. First, we played a word game in English. Then we drew pictures of our dream houses. Everyone had fun, and nobody wanted to go home.",
 "Tom wants to save money for a new bike. He does not buy snacks or drinks after school anymore. He also helps his neighbor walk her dog every weekend. Now he has almost three thousand dollars. He thinks he can buy the bike next month.",
 "Welcome to our school! Our school is not very big, but it is clean and beautiful. There is a garden behind the library, and students grow vegetables there. We also have a new basketball court. Please enjoy your visit, and ask us if you have any questions.",
]
qs = [{"t": "sp", "m": "read", "s": s, "ex": "朗讀時注意斷句、重音和語調；問句和感嘆句的語氣要讀出來。"} for s in RD]
qs += [{"t": "sp", "m": "read", "long": 1, "s": s, "ex": "考試時短文和句子一起有一分鐘準備時間。逗號稍停、句號停久一點，不要一個字一個字唸。"} for s in PS]
U("gs2", "英檢・口說 朗讀", "全民英檢初級說寫・看句子或短文大聲唸", qs)

# ---------- 口說三：回答問題 ----------
AN = [
 ("What do you usually do on weekends?", ["I usually play basketball with my friends on weekends.", "I often help my mom clean the house on weekends."]),
 ("What did you eat for breakfast today?", ["I ate a sandwich and drank some milk.", "I had a rice ball and some soy milk."]),
 ("Who is your best friend? Why?", ["My best friend is Amy. She is kind and funny.", "My best friend is Ken because we both love soccer."]),
 ("How do you go to school?", ["I go to school by bus.", "My dad drives me to school every morning."]),
 ("What is your favorite food?", ["My favorite food is beef noodles. They are delicious.", "I like fried rice best."]),
 ("What time do you usually go to bed?", ["I usually go to bed at ten thirty.", "I go to bed at about eleven."]),
 ("Do you like rainy days? Why or why not?", ["No, I don't. I can't play outside on rainy days.", "Yes, I do. I like the sound of the rain."]),
 ("What do you want to be in the future?", ["I want to be a teacher because I like helping people.", "I want to be a doctor in the future."]),
 ("Where did you go last weekend?", ["I went to the night market with my family.", "I stayed at home and read some books."]),
 ("What is your favorite subject at school?", ["My favorite subject is English because it is interesting.", "I like science best."]),
 ("How many people are there in your family?", ["There are four people in my family.", "There are five people in my family: my parents, my two brothers, and me."]),
 ("What do you do when you feel tired?", ["I take a short nap or listen to music.", "I drink some water and go for a walk."]),
 ("What is the weather like today?", ["It is sunny and a little hot today.", "It is cloudy and cool today."]),
 ("Do you have any pets?", ["Yes, I have a cat. Her name is Mimi.", "No, I don't, but I want a dog."]),
 ("What do you like to do after school?", ["I like to read comic books after school.", "I like to play badminton with my classmates."]),
 ("Your friend is sick today. What will you say to your friend?", ["I'm sorry to hear that. Take care and get well soon.", "Take some medicine and get some rest."]),
 ("What sport do you like best? Why?", ["I like badminton best because it is fun and easy to play.", "I like swimming best because it keeps me healthy."]),
 ("How do you help at home?", ["I wash the dishes and take out the trash.", "I help my mom clean the living room."]),
 ("What did you do last night?", ["I did my homework and watched TV.", "I studied for my English test."]),
 ("Which season do you like best?", ["I like fall best because the weather is cool.", "I like summer best because I can go swimming."]),
 ("What will you do this summer vacation?", ["I will visit my grandparents in the countryside.", "I am going to take a swimming class."]),
 ("You want to borrow a pen from a classmate. What do you say?", ["Excuse me, can I borrow your pen, please?", "May I use your pen for a minute?"]),
 ("Who cooks dinner in your family?", ["My mom usually cooks dinner, and sometimes my dad helps.", "My grandmother cooks dinner for us."]),
 ("What do you usually do on your birthday?", ["I eat cake and have dinner with my family.", "My friends and I go to the movies."]),
 ("Do you like to read books? What kind?", ["Yes, I do. I like stories about animals.", "Yes, I like comic books and mystery stories."]),
 ("What is the best place to visit in your city?", ["The best place is the park by the river. It is big and beautiful.", "I think the night market is the best place to visit."]),
 ("You are late for class. What do you say to your teacher?", ["I'm sorry I'm late. I missed the bus.", "Sorry, I'm late. It won't happen again."]),
 ("How much time do you spend on your phone every day?", ["I spend about one hour on my phone every day.", "I use my phone for about thirty minutes a day."]),
 ("What do you like about your school?", ["I like my school because the teachers are nice.", "I like the big playground at my school."]),
 ("What do you usually eat at a night market?", ["I usually eat fried chicken and drink bubble tea.", "I like to eat stinky tofu at the night market."]),
]
qs = [{"t": "sp", "m": "ans", "q": q, "k": k, "ex": "回答問題要用完整的句子，最好說兩句：先回答，再補一個原因或例子。考試每題約 15 秒。"} for q, k in AN]
U("gs3", "英檢・口說 回答問題", "全民英檢初級說寫・聽問題，15 秒內用完整句子回答", qs)

# 檢查
for u in units:
    for q in u["qs"]:
        if q["t"] == "order":
            assert all(w.strip() for w in q["w"]), q
out = os.path.join(H, "banks", "en7gept.json")
json.dump(units, open(out, "w", encoding="utf8"), ensure_ascii=False, indent=1)
print(out, [(u["id"], len(u["qs"])) for u in units], sum(len(u["qs"]) for u in units))
