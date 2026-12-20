# -*- coding: utf-8 -*-
# 康軒英語第一冊（七上）段考程度挑戰題：句型轉換、挑錯、對話、克漏字、閱讀。
# 自編題目，依公開的 115 學年康軒七上課程計畫各課文法重點（不抄課本）。輸出 src/banks/en7h.json。
# 單元帶 "pv":1 時只在試玩版出現；上正式版時把 PV 改成 False 再跑一次。
import json, os
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PV = False

def mc(q, a, d, ex, src):
    assert len(d) == 3 and a not in d, q
    o = {"t": "mc", "q": q, "o": [a] + d, "a": 0, "ex": ex, "src": src, "d": 3}
    if q.startswith("Read and answer") or "<br>" in q: o["say"] = ""
    return o

def od(zh, w, ex, src):
    return {"t": "order", "zh": zh, "w": w.split(), "ex": ex, "src": src, "d": 3}

S1 = "挑戰・Get Ready～L2"
U1 = [
 mc("Which sentence is correct?", "Those are my cousins' bikes.", ["That are my cousins bikes.", "Those is my cousin's bikes.", "Those are my cousins's bikes."],
    "Those 是複數，用 are；「表哥們的」複數名詞字尾已有 s，所有格只加 '：cousins'。", S1),
 mc("Which sentence is correct?", "Who is that young man? He's my uncle.", ["Who is that young man? His my uncle.", "Who are that young man? He's my uncle.", "What is that young man? He's my uncle."],
    "問人用 Who；that young man 是單數用 is；He's＝He is，His 是「他的」。", S1),
 mc("Change to a question: Mary's father is a doctor.", "Is Mary's father a doctor?", ["Does Mary's father a doctor?", "Mary's father is a doctor?", "Is Mary's father doctor?"],
    "be 動詞問句把 Is 移到句首，其他照原樣；a doctor 的 a 不能省略。", S1),
 mc("Change to the negative: These are monkeys.", "These aren't monkeys.", ["These isn't monkeys.", "These are not monkey.", "These don't monkeys."],
    "be 動詞的否定在 are 後加 not（aren't），名詞仍是複數 monkeys。", S1),
 mc("Change to plural: This is a mouse.", "These are mice.", ["These are mouses.", "This are mice.", "These is mices."],
    "this→these、is→are、a mouse→mice（不規則複數）。", S1),
 mc("Change to plural: That is a sheep.", "Those are sheep.", ["Those are sheeps.", "That are sheep.", "Those is sheep."],
    "that→those、is→are；sheep 單複數同形，不加 s。", S1),
 mc("A: ___ are these?  B: They're zebras.", "What", ["Who", "Where", "How"],
    "回答是動物（zebras），問「是什麼」用 What。問人才用 Who。", S1),
 mc("A: Are those your parents?  B: ___", "Yes, they are.", ["Yes, those are.", "Yes, they're.", "Yes, we are."],
    "those 在回答時換成 they；肯定簡答句尾不可縮寫：Yes, they are.", S1),
 mc("A: Is your sister young?  B: Yes, ___. She is only twenty.", "she is", ["he is", "she's", "it is"],
    "your sister→she；簡答句尾不能用 she's。", S1),
 mc("A: Is Ms. Wang your English teacher?  B: No, ___. She's our math teacher.", "she isn't", ["he isn't", "she aren't", "she doesn't"],
    "Ms. 是女士，用 she；be 動詞否定簡答 No, she isn't.", S1),
 mc("My brother and I ___ in the same class. ___ desks are next to each other.", "are; Our", ["am; Our", "are; We", "is; My"],
    "My brother and I＝we，用 are；「我們的」是所有格 Our。", S1),
 mc("Ben and Joe are students. ___ teacher is very handsome.", "Their", ["They", "Theirs", "There"],
    "名詞 teacher 前面用所有格「他們的」Their。They 是主格；There 是「那裡」。", S1),
 mc("A: What's your animal sign?  B: ___", "It's the snake.", ["It's snake.", "I'm a snake.", "Yes, it is."],
    "問生肖用 What's your animal sign? 回答 It's the＋動物。What 問句不能用 Yes 回答。", S1),
 mc("Which is NOT a correct plural?", "childs", ["women", "boxes", "people"],
    "child 的複數是 children。woman→women、box→boxes 都對；people 本身就是複數的「人們」。", S1),
 mc("Which word does NOT belong?", "handsome", ["husband", "daughter", "cousin"],
    "husband、daughter、cousin 都是家人稱謂；handsome 是形容詞「英俊的」。", S1),
 mc("I have two ___. Their names ___ Coco and Lulu.", "cats; are", ["cat; are", "cats; is", "cat's; is"],
    "two 後面接複數 cats；Their names 是複數，用 are。", S1),
 mc("Read and answer.<br><br>Hi, I'm Sandy. This is a picture of my family. The tall man is my father. He's a farmer. The woman next to him is my mother. She's a nurse. The two little boys are my brothers, Tim and Tom. They're twins. They're only five.<br><br>Who is a nurse?", "Sandy's mother.", ["Sandy.", "Sandy's father.", "Tim and Tom."],
    "文中說 The woman next to him is my mother. She's a nurse.", S1),
 mc("Read and answer.<br><br>Hi, I'm Sandy. This is a picture of my family. The tall man is my father. He's a farmer. The woman next to him is my mother. She's a nurse. The two little boys are my brothers, Tim and Tom. They're twins. They're only five.<br><br>Which is TRUE?", "Tim and Tom are the same age.", ["Sandy's father is short.", "Tim and Tom are Sandy's cousins.", "Sandy is a farmer."],
    "twins 是雙胞胎，所以年紀一樣（都是五歲）。爸爸是 tall；Tim 和 Tom 是弟弟不是表兄弟；農夫是爸爸。", S1),
 mc("Read and answer.<br><br>Hi, I'm Sandy. This is a picture of my family. The tall man is my father. He's a farmer. The woman next to him is my mother. She's a nurse. The two little boys are my brothers, Tim and Tom. They're twins. They're only five.<br><br>What is this passage about?", "Sandy's family.", ["Sandy's school.", "Sandy's pets.", "A farm."],
    "整段都在介紹 Sandy 的家人。", S1),
 od("那兩隻動物是什麼？", "What are those two animals", "問複數東西是什麼：What are those＋複數名詞？", S1),
 od("那位英俊的男人是你的叔叔嗎？", "Is that handsome man your uncle", "be 動詞問句：Is＋主詞（that handsome man）＋補語（your uncle）？形容詞放在名詞前。", S1),
 od("我們的老師們來自日本。", "Our teachers are from Japan", "be from＝來自；主詞 Our teachers 是複數用 are。", S1),
]

