/**
 * MUSIA 주문서 → 구글 스프레드시트 수신 스크립트
 * ─────────────────────────────────────────────
 * 사용법 (자세한 순서는 docs/주문-스프레드시트-연결.md)
 * 1) 구글 스프레드시트를 새로 만들고, 메뉴 [확장 프로그램] → [Apps Script]
 * 2) 기본 코드를 모두 지우고 이 파일 내용을 그대로 붙여 넣은 뒤 저장
 * 3) [배포] → [새 배포] → 유형: 웹 앱
 *    - 실행 계정: 나
 *    - 액세스 권한: 모든 사용자
 * 4) 나온 "웹 앱 URL"(https://script.google.com/macros/s/.../exec)을 사이트 설정에 입력
 */

// 새 주문이 들어올 때 알림 메일을 받으려면 true 로 바꾸세요. (스프레드시트 소유자 메일로 발송)
var SEND_EMAIL_ALERT = false;

var SHEET_NAME = '주문';

var COLUMNS = [
  ['주문번호', 'orderId'],
  ['접수일시', 'receivedAt'],
  ['진행상태', 'status'],
  ['고객 이름', 'name'],
  ['연락처', 'phone'],
  ['이메일', 'email'],
  ['고객 유형', 'customerTypeLabel'],
  ['제작 상품', 'productName'],
  ['상품 가격', 'productPrice'],
  ['제작 목적', 'purpose'],
  ['장르', 'genres'],
  ['분위기', 'moods'],
  ['음악 길이', 'length'],
  ['가사', 'lyricsLabel'],
  ['스토리', 'story'],
  ['꼭 넣을 이름·문구', 'mustInclude'],
  ['참고 음악', 'reference'],
  ['상업적 이용', 'commercialLabel'],
  ['희망 납기일', 'dueDate'],
  ['개인정보 동의', 'privacyAgree'],
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // 스팸 방지: 사람에게 보이지 않는 칸이 채워져 있으면 저장하지 않음
    if (data.website) return json({ ok: false, error: '요청을 처리할 수 없습니다.' });

    // 서버 쪽 필수값 확인 (사이트 검증을 우회한 요청 차단)
    var required = ['name', 'phone', 'email', 'productId', 'story', 'dueDate'];
    for (var i = 0; i < required.length; i++) {
      if (!data[required[i]] || String(data[required[i]]).trim() === '') {
        return json({ ok: false, error: '필수 항목이 비어 있습니다.' });
      }
    }
    if (data.privacyAgree !== true) return json({ ok: false, error: '개인정보 수집·이용 동의가 필요합니다.' });

    var sheet = getSheet();
    var now = new Date();
    data.orderId = makeOrderId(now);
    data.receivedAt = Utilities.formatDate(now, 'Asia/Seoul', 'yyyy-MM-dd HH:mm:ss');
    data.status = '신규';
    data.genres = (data.genres || []).join(', ');
    data.moods = (data.moods || []).join(', ');
    data.privacyAgree = '동의';

    var row = COLUMNS.map(function (c) {
      var v = data[c[1]];
      v = v === undefined || v === null ? '' : String(v).slice(0, 5000);
      // 수식으로 해석되지 않게 (=, +, -, @ 로 시작하는 값 보호)
      return /^[=+\-@]/.test(v) ? "'" + v : v;
    });
    sheet.appendRow(row);

    if (SEND_EMAIL_ALERT) {
      MailApp.sendEmail(
        Session.getEffectiveUser().getEmail(),
        '[MUSIA] 새 주문 ' + data.orderId + ' · ' + data.name,
        COLUMNS.map(function (c, idx) { return c[0] + ': ' + row[idx]; }).join('\n')
      );
    }

    return json({ ok: true, orderId: data.orderId });
  } catch (err) {
    return json({ ok: false, error: '저장 중 오류가 발생했습니다.' });
  } finally {
    lock.releaseLock();
  }
}

// 브라우저로 웹 앱 주소를 열었을 때 연결 상태 확인용
function doGet() {
  return json({ ok: true, message: 'MUSIA 주문 수신 스크립트가 작동 중입니다.' });
}

function getSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS.map(function (c) { return c[0]; }));
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight('bold').setBackground('#EDE7F8');
  }
  return sheet;
}

function makeOrderId(now) {
  var day = Utilities.formatDate(now, 'Asia/Seoul', 'yyMMdd');
  var rand = Math.floor(Math.random() * 9000 + 1000);
  return 'MUSIA-' + day + '-' + rand;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
