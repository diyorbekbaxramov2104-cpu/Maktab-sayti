(function () {
  // Sichqoncha ortidan yuruvchi yorug‘lik
  var h = document.querySelector('.hero');
  h.addEventListener('pointermove', function (e) {
    var r = h.getBoundingClientRect();
    h.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    h.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });

  // Qo‘ng‘iroq jadvali (daqiqalarda: boshlanishi, tugashi)
  var L = [[510,555],[565,610],[620,665],[685,730],[740,785],[795,840],[850,895]];

  function f(m) {
    return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  }

  function tick() {
    var d = new Date(), m = d.getHours() * 60 + d.getMinutes(), day = d.getDay();
    var t = '', live = false;

    if (day === 0 || day === 6) {
      t = 'Dam olish kuni — dushanbagacha hordiq chiqaramiz';
    } else if (m < L[0][0]) {
      t = 'Darslar soat ' + f(L[0][0]) + ' da boshlanadi';
    } else if (m >= L[6][1]) {
      t = 'Darslar tugadi. Ertagacha!';
    } else {
      for (var i = 0; i < 7; i++) {
        if (m >= L[i][0] && m < L[i][1]) {
          t = (i + 1) + '-dars soat ' + f(L[i][1]) + ' gacha davom etadi';
          live = true;
          break;
        }
        if (i < 6 && m >= L[i][1] && m < L[i + 1][0]) {
          t = 'Tanaffus soat ' + f(L[i + 1][0]) + ' gacha';
          break;
        }
      }
    }

    document.getElementById('bellText').textContent = t;
    document.getElementById('bellLabel').textContent = 'Hozir maktabda';
    document.getElementById('dot').className = 'dot' + (live ? ' live' : '');
  }

  tick();
  setInterval(tick, 30000);
})();