S2 = "挑戰・L3～L4"
U2 = [
 mc("Which sentence is correct?", "My brother can swim very well.", ["My brother cans swim very well.", "My brother can swims very well.", "My brother can swimming very well."],
    "can 是助動詞，後面一定接原形動詞，can 本身也不加 s。", S2),
 mc("Change to a question: Amy can play the piano.", "Can Amy play the piano?", ["Does Amy can play the piano?", "Can Amy plays the piano?", "Is Amy can play the piano?"],
    "can 的問句把 Can 放句首，後面動詞用原形。", S2),
 mc("Change to the negative: They can sing this song.", "They can't sing this song.", ["They don't can sing this song.", "They can't sings this song.", "They can not singing this song."],
    "can 的否定是 can't（cannot）＋原形動詞。", S2),
 mc("A: Can your dog cross the road by itself?  B: ___ It's too young.", "No, it can't.", ["No, it isn't.", "No, it doesn't.", "Yes, it can't."],
    "用 Can 問就用 can 回答；後面說「牠太小了」，所以是否定 No, it can't.", S2),
 mc("A: ___ are my glasses?  B: They're ___ the table, next to the lamp.", "Where; on", ["What; on", "Where; at", "Who; in"],
    "問位置用 Where；眼鏡放在桌子上面用 on。", S2),
 mc("A: Where ___ the keys?  B: ___ in the bag.", "are; They're", ["is; It's", "are; It's", "is; They're"],
    "keys 是複數，用 are，回答用 They're。", S2),
 mc("The cat is ___ the sofa and the TV. It's in the middle.", "between", ["behind", "under", "next"],
    "在兩者中間用 between A and B。", S2),
 mc("The bathroom is ___ the bedroom. You can find it right there.", "next to", ["next", "in front", "between"],
    "next to＝在旁邊，to 不能省略；in front 也要加 of。", S2),
 mc("Which sentence is a correct command (祈使句)?", "Please don't make any noise.", ["Please doesn't make any noise.", "Please not make any noise.", "Please don't makes some noise."],
    "否定祈使句：Don't＋原形動詞。否定句用 any，不用 some。", S2),
 mc("___ quiet, please. The baby is sleeping.", "Be", ["Is", "Are", "Being"],
    "祈使句用原形動詞開頭，be 動詞的原形是 Be。", S2),
 mc("A: Let's go to the movie theater.  B: ___", "Great idea!", ["Yes, let's not.", "You're welcome.", "No, I'm not."],
    "Let's... 是提議，表示贊同可說 Great idea! / OK. / Sure.", S2),
 mc("Let's ___ some photos and ___ them.", "take; upload", ["takes; uploads", "taking; uploading", "to take; upload"],
    "Let's＋原形動詞，兩個動詞都用原形。", S2),
 mc("I have ___ pens. Do you need ___?", "some; any", ["any; some", "any; any", "a; some"],
    "肯定句用 some；問句、否定句通常用 any。", S2),
 mc("A: Can you come early tomorrow?  B: Sorry, I ___. I always get up late.", "can't", ["don't", "am not", "can"],
    "Can 問句用 can／can't 回答；後面說總是晚起，所以是 can't。", S2),
 mc("Look ___ the picture. ___ the boy in the kitchen?", "at; Who's", ["on; Who's", "at; Whose", "to; What's"],
    "look at＝看；問人用 Who's＝Who is。", S2),
 mc("Read and answer.<br><br>Welcome to my house! Please come in. This is the living room. The kitchen is behind the living room. My bedroom is next to the bathroom. There's a big window in my room, and I can see the mountains from it. Let's go upstairs and look at it!<br><br>Where is the kitchen?", "Behind the living room.", ["Next to the bathroom.", "In the bedroom.", "In front of the house."],
    "文中說 The kitchen is behind the living room.", S2),
 mc("Read and answer.<br><br>Welcome to my house! Please come in. This is the living room. The kitchen is behind the living room. My bedroom is next to the bathroom. There's a big window in my room, and I can see the mountains from it. Let's go upstairs and look at it!<br><br>Where is the writer's bedroom most likely?", "Upstairs.", ["Downstairs, next to the kitchen.", "In the living room.", "Outside the house."],
    "最後說 Let's go upstairs and look at it!，it 指自己的房間，所以房間在樓上。", S2),
 mc("Read and answer.<br><br>Ken is a bird, but he can't fly. He is very small, and his voice is very special. He can sing songs again and again. People can download his songs. Every morning, Ken sings and warns the other birds, \"Don't go near the road! It's dangerous.\"<br><br>Which is TRUE about Ken?", "He can sing, but he can't fly.", ["He can fly very high.", "He is a big bird.", "He can't sing at all."],
    "文中說 he can't fly，又說 He can sing songs again and again。他很小（very small）。", S2),
 mc("Read and answer.<br><br>Ken is a bird, but he can't fly. He is very small, and his voice is very special. He can sing songs again and again. People can download his songs. Every morning, Ken sings and warns the other birds, \"Don't go near the road! It's dangerous.\"<br><br>What does Ken tell the other birds?", "Stay away from the road.", ["Fly to the road.", "Download his songs.", "Sing with him every night."],
    "Don't go near the road! 就是不要靠近馬路＝stay away from the road。", S2),
 od("請不要在教室裡吃東西。", "Please don't eat in the classroom", "否定祈使句：Please don't＋原形動詞。", S2),
 od("你的貓會爬樹嗎？", "Can your cat climb trees", "Can＋主詞＋原形動詞？", S2),
 od("我的書包在書桌底下。", "My schoolbag is under the desk", "be 動詞＋介系詞 under 表示位置。", S2),
]

