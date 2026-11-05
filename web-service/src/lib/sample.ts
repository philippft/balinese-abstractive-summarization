// Data statis untuk contoh di DemoSection (bukan hasil panggilan API).

export const sampleOriginalText =
  "Abu Bakar inggih punika silih tunggil pangawi Bali sane sampun kasub ring jagat sastrane. Abu Bakar embas ring Denpasar, 1 Januari 1944. Dane ngawit malajah masastra rikala kantun anom sangkaning rasa seneng kemanten ring basa Bali lan carita-carita rakyat. Sakemaon sangkaning jemet ipune malajah, dane prasida ngamolihang makudang-kudang jayanti ri sajroning jagat kasusastran Bali moderen. Tusing ja wantah ngripta cerpen miwah puisi kemanten, dane taler aktif ngrajegang tetamian sastra Bali antuk ngwantu para yowana sane meled malajah ngripta karya sastra anyar. Pakibeh jagate sane ngancan maju nenten surud-surud ngawinang dane putus asa, sakewanten sayan nincapang sumanggem dane nglanturang panglimbak basa Bali mangda nenten ical kaonang jaman.";

export const sampleSummaryText =
  "Abu Bakar wantah pangawi Bali sane kasub saking Denpasar. Dane ngawit masastra sangkaning seneng, nganti prasida ngamolihang makudang jayanti sastra moderen. Dane taler jemet nunggalang para yowana lan ngrajegang basa sastra Bali mangda nenten ical kaonang pamargi jaman modernisasi.";

export function countWords(text: string): number {
  const trimmed = text.trim();
  return trimmed === "" ? 0 : trimmed.split(/\s+/).length;
}

export function countCharacters(text: string): number {
  return text.length;
}
