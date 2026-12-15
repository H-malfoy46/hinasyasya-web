// 交換票の案内：アプリで開くボタンと、ストアへの案内。データは読まず、どこにも送らない。
const byId = (id) => document.getElementById(id);
if (/Android/i.test(navigator.userAgent)) {
  // Android版はまだ公開していない。公開したら、ボタンを Google Play 向けに出す。
  byId('store').hidden = true;
  byId('androidSoon').hidden = false;
} else if (location.hash.length > 1) {
  // コードは # の後ろのまま、アプリ専用のリンクで渡す。
  byId('openApp').href = `hinasyasya://t${location.hash}`;
  byId('openApp').hidden = false;
}
