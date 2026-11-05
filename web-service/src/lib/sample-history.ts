import { countWords } from "@/lib/sample";

// Data statis untuk halaman /riwayat (bukan data asli; tidak disimpan di mana pun).

export type RiwayatItem = {
  id: string;
  judul: string;
  teksSumber: string;
  hasilRingkasan: string;
  jumlahKataSumber: number;
  jumlahKataRingkasan: number;
  waktu: string;
};

type RiwayatMentah = Pick<
  RiwayatItem,
  "id" | "judul" | "teksSumber" | "hasilRingkasan" | "waktu"
>;

const dataMentah: RiwayatMentah[] = [
  {
    id: "abu-bakar",
    judul: "Abu Bakar, Pangawi Bali",
    teksSumber:
      "Abu Bakar inggih punika silih tunggil pangawi Bali sane sampun kasub ring jagat sastrane. Abu Bakar embas ring Denpasar, 1 Januari 1944. Ida ngawitin ngranjing ring sekolah dasar sane magenah ring dura kota, sakewanten semangat idane malajah nenten naen surud. Rikala kantun anom, ida sampun seneng ngwacen carita-carita rakyat lan puisi Bali. Sangkaning jemet ipun malajah, ida prasida ngamolihang makudang-kudang jayanti ri sajroning jagat kasusastran Bali moderen. Tusing ja wantah ngripta cerpen miwah puisi kemanten, ida taler aktif ngwantu para yowana sane meled malajah ngripta karya sastra anyar mangda tetamian sastra Bali nenten ical kaonang jaman.",
    hasilRingkasan:
      "Abu Bakar inggih punika pangawi Bali sane embas ring Denpasar tahun 1944. Ida seneng masastra saking alit, nganti prasida ngamolihang makudang jayanti sastra Bali moderen. Ida taler ngwantu para yowana mangda sastra Bali nenten ical.",
    waktu: "Baru saja",
  },
  {
    id: "pan-balang-tamak",
    judul: "Satua Pan Balang Tamak",
    teksSumber:
      "Pan Balang Tamak kasub dados anak sane pradnyan lan mawasta ceték ring desanipun. Dina anu, Ida Anake Agung ngandikayang mangda Pan Balang Tamak ngaturang tuak lan bé guling ring puri. Pan Balang Tamak nenten bares ngelanturang, nanging ngaturang sesaur sane ngawinang raja kagum. Sasubane punika, para punggawa puri sane kéweh ati lantas ngraos sarwa pangidih. Pan Balang Tamak nglawan sakancan raos punika antuk kapradnyanan lan kahanan sane ngajegang. Satua puniki mapikenoh mangda sang wikan nenten kalintang gumeter ring kakuasaan, sakéwanten tetep ngunggahang kabatihan lan kasugihan manah.",
    hasilRingkasan:
      "Pan Balang Tamak pradnyan lan ceték. Rikala Ida Anake Agung ngandikayang ngaturang tuak lan bé guling, ipun ngaturang sesaur sane ngawinang raja kagum. Satua puniki ngajarang kabatihan lan kapradnyanan.",
    waktu: "5 menit lalu",
  },
  {
    id: "i-bawang-i-kesuna",
    judul: "Satua I Bawang teken I Kesuna",
    teksSumber:
      "Ring dura desa wenten kulawarga sane madue pianak istri mawasta I Kesuna. Sasukat meme ipune seda, ia ngerasayang kasengsaraan sangkaning ibu tirine sane madue pianak mawasta I Bawang. I Bawang sering malablab lan ngandikayang I Kesuna ngaryanin pakaryan makweh. Yadiastun kasisipin, I Kesuna tetep sabar, jujur, lan tusing naen mamengkeh. Dina anu, ia ngidih tulung ring Ida Sang Hyang Widhi mangda kenehne kapuaspayang. Pamuput satuane, I Kesuna ngamolihang kasuksman, sedeng I Bawang tuun pangrasa lan ngerti ring kaluputane, sane ngawinang kulawarga punika sayan rukun.",
    hasilRingkasan:
      "I Kesuna sering kasisipin olih ibu tiri lan I Bawang, nanging ia tetep sabar lan jujur. Ia nunas tulung ring Ida Sang Hyang Widhi, sane ngawinang ia ngamolihang kasuksman. Ring pamuput, I Bawang eling lan kulawarga punika rukun malih.",
    waktu: "2 jam lalu",
  },
  {
    id: "pidato-basa-bali",
    judul: "Pidato Bulan Basa Bali",
    teksSumber:
      "Om Swastyastu. Ring rahina sane becik puniki, titiang nunas lugra ring para tamiu sane wangiang titiang. Bulan Bahasa Bali kalaksanayang tiap warsa dados galah antuk nglestariang basa, aksara, miwah sastra Bali. Titiang ngajak sameton sinamian mangda nenten lali ring basa ibu, krana basa punika dados cihna jati diri krama Bali. Sampun wantah ring sekolah, ring kulawarga taler patut nglestariang basa Bali ring pawicaran sai-sai. Titiang pacang nyarengin sakancan upaya mangda anak-anak alit ngrasa bangga ngangge basa Bali. Asapunika atur titiang, om shanti shanti shanti om.",
    hasilRingkasan:
      "Pidato puniki ngajak sameton nglestariang basa, aksara, lan sastra Bali ngawit saking kulawarga lan sekolah. Basa Bali dados jati diri krama Bali, mangda anak alit bangga ngangge basa ibu.",
    waktu: "Kemarin",
  },
];

export const sampleHistory: RiwayatItem[] = dataMentah.map((item) => ({
  ...item,
  jumlahKataSumber: countWords(item.teksSumber),
  jumlahKataRingkasan: countWords(item.hasilRingkasan),
}));
