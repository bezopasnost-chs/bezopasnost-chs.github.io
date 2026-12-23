// Оповещения об опасности в регионах — портал «Безопасность в ЧС».
//
// КАК ОБЪЯВИТЬ ОПАСНОСТЬ: открыть этот файл на GitHub (кнопка-карандаш),
// добавить строку региона и закоммитить. Сайт подхватит сам в течение минуты.
// КАК СНЯТЬ: удалить строку региона, оставив только «const ALERTS = {};».
//
// Формат строки:  ключ: { t:"тип", since:"дата, время", note:"источник" },
//   since и note — необязательны. Ключи регионов: vrn tula kal tver vol bel
//   mos msk ryz yar krd per tat spb len niz — и добавленные 23.12.2026:
//   sve che kur ore tyu tom oms nsk kem alt bas udm sam uly pen ivn krs lip
//   tam bry orl kgd vog arh mur kom kos smol chv mari mor ros ast kry kbr
//   krc rso dag sta irk zab pri khab sak yku hak ral
// Типы: bpla — БПЛА; trevoga — воздушная тревога; storm — шторм;
//   pavodok — паводок; fire — природный пожар; ahov — химическая угроза;
//   other — иная опасность (текст в note).
//
// Пример:
//   vrn: { t:"bpla", since:"14 декабря, 09:40", note:"по данным ГУ МЧС" },
const ALERTS = window.ALERTS = {
  // vrn: { t:"bpla", since:"14 декабря, 09:40", note:"по данным ГУ МЧС" },
};
