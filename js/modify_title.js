var originalTitle = document.title;
var titleTime;

document.addEventListener('visibilitychange', function () {
  if (document.hidden) {
    document.title = 'ヽ(｀⌒´メ)ノ - ' + originalTitle;
    clearTimeout(titleTime);
  }
  else {
    document.title = 'ヽ( ° ▽°)ノ - ' + originalTitle;
    titleTime = setTimeout(function () {
      document.title = originalTitle;
    }, 1000);
  }
});