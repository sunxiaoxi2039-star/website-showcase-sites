/* 作品外壳：选语言（?lang= → localStorage['avo-lang'] → 浏览器语言），作品加载好后把键盘交给它 */
(function () {
  var KEY = 'avo-lang', root = document.documentElement, lang = null, zhTitle = '';
  try { lang = new URLSearchParams(location.search).get('lang'); } catch (e) {}
  if (lang !== 'zh' && lang !== 'en') { try { lang = localStorage.getItem(KEY); } catch (e) {} }
  if (lang !== 'zh' && lang !== 'en') lang = /^zh/i.test(navigator.language || '') ? 'zh' : 'en';
  root.lang = lang === 'en' ? 'en' : 'zh-CN';

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('lang'), work = document.getElementById('work');
    zhTitle = document.title;
    function apply() {
      root.lang = lang === 'en' ? 'en' : 'zh-CN';
      document.title = lang === 'en' ? document.querySelector('title').dataset.en : zhTitle;
      btn.textContent = lang === 'en' ? '中' : 'EN';
      btn.setAttribute('aria-label', lang === 'en' ? '切换到中文' : 'Switch to English');
    }
    function focusWork() { try { work.contentWindow.focus(); } catch (e) {} }
    apply();
    btn.addEventListener('click', function () {
      lang = lang === 'en' ? 'zh' : 'en';
      try { localStorage.setItem(KEY, lang); } catch (e) {}
      apply(); focusWork();
    });
    work.addEventListener('load', focusWork);
  });
})();