S3 = "挑戰・L5～L6（第三次段考）"
U3 = [
 mc("Which sentence is correct?", "Look! The children are running in the park.", ["Look! The children is running in the park.", "Look! The children are runing in the park.", "Look! The children running in the park."],
    "children 是複數用 are；run 要重複 n：running；現在進行式不能少了 be 動詞。", S3),
 mc("Which sentence is correct?", "There are some shelves outside the door.", ["There is some shelves outside the door.", "There are some shelfs outside the door.", "There have some shelves outside the door."],
    "shelves 是複數用 There are；shelf 的複數是 shelves（f→ves）。中文「有」不能翻成 There have。", S3),
 mc("Change to a question: Your sister is taking a shower.", "Is your sister taking a shower?", ["Does your sister taking a shower?", "Is your sister take a shower?", "Your sister is taking a shower?"],
    "現在進行式問句：把 be 動詞 Is 移到句首，動詞維持 -ing。", S3),
 mc("Change to a question: There are three gyms in the school.", "Are there three gyms in the school?", ["Is there three gyms in the school?", "Do there are three gyms in the school?", "There are three gyms in the school?"],
    "There are 的問句：Are there＋複數名詞？", S3),
 mc("Change to the negative: There is a bookstore near my house.", "There isn't a bookstore near my house.", ["There aren't a bookstore near my house.", "There don't have a bookstore near my house.", "There isn't any bookstores near my house."],
    "There is 的否定：There isn't a＋單數名詞；若用 any 要改成 There aren't any bookstores。", S3),
 mc("A: Are there any students in the library?  B: Yes, ___.", "there are", ["they are", "there is", "there're"],
    "There are 問句用 there 回答：Yes, there are.（句尾不能縮寫）", S3),
 mc("A: Is there a computer room on the third floor?  B: No, ___. It's on the second floor.", "there isn't", ["it isn't", "there aren't", "there is"],
    "Is there 問句的否定簡答：No, there isn't.", S3),
 mc("A: What ___ your parents doing?  B: They ___ TV in the living room.", "are; are watching", ["is; are watching", "are; watching", "do; watch"],
    "主詞 your parents 是複數用 are；回答也要用現在進行式 are watching。", S3),
 mc("A: Is Kevin sleeping?  B: No, he ___. He ___ his homework.", "isn't; is doing", ["doesn't; is doing", "isn't; does", "aren't; doing"],
    "No, he isn't.；接著說他正在做功課：is doing。", S3),
 mc("A: What time is it?  B: ___", "It's ten fifteen.", ["It's Monday.", "It's ten fifteen o'clock.", "Yes, it is ten."],
    "問時間回答 It's＋時間。有分鐘時不加 o'clock；It's Monday 是回答星期幾。", S3),
 mc("A: ___  B: It's Friday.", "What day is it today?", ["What time is it?", "What date is it Friday?", "How day is it today?"],
    "回答是星期（Friday），問句用 What day is it (today)?", S3),
 mc("It's eight o'clock ___ Saturday morning. Lisa ___ breakfast now.", "on; is having", ["in; is having", "on; has having", "at; having"],
    "星期幾前面用 on；now 表示正在，用 is having。", S3),
 mc("There ___ a pen and two erasers in my pencil case.", "is", ["are", "have", "has"],
    "There is／are 看最靠近的名詞：a pen 是單數，用 is。", S3),
 mc("There ___ two windows and a door in the room.", "are", ["is", "has", "have"],
    "最靠近的名詞 two windows 是複數，用 are。", S3),
 mc("Which word is spelled correctly?", "writing", ["writting", "danceing", "swiming"],
    "write 去 e 加 ing：writing（i 是長母音，不重複 t）；dance→dancing；swim→swimming。", S3),
 mc("Listen! Somebody ___ at the door. Can you open it?", "is knocking", ["knocking", "are knocking", "knocks the"],
    "Listen! 提示「正在」發生；somebody 當單數，用 is knocking。", S3),
 mc("A: Where ___ Mom going?  B: She ___ going to the supermarket.", "is; is", ["is; are", "does; is", "are; is"],
    "Mom 是單數，問句和回答都用 is。", S3),
 mc("Read and answer.<br><br>It's 4:30 on Wednesday afternoon. The students at Sunshine Junior High are having club activities. In the music room, Amy is playing the piano. Next to the music room, there is a gym. Some boys are playing basketball there. There aren't any students in the library today because the librarian is sick.<br><br>What is Amy doing?", "She's playing the piano.", ["She's playing basketball.", "She's reading in the library.", "She's sick at home."],
    "文中說 In the music room, Amy is playing the piano.", S3),
 mc("Read and answer.<br><br>It's 4:30 on Wednesday afternoon. The students at Sunshine Junior High are having club activities. In the music room, Amy is playing the piano. Next to the music room, there is a gym. Some boys are playing basketball there. There aren't any students in the library today because the librarian is sick.<br><br>Why is nobody in the library?", "The librarian is sick.", ["The library is closed on Wednesdays.", "Everyone is in the gym.", "It's too late."],
    "because the librarian is sick（圖書館員生病了）。", S3),
 mc("Read and answer.<br><br>It's 4:30 on Wednesday afternoon. The students at Sunshine Junior High are having club activities. In the music room, Amy is playing the piano. Next to the music room, there is a gym. Some boys are playing basketball there. There aren't any students in the library today because the librarian is sick.<br><br>Which is TRUE?", "The gym is next to the music room.", ["It's Wednesday morning.", "There are many students in the library.", "Amy is in the gym."],
    "Next to the music room, there is a gym. 時間是下午（afternoon）。", S3),
 mc("Read and answer.<br><br>Dad: Where's Tina? It's six o'clock. Dinner is ready.<br>Mom: She's in her room. She's chatting with her friends on the phone.<br>Dad: Again? Tell her to come down now!<br>Mom: OK. Tina! Stop chatting and come down for dinner!<br><br>What is Tina doing?", "Talking with her friends on the phone.", ["Making dinner.", "Watching TV with Dad.", "Sleeping in her room."],
    "Mom 說 She's chatting with her friends on the phone. chat＝聊天。", S3),
 mc("Read and answer.<br><br>Dad: Where's Tina? It's six o'clock. Dinner is ready.<br>Mom: She's in her room. She's chatting with her friends on the phone.<br>Dad: Again? Tell her to come down now!<br>Mom: OK. Tina! Stop chatting and come down for dinner!<br><br>How does Dad most likely feel?", "Unhappy.", ["Excited.", "Sleepy.", "Hungry and happy."],
    "Dad 說 Again? 又要她馬上下來，表示他不太高興 Tina 又在講電話。", S3),
 od("你的弟弟正在浴室裡洗澡嗎？", "Is your brother taking a shower in the bathroom", "現在進行式問句：Is＋主詞＋V-ing＋地點？", S3),
 od("在門外有任何書架嗎？", "Are there any shelves outside the door", "There are 的問句：Are there any＋複數名詞？", S3),
 od("你的爸媽正在客廳裡看電視嗎？", "Are your parents watching TV in the living room", "現在進行式問句：Are＋複數主詞＋V-ing＋地點？", S3),
]

UNITS = [
 {"id": "kh1", "grade": 7, "after": "k6g", "name": "挑戰題・Get Ready～L2", "tag": "段考程度：句型轉換、挑錯、閱讀・" + str(len(U1)) + " 題", "qs": U1},
 {"id": "kh2", "grade": 7, "after": "kh1", "name": "挑戰題・L3～L4", "tag": "段考程度：Where／介系詞／祈使句／can・" + str(len(U2)) + " 題", "qs": U2},
 {"id": "kh3", "grade": 7, "after": "kh2", "name": "挑戰題・L5～L6（第三次段考）", "tag": "段考程度：現在進行式／There is・are／時間・" + str(len(U3)) + " 題", "qs": U3},
]
if PV:
    for u in UNITS: u["pv"] = 1

if __name__ == '__main__':
    json.dump(UNITS, open(os.path.join(R, 'src/banks/en7h.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print({u['id']: len(u['qs']) for u in UNITS})
