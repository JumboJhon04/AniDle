import { facts } from "./trivia.ts";
// MAL ID | title | premiere | season | episodes | studio | genre tags | source creator
const entries = `
223|Dragon Ball|1986|Winter|153|Toei Animation|Action Adventure|Akira Toriyama
813|Dragon Ball Z|1989|Spring|291|Toei Animation|Action Fantasy|Akira Toriyama
530|Sailor Moon|1992|Spring|46|Toei Animation|Action Romance|Naoko Takeuchi
372|Cardcaptor Sakura|1998|Spring|70|Madhouse|Fantasy Romance|CLAMP
392|Yu Yu Hakusho|1992|Fall|112|Pierrot|Action Fantasy|Yoshihiro Togashi
45|Rurouni Kenshin|1996|Winter|94|Gallop / Deen|Action Adventure|Nobuhiro Watsuki
249|Inuyasha|2000|Fall|167|Sunrise|Adventure Romance|Rumiko Takahashi
1292|Afro Samurai|2007|Winter|5|Gonzo|Action Adventure|Takashi Okazaki
6|Trigun|1998|Spring|26|Madhouse|Action Sci-Fi|Yasuhiro Nightow
19|Monster|2004|Spring|74|Madhouse|Mystery Thriller|Naoki Urasawa
33|Berserk|1997|Fall|25|OLM|Action Drama|Kentaro Miura
121|Fullmetal Alchemist|2003|Fall|51|Bones|Adventure Fantasy|Hiromu Arakawa
226|Elfen Lied|2004|Summer|13|Arms|Drama Horror|Lynn Okamoto
270|Hellsing|2001|Fall|13|Gonzo|Action Horror|Kouta Hirano
245|Great Teacher Onizuka|1999|Summer|43|Pierrot|Comedy Drama|Tooru Fujisawa
153|The Twelve Kingdoms|2002|Spring|45|Pierrot|Adventure Fantasy|Fuyumi Ono
57|Beck|2004|Fall|26|Madhouse|Drama Music|Harold Sakuishi
467|Ghost in the Shell: Stand Alone Complex|2002|Fall|26|Production I.G|Action Sci-Fi|Masamune Shirow
263|Hajime no Ippo|2000|Fall|75|Madhouse|Sports Comedy|George Morikawa
170|Slam Dunk|1993|Fall|101|Toei Animation|Sports Comedy|Takehiko Inoue
22|The Prince of Tennis|2001|Fall|178|Trans Arts|Sports Comedy|Takeshi Konomi
120|Fruits Basket|2001|Summer|26|Deen|Romance Fantasy|Natsuki Takaya
853|Ouran High School Host Club|2006|Spring|26|Bones|Comedy Romance|Bisco Hatori
877|Nana|2006|Spring|47|Madhouse|Drama Music|Ai Yazawa
457|Mushishi|2005|Fall|26|Artland|Mystery Fantasy|Yuki Urushibara
918|Gintama|2006|Spring|201|Sunrise|Action Comedy|Hideaki Sorachi
889|Black Lagoon|2006|Spring|12|Madhouse|Action Adventure|Rei Hiroe
1482|D.Gray-man|2006|Fall|103|TMS|Action Fantasy|Katsura Hoshino
1818|Claymore|2007|Spring|26|Madhouse|Action Fantasy|Norihiro Yagi
2251|Baccano!|2007|Summer|13|Brain's Base|Action Mystery|Ryohgo Narita
2966|Spice and Wolf|2008|Winter|13|Imagin|Adventure Romance|Isuna Hasekura
3588|Soul Eater|2008|Spring|51|Bones|Action Fantasy|Atsushi Ohkubo
4224|Toradora!|2008|Fall|25|J.C.Staff|Comedy Romance|Yuyuko Takemiya
4898|Black Butler|2008|Fall|24|A-1 Pictures|Mystery Fantasy|Yana Toboso
5680|K-On!|2009|Spring|13|Kyoto Animation|Comedy Music|Kakifly
6702|Fairy Tail|2009|Fall|175|A-1 / Satelight|Adventure Fantasy|Hiro Mashima
6045|Kimi ni Todoke|2009|Fall|25|Production I.G|Drama Romance|Karuho Shiina
6746|Durarara!!|2010|Winter|24|Brain's Base|Action Mystery|Ryohgo Narita
7054|Maid Sama!|2010|Spring|26|J.C.Staff|Comedy Romance|Hiro Fujiwara
7674|Bakuman|2010|Fall|25|J.C.Staff|Comedy Drama|Tsugumi Ohba & Takeshi Obata
9919|Blue Exorcist|2011|Spring|25|A-1 Pictures|Action Fantasy|Kazue Kato
10620|Future Diary|2011|Fall|26|Asread|Action Thriller|Sakae Esuno
11111|Another|2012|Winter|12|P.A. Works|Horror Mystery|Yukito Ayatsuji
11771|Kuroko's Basketball|2012|Spring|25|Production I.G|Sports Comedy|Tadatoshi Fujimaki
14719|JoJo's Bizarre Adventure|2012|Fall|26|David Production|Action Adventure|Hirohiko Araki
14713|Kamisama Kiss|2012|Fall|13|TMS|Romance Fantasy|Julietta Suzuki
14513|Magi: The Labyrinth of Magic|2012|Fall|25|A-1 Pictures|Adventure Fantasy|Shinobu Ohtaka
14813|My Little Monster|2012|Fall|13|Brain's Base|Comedy Romance|Robico
14829|Fate/kaleid liner Prisma Illya|2013|Summer|10|Silver Link|Action Fantasy|Hiroshi Hiroyama
20507|Noragami|2014|Winter|12|Bones|Action Fantasy|Adachitoka
19815|No Game No Life|2014|Spring|12|Madhouse|Comedy Fantasy|Yuu Kamiya
22319|Tokyo Ghoul|2014|Summer|12|Pierrot|Action Horror|Sui Ishida
22535|Parasyte: The Maxim|2014|Fall|24|Madhouse|Horror Sci-Fi|Hitoshi Iwaaki
23755|The Seven Deadly Sins|2014|Fall|24|A-1 Pictures|Adventure Fantasy|Nakaba Suzuki
24833|Assassination Classroom|2015|Winter|22|Lerche|Action Comedy|Yusei Matsui
28171|Food Wars!|2015|Spring|24|J.C.Staff|Comedy Drama|Yuto Tsukuda & Shun Saeki
29803|Overlord|2015|Summer|13|Madhouse|Action Fantasy|Kugane Maruyama
30831|KonoSuba|2016|Winter|10|Deen|Comedy Fantasy|Natsume Akatsuki
31240|Re:Zero|2016|Spring|25|White Fox|Drama Fantasy|Tappei Nagatsuki
31478|Bungo Stray Dogs|2016|Spring|12|Bones|Action Mystery|Kafka Asagiri & Sango Harukawa
31646|March Comes in Like a Lion|2016|Fall|22|Shaft|Drama Sports|Chica Umino
33255|The Disastrous Life of Saiki K.|2016|Summer|120|J.C.Staff / Egg Firm|Comedy Fantasy|Shuichi Aso
34572|Black Clover|2017|Fall|170|Pierrot|Action Fantasy|Yuki Tabata
34599|Made in Abyss|2017|Summer|13|Kinema Citrus|Adventure Fantasy|Akihito Tsukushi
35062|The Ancient Magus' Bride|2017|Fall|24|Wit Studio|Drama Fantasy|Kore Yamazaki
37779|The Promised Neverland|2019|Winter|12|CloverWorks|Mystery Thriller|Kaiu Shirai & Posuka Demizu
37521|Vinland Saga|2019|Summer|24|Wit Studio|Action Drama|Makoto Yukimura
37999|Kaguya-sama: Love Is War|2019|Winter|12|A-1 Pictures|Comedy Romance|Aka Akasaka
38691|Dr. Stone|2019|Summer|24|TMS|Adventure Sci-Fi|Riichiro Inagaki & Boichi
38671|Fire Force|2019|Summer|24|David Production|Action Fantasy|Atsushi Ohkubo
39534|Toilet-Bound Hanako-kun|2020|Winter|12|Lerche|Comedy Fantasy|AidaIro
42249|Tokyo Revengers|2021|Spring|24|Liden Films|Action Drama|Ken Wakui
42897|Horimiya|2021|Winter|13|CloverWorks|Comedy Romance|HERO & Daisuke Hagiwara
40834|Ranking of Kings|2021|Fall|23|Wit Studio|Adventure Fantasy|Sosuke Toka
47917|Bocchi the Rock!|2022|Fall|12|CloverWorks|Comedy Music|Aki Hamaji
50273|Tomodachi Game|2022|Spring|12|Okuruto Noboru|Mystery Thriller|Mikoto Yamaguchi & Yuki Sato
52034|Oshi no Ko|2023|Spring|11|Doga Kobo|Drama Mystery|Aka Akasaka & Mengo Yokoyari
54492|The Apothecary Diaries|2023|Fall|24|OLM / TOHO|Drama Mystery|Natsu Hyuga
52299|Solo Leveling|2024|Winter|12|A-1 Pictures|Action Fantasy|Chugong
52701|Delicious in Dungeon|2024|Winter|24|Trigger|Adventure Fantasy|Ryoko Kui
57334|Dandadan|2024|Fall|12|Science SARU|Action Comedy|Yukinobu Tatsu
`;
export const expansion = entries
  .trim()
  .split("\n")
  .map((line) => {
    const [id, title, year, season, episodes, studio, genres, creator] =
      line.split("|");
    return {
      id: +id,
      title,
      year: +year,
      season,
      episodes: +episodes,
      studio,
      genres,
      es: facts[+id][0] + " Créditos de la obra original — " + creator + ".",
      en: facts[+id][1] + " Original work by " + creator + ".",
    };
  });
