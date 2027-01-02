// Episodenverlauf & Themenregister
const PODCAST_HISTORY = [
  {
    "episode": 1,
    "topic": "Die Kunst des Zuhörens in der Partnerschaft",
    "date": "2026-10-26T05:25:44.410585",
    "duration_sec": 183.7,
    "duration_min": 3.06,
    "video_file": "podcast_ep1_20261026_052403.mp4",
    "thumbnail_file": "thumb_ep1_20261026_052403.jpg",
    "platform": "Local"
  },
  {
    "episode": 2,
    "topic": "Die Kraft der Verletzlichkeit: Mut zur Nähe in der Liebe",
    "date": "2026-10-29T02:42:17.298225",
    "duration_sec": 190.95,
    "duration_min": 3.18,
    "video_file": "podcast_ep2_20261029_024114.mp4",
    "thumbnail_file": "thumb_ep2_20261029_024114.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 3,
    "topic": "Die Brücken bauen: Konflikte als Chance für tiefere Nähe",
    "date": "2026-10-29T08:39:40.947331",
    "duration_sec": 1616.82,
    "duration_min": 26.95,
    "video_file": "podcast_ep3_20261029_081542.mp4",
    "thumbnail_file": "thumb_ep3_20261029_081542.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 4,
    "topic": "Die Kunst des Loslassens: Was wahre Verbundenheit wirklich bedeutet",
    "date": "2026-10-30T08:45:39.728248",
    "duration_sec": 1566.23,
    "duration_min": 26.1,
    "video_file": "podcast_ep4_20261030_082236.mp4",
    "thumbnail_file": "thumb_ep4_20261030_082236.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 5,
    "topic": "Die Kunst des Verzeihens: Altes loslassen, Neues wagen",
    "date": "2026-10-31T08:34:23.729238",
    "duration_sec": 1440.39,
    "duration_min": 24.01,
    "video_file": "podcast_ep5_20261031_081303.mp4",
    "thumbnail_file": "thumb_ep5_20261031_081303.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 6,
    "topic": "Die leise Kunst des Begehrens: Leidenschaft neu entfachen",
    "date": "2026-11-01T09:11:26.305880",
    "duration_sec": 1534.26,
    "duration_min": 25.57,
    "video_file": "podcast_ep6_20261101_085700.mp4",
    "thumbnail_file": "thumb_ep6_20261101_085700.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 7,
    "topic": "Die Kunst des Annehmens: Wie wir Nähe leben, wenn alles anders wird",
    "date": "2026-11-02T09:31:01.237635",
    "duration_sec": 1531.43,
    "duration_min": 25.52,
    "video_file": "podcast_ep7_20261102_090801.mp4",
    "thumbnail_file": "thumb_ep7_20261102_090801.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 8,
    "topic": "Wenn Nähe atmet: Der Zauber von Raum, Rhythmus & verlässlicher Zärtlichkeit",
    "date": "2026-11-03T09:38:55.435447",
    "duration_sec": 1482.25,
    "duration_min": 24.7,
    "video_file": "podcast_ep8_20261103_091510.mp4",
    "thumbnail_file": "thumb_ep8_20261103_091510.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 9,
    "topic": "Wieder gut werden: Reparaturgespräche für tiefe Nähe nach Kränkungen",
    "date": "2026-11-04T09:10:02.122428",
    "duration_sec": 1613.24,
    "duration_min": 26.89,
    "video_file": "podcast_ep9_20261104_085037.mp4",
    "thumbnail_file": "thumb_ep9_20261104_085037.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 10,
    "topic": "Wenn Liebe sich ändert: Bindung durch den Wandel tragen",
    "date": "2026-11-05T09:31:43.790967",
    "duration_sec": 1446.44,
    "duration_min": 24.11,
    "video_file": "podcast_ep10_20261105_091439.mp4",
    "thumbnail_file": "thumb_ep10_20261105_091439.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 11,
    "topic": "Die Kunst der sanften Grenzen: Wie Nähe sicher wird, ohne sich zu verlieren",
    "date": "2026-11-06T09:29:35.406872",
    "duration_sec": 1524.49,
    "duration_min": 25.41,
    "video_file": "podcast_ep11_20261106_090625.mp4",
    "thumbnail_file": "thumb_ep11_20261106_090625.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 12,
    "topic": "Die Kunst des Wartens: Sehnsucht halten, ohne dich zu verlieren",
    "date": "2026-11-07T08:52:26.824175",
    "duration_sec": 1601.75,
    "duration_min": 26.7,
    "video_file": "podcast_ep12_20261107_083352.mp4",
    "thumbnail_file": "thumb_ep12_20261107_083352.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 13,
    "topic": "Wenn Worte sich verfangen: Die Kunst, Missverständnisse liebevoll zu entwirren",
    "date": "2026-11-08T09:01:11.119423",
    "duration_sec": 1518.95,
    "duration_min": 25.32,
    "video_file": "podcast_ep13_20261108_084707.mp4",
    "thumbnail_file": "thumb_ep13_20261108_084707.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 14,
    "topic": "Die Kunst der Wiederbegegnung: Wie Paare nach Distanz neu zueinander finden",
    "date": "2026-11-09T09:49:01.680262",
    "duration_sec": 1495.5,
    "duration_min": 24.92,
    "video_file": "podcast_ep14_20261109_092752.mp4",
    "thumbnail_file": "thumb_ep14_20261109_092752.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 15,
    "topic": "Die Kunst des Bitten: Bedürfnisse sagen, ohne zu kämpfen",
    "date": "2026-11-10T09:53:01.514870",
    "duration_sec": 1513.47,
    "duration_min": 25.22,
    "video_file": "podcast_ep15_20261110_093020.mp4",
    "thumbnail_file": "thumb_ep15_20261110_093020.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 16,
    "topic": "Die Kunst der Reparatur-Routine: So baut ihr nach jedem Streit wieder Nähe auf",
    "date": "2026-11-11T09:28:15.735157",
    "duration_sec": 1555.38,
    "duration_min": 25.92,
    "video_file": "podcast_ep16_20261111_090401.mp4",
    "thumbnail_file": "thumb_ep16_20261111_090401.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 17,
    "topic": "Die Kunst des gemeinsamen Feierns: Wie Freude Bindung stärkt",
    "date": "2026-11-12T09:56:27.980318",
    "duration_sec": 1465.64,
    "duration_min": 24.43,
    "video_file": "podcast_ep17_20261112_093234.mp4",
    "thumbnail_file": "thumb_ep17_20261112_093234.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 18,
    "topic": "Die Kunst des „Wir“: Wie Paare aus Übersichten Intimität machen",
    "date": "2026-11-13T09:42:09.875665",
    "duration_sec": 1419.78,
    "duration_min": 23.66,
    "video_file": "podcast_ep18_20261113_091849.mp4",
    "thumbnail_file": "thumb_ep18_20261113_091849.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 19,
    "topic": "Die Kunst der emotionalen Sicherheit: So entsteht Nähe, die bleibt",
    "date": "2026-11-14T09:07:40.081908",
    "duration_sec": 1649.84,
    "duration_min": 27.5,
    "video_file": "podcast_ep19_20261114_084800.mp4",
    "thumbnail_file": "thumb_ep19_20261114_084800.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 20,
    "topic": "Die Kunst des Neustarts nach Entfremdung: Wenn Nähe zurückkehren will, aber Angst bremst",
    "date": "2026-11-15T09:18:50.499304",
    "duration_sec": 1525.84,
    "duration_min": 25.43,
    "video_file": "podcast_ep20_20261115_085956.mp4",
    "thumbnail_file": "thumb_ep20_20261115_085956.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 21,
    "topic": "Die Kunst der Zärtlichkeit im Alltag: Wie Liebe im Kleinen lebendig bleibt",
    "date": "2026-11-16T09:40:17.645614",
    "duration_sec": 1500.23,
    "duration_min": 25.0,
    "video_file": "podcast_ep21_20261116_091646.mp4",
    "thumbnail_file": "thumb_ep21_20261116_091646.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 22,
    "topic": "Die Kunst der stillen Hoffnung: Wie Paare Resilienz finden, wenn Liebe müde wird",
    "date": "2026-11-17T10:51:41.401013",
    "duration_sec": 1636.21,
    "duration_min": 27.27,
    "video_file": "podcast_ep22_20261117_102647.mp4",
    "thumbnail_file": "thumb_ep22_20261117_102647.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 23,
    "topic": "Die Kunst der Sehnsucht ohne Druck: Wie wir Nähe einladen statt fordern",
    "date": "2026-11-18T10:19:48.022941",
    "duration_sec": 1664.24,
    "duration_min": 27.74,
    "video_file": "podcast_ep23_20261118_095544.mp4",
    "thumbnail_file": "thumb_ep23_20261118_095544.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 24,
    "topic": "Die Geheimnisse emotionaler Bindung",
    "date": "2026-11-19T10:41:31.698515",
    "duration_sec": 1583.32,
    "duration_min": 26.39,
    "video_file": "podcast_ep24_20261119_102235.mp4",
    "thumbnail_file": "thumb_ep24_20261119_102235.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 25,
    "topic": "Die Kunst des gemeinsamen Pulses: Timing, Nähe und emotionale Synchronität",
    "date": "2026-11-20T10:11:03.158127",
    "duration_sec": 1508.1,
    "duration_min": 25.13,
    "video_file": "podcast_ep25_20261120_095157.mp4",
    "thumbnail_file": "thumb_ep25_20261120_095157.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 26,
    "topic": "Die Kunst der emotionalen Reife: Nähe halten, ohne dich zu verlieren",
    "date": "2026-11-21T09:47:10.047866",
    "duration_sec": 1605.32,
    "duration_min": 26.76,
    "video_file": "podcast_ep26_20261121_092754.mp4",
    "thumbnail_file": "thumb_ep26_20261121_092754.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 27,
    "topic": "Die Kunst der emotionalen Klarheit: Aus Hoffnung wird Nähe statt Missverständnis",
    "date": "2026-11-22T09:47:35.016509",
    "duration_sec": 1572.25,
    "duration_min": 26.2,
    "video_file": "podcast_ep27_20261122_093240.mp4",
    "thumbnail_file": "thumb_ep27_20261122_093240.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 28,
    "topic": "Die Kunst, Nähe zu stoppen: Wenn „zu viel“ auch Liebe sein will",
    "date": "2026-11-23T10:50:16.179309",
    "duration_sec": 1652.91,
    "duration_min": 27.55,
    "video_file": "podcast_ep28_20261123_103107.mp4",
    "thumbnail_file": "thumb_ep28_20261123_103107.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 29,
    "topic": "Die Kunst der ehrlichen Distanz: So schützt du Nähe, wenn sie gerade zu viel wird",
    "date": "2026-11-24T12:38:36.876147",
    "duration_sec": 1634.46,
    "duration_min": 27.24,
    "video_file": "podcast_ep29_20261124_121336.mp4",
    "thumbnail_file": "thumb_ep29_20261124_121336.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 30,
    "topic": "Die Kunst der emotionalen Initiative: Zärtlich den ersten Schritt wagen",
    "date": "2026-11-25T11:24:50.834909",
    "duration_sec": 1592.96,
    "duration_min": 26.55,
    "video_file": "podcast_ep30_20261125_110054.mp4",
    "thumbnail_file": "thumb_ep30_20261125_110054.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 31,
    "topic": "Die Kunst des Neins, das verbindet: Grenzen setzen ohne Kälte",
    "date": "2026-11-26T11:02:04.312788",
    "duration_sec": 1577.58,
    "duration_min": 26.29,
    "video_file": "podcast_ep31_20261126_103910.mp4",
    "thumbnail_file": "thumb_ep31_20261126_103910.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 32,
    "topic": "Wenn Nähe wehtut: Umgang mit Triggern, ohne die Liebe zu verlieren",
    "date": "2026-11-27T11:01:04.816014",
    "duration_sec": 1662.78,
    "duration_min": 27.71,
    "video_file": "podcast_ep32_20261127_104055.mp4",
    "thumbnail_file": "thumb_ep32_20261127_104055.jpg",
    "platform": "Local"
  },
  {
    "episode": 33,
    "topic": "Die Kunst der sanften Wahrheit: So sagst du, was ist, ohne Nähe zu verlieren",
    "date": "2026-11-28T10:20:16.304024",
    "duration_sec": 1695.71,
    "duration_min": 28.26,
    "video_file": "podcast_ep33_20261128_100015.mp4",
    "thumbnail_file": "thumb_ep33_20261128_100015.jpg",
    "platform": "Local"
  },
  {
    "episode": 34,
    "topic": "Die Kunst des gemeinsamen Atems: So beruhigt ihr Konflikte, bevor sie zu Verletzungen werden",
    "date": "2026-11-29T10:21:42.052796",
    "duration_sec": 1563.56,
    "duration_min": 26.06,
    "video_file": "podcast_ep34_20261129_100222.mp4",
    "thumbnail_file": "thumb_ep34_20261129_100222.jpg",
    "platform": "Local"
  },
  {
    "episode": 35,
    "topic": "Die Kunst des Trostes: So beruhigt Nähe nach harter Kränkung",
    "date": "2026-11-30T11:39:29.921469",
    "duration_sec": 1624.21,
    "duration_min": 27.07,
    "video_file": "podcast_ep35_20261130_112012.mp4",
    "thumbnail_file": "thumb_ep35_20261130_112012.jpg",
    "platform": "Local"
  },
  {
    "episode": 36,
    "topic": "Die Kunst des Anknüpfens: Wie ihr nach Schweigen wieder Nähe baut",
    "date": "2026-12-01T19:17:19.638645",
    "duration_sec": 1662.56,
    "duration_min": 27.71,
    "video_file": "podcast_ep36_20261201_185639.mp4",
    "thumbnail_file": "thumb_ep36_20261201_185639.jpg",
    "platform": "Local"
  },
  {
    "episode": 37,
    "topic": "Die Kunst der kleinen Entschuldigung: Wie ihr Vertrauen neu beginnt, bevor es bricht",
    "date": "2026-12-03T00:41:52.936960",
    "duration_sec": 1593.61,
    "duration_min": 26.56,
    "video_file": "podcast_ep37_20261203_001623.mp4",
    "thumbnail_file": "thumb_ep37_20261203_001623.jpg",
    "platform": "Local"
  },
  {
    "episode": 38,
    "topic": "Die Kunst des „Ich vermisse dich“: Sehnsucht sagen, ohne Druck",
    "date": "2026-12-04T03:17:20.852251",
    "duration_sec": 1536.52,
    "duration_min": 25.61,
    "video_file": "podcast_ep38_20261204_025852.mp4",
    "thumbnail_file": "thumb_ep38_20261204_025852.jpg",
    "platform": "Local"
  },
  {
    "episode": 39,
    "topic": "Wenn Liebe zögert: So bleibt ihr im Fühlen, statt euch zu verlieren",
    "date": "2026-12-05T10:39:48.395249",
    "duration_sec": 1595.56,
    "duration_min": 26.59,
    "video_file": "podcast_ep39_20261205_102527.mp4",
    "thumbnail_file": "thumb_ep39_20261205_102527.jpg",
    "platform": "Local"
  },
  {
    "episode": 40,
    "topic": "Die Kunst der beruhigenden Wiederholung: Wenn ihr euch immer wieder im Kreis dreht, ohne euch zu verlieren",
    "date": "2026-12-06T10:29:16.715570",
    "duration_sec": 1569.44,
    "duration_min": 26.16,
    "video_file": "podcast_ep40_20261206_100608.mp4",
    "thumbnail_file": "thumb_ep40_20261206_100608.jpg",
    "platform": "Local"
  },
  {
    "episode": 41,
    "topic": "Die Kunst des liebevollen Abstandhalters: Wenn Routinen Nähe schützen",
    "date": "2026-12-07T11:29:58.005801",
    "duration_sec": 1579.31,
    "duration_min": 26.32,
    "video_file": "podcast_ep41_20261207_111339.mp4",
    "thumbnail_file": "thumb_ep41_20261207_111339.jpg",
    "platform": "Local"
  },
  {
    "episode": 42,
    "topic": "Die Kunst des Verzeihens, das wirklich verbindet: Von Reue zu Rückkehr",
    "date": "2026-12-08T13:19:23.115353",
    "duration_sec": 1656.39,
    "duration_min": 27.61,
    "video_file": "podcast_ep42_20261208_125837.mp4",
    "thumbnail_file": "thumb_ep42_20261208_125837.jpg",
    "platform": "Local"
  },
  {
    "episode": 43,
    "topic": "Die Kunst, ohne Schuld zu führen: So bleibt ihr im Streit verbunden",
    "date": "2026-12-09T14:56:38.612837",
    "duration_sec": 1630.16,
    "duration_min": 27.17,
    "video_file": "podcast_ep43_20261209_143156.mp4",
    "thumbnail_file": "thumb_ep43_20261209_143156.jpg",
    "platform": "Local"
  },
  {
    "episode": 44,
    "topic": "Die Kunst des „Genug“: Wenn Liebe Grenzen atmen lässt",
    "date": "2026-12-10T16:57:51.465977",
    "duration_sec": 1517.05,
    "duration_min": 25.28,
    "video_file": "podcast_ep44_20261210_163758.mp4",
    "thumbnail_file": "thumb_ep44_20261210_163758.jpg",
    "platform": "Local"
  },
  {
    "episode": 45,
    "topic": "Die Kunst der Nähe in der Stille: Wenn Worte fehlen, aber Liebe bleibt",
    "date": "2026-12-11T18:20:06.477287",
    "duration_sec": 1588.95,
    "duration_min": 26.48,
    "video_file": "podcast_ep45_20261211_175246.mp4",
    "thumbnail_file": "thumb_ep45_20261211_175246.jpg",
    "platform": "Local"
  },
  {
    "episode": 46,
    "topic": "Die Kunst des „Ich sehe dich“: Mit Anerkennung Nähe statt Distanz nähren",
    "date": "2026-12-12T17:08:30.185553",
    "duration_sec": 1668.78,
    "duration_min": 27.81,
    "video_file": "podcast_ep46_20261212_164322.mp4",
    "thumbnail_file": "thumb_ep46_20261212_164322.jpg",
    "platform": "Local"
  },
  {
    "episode": 47,
    "topic": "Die Kunst des „Wir meinen dasselbe“: Missverständnisse heilen, ohne die Liebe zu verbiegen",
    "date": "2026-12-13T16:08:07.852870",
    "duration_sec": 1632.2,
    "duration_min": 27.2,
    "video_file": "podcast_ep47_20261213_154516.mp4",
    "thumbnail_file": "thumb_ep47_20261213_154516.jpg",
    "platform": "Local"
  },
  {
    "episode": 48,
    "topic": "Die Kunst der emotionalen Entschärfung: Wie ihr Konflikte verkürzt, ohne sie wegzuschieben",
    "date": "2026-12-14T17:33:15.834703",
    "duration_sec": 1593.59,
    "duration_min": 26.56,
    "video_file": "podcast_ep48_20261214_171701.mp4",
    "thumbnail_file": "thumb_ep48_20261214_171701.jpg",
    "platform": "Local"
  },
  {
    "episode": 49,
    "topic": "Die Kunst der Reparatur: Wenn ein Streit den Weg zur Nähe öffnet",
    "date": "2026-12-15T21:45:40.153369",
    "duration_sec": 1604.53,
    "duration_min": 26.74,
    "video_file": "podcast_ep49_20261215_212551.mp4",
    "thumbnail_file": "thumb_ep49_20261215_212551.jpg",
    "platform": "Local"
  },
  {
    "episode": 50,
    "topic": "Die Kunst der „Wir“-Rituale: So bleibt Liebe verbindlich, ohne sich schwer anzufühlen",
    "date": "2026-12-16T13:39:19.750388",
    "duration_sec": 1633.98,
    "duration_min": 27.23,
    "video_file": "podcast_ep50_20261216_131904.mp4",
    "thumbnail_file": "thumb_ep50_20261216_131904.jpg",
    "platform": "Local"
  },
  {
    "episode": 51,
    "topic": "Die Kunst der verspäteten Entschuldigung: Wenn Einsicht braucht, ohne dass Liebe erlischt",
    "date": "2026-12-17T08:29:53.069302",
    "duration_sec": 1552.33,
    "duration_min": 25.87,
    "video_file": "podcast_ep51_20261217_081513.mp4",
    "thumbnail_file": "thumb_ep51_20261217_081513.jpg",
    "platform": "Local"
  },
  {
    "episode": 52,
    "topic": "Die Kunst der zärtlichen Erwartungslosigkeit: Wie du Liebe nicht „abwartest“, sondern still einlädst",
    "date": "2026-12-18T08:17:45.878040",
    "duration_sec": 1485.32,
    "duration_min": 24.76,
    "video_file": "podcast_ep52_20261218_075506.mp4",
    "thumbnail_file": "thumb_ep52_20261218_075506.jpg",
    "platform": "Local"
  },
  {
    "episode": 53,
    "topic": "Die Kunst des sicheren Kampfes: Streit führen, ohne die Verbindung zu verlieren",
    "date": "2026-12-19T08:02:03.291916",
    "duration_sec": 1585.91,
    "duration_min": 26.43,
    "video_file": "podcast_ep53_20261219_073754.mp4",
    "thumbnail_file": "thumb_ep53_20261219_073754.jpg",
    "platform": "Local"
  },
  {
    "episode": 54,
    "topic": "Die Kunst des liebevollen Wiederanknüpfens: Wenn ihr euch aus Versehen verfehlt",
    "date": "2026-12-20T08:06:11.609873",
    "duration_sec": 1614.54,
    "duration_min": 26.91,
    "video_file": "podcast_ep54_20261220_074725.mp4",
    "thumbnail_file": "thumb_ep54_20261220_074725.jpg",
    "platform": "Local"
  },
  {
    "episode": 55,
    "topic": "Die Kunst der zärtlichen Bitte: So bekommst du Nähe, ohne Forderung",
    "date": "2026-12-21T08:58:08.529326",
    "duration_sec": 1579.88,
    "duration_min": 26.33,
    "video_file": "podcast_ep55_20261221_083835.mp4",
    "thumbnail_file": "thumb_ep55_20261221_083835.jpg",
    "platform": "Local"
  },
  {
    "episode": 56,
    "topic": "Die Kunst des sanften Neuanfangs: Wenn Liebe sich wiederfinden muss",
    "date": "2026-12-22T08:59:02.204763",
    "duration_sec": 1622.87,
    "duration_min": 27.05,
    "video_file": "podcast_ep56_20261222_083916.mp4",
    "thumbnail_file": "thumb_ep56_20261222_083916.jpg",
    "platform": "Local"
  },
  {
    "episode": 57,
    "topic": "Die Kunst der zärtlichen Selbstachtung: So bleibst du in Nähe weich, ohne dich klein zu machen",
    "date": "2026-12-23T08:52:18.606827",
    "duration_sec": 1521.8,
    "duration_min": 25.36,
    "video_file": "podcast_ep57_20261223_083338.mp4",
    "thumbnail_file": "thumb_ep57_20261223_083338.jpg",
    "platform": "Local"
  },
  {
    "episode": 58,
    "topic": "Die Kunst des Liebessatzes: So sagst du „wir“ in dem Moment, in dem es schwer wird",
    "date": "2026-12-24T08:46:31.979533",
    "duration_sec": 1559.51,
    "duration_min": 25.99,
    "video_file": "podcast_ep58_20261224_083221.mp4",
    "thumbnail_file": "thumb_ep58_20261224_083221.jpg",
    "platform": "Local"
  },
  {
    "episode": 59,
    "topic": "Die Kunst der sicheren Sehnsucht: Wie du Nähe begehrst, ohne dich zu verlieren",
    "date": "2026-12-25T09:07:45.959347",
    "duration_sec": 1613.58,
    "duration_min": 26.89,
    "video_file": "podcast_ep59_20261225_084743.mp4",
    "thumbnail_file": "thumb_ep59_20261225_084743.jpg",
    "platform": "Local"
  },
  {
    "episode": 60,
    "topic": "Die Kunst des Liebes-Kompasses: Wenn ihr euch verfehlt, trotzdem wieder zueinander findet",
    "date": "2026-12-26T08:44:32.965176",
    "duration_sec": 1535.6,
    "duration_min": 25.59,
    "video_file": "podcast_ep60_20261226_082515.mp4",
    "thumbnail_file": "thumb_ep60_20261226_082515.jpg",
    "platform": "Local"
  },
  {
    "episode": 61,
    "topic": "Die Kunst der zärtlichen Verantwortung: So übernimmst du Anteil, ohne dich zu verlieren",
    "date": "2026-12-27T08:48:25.998760",
    "duration_sec": 1527.52,
    "duration_min": 25.46,
    "video_file": "podcast_ep61_20261227_083018.mp4",
    "thumbnail_file": "thumb_ep61_20261227_083018.jpg",
    "platform": "Local"
  },
  {
    "episode": 62,
    "topic": "Die Kunst der zärtlichen Grenzen: Nähe schützen, ohne kalt zu werden",
    "date": "2026-12-28T09:47:12.407930",
    "duration_sec": 1558.33,
    "duration_min": 25.97,
    "video_file": "podcast_ep62_20261228_093300.mp4",
    "thumbnail_file": "thumb_ep62_20261228_093300.jpg",
    "platform": "Local"
  },
  {
    "episode": 63,
    "topic": "Die Kunst der beziehungsfähigen Pausen: Wenn Nähe Raum braucht",
    "date": "2026-12-29T09:42:17.528609",
    "duration_sec": 1557.52,
    "duration_min": 25.96,
    "video_file": "podcast_ep63_20261229_091801.mp4",
    "thumbnail_file": "thumb_ep63_20261229_091801.jpg",
    "platform": "Local"
  },
  {
    "episode": 64,
    "topic": "Die Kunst des Beziehungs-Neustarts: Wenn ihr euch wiederfinden wollt, ohne bei Null zu beginnen",
    "date": "2026-12-30T09:28:05.606665",
    "duration_sec": 1615.47,
    "duration_min": 26.92,
    "video_file": "podcast_ep64_20261230_090807.mp4",
    "thumbnail_file": "thumb_ep64_20261230_090807.jpg",
    "platform": "Local"
  },
  {
    "episode": 65,
    "topic": "Die Kunst der zärtlichen Klarheit: Wie ihr Wunsch sagt, ohne euch zu verlieren",
    "date": "2026-12-31T09:26:05.349533",
    "duration_sec": 1554.9,
    "duration_min": 25.91,
    "video_file": "podcast_ep65_20261231_090722.mp4",
    "thumbnail_file": "thumb_ep65_20261231_090722.jpg",
    "platform": "Local"
  },
  {
    "episode": 66,
    "topic": "Die Kunst des sicheren Ankommens: Wie ihr euch wieder findet, bevor ihr euch verliert",
    "date": "2027-01-01T09:53:17.828872",
    "duration_sec": 1545.9,
    "duration_min": 25.76,
    "video_file": "podcast_ep66_20270101_093036.mp4",
    "thumbnail_file": "thumb_ep66_20270101_093036.jpg",
    "platform": "Local"
  },
  {
    "episode": 67,
    "topic": "Die Kunst des liebevollen „Stopp“: Stoppen, bevor Nähe verletzt",
    "date": "2027-01-02T09:19:30.852854",
    "duration_sec": 1616.05,
    "duration_min": 26.93,
    "video_file": "podcast_ep67_20270102_085524.mp4",
    "thumbnail_file": "thumb_ep67_20270102_085524.jpg",
    "platform": "Local"
  }
];
if (typeof module !== 'undefined' && module.exports) { module.exports = PODCAST_HISTORY; }
if (typeof window !== 'undefined') { window.PODCAST_HISTORY = PODCAST_HISTORY; }
