(function() {
  var KEYS = {
    LANG: 'tg2_lang', THEME: 'tg2_theme', TAB: 'tg2_tab', JSUB: 'tg2_jsub',
    BAL: 'tg2_bal', PAIR: 'tg2_pair', RISK: 'tg2_risk', SL: 'tg2_sl', RR: 'tg2_rr',
    ENTRY: 'tg2_entry', HIGH: 'tg2_high', LOW: 'tg2_low', CLOSE: 'tg2_close', TRADES: 'tg2_trades'
  };

    var LANGS = {
    id: {
      flag: '🇮🇩', tz: 'WIB', off: 7, tGuard: 'Guard', tLevels: 'Levels', tJurnal: 'Jurnal', tNews: 'News',
      bal: 'BALANCE (USD)', pair: 'PAIR (MT5)', risk: 'RISIKO %', sl: 'SL (PTS)', tp: 'TP (PTS)', lot: 'LOT AMAN',
      c1: 'Setup valid sesuai plan (Anti-FOMO)', c2: 'Siap terima SL tanpa balas dendam',
      lock: '🔒 CENTANG', ready: '✅ SIAP ENTRY',
      sAsia: '🌏 SESI ASIA', sLon: '🇬🇧 SESI LONDON', sOvl: '🔥 OVERLAP LONDON + NY', sNy: '🇺🇸 SESI NEW YORK', sRoll: '⛔ DAILY ROLLOVER',
      vLow: 'Vol: RENDAH • TENANG', vHigh: 'Vol: TINGGI • AKTIF', vMax: 'Vol: SANGAT TINGGI • EKSTREM', vRoll: 'Vol: TIPIS • SPREAD LEBAR',
            dAsia: 'Range sempit • Spare SL aman: 300–500 pts', dLon: 'Likuiditas meningkat • Spare SL aman: 500–800 pts',
      dOvl: 'Puncak likuiditas XAUUSD • Spare SL aman: 800–1200 pts', dNy: 'Momentum dolar & rilis data AS • Spare SL aman: 600–1000 pts',

      dRoll: 'Pergantian hari broker • Hindari entry baru!',
      subSum: '📈 Ringkasan', subCal: '📅 Kalender', subHist: '🧾 Riwayat MT5',
      nNfp: 'Aktual > Forecast = USD Kuat (XAU/BTC turun). Aktual < Forecast = Gold & BTC naik.',
      nCpi: 'Inflasi AS penentu suku bunga Fed. Volatilitas tinggi XAUUSD & BTCUSD.',
      nFomc: 'Keputusan suku bunga Fed & pidato Powell. Hawkish = tekan XAU/BTC; Dovish = rally.',
      nEtf: 'Inflow ETF AS saat Wall Street buka setiap hari kerja memicu beli institusi.',      lvlPair: 'PAIR', lvlEntry: 'ENTRY / RUNNING (MT5)', jMan: '+ Catat Manual', jHistTitle: '🧾 RIWAYAT TRANSAKSI', jEmpty: 'Belum ada transaksi. Gunakan Import MT5 atau Catat Manual.',nAlert: '📰 NEWS ALERT: Mendekati '
      , pPrompt: 'Tempel teks hasil copy screenshot MT5 di sini:', dynPen: '⚠️ DYNAMIC PENALTY: 1x SL hari ini. Risiko otomatis dipangkas 50% untuk pemulihan aman.'
      , mRstT: 'Hapus seluruh riwayat transaksi?', mRstY: 'YA, HAPUS', mManT: '➕ Catat P/L Manual (USD)', mManPh: 'Contoh: 50 atau -25', mSave: 'SIMPAN', mCan: 'BATAL'
, mImp: 'IMPOR'


    },
    en: {
      flag: '🇬🇧', tz: 'GMT', off: 0, tGuard: 'Guard', tLevels: 'Levels', tJurnal: 'Journal', tNews: 'News',
      bal: 'BALANCE (USD)', pair: 'PAIR (MT5)', risk: 'RISK %', sl: 'SL (PTS)', tp: 'TP (PTS)', lot: 'SAFE LOT',
      c1: 'Valid setup according to plan (Anti-FOMO)', c2: 'Accept SL calmly without revenge trading',
      lock: '🔒 CHECK ALL', ready: '✅ READY TO TRADE',
      sAsia: '🌏 ASIAN SESSION', sLon: '🇬🇧 LONDON SESSION', sOvl: '🔥 LONDON + NY OVERLAP', sNy: '🇺🇸 NEW YORK SESSION', sRoll: '⛔ DAILY ROLLOVER',
      vLow: 'Vol: LOW • CALM', vHigh: 'Vol: HIGH • ACTIVE', vMax: 'Vol: VERY HIGH • EXTREME', vRoll: 'Vol: THIN • WIDE SPREAD',
            dAsia: 'Tight range • Safe SL buffer: 300–500 pts', dLon: 'Rising liquidity • Safe SL buffer: 500–800 pts',
      dOvl: 'Peak XAUUSD liquidity • Safe SL buffer: 800–1200 pts', dNy: 'USD momentum & US data • Safe SL buffer: 600–1000 pts',

      dRoll: 'Broker day switch • Avoid new entries!',
      subSum: '📈 Summary', subCal: '📅 Calendar', subHist: '🧾 MT5 History',
      nNfp: 'Actual > Forecast = Strong USD (XAU/BTC drop). Actual < Forecast = Gold & BTC rally.',
      nCpi: 'US inflation drives Fed rate policy. High volatility on XAUUSD & BTCUSD.',
      nFomc: 'Fed interest rate decision & Powell speech. Hawkish = pressures Gold; Dovish = rally.',
      nEtf: 'US Spot ETF inflows at Wall Street open trigger institutional buying.',lvlPair: 'PAIR', lvlEntry: 'ENTRY / RUNNING (MT5)', jMan: '+ Manual Entry', jHistTitle: '🧾 TRADE HISTORY', jEmpty: 'No trades yet. Use Import MT5 or Manual Entry.',nAlert: '📰 NEWS ALERT: Approaching '
      , pPrompt: 'Paste copied MT5 screenshot text here:', dynPen: '⚠️ DYNAMIC PENALTY: 1x SL today. Risk automatically cut by 50% for safe recovery.'
      , mRstT: 'Delete all trade history?', mRstY: 'YES, DELETE', mManT: '➕ Manual P/L Entry (USD)', mManPh: 'Example: 50 or -25', mSave: 'SAVE', mCan: 'CANCEL'
, mImp: 'IMPORT'


    },
    ja: {
      flag: '🇯🇵', tz: 'JST', off: 9, tGuard: 'ガード', tLevels: 'レベル', tJurnal: '日誌', tNews: 'ニュース',
      bal: '残高 (USD)', pair: '通貨ペア', risk: 'リスク %', sl: '損切り (PTS)', tp: '利確 (PTS)', lot: '適正ロット',
      c1: '計画通りの有効なセットアップ (FOMO防止)', c2: 'リベンジトレードせず損切りを受け入れる',
      lock: '🔒 要確認', ready: '✅ エントリー準備完了',
      sAsia: '🌏 アジア時間', sLon: '🇬🇧 ロンドン時間', sOvl: '🔥 ロンドン・NY重複時間', sNy: '🇺🇸 ニューヨーク時間', sRoll: '⛔ ロールオーバー時間',
      vLow: '出来高: 低 • 穏やか', vHigh: '出来高: 高 • 活発', vMax: '出来高: 極大 • 急変動', vRoll: '出来高: 薄商い • スプレッド拡大',
      dAsia: 'レンジ相場 • 推奨SL余裕: 250–350 pts', dLon: '欧州初動ブレイク • 推奨SL余裕: 350–450 pts',
      dOvl: 'ゴールド最大流動性 • 推奨SL余裕: 450–600 pts', dNy: '米国市場トレンド継続 • 推奨SL余裕: 350–500 pts',
      dRoll: 'ブローカー日付変更 • 新規エントリー回避！',
      subSum: '📈 サマリー', subCal: '📅 カレンダー', subHist: '🧾 MT5履歴',
      nNfp: '結果 > 予想 = ドル高 (ゴールド下落)。結果 < 予想 = ゴールド・BTC上昇。',
      nCpi: '米インフレ指標はFRB金利政策に直結。XAUUSD・BTCUSDで急変動注意。',
      nFomc: 'FOMC政策金利発表と議長会見。タカ派＝金下落、ハト派＝金上昇。',
      nEtf: '米国株式市場オープン時の現物ETF資金流入による機関投資家の買い。',lvlPair: '通貨ペア', lvlEntry: 'エントリー / 現在値 (MT5)', jMan: '+ 手動入力', jHistTitle: '🧾 取引履歴', jEmpty: '取引履歴がありません。MT5インポートまたは手動入力を使用してください。',nAlert: '📰 指標アラート: まもなく発表 '
      , pPrompt: 'コピーしたMT5履歴のテキストをここに貼り付け:', dynPen: '⚠️ 動的ペナルティ: 本日1回目の損切り。安全回復のためリスクを50%自動削減しました。'
      , mRstT: 'すべての取引履歴を削除しますか？', mRstY: 'はい、削除', mManT: '➕ 手動損益入力 (USD)', mManPh: '例: 50 または -25', mSave: '保存', mCan: 'キャンセル'
, mImp: 'インポート'


    },
    zh: {
      flag: '🇨🇳', tz: 'CST', off: 8, tGuard: '风控', tLevels: '点位', tJurnal: '日志', tNews: '财经',
      bal: '账户余额 (USD)', pair: '交易品种', risk: '风险 %', sl: '止损 (PTS)', tp: '止盈 (PTS)', lot: '安全手数',
      c1: '符合交易计划的有效形态 (防止追单)', c2: '冷静接受止损，绝不报复性交易',
      lock: '🔒 请勾选', ready: '✅ 准备入场',
      sAsia: '🌏 亚洲盘时段', sLon: '🇬🇧 伦敦盘时段', sOvl: '🔥 欧美重叠高峰', sNy: '🇺🇸 纽约盘时段', sRoll: '⛔ 每日隔夜结算',
      vLow: '成交量: 低 • 平稳', vHigh: '成交量: 高 • 活跃', vMax: '成交量: 极高 • 剧烈波动', vRoll: '成交量: 清淡 • 点差扩大',
      dAsia: '窄幅震荡 • 安全止损缓冲: 250–350 pts', dLon: '欧盘初期突破 • 安全止损缓冲: 350–450 pts',
      dOvl: '黄金流动性巅峰 • 安全止损缓冲: 450–600 pts', dNy: '美盘动能延续 • 安全止损缓冲: 350–500 pts',
      dRoll: '经纪商日切时间 • 避免新开仓！',
      subSum: '📈 统计总览', subCal: '📅 盈亏日历', subHist: '🧾 MT5历史',
      nNfp: '公布值 > 预期 = 美元走强 (黄金/BTC下跌)；公布值 < 预期 = 黄金与BTC上涨。',
      nCpi: '美国通胀数据决定美联储利率走向，XAUUSD与BTCUSD波动剧烈。',
      nFomc: '美联储利率决议与鲍威尔讲话：鹰派打压黄金，鸽派推动上涨。',
      nEtf: '美股开盘时段现货ETF资金流入引发机构买盘。',lvlPair: '品种', lvlEntry: '入场 / 现价 (MT5)', jMan: '+ 手动记录', jHistTitle: '🧾 交易记录', jEmpty: '暂无交易记录，请使用 MT5 导入或手动记录。',nAlert: '📰 财经预警: 临近公布 '
      , pPrompt: '在此粘贴复制的MT5历史截图文本:', dynPen: '⚠️ 动态风控惩罚：今日已触发1次止损，风险已自动减半以安全恢复。'
      , mRstT: '删除所有交易历史记录？', mRstY: '确认删除', mManT: '➕ 手动记录盈亏 (USD)', mManPh: '例如：50 或 -25', mSave: '保存', mCan: '取消'
, mImp: '导入'


    },
    ru: {
      flag: '🇷🇺', tz: 'MSK', off: 3, tGuard: 'Защита', tLevels: 'Уровни', tJurnal: 'Журнал', tNews: 'Новости',
      bal: 'БАЛАНС (USD)', pair: 'ПАРА (MT5)', risk: 'РИСК %', sl: 'SL (ПТС)', tp: 'TP (ПТС)', lot: 'БЕЗОП. ЛОТ',
      c1: 'Валидный сетап по плану (Анти-FOMO)', c2: 'Принять SL спокойно без тильта',
      lock: '🔒 ОТМЕТЬТЕ', ready: '✅ ГОТОВ К ВХОДУ',
      sAsia: '🌏 АЗИАТСКАЯ СЕССИЯ', sLon: '🇬🇧 ЛОНДОНСКАЯ СЕССИЯ', sOvl: '🔥 ПЕРЕКРЫТИЕ ЛОНДОН+NY', sNy: '🇺🇸 СЕССИЯ НЬЮ-ЙОРК', sRoll: '⛔ ЕЖЕДНЕВНЫЙ РОЛЛОВЕР',
      vLow: 'Объём: НИЗКИЙ • СПОКОЙНО', vHigh: 'Объём: ВЫСОКИЙ • АКТИВНО', vMax: 'Объём: МАКС. • ЭКСТРИМ', vRoll: 'Объём: ТОНКИЙ • ШИРОКИЙ СПРЕД',
      dAsia: 'Узкий диапазон • Запас SL: 250–350 птс', dLon: 'Пробой начала сессии • Запас SL: 350–450 птс',
      dOvl: 'Пик ликвидности XAUUSD • Запас SL: 450–600 птс', dNy: 'Продолжение импульса США • Запас SL: 350–500 птс',
      dRoll: 'Смена суток брокера • Избегайте новых сделок!',
      subSum: '📈 Сводка', subCal: '📅 Календарь', subHist: '🧾 История MT5',
      nNfp: 'Факт > Прогноз = Сильный USD (Золото/BTC вниз). Факт < Прогноз = Рост Gold и BTC.',
      nCpi: 'Инфляция США определяет ставку ФРС. Высокая волатильность XAUUSD и BTCUSD.',
      nFomc: 'Решение ФРС по ставке и речь Пауэлла. Ястребы давят на золото; голуби толкают вверх.',
      nEtf: 'Приток в спотовые ETF США на открытии Уолл-стрит вызывает покупки институционалов.',lvlPair: 'ПАРА', lvlEntry: 'ВХОД / ТЕКУЩАЯ (MT5)', jMan: '+ Вручную', jHistTitle: '🧾 ИСТОРИЯ СДЕЛОК', jEmpty: 'Сделок пока нет. Используйте Импорт MT5 или ручной ввод.',nAlert: '📰 НОВОСТНОЙ АЛЕРТ: Скоро выход '
      , pPrompt: 'Вставьте скопированный текст скриншота MT5:', dynPen: '⚠️ ДИНАМИЧЕСКИЙ ШТРАФ: 1 стоп-лосс сегодня. Риск снижен на 50% для безопасного восстановления.'
      , mRstT: 'Удалить всю историю сделок?', mRstY: 'ДА, УДАЛИТЬ', mManT: '➕ Ручной ввод P/L (USD)', mManPh: 'Пример: 50 или -25', mSave: 'СОХРАНИТЬ', mCan: 'ОТМЕНА'
, mImp: 'ИМПОРТ'


    },
    es: {
      flag: '🇪🇸', tz: 'CET', off: 1, tGuard: 'Guardia', tLevels: 'Niveles', tJurnal: 'Diario', tNews: 'Noticias',
      bal: 'SALDO (USD)', pair: 'PAR (MT5)', risk: 'RIESGO %', sl: 'SL (PTS)', tp: 'TP (PTS)', lot: 'LOTE SEGURO',
      c1: 'Setup válido según el plan (Anti-FOMO)', c2: 'Aceptar SL con calma sin revancha',
      lock: '🔒 MARCAR', ready: '✅ LISTO PARA ENTRAR',
      sAsia: '🌏 SESIÓN ASIÁTICA', sLon: '🇬🇧 SESIÓN DE LONDRES', sOvl: '🔥 SOLAPE LONDRES + NY', sNy: '🇺🇸 SESIÓN NUEVA YORK', sRoll: '⛔ ROLLOVER DIARIO',
      vLow: 'Vol: BAJO • CALMA', vHigh: 'Vol: ALTO • ACTIVO', vMax: 'Vol: MUY ALTO • EXTREMO', vRoll: 'Vol: BAJO • SPREAD AMPLIO',
      dAsia: 'Rango estrecho • Margen SL seguro: 250–350 pts', dLon: 'Ruptura inicial • Margen SL seguro: 350–450 pts',
      dOvl: 'Máxima liquidez XAUUSD • Margen SL seguro: 450–600 pts', dNy: 'Impulso de EE.UU. • Margen SL seguro: 350–500 pts',
      dRoll: 'Cambio de día del bróker • ¡Evitar nuevas entradas!',
      subSum: '📈 Resumen', subCal: '📅 Calendario', subHist: '🧾 Historial MT5',
      nNfp: 'Actual > Previsión = USD Fuerte (Oro/BTC bajan). Actual < Previsión = Subida en Oro y BTC.',
      nCpi: 'La inflación de EE.UU. guía las tasas de la Fed. Alta volatilidad en XAUUSD y BTCUSD.',
      nFomc: 'Decisión de tasas de la Fed y discurso de Powell. Hawkish presiona el oro; Dovish impulsa.',
      nEtf: 'Entradas en ETF Spot de EE.UU. al abrir Wall Street activan compras institucionales.',lvlPair: 'PAR', lvlEntry: 'ENTRADA / ACTUAL (MT5)', jMan: '+ Manual', jHistTitle: '🧾 HISTORIAL DE TRADES', jEmpty: 'Aún no hay operaciones. Usa Importar MT5 o entrada manual.',nAlert: '📰 ALERTA DE NOTICIAS: Próximo a '
      , pPrompt: 'Pega aquí el texto copiado de la captura MT5:', dynPen: '⚠️ PENALIZACIÓN DINÁMICA: 1 SL hoy. Riesgo reducido al 50% para recuperación segura.'
      , mRstT: '¿Eliminar todo el historial?', mRstY: 'SÍ, BORRAR', mManT: '➕ Registro Manual P/L (USD)', mManPh: 'Ejemplo: 50 o -25', mSave: 'GUARDAR', mCan: 'CANCELAR'
, mImp: 'IMPORTAR'


    }
  };
var GUIDE_6 = {
    id: [
      ['🛡️ TAB GUARD (KALKULATOR RISIKO)', '• BALANCE & ↻ Jurnal: Isi saldo bebas atau ketuk ↻ Jurnal untuk sinkron otomatis dengan hasil gulungan Jurnal.\n• Split 1x/2x/3x & Lot: Ketuk Split untuk membagi lot menjadi 2–3 layer entry, ketuk angka Lot hijau untuk menyalin ke MT5.\n• Daily Risk Shield: Mengatur batas maksimal kerugian harian (%) sebelum tombol entry dikunci.\n• BEP & Profit Lock: Menghitung harga geser SL untuk mengunci profit/komisi (1-tap salin).'],
      ['📊 TAB LEVELS (PETA HARGA & SL)', '• H/L/C D1: Masukkan High, Low, Close kemarin dari MT5 untuk menghitung Pivot, OB, dan Fibo otomatis.\n• Buf & Fokus/Semua: Atur jarak aman SL (Points) dan ringkas tampilan ke 7 level utama.\n• SL BUY / SL SELL: Langsung menyalin harga SL final (sudah termasuk buffer) ke clipboard HP.'],
      ['📒 TAB JURNAL (EVALUASI MT5)', '• Tempel MT5 & + Catat Manual: Tempel hasil salinan riwayat MT5 (jam server otomatis dikonversi ke WIB & sesi) atau catat manual.\n• ✏️ Ubah & 🗑️ Hapus: Koreksi nominal P/L atau sesi langsung per transaksi.\n• Cadangkan & Pulihkan: Salin kode backup sebelum update APK dan pulihkan kembali kapan saja.'],
      ['📈 TAB PLAN & SINKRONISASI ONLINE', '• Daily Compound: Simulasi pertumbuhan saldo harian.\n• Tombol Chart & FF (Pojok Kanan): Saat HP terhubung internet (online), ketuk Chart untuk membuka grafik langsung di TradingView dan ketuk FF untuk memantau jadwal berita berdampak tinggi di Forex Factory.']
    ],
    en: [
      ['🛡️ GUARD TAB (RISK CALCULATOR)', '• BALANCE & ↻ Journal: Enter custom balance or tap ↻ Journal to auto-sync with your Journal net balance.\n• Split 1x/2x/3x & Lot: Tap Split to divide lot into 2–3 layers, tap the green Lot number to copy to MT5.\n• Daily Risk Shield: Sets max daily loss limit (%) before locking execution.\n• BEP & Profit Lock: Calculates exact SL lock price to cover commission/profit (1-tap copy).'],
      ['📊 LEVELS TAB (PRICE & SL MAP)', '• H/L/C D1: Input yesterday High, Low, Close from MT5 to auto-calculate Pivot, OB, and Fibo.\n• Buf & Focus/All: Set SL safety buffer (Points) and toggle between 7 core levels or full map.\n• SL BUY / SL SELL: Auto-copies the exact final SL price (including buffer) to clipboard.'],
      ['📒 JOURNAL TAB (MT5 ANALYTICS)', '• Paste MT5 & + Manual: Paste MT5 history text (auto-converts broker server time & session) or log manually.\n• ✏️ Edit & 🗑️ Delete: Adjust P/L or session on any individual trade.\n• Backup & Restore: Copy backup string before updating APK and restore anytime.'],
      ['📈 PLAN TAB & ONLINE SYNC', '• Daily Compound: Simulate daily account compounding growth.\n• Chart & FF Buttons (Top Right): While online, tap Chart to open live TradingView charts and tap FF to check high-impact news on Forex Factory.']
    ],
    ja: [
      ['🛡️ ガードタブ（リスク計算）', '• 残高 & ↻ Jurnal: 任意の残高を入力するか、↻ Jurnalで日誌の純残高と自動同期します。\n• Split 1x/2x/3x & ロット: 分割エントリー数を切替、緑のロット数をタップでMT5用にコピー。\n• Daily Risk Shield: 1日の最大損失許容率(%)を設定し、超過時にエントリーをロックします。\n• BEP & Profit Lock: 手数料や利益を確保するSL移動価格を計算しワンタップコピー。'],
      ['📊 レベルタブ（価格＆SLマップ）', '• H/L/C D1: MT5の前日高値・安値・終値を入力し、ピボット・OB・フィボを自動算出。\n• Buf & Fokus/Semua: SL余裕幅(Points)を設定し、主要7レベル表示と全表示を切替。\n• SL BUY / SL SELL: 余裕幅を含めた最終SL価格をクリップボードへ自動コピーします。'],
      ['📒 日誌タブ（MT5取引分析）', '• MT5貼付 & 手動入力: MT5履歴テキストを貼付（サーバー時間を自動変換）または手動記録。\n• ✏️ 編集 & 🗑️ 削除: 各取引の損益やセッションを個別に修正・削除可能。\n• バックアップ＆復元: APK更新前にデータをコピー保存し、いつでも復元できます。'],
      ['📈 プランタブ＆オンライン連携', '• 複利計算: 日次の資金増加シミュレーションを行います。\n• Chart & FFボタン（右上）: オンライン接続時、ChartでTradingViewチャートを開き、FFでForex Factoryの重要指標スケジュールを即座に確認できます。']
    ],
    zh: [
      ['🛡️ 风控卫士 (GUARD)', '• 余额与 ↻ Jurnal：自由输入账户余额，或点击 ↻ Jurnal 自动同步日志净余额。\n• Split 1x/2x/3x 与手数：点击 Split 拆分2-3笔分批入场，点击绿色手数一键复制至MT5。\n• 每日风险护盾：设定单日最大亏损比例(%)，达到上限自动锁定交易。\n• 保本与锁利 (BEP)：自动计算保本/锁利止损价格，一键复制。'],
      ['📊 关键点位 (LEVELS)', '• H/L/C D1：输入MT5昨日最高/最低/收盘价，自动计算枢轴点、订单块与斐波那契。\n• 缓冲与精简/全部：设置止损缓冲点数，一键切换7个核心点位或完整列表。\n• SL BUY / SL SELL：自动计算并复制包含缓冲的最终止损价格。'],
      ['📒 交易日志 (JOURNAL)', '• 粘贴MT5与手动记录：粘贴MT5历史文本（自动转换时区与交易时段）或手动录入。\n• ✏️ 编辑与 🗑️ 删除：支持单笔修改盈亏金额或所属时段。\n• 备份与恢复：更新APK前一键复制备份代码，随时完整恢复数据。'],
      ['📈 复利计划与在线同步', '• 每日复利计算：模拟账户每日复利增长曲线。\n• Chart 与 FF 按钮（右上角）：联网状态下，点击 Chart 同步打开 TradingView 图表，点击 FF 查看 Forex Factory 财经日历。']
    ],
    ru: [
      ['🛡️ ВКЛАДКА GUARD (РИСК-МЕНЕДЖМЕНТ)', '• Баланс и ↻ Jurnal: Введите любой баланс или нажмите ↻ Jurnal для синхронизации с журналом.\n• Split 1x/2x/3x и Лот: Разделение входа на 2–3 ордера; нажатие на лот копирует его для MT5.\n• Daily Risk Shield: Лимит дневного убытка (%), блокирующий новые входы при достижении.\n• BEP и Фиксация прибыли: Расчёт цены переноса SL в безубыток/плюс в 1 касание.'],
      ['📊 ВКЛАДКА LEVELS (УРОВНИ И SL)', '• H/L/C D1: Введите High, Low, Close из MT5 для расчёта Pivot, OB и Фибоначчи.\n• Buf и Фокус/Все: Запас SL (в пунктах) и переключение между 7 главными и всеми уровнями.\n• SL BUY / SL SELL: Автоматически копирует точную итоговую цену SL с учётом буфера.'],
      ['📒 ВКЛАДКА ЖУРНАЛ (АНАЛИЗ MT5)', '• Вставка MT5 и Ручной ввод: Вставьте историю из MT5 (автоконвертация времени и сессии).\n• ✏️ Изменить и 🗑️ Удалить: Редактирование прибыли или сессии каждой отдельной сделки.\n• Резервная копия: Сохраните код данных перед обновлением APK и восстановите в любой момент.'],
      ['📈 ВКЛАДКА PLAN И ОНЛАЙН-СИНХРОНИЗАЦИЯ', '• Калькулятор сложного процента: Расчёт ежедневного роста депозита.\n• Кнопки Chart и FF (вверху справа): При наличии интернета Chart открывает график TradingView, а FF — календарь новостей Forex Factory.']
    ],
    es: [
      ['🛡️ PESTAÑA GUARD (GESTIÓN DE RIESGO)', '• Saldo y ↻ Jurnal: Ingresa saldo libre o toca ↻ Jurnal para sincronizar con el Diario.\n• Split 1x/2x/3x y Lote: Divide entradas en 2–3 capas; toca el lote verde para copiar a MT5.\n• Daily Risk Shield: Fija el límite máximo de pérdida diaria (%) antes de bloquear entradas.\n• BEP y Bloqueo de Ganancia: Calcula el precio exacto de SL para asegurar ganancia en 1 toque.'],
      ['📊 PESTAÑA LEVELS (NIVELES Y SL)', '• H/L/C D1: Ingresa Máximo, Mínimo y Cierre de ayer (MT5) para calcular Pivot, OB y Fibo.\n• Buf y Enfoque/Todos: Ajusta margen SL (puntos) y alterna entre 7 niveles clave o vista completa.\n• SL BUY / SL SELL: Copia automáticamente el precio final de SL (con margen incluido).'],
      ['📒 PESTAÑA DIARIO (ANÁLISIS MT5)', '• Pegar MT5 y Manual: Pega el historial de MT5 (convierte hora y sesión) o registra manual.\n• ✏️ Editar y 🗑️ Borrar: Corrige P/L o sesión en cada operación individual.\n• Respaldo y Restaurar: Copia tus datos antes de actualizar el APK y restáuralos cuando quieras.'],
      ['📈 PESTAÑA PLAN Y SINCRONIZACIÓN ONLINE', '• Interés Compuesto Diario: Simula el crecimiento diario de tu cuenta.\n• Botones Chart y FF (Arriba a la derecha): Estando online, toca Chart para abrir gráficos en TradingView y FF para ver noticias de alto impacto en Forex Factory.']
    ]
  };

  var TR_DICT = {
    'Batas %:': { en: 'Limit %:', ja: '上限 %:', zh: '上限 %:', ru: 'Лимит %:', es: 'Límite %:' },
    'Sisa Peluru:': { en: 'Ammo Left:', ja: '残り弾数:', zh: '剩余子弹:', ru: 'Запас SL:', es: 'Tiros disp.:' },
    '🛡️ BEP & PROFIT LOCK (1-TAP COPY)': { en: '🛡️ BEP & PROFIT LOCK (1-TAP COPY)', ja: '🛡️ 建値＆利益ロック (ワンタップコピー)', zh: '🛡️ 保本与锁利 (一键复制)', ru: '🛡️ БЕЗУБЫТОК И LOCK (1-ТАП)', es: '🛡️ BEP Y BLOQUEO GANANCIA (1-TOQUE)' },
    'HARGA ENTRY': { en: 'ENTRY PRICE', ja: 'エントリー価格', zh: '入场价格', ru: 'ЦЕНА ВХОДА', es: 'PRECIO ENTRADA' },
    'KUNCI PROFIT (PTS)': { en: 'LOCK PROFIT (PTS)', ja: '利益確保幅 (PTS)', zh: '锁定盈利 (PTS)', ru: 'ФИКС. ПРИБЫЛЬ (PTS)', es: 'ASEGURAR GANANCIA (PTS)' },
    'SALIN SL LOCK:': { en: 'COPY SL LOCK:', ja: 'SLロックをコピー:', zh: '复制锁利止损:', ru: 'КОПИРОВАТЬ SL LOCK:', es: 'COPIAR SL LOCK:' },
    'Isi H/L/C D1 dari MT5:': { en: 'Enter D1 H/L/C from MT5:', ja: 'MT5から前日H/L/Cを入力:', zh: '输入MT5昨日高/低/收:', ru: 'Введите D1 H/L/C из MT5:', es: 'Ingresa H/L/C D1 de MT5:' },
    'BIAS ZONA SAAT INI': { en: 'CURRENT ZONE BIAS', ja: '現在のゾーンバイアス', zh: '当前区域偏向', ru: 'ТЕКУЩИЙ УКЛОН ЗОНЫ', es: 'SESGO DE ZONA ACTUAL' },
    '▲ BULLISH (Di Atas PP)': { en: '▲ BULLISH (Above PP)', ja: '▲ 強気・ブル (PPより上)', zh: '▲ 看涨 (位于PP上方)', ru: '▲ БЫЧИЙ (Выше PP)', es: '▲ ALCISTA (Sobre PP)' },
    '▼ BEARISH (Di Bawah PP)': { en: '▼ BEARISH (Below PP)', ja: '▼ 弱気・ベア (PPより下)', zh: '▼ 看跌 (位于PP下方)', ru: '▼ МЕДВЕЖИЙ (Ниже PP)', es: '▼ BAJISTA (Bajo PP)' },
    'Zona Premium (Area Supply)': { en: 'Premium Zone (Supply Area)', ja: 'プレミアムゾーン（供給エリア）', zh: '溢价区 (供应阻力区)', ru: 'Премиум-зона (Предложение)', es: 'Zona Premium (Área Oferta)' },
    'Zona Discount (Area Demand)': { en: 'Discount Zone (Demand Area)', ja: 'ディスカウントゾーン（需要エリア）', zh: '折价区 (需求支撑区)', ru: 'Дисконт-зона (Спрос)', es: 'Zona Descuento (Área Demanda)' },
    'RANGE D1': { en: 'D1 RANGE', ja: '前日値幅 (D1)', zh: '昨日波幅 (D1)', ru: 'ДИАПАЗОН D1', es: 'RANGO D1' },
    'Fokus ✎': { en: 'Focus ✎', ja: '主要のみ ✎', zh: '精简 ✎', ru: 'Фокус ✎', es: 'Enfoque ✎' },
    'Semua ✎': { en: 'All ✎', ja: '全表示 ✎', zh: '全部 ✎', ru: 'Все ✎', es: 'Todos ✎' },
    '+ Catat Manual': { en: '+ Manual Log', ja: '+ 手動記録', zh: '+ 手动记录', ru: '+ Вручную', es: '+ Registro Manual' },
    'Contoh: 31.68': { en: 'Example: 31.68', ja: '例: 31.68', zh: '例如: 31.68', ru: 'Пример: 31.68', es: 'Ejemplo: 31.68' },
    'CADANGKAN & PULIHKAN DATA': { en: 'BACKUP & RESTORE DATA', ja: 'データのバックアップと復元', zh: '数据备份与恢复', ru: 'РЕЗЕРВНОЕ КОПИРОВАНИЕ', es: 'RESPALDO Y RESTAURACIÓN' },
    '📤 Salin Backup': { en: '📤 Copy Backup', ja: '📤 バックアップコピー', zh: '📤 复制备份', ru: '📤 Копия данных', es: '📤 Copiar Respaldo' },
    '📥 Pulihkan Data': { en: '📥 Restore Data', ja: '📥 データを復元', zh: '📥 恢复数据', ru: '📥 Восстановить', es: '📥 Restaurar Datos' },
    '🔥 SESI PALING CUAN': { en: '🔥 BEST SESSION', ja: '🔥 最高収益セッション', zh: '🔥 最佳盈利时段', ru: '🔥 ЛУЧШАЯ СЕССИЯ', es: '🔥 MEJOR SESIÓN' },
    '📊 SESI TERENDAH': { en: '📊 LOWEST SESSION', ja: '📊 最低収益セッション', zh: '📊 最低表现时段', ru: '📊 СЛАБАЯ СЕССИЯ', es: '📊 SESIÓN MÁS BAJA' },
    '⚠️ TITIK BOCOR': { en: '⚠️ LEAK ALERT', ja: '⚠️ 損失集中セッション', zh: '⚠️ 亏损漏洞时段', ru: '⚠️ УТЕЧКА ДЕПОЗИТА', es: '⚠️ FUGA DE CAPITAL' },
    'DAILY COMPOUND CALCULATOR': { en: 'DAILY COMPOUND CALCULATOR', ja: '日次複利計算機', zh: '每日复利计算器', ru: 'КАЛЬКУЛЯТОР СЛОЖНОГО ПРОЦЕНТА', es: 'CALCULADORA INTERÉS COMPUESTO' },
    'Currency:': { en: 'Currency:', ja: '通貨:', zh: '货币:', ru: 'Валюта:', es: 'Moneda:' },
    'Principal amount:': { en: 'Principal amount:', ja: '初期元本:', zh: '初始本金:', ru: 'Начальный капитал:', es: 'Capital inicial:' },
    'Rate (%):': { en: 'Rate (%):', ja: '日利率 (%):', zh: '日收益率 (%):', ru: 'Ставка (%):', es: 'Tasa (%):' },
    'Years:': { en: 'Years:', ja: '年:', zh: '年:', ru: 'Лет:', es: 'Años:' },
    'Months:': { en: 'Months:', ja: 'ヶ月:', zh: '月:', ru: 'Мес.:', es: 'Meses:' },
    'Days:': { en: 'Days:', ja: '日:', zh: '天:', ru: 'Дней:', es: 'Días:' },
    'Include all days of week?': { en: 'Include all days of week?', ja: '土日も含める？', zh: '包含周末？', ru: 'Включая выходные?', es: '¿Incluir fines de semana?' },
    'Daily reinvest rate': { en: 'Daily reinvest rate', ja: '日次再投資率', zh: '每日再投资率', ru: 'Реинвест в день', es: 'Reinversión diaria' },
    'Additional contributions: (optional)': { en: 'Additional contributions: (optional)', ja: '追加追加入金（任意）:', zh: '额外追加资金（可选）:', ru: 'Доп. пополнения (опц.):', es: 'Aportes adicionales (opc.):' },
    'Start date?': { en: 'Start date?', ja: '開始日:', zh: '开始日期:', ru: 'Дата начала:', es: 'Fecha inicio:' },
    'Calculate': { en: 'Calculate', ja: '計算する', zh: '开始计算', ru: 'Рассчитать', es: 'Calcular' },
    'FINAL BALANCE': { en: 'FINAL BALANCE', ja: '最終残高', zh: '最终余额', ru: 'ИТОГОВЫЙ БАЛАНС', es: 'SALDO FINAL' },
    'TOTAL PROFIT': { en: 'TOTAL PROFIT', ja: '総利益', zh: '总利润', ru: 'ОБЩАЯ ПРИБЫЛЬ', es: 'GANANCIA TOTAL' },
    'Sesi Asia': { en: 'Asian Session', ja: 'アジア時間', zh: '亚洲时段', ru: 'Азиатская сессия', es: 'Sesión Asiática' },
    'Sesi London': { en: 'London Session', ja: 'ロンドン時間', zh: '伦敦时段', ru: 'Лондонская сессия', es: 'Sesión Londres' },
    'Sesi Overlap': { en: 'Overlap Session', ja: '重複コア時間', zh: '欧美重叠时段', ru: 'Перекрытие сессий', es: 'Sesión Solapamiento' },
    'Sesi NY': { en: 'NY Session', ja: 'NY時間', zh: '纽约时段', ru: 'Нью-Йоркская сессия', es: 'Sesión NY' },
    'Sesi New York': { en: 'NY Session', ja: 'NY時間', zh: '纽约时段', ru: 'Нью-Йоркская сессия', es: 'Sesión NY' }
  };

  function trAll6(str, code) {
    if (!str || code === 'id') return str;
    var out = String(str);
    for (var k in TR_DICT) {
      if (TR_DICT.hasOwnProperty(k) && out.indexOf(k) !== -1 && TR_DICT[k][code]) {
        out = out.split(k).join(TR_DICT[k][code]);
      }
    }
    return out;
  }

  function sweepLang6() {
    var code = localStorage.getItem('tg2_lang') || 'id';
    if (code === 'id') return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var n;
    while ((n = w.nextNode())) {
      if (n.nodeValue && n.nodeValue.trim()) {
        var nv = trAll6(n.nodeValue, code);
        if (nv !== n.nodeValue) n.nodeValue = nv;
      }
    }
    var inps = document.querySelectorAll('input[placeholder]');
    for (var i = 0; i < inps.length; i++) {
      var ph = inps[i].getAttribute('placeholder');
      var nph = trAll6(ph, code);
      if (nph !== ph) inps[i].setAttribute('placeholder', nph);
    }
  }

  var RR_STEPS = new Array(1.0, 1.5, 2.0, 3.0, 4.0, 5.0);
  var chk1 = false, chk2 = false;

  function getStr(k, def) { var v = localStorage.getItem(k); return v !== null ? v : def; }
  function getNum(k, def) { var v = parseFloat(localStorage.getItem(k)); return (!isNaN(v) && v > 0) ? v : def; }
  function setVal(k, v) { localStorage.setItem(k, String(v)); }

  function loadTrades() {
    try { return JSON.parse(localStorage.getItem(KEYS.TRADES) || '[]'); } catch (e) { return []; }
  }
  function saveTrades(arr) { localStorage.setItem(KEYS.TRADES, JSON.stringify(arr)); }

  function getSessionName(hr) {
    if (hr >= 6 && hr < 14) return 'Asia';
    if (hr >= 14 && hr < 19) return 'London';
    return 'New York';
  }

  function addTrade(pair, pnl, note, dStr, tStr, ticket) {
    var list = loadTrades();
    if (ticket) {
      for (var i = 0; i < list.length; i++) {
        if (list.slice(i, i + 1).pop().ticket === ticket) return false;
      }
    }
    var now = new Date();
    var date = dStr || (now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2) + '-' + ('0' + now.getDate()).slice(-2));
    var time = tStr || (('0' + now.getHours()).slice(-2) + ':' + ('0' + now.getMinutes()).slice(-2));
    var hr = parseInt(time.split(':').shift(), 10) || now.getHours();

    var isTilt = false;
    if (list.length > 0) {
      var last = list.slice(0, 1).pop();
      if (last.pnl < 0 && last.date === date) {
        var m1 = (parseInt(last.time.split(':').shift(), 10) * 60) + parseInt(last.time.split(':').pop(), 10);
        var m2 = (hr * 60) + (parseInt(time.split(':').pop(), 10) || 0);
        if (Math.abs(m2 - m1) <= 15) isTilt = true;
      }
    }

    var type = pnl < -0.001 ? 'LOSS' : (pnl <= 5.0 ? 'BEP' : 'WIN');
    list.unshift({
      id: Date.now() + Math.random(), ticket: ticket || '', pair: pair || 'XAUUSD',
      pnl: parseFloat(pnl) || 0, type: type, date: date, time: time,
      session: getSessionName(hr), note: note || '', tilt: isTilt
    });
    saveTrades(list);
    return true;
  }

  function parseMT5Html(raw) {
    var added = 0;
    var doc = new DOMParser().parseFromString(raw, 'text/html');
    var rows = doc.querySelectorAll('tr');
    for (var i = 0; i < rows.length; i++) {
      var cells = rows.item(i).querySelectorAll('td');
      if (cells.length >= 10) {
        var c0 = cells.item(0).textContent.trim();
        var c1 = cells.item(1).textContent.trim();
        var c2 = cells.item(2).textContent.trim().toUpperCase();
        var c3 = cells.item(3).textContent.trim().toLowerCase();
        if ((c3 === 'buy' || c3 === 'sell') && c0.indexOf('202') === 0 && c2.length >= 3) {
          var pTxt = cells.item(cells.length - 1).textContent.replace(/\s+/g, '').replace(',', '.');
          var prof = parseFloat(pTxt);
          if (!isNaN(prof)) {
            var sp = c0.split(' ');
            var d = sp.shift().replace(/\./g, '-').replace(/\//g, '-');
            var t = sp.length > 0 ? sp.pop().slice(0, 5) : '12:00';
            if (addTrade(c2, prof, 'MT5 (' + c3.toUpperCase() + ')', d, t, c1)) added++;
          }
        }
      }
    }
    return added;
  }  function vzToast(msg, isErr) {
    var t = el('div', 'position:fixed;top:18px;left:50%;transform:translateX(-50%);background:' + (isErr ? '#EF4444' : '#10B981') + ';color:#FFFFFF;padding:10px 16px;border-radius:12px;font-size:11px;font-weight:800;box-shadow:0 10px 25px rgba(0,0,0,0.3);z-index:10000;max-width:90%;text-align:center');
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function() { if (t.parentNode) t.parentNode.removeChild(t); }, 2600);
  }

    function vzConfirm(msg, L, bgC, fgC, brdC, onYes) {
    var ov = el('div', 'position:fixed;inset:0;background:rgba(0,0,0,0.65);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;z-index:9999');
    var box = el('div', 'width:100%;max-width:340px;background:' + bgC + ';color:' + fgC + ';border:1px solid ' + brdC + ';border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:14px;box-shadow:0 20px 40px rgba(0,0,0,0.4)');
    box.appendChild(el('div', 'font-size:12px;font-weight:800;line-height:1.4', msg));
    var row = el('div', 'display:flex;gap:8px;justify-content:flex-end');
    var bNo = el('button', 'border:none;border-radius:10px;padding:8px 14px;font-size:11px;font-weight:800;cursor:pointer;background:rgba(148,163,184,0.18);color:' + fgC, L.mCan);
    var bOk = el('button', 'border:none;border-radius:10px;padding:8px 16px;font-size:11px;font-weight:800;cursor:pointer;background:#EF4444;color:#FFFFFF', L.mRstY);
    bNo.onclick = function() { document.body.removeChild(ov); };
    bOk.onclick = function() { document.body.removeChild(ov); onYes(); };
    row.appendChild(bNo); row.appendChild(bOk);
    box.appendChild(row); ov.appendChild(box); document.body.appendChild(ov);
  }

      function getVTSession(dateStr, hourNum) {
    var parts = String(dateStr || '').split('-');
    var y = parseInt(parts[0], 10) || 2026;
    var m = parseInt(parts[1], 10) || 1;
    var d = parseInt(parts[2], 10) || 1;
    var mar1 = new Date(Date.UTC(y, 2, 1)).getUTCDay();
    var dstStart = 1 + ((7 - mar1) % 7) + 7;
    var nov1 = new Date(Date.UTC(y, 10, 1)).getUTCDay();
    var dstEnd = 1 + ((7 - nov1) % 7);
    var isDst = (m > 3 && m < 11) || (m === 3 && d >= dstStart) || (m === 11 && d < dstEnd);
    var h = isNaN(hourNum) ? 15 : hourNum;
    if (isDst) {
      if (h >= 3 && h <= 10) return 'Asian Session';
      if (h >= 11 && h <= 15) return 'London Session';
      return 'New York Session';
    } else {
      if (h >= 2 && h <= 9) return 'Asian Session';
      if (h >= 10 && h <= 14) return 'London Session';
      return 'New York Session';
    }
  }

      function parseMT5Text(raw) {
    var out = new Array();
    var lines = String(raw || '').split(/\r?\n/);
    var curPair = 'XAUUSD', curSide = 'BUY', curDate = '', curTime = '', curHour = 15, skipNext = false;
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i].trim();
      if (!ln) continue;

      if (/^(Saldo|Balance|Keuntungan|Deposito|Penarikan|Profit|Deposit|Withdrawal|Kredit|Credit|Komisi|Commission|Swap)\b/i.test(ln)) {
        var balM = ln.match(/^Saldo\s*[:\s]+\s*([-+]?[\d\s,.]+)/i);
        if (balM && ln.indexOf('Transfer') === -1) {
          var newBal = parseFloat(balM[1].replace(/\s+/g, '').replace(/,/g, ''));
          if (!isNaN(newBal) && newBal > 0) setVal(KEYS.BAL, newBal.toFixed(2));
        }
        skipNext = /^Saldo$/i.test(ln);
        continue;
      }
      if (skipNext || /^Transfer\s+(In|Out)/i.test(ln)) {
        skipNext = false;
        continue;
      }

      var pm = ln.match(/\b([A-Z]{6}(?:-[A-Za-z0-9]+|\.[a-z]+)?)\b/);
      if (pm && !/^(POSISI|ORDER|DEAL|BALANCE|CREDIT|PROFIT|DEPOSIT|SALDO|RIWAYAT|SEMUA|SIMBOL|QUOTE|CHART|PESAN)$/i.test(pm[1])) {
        curPair = pm[1].replace(/(-ECNc|-ECN|\.c|-c|-m|\.m)$/i, '').toUpperCase();
      }

      var sm = ln.match(/\b(buy|sell)\s+(0\.\d+|[1-9]\d*(?:\.\d+)?)/i);
      if (sm) {
        curSide = sm[1].toUpperCase() + ' ' + sm[2];
      }

      var dm = ln.match(/(\d{4})[\.\-\/](\d{2})[\.\-\/](\d{2})\s+(\d{2}):(\d{2})(?::\d{2})?/);
      if (dm) {
        curDate = dm[1] + '-' + dm[2] + '-' + dm[3];
        curTime = dm[4] + ':' + dm[5];
        curHour = parseInt(dm[4], 10);
      }

      var cleanLn = ln;
      if (dm) cleanLn = cleanLn.replace(dm[0], ' ');
      if (sm) cleanLn = cleanLn.replace(sm[0], ' ');
      cleanLn = cleanLn.replace(/[\d\s,.]+\s*(?:->|→|➡)\s*[\d\s,.]+/g, ' ');

      var nums = cleanLn.match(/[-+]?\d[\d\s,]*\.\d{2}\b/g);
      if (nums && nums.length > 0 && curDate) {
        var val = parseFloat(nums[nums.length - 1].replace(/\s+/g, '').replace(/,/g, ''));
        if (!isNaN(val) && Math.abs(val) > 0 && Math.abs(val) < 100000) {
          var sName = getVTSession(curDate, curHour);
          out.push({
            pair: curPair + ' (' + curSide + ')',
            val: parseFloat(val.toFixed(2)),
            date: curDate,
            time: curTime || '15:00',
            session: sName
          });
          curDate = '';
          curTime = '';
        }
      }
    }
    return out;
  }



    function getMonthlyNewsItems(L) {
    var now = new Date();
    var yr = now.getUTCFullYear();
    var mo = now.getUTCMonth();
    var mNames = new Array('JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC');
    var mLabel = mNames.slice(mo, mo + 1).pop();

    var firstDay = new Date(Date.UTC(yr, mo, 1)).getUTCDay();
    var nfpDate = 1 + ((5 - firstDay + 7) % 7);
        var fomc2027 = { 0: 27, 2: 17, 3: 28, 5: 9, 6: 28, 8: 15, 9: 27, 10: 17 };
    var fomcDay = (yr === 2027) ? (fomc2027[mo] || 0) : 23;

    var baseList = new Array(
      { day: nfpDate, utcHour: 13, utcMin: 30, pair: 'USD', title: '🇺🇸 ' + nfpDate + ' ' + mLabel + ' ' + yr + ' (13:30 UTC) — US NFP', desc: L.nNfp },
      { day: 13, utcHour: 13, utcMin: 30, pair: 'USD', title: '🇺🇸 10–15 ' + mLabel + ' ' + yr + ' (13:30 UTC) — US CPI & PPI', desc: L.nCpi }
    );
    if (fomcDay > 0) {
      baseList.push({ day: fomcDay, utcHour: 19, utcMin: 0, pair: 'USD', title: '🇺🇸 ' + fomcDay + ' ' + mLabel + ' ' + yr + ' (19:00 UTC) — FOMC RATE', desc: L.nFomc });
    }
    baseList.push(
      { day: 18, utcHour: 12, utcMin: 0, pair: 'GBP', title: '🇬🇧 ' + mLabel + ' ' + yr + ' — BANK OF ENGLAND (BoE) RATE', desc: 'UK interest rate decision & MPC vote split. Key catalyst for GBPUSD and GBPJPY.' },
      { day: 19, utcHour: 13, utcMin: 15, pair: 'EUR', title: '🇪🇺 ' + mLabel + ' ' + yr + ' — ECB MONETARY POLICY', desc: 'Eurozone interest rate decision & ECB press conference. Key driver for EURUSD and EURJPY.' },
      { day: 20, utcHour: 3, utcMin: 0, pair: 'JPY', title: '🇯🇵 ' + mLabel + ' ' + yr + ' — BANK OF JAPAN (BoJ) POLICY', desc: 'BoJ rate guidance or Yen intervention watch. Triggers sharp moves on USDJPY, GBPJPY, and EURJPY.' },
      { day: 0, utcHour: 14, utcMin: 30, pair: 'CRYPTO', title: '₿ BITCOIN WHALE, SPOT ETF & GOLD OUTLOOK', desc: 'US institutional Spot ETF inflows (14:30 UTC), BTC whale accumulation, and Safe-Haven Gold demand.' },
      { day: 0, utcHour: 0, utcMin: 0, pair: 'GEO', title: '🌐 GLOBAL GEOPOLITICS, TARIFFS & POLICY SHIFTS', desc: 'Geopolitical escalations, trade sanctions, or central bank shifts drive Safe-Haven flows into Gold & USD.' }
    );



    try {
      var cached = JSON.parse(getStr('vz_live_news', '[]'));
      if (cached && cached.length > 0) {
        return cached.concat(baseList);
      }
    } catch (e) {}
    return baseList;
  }

  function fetchLiveGeoNews() {
    var lastSync = parseInt(getStr('vz_news_ts', '0'), 10) || 0;
    if (Date.now() - lastSync < 1800000) return;
    setVal('vz_news_ts', String(Date.now()));
    var feeds = new Array(
         'https://rss2json.com',
   'https://rss2json.com'

    );
    var collected = new Array();
    var doneCount = 0;
    for (var f = 0; f < feeds.length; f++) {
      (function(u) {
        fetch(u).then(function(r) { return r.json(); }).then(function(d) {
          if (d && d.items) {
            for (var i = 0; i < Math.min(d.items.length, 6); i++) {
              var it = d.items.slice(i, i + 1).pop();
              var t = String(it.title || '');
              var up = t.toUpperCase();
              var pairTag = 'ALL', badge = '🌐 MACRO & MARKET';
              if (/WAR|CONFLICT|SANCTION|TARIFF|GEOPOLITIC|MISSILE|STRIKE|ATTACK|IRAN|RUSSIA|CHINA|ISRAEL|TRUMP/i.test(up)) {
                pairTag = 'GEO'; badge = '🚨 GEOPOLITIK / PERANG';
              } else if (/GOLD|XAU/i.test(up)) {
                pairTag = 'CRYPTO'; badge = '🥇 OUTLOOK EMAS (XAU)';
              } else if (/BITCOIN|BTC|WHALE|ETF|CRYPTO/i.test(up)) {
                pairTag = 'CRYPTO'; badge = '🐋 BTC WHALE / ETF';
              } else if (/BOJ|YEN|JPY|JAPAN/i.test(up)) {
                pairTag = 'JPY'; badge = '🇯🇵 KEBIJAKAN BOJ / JPY';
              } else if (/BOE|POUND|GBP|UK|STERLING/i.test(up)) {
                pairTag = 'GBP'; badge = '🇬🇧 KEBIJAKAN BOE / GBP';
              } else if (/ECB|EURO|EUR|LAGARDE/i.test(up)) {
                pairTag = 'EUR'; badge = '🇪🇺 KEBIJAKAN ECB / EUR';
              } else if (/FED|POWELL|FOMC|USD|DOLLAR|INFLATION|CPI|NFP/i.test(up)) {
                pairTag = 'USD'; badge = '🇺🇸 KEBIJAKAN FED / USD';
              }
              var cleanDesc = String(it.description || '').replace(/<[^>]+>/g, '').trim().slice(0, 140);
              collected.push({ day: 0, utcHour: 0, utcMin: 0, pair: pairTag, tag: badge, title: badge + ' — ' + t, desc: cleanDesc ? cleanDesc + '...' : 'Update pasar otomatis hari ini.' });
            }
          }
        }).catch(function() {}).finally(function() {
          doneCount++;
          if (doneCount === feeds.length && collected.length > 0) {
            setVal('vz_live_news', JSON.stringify(collected.slice(0, 12)));
            if (getStr(KEYS.TAB, 'guard') === 'news') renderApp();
          }
        });
      })(feeds.slice(f, f + 1).pop());
    }
  }

    function getActiveNewsAlert(L) {
    var now = new Date();
    var todayDate = now.getUTCDate();
    var curMins = (now.getUTCHours() * 60) + now.getUTCMinutes();
    var items = getMonthlyNewsItems(L);
    for (var i = 0; i < items.length; i++) {
      var it = items.slice(i, i + 1).pop();
      var dateMatch = (it.day === 0) || (it.day === todayDate) || (it.day === 13 && todayDate >= 12 && todayDate <= 14);
      if (!dateMatch) continue;
      var targetMins = (it.utcHour * 60) + it.utcMin;
      if (Math.abs(curMins - targetMins) <= 30) {
        return it.title;
      }
    }
    return null;
  }

  function el(tag, css, text) {
    var n = document.createElement(tag);
    if (css) n.style.cssText = css;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function getClock(langObj) {
    var now = new Date();
    var utcMs = now.getTime() + (now.getTimezoneOffset() * 60000);
    var d = new Date(utcMs + (3600000 * langObj.off));
    return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2) + ' ' + langObj.tz;
  }
  function renderApp() {
    var root = document.getElementById('appRoot');
    if (!root) return;

    var langCode = getStr(KEYS.LANG, 'id');
    var L = LANGS[langCode] || LANGS.id;
    var isDark = getStr(KEYS.THEME, 'dark') === 'dark';
    var tab = getStr(KEYS.TAB, 'guard');

    var bgMain = isDark ? '#0B1120' : '#F1F5F9';
    var bgCard = isDark ? '#151E32' : '#FFFFFF';
    var fgMain = isDark ? '#F8FAFC' : '#0F172A';
    var borderCol = isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.1)';

    document.body.style.background = bgMain;
    document.body.style.color = fgMain;
    document.body.style.paddingBottom = '82px';

    root.innerHTML = '';
    var wrap = el('div', 'max-width:480px;margin:0 auto;padding:12px 14px;display:flex;flex-direction:column;gap:10px');

    var hdr = el('div', 'display:flex;justify-content:space-between;align-items:center;padding:4px 0');
            var brandBox = el('div', 'display:flex;align-items:center;gap:8px');
          brandBox.innerHTML = '<svg width="32" height="32" viewBox="0 0 64 64" fill="none"><defs><linearGradient id="vzR1" x1="6" y1="10" x2="36" y2="54" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#38BDF8"/><stop offset="100%" stop-color="#2563EB"/></linearGradient><linearGradient id="vzR2" x1="28" y1="10" x2="58" y2="54" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#0EA5E9"/><stop offset="100%" stop-color="#10B981"/></linearGradient></defs><path d="M6 12H18L26 34L36 12H46L28 52H22L6 12Z" fill="url(#vzR1)"/><path d="M22 52L26 34L34 42L28 52H22Z" fill="#1D4ED8" opacity="0.65"/><path d="M32 12H58L40 42H58V52H28L46 22H32V12Z" fill="url(#vzR2)"/><path d="M46 22L58 12L51 24L46 22Z" fill="#0F766E" opacity="0.5"/></svg><div><div style="font-size:15px;font-weight:900;letter-spacing:0.5px;line-height:1.1">VELTZ</div><div style="font-size:8px;font-weight:800;opacity:0.65;letter-spacing:0.6px;margin-top:1px">TRADE JOURNAL & RISK</div></div>';

    hdr.appendChild(brandBox);



    var hdrRight = el('div', 'display:flex;align-items:center;gap:6px');
    var btnTheme = el('button', 'border:1px solid ' + borderCol + ';background:' + bgCard + ';color:' + fgMain + ';border-radius:10px;padding:6px 8px;font-size:12px;cursor:pointer', isDark ? '☀️' : '🌙');
    btnTheme.onclick = function() { setVal(KEYS.THEME, isDark ? 'light' : 'dark'); renderApp(); };

    var selLang = el('select', 'border:1px solid ' + borderCol + ';background:' + bgCard + ';color:' + fgMain + ';border-radius:10px;padding:6px 6px;font-size:12px;font-weight:800;outline:none');
    var lKeys = new Array('id', 'en', 'ja', 'zh', 'ru', 'es');
    for (var i = 0; i < lKeys.length; i++) {
      var code = lKeys.slice(i, i + 1).pop();
      var opt = document.createElement('option');
      opt.value = code; opt.textContent = LANGS[code].flag; opt.style.color = '#0F172A';
      if (code === langCode) opt.selected = true;
      selLang.appendChild(opt);
    }
    selLang.onchange = function() { setVal(KEYS.LANG, selLang.value); renderApp(); };

    var clockBadge = el('div', 'border:1px solid ' + borderCol + ';background:' + bgCard + ';padding:6px 10px;border-radius:10px;font-size:11px;font-weight:800', getClock(L));
    clockBadge.id = 'v2ClockBadge';
      var btnGuide = el('button', 'border:none;border-radius:10px;padding:6px 9px;font-size:12px;font-weight:900;cursor:pointer;background:' + bgCard + ';color:' + fgMain + ';border:1px solid ' + borderCol, '❓');
      btnGuide.onclick = function() {
                var gMap = {
          id: { t: '📖 PANDUAN PENGGUNAAN VELTZ', b: '1. GUARD: Isi Balance & Risk%, lalu ketuk Hitung Lot Aman. Jika kena 1x SL risiko otomatis dipangkas 50%.\n2. LEVELS: Ketuk 📡 Sync Live (atau isi High/Low/Close), lalu ketuk TRADE → pada level pilihan untuk mengirim SL & TP (1:2) otomatis ke Guard.\n3. JOURNAL: Salin teks screenshot MT5 lalu tempel di Tempel MT5 — Saldo, grafik & kalender otomatis sinkron.\n4. BACKUP: Gunakan Salin Backup di bagian bawah Riwayat MT5 sebelum pindah HP.' },
          en: { t: '📖 VELTZ USER GUIDE', b: '1. GUARD: Enter Balance & Risk%, then calculate Safe Lot. After 1x SL, risk is auto-cut by 50%.\n2. LEVELS: Tap 📡 Sync Live (or enter High/Low/Close), then tap TRADE → on any level to auto-fill SL & TP (1:2) in Guard.\n3. JOURNAL: Copy text from your MT5 history screenshot and paste via Paste MT5 — Balance, charts & calendar auto-sync.\n4. BACKUP: Use Copy Backup at the bottom of MT5 History before switching devices.' },
          ja: { t: '📖 VELTZ 使い方ガイド', b: '1. GUARD: 残高とリスク%を入力して適正ロットを計算。1回損切り後はリスクが自動50%削減されます。\n2. LEVELS: 📡 ライブ同期（または高値/安値入力）後、任意のレベルの TRADE → を押すとSLとTP(1:2)が自動入力されます。\n3. JOURNAL: MT5履歴スクショのテキストをMT5貼付に貼るだけで残高・グラフ・カレンダーが自動同期。\n4. BACKUP: 機種変更前に履歴下部のバックアップコピーでデータを安全に保存できます。' },
          zh: { t: '📖 VELTZ 使用指南', b: '1. GUARD: 输入余额与风险%，计算安全手数。触发1次止损后风险自动减半。\n2. LEVELS: 点击 📡 实时同步（或手动输入高低点），点击任意点位的 TRADE → 自动向风控填入止损与止盈(1:2)。\n3. JOURNAL: 复制MT5截图文本并点击粘贴MT5，余额、图表与日历自动同步。\n4. BACKUP: 更换手机前请使用历史底部的复制备份保存数据。' },
          ru: { t: '📖 ГИД ПО VELTZ', b: '1. GUARD: Введите баланс и риск% для расчета лота. После 1 SL риск снижается на 50%.\n2. LEVELS: Нажмите 📡 Sync Live (или введите High/Low/Close), затем TRADE → для автозаполнения SL и TP (1:2) в Guard.\n3. JOURNAL: Скопируйте текст скриншота MT5 в Вставить MT5 — баланс, графики и календарь обновятся сами.\n4. BACKUP: Используйте Копировать бэкап внизу истории перед сменой телефона.' },
          es: { t: '📖 GUÍA DE VELTZ', b: '1. GUARD: Ingresa Balance y Riesgo% para calcular el lote seguro. Tras 1 SL el riesgo baja al 50%.\n2. LEVELS: Toca 📡 Sync Live (o ingresa High/Low/Close) y toca TRADE → en cualquier nivel para enviar SL y TP (1:2) a Guard.\n3. JOURNAL: Copia el texto de tu captura MT5 y pégalo en Pegar MT5 — Balance, gráficos y calendario se sincronizan.\n4. BACKUP: Usa Copiar Respaldo al final del historial antes de cambiar de teléfono.' }
        };

        var gd = gMap[langCode] || gMap.en;
        var ov = el('div', 'position:fixed;inset:0;background:rgba(0,0,0,0.65);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;z-index:9999');
        var box = el('div', 'width:100%;max-width:390px;background:' + bgCard + ';color:' + fgMain + ';border:1px solid ' + borderCol + ';border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:12px;box-shadow:0 20px 40px rgba(0,0,0,0.4)');
        box.appendChild(el('div', 'font-size:13px;font-weight:900', gd.t));
        box.appendChild(el('div', 'font-size:11px;line-height:1.6;white-space:pre-line;opacity:0.9', gd.b));
        var bCls = el('button', 'align-self:flex-end;border:none;border-radius:10px;padding:8px 16px;font-size:11px;font-weight:800;cursor:pointer;background:#2563EB;color:#FFFFFF', 'OK');
        bCls.onclick = function() { document.body.removeChild(ov); };
        box.appendChild(bCls); ov.appendChild(box); document.body.appendChild(ov);
      };
      hdrRight.appendChild(btnGuide);

    hdrRight.appendChild(btnTheme); hdrRight.appendChild(selLang); hdrRight.appendChild(clockBadge);
    hdr.appendChild(hdrRight);
    wrap.appendChild(hdr);

    if (tab === 'guard') {
      var newsAlert = getActiveNewsAlert(L);
      if (newsAlert) {
        wrap.appendChild(el('div', 'padding:10px 12px;border-radius:12px;background:rgba(239,68,68,0.18);border:1px solid #EF4444;color:#F87171;font-size:11px;font-weight:800;line-height:1.4',
          L.nAlert + newsAlert + ' (±30m • +200 pts SL)'));

      }
            // Deteksi otomatis US Daylight Saving Time (Minggu ke-2 Maret s/d Minggu ke-1 November)
      function isMarketDST(d) {
        var yr = d.getUTCFullYear();
        var mar1 = new Date(Date.UTC(yr, 2, 1)).getUTCDay();
        var dstStart = Date.UTC(yr, 2, 8 + ((7 - mar1) % 7), 7, 0);
        var nov1 = new Date(Date.UTC(yr, 10, 1)).getUTCDay();
        var dstEnd = Date.UTC(yr, 10, 1 + ((7 - nov1) % 7), 6, 0);
        var nowMs = d.getTime();
        return nowMs >= dstStart && nowMs < dstEnd;
      }

      var nowDt = new Date();
      var dstShift = (nowDt.getUTCMonth() >= 2 && nowDt.getUTCMonth() <= 9) ? -1 : 0;

      var utcHr = nowDt.getUTCHours();
      var off = L.off;

      function fmtRange(uStart, uEnd) {
        var s = (uStart + dstShift + 24) % 24;
        var e = (uEnd + dstShift + 24) % 24;
        var l1 = ('0' + ((s + off + 24) % 24)).slice(-2) + ':00';
        var l2 = ('0' + ((e + off + 24) % 24)).slice(-2) + ':00';
        return l1 + '–' + l2 + ' ' + L.tz;
      }

            var sAsia = (23 + dstShift + 24) % 24;
      var sLon = (8 + dstShift + 24) % 24;
      var sOvl = (13 + dstShift + 24) % 24;
      var sNy = (16 + dstShift + 24) % 24;
      var sRoll = (22 + dstShift + 24) % 24;

      var sessTitle = L.sAsia + ' (' + fmtRange(23, 8) + ')';
      var sessVol = L.vLow;
      var sessDesc = L.dAsia;
      var sessCol = '#60A5FA';

      if (utcHr >= sLon && utcHr < sOvl) {
        sessTitle = L.sLon + ' (' + fmtRange(8, 13) + ')';
        sessVol = L.vHigh;
        sessDesc = L.dLon;
        sessCol = '#10B981';
      } else if (utcHr >= sOvl && utcHr < sNy) {
        sessTitle = L.sOvl + ' (' + fmtRange(13, 16) + ')';
        sessVol = L.vMax;
        sessDesc = L.dOvl;
        sessCol = '#F59E0B';
      } else if (utcHr >= sNy && utcHr < sRoll) {
        sessTitle = L.sNy + ' (' + fmtRange(16, 22) + ')';
        sessVol = L.vHigh;
        sessDesc = L.dNy;
        sessCol = '#10B981';
      } else if (utcHr >= sRoll && utcHr < sAsia) {
        sessTitle = L.sRoll + ' (' + fmtRange(22, 23) + ')';
        sessVol = L.vRoll;
        sessDesc = L.dRoll;
        sessCol = '#EF4444';
              var pairCur = String(getStr(KEYS.PAIR, 'XAUUSD')).toUpperCase();
      var mCondCache = getStr('vz_live_cond_' + pairCur, '');
      if (mCondCache) {
        var mcParts = mCondCache.split('|');
        if (mcParts.length === 3) {
          var mIdx = parseInt(mcParts[0], 10);
          var mPct = mcParts[1];
          var mDict = {
            id: ['💤 LIVE [' + pairCur + ']: SIDEWAYS / CHOPPY (' + mPct + '%) — Hindari tengah range', '⚡ LIVE [' + pairCur + ']: VOLATILE / TRENDING (' + mPct + '%) — Waspada slippage, jaga SL', '📊 LIVE [' + pairCur + ']: NORMAL FLOW (' + mPct + '%) — Ikuti struktur SNR & plan'],
            en: ['💤 LIVE [' + pairCur + ']: SIDEWAYS / CHOPPY (' + mPct + '%) — Avoid mid-range entries', '⚡ LIVE [' + pairCur + ']: VOLATILE / TRENDING (' + mPct + '%) — Watch slippage, widen SL', '📊 LIVE [' + pairCur + ']: NORMAL FLOW (' + mPct + '%) — Follow SNR & plan'],
            ja: ['💤 LIVE [' + pairCur + ']: レンジ / チョッピー (' + mPct + '%) — レンジ中央のエントリー注意', '⚡ LIVE [' + pairCur + ']: 高ボラ / トレンド (' + mPct + '%) — スリッページ注意・SL余裕を', '📊 LIVE [' + pairCur + ']: 通常フロー (' + mPct + '%) — SNRと計画通りに対応'],
            zh: ['💤 LIVE [' + pairCur + ']: 震荡 / 窄幅整理 (' + mPct + '%) — 避免区间中部开仓', '⚡ LIVE [' + pairCur + ']: 高波动 / 趋势爆发 (' + mPct + '%) — 注意滑点并放宽止损', '📊 LIVE [' + pairCur + ']: 正常波动 (' + mPct + '%) — 遵循支撑阻力与计划'],
            ru: ['💤 LIVE [' + pairCur + ']: ФЛЭТ / БОКОВИК (' + mPct + '%) — Избегайте входа в середине', '⚡ LIVE [' + pairCur + ']: ВОЛАТИЛЬНОСТЬ / ТРЕНД (' + mPct + '%) — Риск проскальзывания', '📊 LIVE [' + pairCur + ']: НОРМАЛЬНЫЙ РЫНОК (' + mPct + '%) — Следуйте SNR и плану'],
            es: ['💤 LIVE [' + pairCur + ']: LATERAL / CHOPPY (' + mPct + '%) — Evita entrar en medio del rango', '⚡ LIVE [' + pairCur + ']: VOLÁTIL / TENDENCIA (' + mPct + '%) — Cuidado con slippage, ajusta SL', '📊 LIVE [' + pairCur + ']: FLUJO NORMAL (' + mPct + '%) — Sigue estructura SNR y plan']
          };
          var mArr = mDict[langCode] || mDict.en;
          sessDesc = mArr[mIdx] || sessDesc;
          sessCol = mIdx === 0 ? '#F59E0B' : (mIdx === 1 ? '#EF4444' : '#10B981');
        }
      }
      if (!window['_vzFetch_' + pairCur]) {
        window['_vzFetch_' + pairCur] = true;
                 var dot = String.fromCharCode(46);
        var uBtc = 'https://api' + dot + 'binance' + dot + 'com/api/v3/ticker/24hr?symbol=BTCUSDT';
        var uXau = 'https://api' + dot + 'gold-api' + dot + 'com/price/XAU';
        var uFx  = 'https://open' + dot + 'er-api' + dot + 'com/v6/latest/USD';
        var mUrl = pairCur.indexOf('BTC') !== -1 ? uBtc : (pairCur.indexOf('XAU') !== -1 ? uXau : uFx);
       
                   
        fetch(mUrl).then(function(r) { return r.json(); }).then(function(d) {
          var chg = 0;
          if (pairCur.indexOf('BTC') !== -1 && d.priceChangePercent) {
            chg = Math.abs(parseFloat(d.priceChangePercent));
          } else if (pairCur.indexOf('XAU') !== -1 && d.price) {
            var refH = parseFloat(getStr(KEYS.LVL_H, '0')) || 0, refL = parseFloat(getStr(KEYS.LVL_L, '0')) || 0;
            chg = (refH > refL && refL > 0) ? ((refH - refL) / refL) * 100 : 0.75;
          } else if (d && d.rates) {
            var curR = pairCur === 'USDJPY' ? d.rates.JPY : (pairCur === 'EURUSD' ? 1 / d.rates.EUR : d.rates.JPY / d.rates.GBP);
            var prevR = parseFloat(getStr('vz_prev_rate_' + pairCur, String(curR))) || curR;
            setVal('vz_prev_rate_' + pairCur, String(curR));
            chg = prevR > 0 ? (Math.abs(curR - prevR) / prevR) * 100 * 25 : 0.55;
          }
          var idx = chg < 0.45 ? 0 : (chg > 1.85 ? 1 : 2);
          var newVal = idx + '|' + chg.toFixed(2) + '|' + Date.now();
          if (newVal !== mCondCache) { setVal('vz_live_cond_' + pairCur, newVal); renderApp(); }
        }).catch(function() {});
      }

      }


      var sessCard = el('div', 'padding:11px 14px;border-radius:14px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;flex-direction:column;gap:3px');
      var sTop = el('div', 'display:flex;justify-content:space-between;align-items:center');
      sTop.appendChild(el('span', 'font-size:11px;font-weight:900;color:' + sessCol, sessTitle));
      sTop.appendChild(el('span', 'font-size:9px;font-weight:800;padding:2px 6px;border-radius:6px;background:rgba(148,163,184,0.12);color:' + sessCol, sessVol));
      sessCard.appendChild(sTop);
      sessCard.appendChild(el('div', 'font-size:10px;opacity:0.78', sessDesc));
      wrap.appendChild(sessCard);
      if (new Date().getHours() === 4) {
          wrap.appendChild(el('div', 'padding:10px 12px;border-radius:12px;background:rgba(239,68,68,0.16);border:1px solid rgba(239,68,68,0.45);color:#FCA5A5;font-size:10.5px;font-weight:900;line-height:1.4', '⚠️ SPREAD ROLLOVER (04:00–05:00 WIB): Pergantian hari server broker — spread melar, tunda entry baru!'));
        }


      var trades = loadTrades();
      var now = new Date();
      var todayStr = now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2) + '-' + ('0' + now.getDate()).slice(-2);
      var todayLoss = 0;
      for (var t = 0; t < trades.length; t++) {
        var tr = trades.slice(t, t + 1).pop();
        if (tr.date === todayStr && tr.type === 'LOSS') todayLoss++;
      }

      if (todayLoss >= 4) {
          wrap.appendChild(el('div', 'padding:10px 12px;border-radius:12px;background:rgba(239,68,68,0.14);border:1px solid rgba(239,68,68,0.4);color:#FCA5A5;font-size:10.5px;font-weight:800;line-height:1.4', '🛑 COOLDOWN SHIELD: Sudah ' + todayLoss + 'x SL hari ini. Jeda sejenak demi keamanan modal.'));
        } else if (todayLoss === 3) {
          wrap.appendChild(el('div', 'padding:10px 12px;border-radius:12px;background:rgba(245,158,11,0.14);border:1px solid rgba(245,158,11,0.4);color:#FCD34D;font-size:10.5px;font-weight:800;line-height:1.4', L.dynPen.replace('1x', '3x')));
        }

        var jNet = 0;
        for (var jn = 0; jn < trades.length; jn++) { jNet += (parseFloat(trades[jn].pnl) || 0); }
        var jCompBal = Math.max(0, getNum(KEYS.BAL, 0) + jNet);
        var bal = getNum('vz_guard_bal', getNum(KEYS.BAL, 1912));
        var pair = getStr(KEYS.PAIR, 'XAUUSD');
        var baseRisk = getNum(KEYS.RISK, 1);
        var effRisk = todayLoss >= 3 ? (baseRisk * 0.5) : baseRisk;
        var sl = getNum(KEYS.SL, 250);
        var rr = getNum(KEYS.RR, 2.0);
        var tp = Math.round(sl * rr);

        var cardBal = el('div', 'padding:12px 14px;border-radius:16px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;justify-content:space-between;align-items:center;gap:6px');
        var balL = el('div');
        balL.appendChild(el('div', 'font-size:10px;font-weight:900;opacity:0.65', L.bal));
        var bSyncJ = el('button', 'margin-top:4px;border:1px solid rgba(16,185,129,0.4);border-radius:6px;padding:3px 7px;font-size:8.5px;font-weight:900;cursor:pointer;background:rgba(16,185,129,0.14);color:#10B981', '↻ Jurnal ($' + jCompBal.toFixed(2) + ')');
        bSyncJ.onclick = function() { setVal('vz_guard_bal', jCompBal.toFixed(2)); renderApp(); vzToast('Saldo Guard disinkronkan ke Jurnal ($' + jCompBal.toFixed(2) + ')', false); };
        balL.appendChild(bSyncJ);
        cardBal.appendChild(balL);
        var inpBal = el('input', 'width:125px;border:none;background:transparent;color:inherit;font-size:18px;font-weight:900;text-align:right');
        inpBal.type = 'number'; inpBal.step = '0.01'; inpBal.value = bal;
        inpBal.onchange = function() { setVal('vz_guard_bal', inpBal.value); renderApp(); };
        cardBal.appendChild(inpBal);
        wrap.appendChild(cardBal)

      var cardPair = el('div', 'padding:12px 14px;border-radius:14px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;justify-content:space-between;align-items:center');
      cardPair.appendChild(el('span', 'font-size:11px;font-weight:800;opacity:0.75', L.pair));
      var selPair = el('select', 'border:none;background:transparent;color:' + fgMain + ';font-size:14px;font-weight:900;outline:none');
      var pList = new Array('XAUUSD', 'BTCUSD', 'EURUSD', 'GBPUSD', 'USDJPY', 'GBPJPY');
      for (var p = 0; p < pList.length; p++) {
        var pn = pList.slice(p, p + 1).pop();
        var op = document.createElement('option');
        op.value = pn; op.textContent = pn; op.style.color = '#0F172A';
        if (pn === pair) op.selected = true;
        selPair.appendChild(op);
      }
      selPair.onchange = function() { setVal(KEYS.PAIR, selPair.value); renderApp(); };
      cardPair.appendChild(selPair);
      wrap.appendChild(cardPair);

      var grid3 = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:8px');

      var bRisk = el('div', 'padding:10px 12px;border-radius:14px;background:' + bgCard + ';border:1px solid ' + borderCol);
      bRisk.appendChild(el('div', 'font-size:9px;font-weight:800;opacity:0.65;margin-bottom:4px', L.risk));
      var inpR = el('input', 'width:100%;border:none;background:transparent;color:' + fgMain + ';font-size:16px;font-weight:900;outline:none');
      inpR.type = 'number'; inpR.step = 'any'; inpR.value = baseRisk;
      inpR.onchange = function() { setVal(KEYS.RISK, inpR.value); renderApp(); };
      bRisk.appendChild(inpR);

      var bSl = el('div', 'padding:10px 12px;border-radius:14px;background:' + bgCard + ';border:1px solid ' + borderCol);
      bSl.appendChild(el('div', 'font-size:9px;font-weight:800;opacity:0.65;margin-bottom:4px', L.sl));
      var inpS = el('input', 'width:100%;border:none;background:transparent;color:' + fgMain + ';font-size:16px;font-weight:900;outline:none');
      inpS.type = 'number'; inpS.value = sl;
      inpS.onchange = function() { setVal(KEYS.SL, inpS.value); renderApp(); };
      bSl.appendChild(inpS);

      var bTp = el('div', 'padding:10px 12px;border-radius:14px;background:' + bgCard + ';border:1px solid ' + borderCol);
      var tpTop = el('div', 'display:flex;justify-content:space-between;align-items:center;margin-bottom:4px');
      tpTop.appendChild(el('span', 'font-size:9px;font-weight:800;opacity:0.65', L.tp));
      var rrBtn = el('span', 'font-size:10px;font-weight:900;color:#60A5FA;cursor:pointer', '1:' + rr.toFixed(1) + ' ▾');
      rrBtn.onclick = function() {
        var nxt = 1.0;
        for (var r = 0; r < RR_STEPS.length; r++) {
          if (Math.abs(RR_STEPS.slice(r, r + 1).pop() - rr) < 0.05) {
            nxt = RR_STEPS.slice((r + 1) % RR_STEPS.length, ((r + 1) % RR_STEPS.length) + 1).pop();
            break;
          }
        }
        setVal(KEYS.RR, nxt);
        renderApp();
      };
      tpTop.appendChild(rrBtn);
      bTp.appendChild(tpTop);
      bTp.appendChild(el('div', 'font-size:16px;font-weight:900', String(tp)));

      grid3.appendChild(bRisk); grid3.appendChild(bSl); grid3.appendChild(bTp);
      wrap.appendChild(grid3);

      var cCard = el('div', 'padding:12px 14px;border-radius:14px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;flex-direction:column;gap:8px;font-size:12px;font-weight:700');
      var rA = el('label', 'display:flex;align-items:center;gap:8px;cursor:pointer');
      var cb1 = document.createElement('input'); cb1.type = 'checkbox'; cb1.checked = chk1;
      cb1.onchange = function() { chk1 = cb1.checked; renderApp(); };
      rA.appendChild(cb1); rA.appendChild(document.createTextNode(L.c1));

      var rB = el('label', 'display:flex;align-items:center;gap:8px;cursor:pointer');
      var cb2 = document.createElement('input'); cb2.type = 'checkbox'; cb2.checked = chk2;
      cb2.onchange = function() { chk2 = cb2.checked; renderApp(); };
      rB.appendChild(cb2); rB.appendChild(document.createTextNode(L.c2));

      cCard.appendChild(rA); cCard.appendChild(rB);
      wrap.appendChild(cCard);

      var ptVal = pair === 'BTCUSD' ? 0.01 : 1.0;
      var lot = Math.max(0.01, Math.floor(((bal * (effRisk / 100)) / (sl * ptVal)) * 100) / 100);
      var lossUsd = (lot * sl * ptVal).toFixed(2);
      var winUsd = (lot * tp * ptVal).toFixed(2);
      var ready = chk1 && chk2;

            var splitN = parseInt(getStr('vz_split_n', '1'), 10);
        if (isNaN(splitN) || splitN < 1) splitN = 1;
        var perLayerLot = Math.max(0.01, Math.floor((lot / splitN) * 100) / 100);
        var lotToCopy = splitN > 1 ? perLayerLot.toFixed(2) : lot.toFixed(2);

        var lotCard = el('div', 'padding:14px;border-radius:16px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;justify-content:space-between;align-items:center;gap:8px');
        var lLeft = el('div');
        var topLotRow = el('div', 'display:flex;align-items:center;gap:6px');
        topLotRow.appendChild(el('span', 'font-size:10px;font-weight:900;opacity:0.65', L.lot + ' (' + effRisk + '%)'));
        var bSp = el('button', 'border:1px solid rgba(59,130,246,0.4);border-radius:6px;padding:2px 6px;font-size:8.5px;font-weight:900;cursor:pointer;background:rgba(59,130,246,0.14);color:#3B82F6', 'Split: ' + splitN + 'x ✎');
        bSp.onclick = function() { var nx = splitN === 1 ? 2 : (splitN === 2 ? 3 : 1); setVal('vz_split_n', String(nx)); renderApp(); };
        topLotRow.appendChild(bSp);
        lLeft.appendChild(topLotRow);

        var lotBig = el('div', 'font-size:28px;font-weight:900;color:#10B981;margin:2px 0;cursor:pointer', splitN > 1 ? (splitN + ' × ' + perLayerLot.toFixed(2)) : lot.toFixed(2));
        lotBig.onclick = function() {
          if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(lotToCopy); }
          vzToast('Lot ' + lotToCopy + ' disalin ke clipboard!', false);
        };
        lLeft.appendChild(lotBig);
        var ltTxt = 'Loss: -$' + Number(lossUsd).toFixed(2) + ' | TP: +$' + Number(winUsd).toFixed(2);
        lLeft.appendChild(el('div', 'font-size:10.5px;font-weight:800;opacity:0.75', ltTxt));

        var btnReady = el('button', 'padding:10px 12px;border-radius:12px;border:none;font-size:10px;font-weight:900;cursor:pointer;background:' + (ready ? '#10B981' : 'rgba(125,125,125,0.16)') + ';color:' + (ready ? '#fff' : 'inherit'), ready ? L.ready : L.lock);
        btnReady.onclick = function() {
          if (!ready) { vzToast('Centang kedua konfirmasi di atas dulu!', true); return; }
          if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(lotToCopy); }
          vzToast('SIAP ENTRY! Lot ' + lotToCopy + ' disalin', false);
        };
        lotCard.appendChild(lLeft); lotCard.appendChild(btnReady);
        wrap.appendChild(lotCard);

        var dLimitPct = parseFloat(getStr('vz_dlimit_pct', '10')) || 10;
        var balNow = getNum('vz_guard_bal', getNum(KEYS.BAL, 1912));
        var riskPctNow = getNum(KEYS.RISK, 2);
        var maxDailyLoss = (balNow * dLimitPct) / 100;
        var riskPerTrade = (balNow * riskPctNow) / 100;
        var todayKey = new Date().toISOString().slice(0, 10);
        var tAll = loadTrades(), todayNet = 0, todayCnt = 0;
        for (var ti = 0; ti < tAll.length; ti++) {
          if (tAll[ti] && tAll[ti].date === todayKey) {
            todayNet += parseFloat(tAll[ti].pnl) || 0;
            if (String(tAll[ti].pair || '').indexOf('SWAP') === -1) todayCnt++;
          }
        }
        var lossUsed = todayNet < 0 ? Math.abs(todayNet) : 0;
        var remLoss = Math.max(0, maxDailyLoss - lossUsed);
        var bulletsLeft = riskPerTrade > 0 ? Math.floor(remLoss / riskPerTrade) : 0;
        var usedPct = maxDailyLoss > 0 ? Math.min(100, Math.round((lossUsed / maxDailyLoss) * 100)) : 0;
        var isLocked = lossUsed >= maxDailyLoss && maxDailyLoss > 0;

        var shieldCard = el('div', 'padding:13px 14px;border-radius:16px;background:' + (isLocked ? 'rgba(239,68,68,0.14)' : bgCard) + ';border:1px solid ' + (isLocked ? 'rgba(239,68,68,0.45)' : borderCol) + ';display:flex;flex-direction:column;gap:8px');
        var shTop = el('div', 'display:flex;justify-content:space-between;align-items:center');
        shTop.appendChild(el('span', 'font-size:9.5px;font-weight:900;letter-spacing:0.4px;color:' + (isLocked ? '#EF4444' : 'inherit'), isLocked ? '⛔ DAILY LOSS LIMIT TERCAPAI' : '🛡️ DAILY RISK SHIELD (HARI INI)'));
                var limBox = el('div', 'display:flex;align-items:center;gap:4px');
        limBox.appendChild(el('span', 'font-size:9.5px;font-weight:800;opacity:0.75', 'Batas %:'));
        var inpLim = el('input', 'width:44px;padding:3px 5px;border-radius:7px;border:1px solid rgba(239,68,68,0.4);background:rgba(239,68,68,0.12);color:#EF4444;font-size:10px;font-weight:900;text-align:center');
        inpLim.type = 'number'; inpLim.step = '0.5'; inpLim.value = String(dLimitPct);
        inpLim.onchange = function() {
          var v = parseFloat(inpLim.value);
          if (!isNaN(v) && v > 0) { setVal('vz_dlimit_pct', String(v)); renderApp(); }
        };
        limBox.appendChild(inpLim);
              limBox.appendChild(el('span', 'font-size:9.5px;font-weight:900;color:#EF4444', '(-$' + Math.round(maxDailyLoss) + ')'));

        shTop.appendChild(limBox);

        shieldCard.appendChild(shTop);

        var shMid = el('div', 'display:flex;justify-content:space-between;align-items:baseline');
        shMid.appendChild(el('div', 'font-size:15px;font-weight:900;color:' + (todayNet > 0 ? '#10B981' : (todayNet < 0 ? '#EF4444' : 'inherit')), 'P/L Hari Ini: ' + (todayNet >= 0 ? '+$' : '-$') + Math.abs(todayNet).toFixed(2)));
        shMid.appendChild(el('div', 'font-size:10px;font-weight:800;opacity:0.75', isLocked ? 'STOP TRADING BESOK LAGI' : ('Sisa Peluru: ' + bulletsLeft + 'x SL (' + todayCnt + ' trx)')));
        shieldCard.appendChild(shMid);

        var barBg = el('div', 'width:100%;height:6px;border-radius:99px;background:rgba(125,125,125,0.16);overflow:hidden');
        var barFill = el('div', 'height:100%;border-radius:99px;width:' + usedPct + '%;background:' + (usedPct >= 80 ? '#EF4444' : (usedPct >= 50 ? '#F59E0B' : '#10B981')));
        barBg.appendChild(barFill);
        shieldCard.appendChild(barBg);
        wrap.appendChild(shieldCard);

    var bepCard = el('div', 'padding:12px 14px;border-radius:16px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;flex-direction:column;gap:8px');
        var bepTop = el('div', 'display:flex;justify-content:space-between;align-items:center');
        bepTop.appendChild(el('span', 'font-size:10px;font-weight:900;opacity:0.75', '🛡️ BEP & PROFIT LOCK (1-TAP COPY)'));
        var bepDir = getStr('vz_bep_dir', 'BUY');
        var bDirBtn = el('button', 'border:none;border-radius:6px;padding:3px 8px;font-size:9px;font-weight:900;cursor:pointer;background:' + (bepDir === 'BUY' ? 'rgba(16,185,129,0.2);color:#10B981' : 'rgba(239,68,68,0.2);color:#EF4444'), bepDir + ' ⇄');
        bDirBtn.onclick = function() { setVal('vz_bep_dir', bepDir === 'BUY' ? 'SELL' : 'BUY'); renderApp(); };
        bepTop.appendChild(bDirBtn);
        bepCard.appendChild(bepTop);

        var bepGrid = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:8px');
        var bEntBox = el('div', 'padding:8px 10px;border-radius:10px;background:rgba(125,125,125,0.08)');
        bEntBox.appendChild(el('div', 'font-size:8.5px;font-weight:800;opacity:0.65', 'HARGA ENTRY'));
        var inpBEnt = el('input', 'width:100%;border:none;background:transparent;color:inherit;font-size:14px;font-weight:900;margin-top:2px');
        inpBEnt.type = 'number'; inpBEnt.step = 'any'; inpBEnt.value = getStr('vz_bep_ent', String(getNum(KEYS.ENTRY, 3545)));
        inpBEnt.onchange = function() { setVal('vz_bep_ent', inpBEnt.value); renderApp(); };
        bEntBox.appendChild(inpBEnt);

        var bLockBox = el('div', 'padding:8px 10px;border-radius:10px;background:rgba(125,125,125,0.08)');
        bLockBox.appendChild(el('div', 'font-size:8.5px;font-weight:800;opacity:0.65', 'KUNCI PROFIT (PTS)'));
        var inpBLock = el('input', 'width:100%;border:none;background:transparent;color:inherit;font-size:14px;font-weight:900;margin-top:2px');
        inpBLock.type = 'number'; inpBLock.value = getStr('vz_bep_pts', '100');
        inpBLock.onchange = function() { setVal('vz_bep_pts', inpBLock.value); renderApp(); };
        bLockBox.appendChild(inpBLock);
        bepGrid.appendChild(bEntBox); bepGrid.appendChild(bLockBox);
        bepCard.appendChild(bepGrid);

        var pMult = (pair.indexOf('XAU') !== -1 || pair.indexOf('BTC') !== -1) ? 100 : (pair.indexOf('JPY') !== -1 ? 1000 : 100000);
        var dFix = pMult === 100 ? 2 : (pMult === 1000 ? 3 : 5);
        var eNum = parseFloat(inpBEnt.value) || 0;
        var lPts = parseFloat(inpBLock.value) || 0;
        var slLockPrice = (bepDir === 'BUY' ? (eNum + (lPts / pMult)) : (eNum - (lPts / pMult))).toFixed(dFix);

        var btnCopyBep = el('button', 'width:100%;padding:9px;border:none;border-radius:10px;background:rgba(59,130,246,0.18);color:#60A5FA;font-size:10.5px;font-weight:900;cursor:pointer', '📋 SALIN SL LOCK: ' + slLockPrice + ' (+' + lPts + ' pts)');
        btnCopyBep.onclick = function() {
          if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(slLockPrice); }
          vzToast('Harga SL Lock ' + slLockPrice + ' disalin!', false);
        };
        bepCard.appendChild(btnCopyBep);
        wrap.appendChild(bepCard);

   } else if (tab === 'levels') {
      var entry = getNum(KEYS.ENTRY, 3595.00);
      var high = getNum(KEYS.HIGH, 3640.35);
      var low = getNum(KEYS.LOW, 3568.55);
      var close = getNum(KEYS.CLOSE, 3594.37);

      var topRow = el('div', 'display:grid;grid-template-columns:1fr 1.2fr;gap:8px');
      var bP = el('div', 'padding:10px 12px;border-radius:14px;background:' + bgCard + ';border:1px solid ' + borderCol);
      bP.appendChild(el('div', 'font-size:9px;font-weight:800;opacity:0.65;margin-bottom:4px', L.lvlPair));
      bP.appendChild(el('div', 'font-size:15px;font-weight:900', getStr(KEYS.PAIR, 'XAUUSD')));

      var bE = el('div', 'padding:10px 12px;border-radius:14px;background:' + bgCard + ';border:1px solid ' + borderCol);
      bE.appendChild(el('div', 'font-size:9px;font-weight:800;opacity:0.65;margin-bottom:4px', L.lvlEntry));
      var inpE = el('input', 'width:100%;border:none;background:transparent;color:' + fgMain + ';font-size:15px;font-weight:900;outline:none');
      inpE.type = 'number'; inpE.step = 'any'; inpE.value = entry;
      inpE.onchange = function() { setVal(KEYS.ENTRY, inpE.value); renderApp(); };
      bE.appendChild(inpE);

      topRow.appendChild(bP); topRow.appendChild(bE);
      wrap.appendChild(topRow);

      var hlcRow = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:8px');
      var hlcDefs = new Array(
        { lbl: 'HIGH', val: high, key: KEYS.HIGH },
        { lbl: 'LOW', val: low, key: KEYS.LOW },
        { lbl: 'CLOSE (D1)', val: close, key: KEYS.CLOSE }
      );
      for (var h = 0; h < hlcDefs.length; h++) {
        (function(item) {
          var box = el('div', 'padding:10px 12px;border-radius:14px;background:' + bgCard + ';border:1px solid ' + borderCol);
          box.appendChild(el('div', 'font-size:9px;font-weight:800;opacity:0.65;margin-bottom:4px', item.lbl));
          var inp = el('input', 'width:100%;border:none;background:transparent;color:' + fgMain + ';font-size:14px;font-weight:900;outline:none');
          inp.type = 'number'; inp.step = 'any'; inp.value = item.val;
          inp.onchange = function() { setVal(item.key, inp.value); renderApp(); };
          box.appendChild(inp);
          hlcRow.appendChild(box);
        })(hlcDefs.slice(h, h + 1).pop());
      }
      wrap.appendChild(hlcRow);

            var tfSel = getStr('vz_lvl_tf', 'D1');
      var tfBar = el('div', 'display:flex;gap:6px;align-items:center;justify-content:space-between');
      var tfLeft = el('div', 'display:flex;gap:5px');
      var tfList = new Array('D1', 'H4', 'H1', 'M15');
      for (var ti = 0; ti < tfList.length; ti++) {
        (function(tfCode) {
          var isTf = tfSel === tfCode;
          var tb = el('button', 'border:none;border-radius:8px;padding:6px 10px;font-size:10px;font-weight:900;cursor:pointer;background:' + (isTf ? '#2563EB' : bgCard) + ';color:' + (isTf ? '#FFFFFF' : fgMain) + ';border:1px solid ' + borderCol, tfCode);
          tb.onclick = function() { setVal('vz_lvl_tf', tfCode); renderApp(); };
          tfLeft.appendChild(tb);
        })(tfList.slice(ti, ti + 1).pop());
      }
      var syncLbl = { id: '📡 Sync Live', en: '📡 Sync Live', ja: '📡 ライブ同期', zh: '📡 实时同步', ru: '📡 Синхр. Live', es: '📡 Sinc. Live' };
      var btnSync = el('button', 'border:none;border-radius:8px;padding:6px 11px;font-size:10px;font-weight:900;cursor:pointer;background:rgba(16,185,129,0.16);color:#10B981;border:1px solid rgba(16,185,129,0.35)', syncLbl[langCode] || '📡 Sync Live');
      btnSync.onclick = function() {
        var pNow = String(getStr(KEYS.PAIR, 'XAUUSD')).toUpperCase();
        var tfMapY = { D1: '1d', H4: '1h', H1: '1h', M15: '15m' };
        var tfMapB = { D1: '1d', H4: '4h', H1: '1h', M15: '15m' };
        vzToast('Syncing ' + pNow + ' (' + tfSel + ')...', false);
        if (pNow.indexOf('BTC') !== -1) {
          fetch('https://binance.com' + (tfMapB[tfSel] || '1d') + '&limit=24')
            .then(function(r) { return r.json(); })
            .then(function(kl) {
              if (!kl || kl.length < 3) return;
              var cur = kl[kl.length - 1], prev = kl[kl.length - 2];
              var hi = parseFloat(prev[2]), lo = parseFloat(prev[3]), cl = parseFloat(prev[4]), en = parseFloat(cur[4]);
              var asiaHi = 0, asiaLo = 999999999;
              for (var k = Math.max(0, kl.length - 8); k < kl.length; k++) {
                var kh = parseFloat(kl[k][2]), klw = parseFloat(kl[k][3]);
                if (kh > asiaHi) asiaHi = kh;
                if (klw < asiaLo) asiaLo = klw;
              }
              setVal(KEYS.LVL_E, en.toFixed(2)); setVal(KEYS.LVL_H, hi.toFixed(2));
              setVal(KEYS.LVL_L, lo.toFixed(2)); setVal(KEYS.LVL_C, cl.toFixed(2));
              setVal('vz_asia_h', asiaHi.toFixed(2)); setVal('vz_asia_l', asiaLo.toFixed(2));
              setVal('vz_cur_h', parseFloat(cur[2]).toFixed(2)); setVal('vz_cur_l', parseFloat(cur[3]).toFixed(2));
              renderApp(); vzToast(pNow + ' ' + tfSel + ' synced!', false);
            }).catch(function() { vzToast('Offline / Sync failed', true); });
        } else {
          var yMap = { XAUUSD: 'GC=F', USDJPY: 'JPY=X', GBPJPY: 'GBPJPY=X', EURUSD: 'EURUSD=X' };
          var ySym = yMap[pNow] || 'GC=F';
          var dec = pNow.indexOf('JPY') !== -1 ? 3 : (pNow.indexOf('XAU') !== -1 ? 2 : 5);
          fetch('https://yahoo.com' + encodeURIComponent(ySym) + '?interval=' + (tfMapY[tfSel] || '1d') + '&range=5d')
            .then(function(r) { return r.json(); })
            .then(function(res) {
              var q = res.chart.result[0].indicators.quote[0];
              var n = q.close.length;
              if (n < 3) return;
              var iCur = n - 1; while (iCur > 0 && q.close[iCur] === null) iCur--;
              var iPrev = iCur - 1; while (iPrev > 0 && q.high[iPrev] === null) iPrev--;
              var hi = q.high[iPrev], lo = q.low[iPrev], cl = q.close[iPrev], en = q.close[iCur];
              var asiaHi = 0, asiaLo = 999999999;
              for (var k = Math.max(0, iCur - 8); k <= iCur; k++) {
                if (q.high[k] && q.high[k] > asiaHi) asiaHi = q.high[k];
                if (q.low[k] && q.low[k] < asiaLo) asiaLo = q.low[k];
              }
              setVal(KEYS.LVL_E, en.toFixed(dec)); setVal(KEYS.LVL_H, hi.toFixed(dec));
              setVal(KEYS.LVL_L, lo.toFixed(dec)); setVal(KEYS.LVL_C, cl.toFixed(dec));
              setVal('vz_asia_h', asiaHi.toFixed(dec)); setVal('vz_asia_l', asiaLo.toFixed(dec));
              setVal('vz_cur_h', (q.high[iCur] || en).toFixed(dec)); setVal('vz_cur_l', (q.low[iCur] || en).toFixed(dec));
              renderApp(); vzToast(pNow + ' ' + tfSel + ' synced!', false);
            }).catch(function() { vzToast('Offline / Sync failed', true); });
        }
      };
      tfBar.appendChild(tfLeft); tfBar.appendChild(btnSync);
      wrap.appendChild(tfBar);
      var pStr = String(getStr(KEYS.PAIR, 'XAUUSD')).toUpperCase();
      var mult = pStr.indexOf('JPY') !== -1 ? 100 : (pStr.indexOf('XAU') !== -1 ? 10 : (pStr.indexOf('BTC') !== -1 ? 1 : 10000));

      var rng = Math.abs(high - low);
      var eq = (high + low) / 2;
      var pp = (high + low + close) / 3;
      var r1 = (2 * pp) - low;
      var s1 = (2 * pp) - high;
      var r2 = pp + rng;
      var s2 = pp - rng;
      var poc = (eq + pp) / 2;
      var vwap = (high + low + close + entry) / 4;
      var ob = rng * 0.15;
      var f382 = high - (rng * 0.382);
      var f618 = high - (rng * 0.618);
      var f705 = high - (rng * 0.705);
      var asiaH = parseFloat(getStr('vz_asia_h', '0')) || high;
      var asiaL = parseFloat(getStr('vz_asia_l', '0')) || low;
      var curH = parseFloat(getStr('vz_cur_h', '0')) || entry;
      var curL = parseFloat(getStr('vz_cur_l', '0')) || entry;
      var adrUsed = rng > 0 ? Math.min(150, Math.round((Math.abs(curH - curL) / rng) * 100)) : 0;

      // DETEKTOR KONDISI MARKET & LIQUIDITY SWEEP (6 BAHASA)
      var isBearSweep = curH > high && entry < high;
      var isBullSweep = curL < low && entry > low;
      var condMap = {
        id: isBearSweep ? '🪤 BEARISH LIQUIDITY SWEEP (PDH Tersapu)' : (isBullSweep ? '🪤 BULLISH LIQUIDITY SWEEP (PDL Tersapu)' : (adrUsed > 85 ? '⚡ VOLATILE / ADR PENUH (' + adrUsed + '%)' : (adrUsed < 35 ? '💤 SIDEWAYS / CHOPPY (' + adrUsed + '% ADR)' : '📊 NORMAL EXPANSION (' + adrUsed + '% ADR)'))),
        en: isBearSweep ? '🪤 BEARISH LIQUIDITY SWEEP (High Swept)' : (isBullSweep ? '🪤 BULLISH LIQUIDITY SWEEP (Low Swept)' : (adrUsed > 85 ? '⚡ VOLATILE / ADR EXHAUSTED (' + adrUsed + '%)' : (adrUsed < 35 ? '💤 SIDEWAYS / CHOPPY (' + adrUsed + '% ADR)' : '📊 NORMAL EXPANSION (' + adrUsed + '% ADR)'))),
        ja: isBearSweep ? '🪤 弱気リクイディティ・スイープ (高値狩り)' : (isBullSweep ? '🪤 強気リクイディティ・スイープ (安値狩り)' : (adrUsed > 85 ? '⚡ 高ボラティリティ / ADR到達 (' + adrUsed + '%)' : (adrUsed < 35 ? '💤 レンジ / チョッピー (' + adrUsed + '% ADR)' : '📊 通常エクスパンション (' + adrUsed + '% ADR)'))),
        zh: isBearSweep ? '🪤 看跌流动性猎取 (扫高点回落)' : (isBullSweep ? '🪤 看涨流动性猎取 (扫低点反弹)' : (adrUsed > 85 ? '⚡ 高波动 / 日均波幅耗尽 (' + adrUsed + '%)' : (adrUsed < 35 ? '💤 震荡 / 窄幅整理 (' + adrUsed + '% ADR)' : '📊 正常波动区间 (' + adrUsed + '% ADR)'))),
        ru: isBearSweep ? '🪤 МЕДВЕЖИЙ СВИП ЛИКВИДНОСТИ (Снос High)' : (isBullSweep ? '🪤 БЫЧИЙ СВИП ЛИКВИДНОСТИ (Снос Low)' : (adrUsed > 85 ? '⚡ ВОЛАТИЛЬНОСТЬ / ADR ИСЧЕРПАН (' + adrUsed + '%)' : (adrUsed < 35 ? '💤 ФЛЭТ / БОКОВИК (' + adrUsed + '% ADR)' : '📊 НОРМАЛЬНОЕ РАСШИРЕНИЕ (' + adrUsed + '% ADR)'))),
        es: isBearSweep ? '🪤 BARRIDO BAJISTA DE LIQUIDEZ (High)' : (isBullSweep ? '🪤 BARRIDO ALCISTA DE LIQUIDEZ (Low)' : (adrUsed > 85 ? '⚡ VOLÁTIL / ADR AGOTADO (' + adrUsed + '%)' : (adrUsed < 35 ? '💤 LATERAL / RANGO ESTRECHO (' + adrUsed + '% ADR)' : '📊 EXPANSIÓN NORMAL (' + adrUsed + '% ADR)')))
      };
      var condCol = (isBearSweep || isBullSweep || adrUsed > 85) ? '#EF4444' : (adrUsed < 35 ? '#F59E0B' : '#10B981');
      wrap.appendChild(el('div', 'padding:8px 12px;border-radius:12px;font-size:10px;font-weight:900;background:' + bgCard + ';border:1px solid ' + borderCol + ';border-left:4px solid ' + condCol + ';color:' + condCol, condMap[langCode] || condMap.en));

      // KALKULATOR TP & RASIO R:R OTOMATIS
      var tpTarget = parseFloat(getStr('vz_lvl_tp', '0')) || 0;
      var slPipsCur = parseFloat(getStr(KEYS.SL, '0')) || 0;
      if (tpTarget > 0 && entry > 0 && slPipsCur > 0) {
        var tpPips = Math.round(Math.abs(tpTarget - entry) * mult);
        var rrVal = (tpPips / slPipsCur).toFixed(2);
        var rrGood = parseFloat(rrVal) >= 1.5;
        var rrLbl = { id: '⚖️ R:R 1 : ' + rrVal + (rrGood ? ' • SETUP VALID' : ' • R:R RENDAH'), en: '⚖️ R:R 1 : ' + rrVal + (rrGood ? ' • VALID SETUP' : ' • LOW R:R'), ja: '⚖️ R:R 1 : ' + rrVal + (rrGood ? ' • 有効セットアップ' : ' • R:R 低い'), zh: '⚖️ 盈亏比 1 : ' + rrVal + (rrGood ? ' • 有效计划' : ' • 盈亏比偏低'), ru: '⚖️ R:R 1 : ' + rrVal + (rrGood ? ' • ВАЛИДНЫЙ СЕТАП' : ' • НИЗКИЙ R:R'), es: '⚖️ R:R 1 : ' + rrVal + (rrGood ? ' • SETUP VÁLIDO' : ' • R:R BAJO') };
        var rrBar = el('div', 'padding:8px 12px;border-radius:12px;display:flex;justify-content:space-between;align-items:center;font-size:10px;font-weight:900;background:' + (rrGood ? 'rgba(16,185,129,0.14)' : 'rgba(239,68,68,0.14)') + ';color:' + (rrGood ? '#10B981' : '#EF4444'));
        rrBar.appendChild(el('span', '', (rrLbl[langCode] || rrLbl.en) + ' (TP: ' + tpTarget.toFixed(2) + ')'));
        var bClrTp = el('button', 'border:none;background:transparent;color:inherit;font-weight:900;cursor:pointer', '✕');
        bClrTp.onclick = function() { setVal('vz_lvl_tp', '0'); renderApp(); };
        rrBar.appendChild(bClrTp);
        wrap.appendChild(rrBar);
      }

            // VISUAL LIVE INSTITUTIONAL CHART (SVG)
      var chartCard = el('div', 'padding:10px;border-radius:14px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;flex-direction:column;gap:6px');
      var cHdr = el('div', 'display:flex;justify-content:space-between;align-items:center;font-size:10px;font-weight:900');
      var cTitle = { id: '📊 JEJAK INSTITUSIONAL (' + tfSel + ')', en: '📊 INSTITUTIONAL MAP (' + tfSel + ')', ja: '📊 機関投資家マップ (' + tfSel + ')', zh: '📊 机构足迹图 (' + tfSel + ')', ru: '📊 КАРТА ЛИКВИДНОСТИ (' + tfSel + ')', es: '📊 MAPA INSTITUCIONAL (' + tfSel + ')' };
      cHdr.appendChild(el('span', 'opacity:0.8', cTitle[langCode] || cTitle.en));
      cHdr.appendChild(el('span', 'color:#10B981', '● LIVE ' + entry.toFixed(2)));
      chartCard.appendChild(cHdr);

      var topMax = Math.max(high, curH, entry) + (rng * 0.08 || 1);
      var botMin = Math.min(low, curL, entry) - (rng * 0.08 || 1);
      var spanY = Math.max(0.0001, topMax - botMin);
      function mapY(val) { return Math.round(14 + ((topMax - val) / spanY) * 102); }

      var yPdh = mapY(high), yPdl = mapY(low), yObTop = mapY(high - ob), yObBot = mapY(low + ob);
      var yVwap = mapY(vwap), yF618 = mapY(f618), yEnt = mapY(entry), yCurH = mapY(curH), yCurL = mapY(curL);

            var svgParts = new Array(
        '<svg viewBox="0 0 320 130" style="width:100%;height:130px;display:block;border-radius:10px;background:' + (isDark ? 'rgba(15,23,42,0.65)' : 'rgba(241,245,249,0.85)') + '">',
        '<rect x="6" y="' + yPdh + '" width="232" height="' + Math.max(6, yObTop - yPdh) + '" fill="rgba(239,68,68,0.18)" />',
        '<rect x="6" y="' + yObBot + '" width="232" height="' + Math.max(6, yPdl - yObBot) + '" fill="rgba(16,185,129,0.18)" />',
        '<line x1="6" y1="' + yPdh + '" x2="238" y2="' + yPdh + '" stroke="#EF4444" stroke-width="1.2" />',
        '<text x="242" y="' + (yPdh + 3) + '" fill="#EF4444" font-size="8" font-weight="bold">PDH ' + high.toFixed(2) + '</text>',
        '<line x1="6" y1="' + yVwap + '" x2="238" y2="' + yVwap + '" stroke="#38BDF8" stroke-width="1" stroke-dasharray="3,2" />',
        '<text x="242" y="' + (yVwap + 3) + '" fill="#38BDF8" font-size="8" font-weight="bold">VWAP ' + vwap.toFixed(2) + '</text>',
        '<line x1="6" y1="' + yF618 + '" x2="238" y2="' + yF618 + '" stroke="#F59E0B" stroke-width="1" stroke-dasharray="2,2" />',
        '<text x="242" y="' + (yF618 + 3) + '" fill="#F59E0B" font-size="8" font-weight="bold">F61.8 ' + f618.toFixed(2) + '</text>',
        '<line x1="6" y1="' + yPdl + '" x2="238" y2="' + yPdl + '" stroke="#10B981" stroke-width="1.2" />',
        '<text x="242" y="' + (yPdl + 3) + '" fill="#10B981" font-size="8" font-weight="bold">PDL ' + low.toFixed(2) + '</text>',
             '<line x1="60" y1="' + yPdh + '" x2="60" y2="' + yPdl + '" stroke="#94A3B8" stroke-width="1.5" />',

             '<line x1="145" y1="' + yCurH + '" x2="145" y2="' + yCurL + '" stroke="' + (entry >= close ? '#10B981' : '#EF4444') + '" stroke-width="2" />',

             '<line x1="6" y1="' + yEnt + '" x2="238" y2="' + yEnt + '" stroke="#FFFFFF" stroke-width="1" stroke-dasharray="4,2" />',

        '<rect x="137" y="' + Math.min(yEnt, mapY(close)) + '" width="16" height="' + Math.max(6, Math.abs(yEnt - mapY(close))) + '" rx="2" fill="' + (entry >= close ? '#10B981' : '#EF4444') + '" />',
        '<line x1="6" y1="' + yEnt + '" x2="238" y2="' + yEnt + '" stroke="#FFFFFF" stroke-width="1" stroke-dasharray="4,2" />',
        '<circle cx="195" cy="' + yEnt + '" r="3.5" fill="#2563EB" stroke="#FFFFFF" stroke-width="1.2" />',
        '<text x="242" y="' + (yEnt + 3) + '" fill="' + (isDark ? '#FFFFFF' : '#0F172A') + '" font-size="8" font-weight="bold">NOW ' + entry.toFixed(2) + '</text>',
        ((isBearSweep || isBullSweep) ? '<text x="12" y="12" fill="#EF4444" font-size="8" font-weight="bold">🪤 LIQUIDITY SWEEP</text>' : ''),
        '</svg>'
      );
      var svgMap = el('div');
      svgMap.innerHTML = svgParts.join('');

      chartCard.appendChild(svgMap);
      wrap.appendChild(chartCard);

      // DAFTAR 8 LEVEL BERSIH 1 BARIS SEJAJAR
      var lvlCard = el('div', 'padding:12px;border-radius:14px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;flex-direction:column;gap:4px');
      var lHdr = el('div', 'display:flex;justify-content:space-between;align-items:center;font-size:10px;font-weight:800;margin-bottom:4px');
      var hdrMap = { id: 'LEVEL UTAMA & ZONA OB (' + tfSel + ')', en: 'KEY LEVELS & OB ZONES (' + tfSel + ')', ja: '主要ライン & OBゾーン (' + tfSel + ')', zh: '关键点位与订单块 (' + tfSel + ')', ru: 'КЛЮЧЕВЫЕ УРОВНИ И OB (' + tfSel + ')', es: 'NIVELES CLAVE Y ZONAS OB (' + tfSel + ')' };
      var zoneMap = entry > eq ? { id: 'PREMIUM ZONE 🔴', en: 'PREMIUM ZONE 🔴', ja: 'プレミアム圏 🔴', zh: '溢价区 🔴', ru: 'ПРЕМИУМ ЗОНА 🔴', es: 'ZONA PREMIUM 🔴' } : { id: 'DISCOUNT ZONE 🟢', en: 'DISCOUNT ZONE 🟢', ja: 'ディスカウント圏 🟢', zh: '折价区 🟢', ru: 'ЗОНА ДИСКОНТА 🟢', es: 'ZONA DESCUENTO 🟢' };
      lHdr.appendChild(el('span', 'opacity:0.7', hdrMap[langCode] || hdrMap.en));
      lHdr.appendChild(el('span', 'color:' + (entry > eq ? '#EF4444' : '#10B981'), zoneMap[langCode] || zoneMap.en));
      lvlCard.appendChild(lHdr);

      var rows = new Array(
        { name: 'PDH / Resistance', val: high.toFixed(2), slRef: high },
        { name: 'Supply / Bearish OB', val: (high - ob).toFixed(2) + ' – ' + high.toFixed(2), slRef: high },
        { name: 'Asia Session High', val: asiaH.toFixed(2), slRef: asiaH },
        { name: 'VWAP / Pivot (PP)', val: vwap.toFixed(2) + ' / ' + pp.toFixed(2), slRef: vwap },
        { name: 'Fibo 61.8% – 70.5%', val: f618.toFixed(2) + ' – ' + f705.toFixed(2), slRef: f618 },
        { name: 'Asia Session Low', val: asiaL.toFixed(2), slRef: asiaL },
        { name: 'Demand / Bullish OB', val: low.toFixed(2) + ' – ' + (low + ob).toFixed(2), slRef: low },
        { name: 'PDL / Support', val: low.toFixed(2), slRef: low }
      );

      for (var rw = 0; rw < rows.length; rw++) {
        (function(item) {
          var rowEl = el('div', 'display:flex;justify-content:space-between;align-items:center;padding:7px 0;border-top:1px solid ' + borderCol + ';gap:6px');
          var leftBox = el('div', 'display:flex;align-items:center;gap:6px;min-width:0');
          leftBox.appendChild(el('span', 'font-size:11px;font-weight:700;white-space:nowrap', item.name));
          if (item.slRef && entry > 0) {
            var pips = Math.max(10, Math.round(Math.abs(entry - item.slRef) * mult));
            var isSellSl = item.slRef > entry;
            var btnSl = el('button', 'border:none;border-radius:6px;padding:2px 6px;font-size:9px;font-weight:900;cursor:pointer;white-space:nowrap;background:' + (isSellSl ? 'rgba(239,68,68,0.14)' : 'rgba(16,185,129,0.14)') + ';color:' + (isSellSl ? '#EF4444' : '#10B981'), (isSellSl ? 'SELL' : 'BUY') + ' ' + pips + 'p →');
            btnSl.onclick = function() {
              setVal(KEYS.SL, String(pips));
              setVal(KEYS.TAB, 'guard');
              renderApp();
              vzToast((isSellSl ? 'SELL' : 'BUY') + ' SL: ' + pips + ' pts', false);
            };
            leftBox.appendChild(btnSl);
          }
          var valEl = el('span', 'font-size:11px;font-weight:900;font-family:monospace;white-space:nowrap;cursor:pointer', item.val);
          valEl.onclick = function() { setVal('vz_lvl_tp', String(item.slRef)); renderApp(); };
          rowEl.appendChild(leftBox);
          rowEl.appendChild(valEl);
          lvlCard.appendChild(rowEl);
        })(rows.slice(rw, rw + 1).pop());
      }
      wrap.appendChild(lvlCard);
            chartCard.style.display = 'none';
      var rList = lvlCard.querySelectorAll('div');
      for (var ri = 1; ri < rList.length; ri++) {
        var rRow = rList[ri];
                if (rRow.children && rRow.children.length === 2) {
          rRow.style.display = 'grid';
          rRow.style.gridTemplateColumns = '1fr 122px';
          rRow.style.gap = '4px';
          rRow.children[0].style.display = 'flex';
          rRow.children[0].style.justifyContent = 'space-between';
          rRow.children[0].style.alignItems = 'center';
          
          var bEl = rRow.querySelector('button');
          if (bEl) { bEl.style.minWidth = '64px'; bEl.style.padding = '2px 4px'; bEl.style.fontSize = '8.5px'; bEl.style.textAlign = 'center'; }
          rRow.children[1].style.fontSize = '10px';
          rRow.children[1].style.textAlign = 'right';
        }

      }
      btnSync.onclick = function() {
        var pNow = String(getStr(KEYS.PAIR, 'XAUUSD')).toUpperCase();
        var dec = pNow.indexOf('JPY') !== -1 ? 3 : (pNow.indexOf('XAU') !== -1 ? 2 : (pNow.indexOf('BTC') !== -1 ? 2 : 5));
        var u = pNow.indexOf('BTC') !== -1 ? 'https://binance.com' + '/api/v3/ticker/24hr?symbol=BTCUSDT' :
                (pNow.indexOf('XAU') !== -1 ? 'https://gold-api.com' + '/price/XAU' : 'https://er-api.com' + '/v6/latest/USD');
        fetch(u).then(function(r) { return r.json(); }).then(function(d) {
          var lp = pNow.indexOf('BTC') !== -1 ? parseFloat(d.lastPrice) : (pNow.indexOf('XAU') !== -1 ? parseFloat(d.price) : (pNow === 'USDJPY' ? d.rates.JPY : (pNow === 'EURUSD' ? 1 / d.rates.EUR : d.rates.JPY / d.rates.GBP)));
          if (lp > 0) { setVal(KEYS.LVL_E, lp.toFixed(dec)); renderApp(); vzToast(pNow + ' Live: ' + lp.toFixed(dec), false); }
        }).catch(function() { vzToast('Offline mode', true); });
      };

    }
    if (tab === 'levels') {
      while (wrap.children.length > 3) wrap.removeChild(wrap.lastChild);
                      var pair = String(getStr(KEYS.PAIR, 'XAUUSD'));
        var entry = getNum(KEYS.ENTRY, 3590), high = getNum(KEYS.HIGH, 3640), low = getNum(KEYS.LOW, 3568.5), close = getNum(KEYS.CLOSE, 3595);
        var dec2 = pair.indexOf('JPY') !== -1 ? 3 : (pair.indexOf('BTC') !== -1 || pair.indexOf('XAU') !== -1 ? 2 : 5);
              var ptM = (pair.indexOf('XAU') !== -1 || pair.indexOf('BTC') !== -1) ? 100 : (pair.indexOf('JPY') !== -1 ? 1000 : 100000);

        var pp2 = (high + low + close) / 3, eq2 = (high + low) / 2;

        var topInfo = el('div', 'display:flex;justify-content:space-between;align-items:center;padding:2px 2px');
        topInfo.appendChild(el('span', 'font-size:10px;font-weight:700;opacity:0.75', 'Isi H/L/C D1 dari MT5:'));
        var bRstP = el('button', 'border:1px solid rgba(59,130,246,0.35);border-radius:9px;padding:5px 10px;font-size:10px;font-weight:900;cursor:pointer;background:rgba(59,130,246,0.14);color:#3B82F6', '↺ Reset ' + pair);
        bRstP.onclick = function() {
               var pM = { XAUUSD: [2650, 2668.5, 2634.2, 2654.8], EURUSD: [1.085, 1.0912, 1.0795, 1.0864], USDJPY: [154.5, 155.42, 153.68, 154.75], GBPJPY: [195.8, 197.15, 194.6, 196.1] };
          pM.BTCUSD = new Array(95000, 96850, 93400, 95420);
             

          var s = pM[pair] || pM.XAUUSD;
          setVal(KEYS.ENTRY, s[0].toFixed(dec2)); setVal(KEYS.HIGH, s[1].toFixed(dec2)); setVal(KEYS.LOW, s[2].toFixed(dec2)); setVal(KEYS.CLOSE, s[3].toFixed(dec2));
          renderApp(); vzToast('Patokan ' + pair + ' dimuat', false);
        };
        topInfo.appendChild(bRstP); wrap.appendChild(topInfo);

        var isBull = entry >= pp2, isPrem = entry >= eq2;
        var biasCard = el('div', 'padding:11px 13px;border-radius:15px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;justify-content:space-between;align-items:center');
        var bL = el('div');
        bL.appendChild(el('div', 'font-size:9px;font-weight:900;opacity:0.6', 'BIAS ZONA SAAT INI'));
        bL.appendChild(el('div', 'font-size:12px;font-weight:900;margin-top:2px;color:' + (isBull ? '#10B981' : '#EF4444'), isBull ? '▲ BULLISH (Di Atas PP)' : '▼ BEARISH (Di Bawah PP)'));
        bL.appendChild(el('div', 'font-size:10px;font-weight:800;margin-top:2px;color:' + (isPrem ? '#F59E0B' : '#38BDF8'), isPrem ? 'Zona Premium (Area Supply)' : 'Zona Discount (Area Demand)'));
        var bR = el('div', 'text-align:right');
        bR.appendChild(el('div', 'font-size:9px;font-weight:900;opacity:0.6', 'RANGE D1'));
        bR.appendChild(el('div', 'font-size:14px;font-weight:900;margin-top:2px', Math.round(Math.abs(high - low) * ptM) + ' pts'));
        bR.appendChild(el('div', 'font-size:9.5px;font-weight:800;opacity:0.7;margin-top:2px', '50%: ' + eq2.toFixed(dec2)));
        biasCard.appendChild(bL); biasCard.appendChild(bR); wrap.appendChild(biasCard);


               var bufPts = parseInt(getStr('vz_sl_buf', '500'), 10);
        if (isNaN(bufPts)) bufPts = 500;
        var rng2 = Math.abs(high - low);
        var f38 = isBull ? (high - rng2 * 0.382) : (low + rng2 * 0.382);
        var f61 = isBull ? (high - rng2 * 0.618) : (low + rng2 * 0.618);

        var cleanCard = el('div', 'padding:12px;border-radius:16px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;flex-direction:column;gap:4px');
        var cTop = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:4px;padding-bottom:6px;border-bottom:1px solid ' + borderCol + ';font-size:9px;font-weight:900');
        cTop.appendChild(el('span', 'opacity:0.65', 'LEVELS (' + (isBull ? 'BULL' : 'BEAR') + ')'));
        var bufWrap = el('div', 'display:flex;align-items:center;gap:3px');
        bufWrap.appendChild(el('span', 'font-size:8.5px;opacity:0.7', 'Buf:'));
        var inpBuf = el('input', 'width:48px;padding:2px 4px;border-radius:6px;border:1px solid rgba(59,130,246,0.4);background:rgba(59,130,246,0.12);color:#3B82F6;font-size:9.5px;font-weight:900;text-align:center');
        inpBuf.type = 'number'; inpBuf.value = String(bufPts);
        inpBuf.onchange = function() { var v = parseInt(inpBuf.value, 10); if (!isNaN(v) && v >= 0) { setVal('vz_sl_buf', String(v)); renderApp(); } };
        bufWrap.appendChild(inpBuf);
        var bP500 = el('button', 'border:none;border-radius:5px;padding:2px 5px;font-size:8px;font-weight:900;cursor:pointer;background:rgba(125,125,125,0.16);color:inherit', '500');
        bP500.onclick = function() { setVal('vz_sl_buf', '500'); renderApp(); };
        var bP1000 = el('button', 'border:none;border-radius:5px;padding:2px 5px;font-size:8px;font-weight:900;cursor:pointer;background:rgba(125,125,125,0.16);color:inherit', '1k');
        bP1000.onclick = function() { setVal('vz_sl_buf', '1000'); renderApp(); };
        var bP2000 = el('button', 'border:none;border-radius:5px;padding:2px 5px;font-size:8px;font-weight:900;cursor:pointer;background:rgba(125,125,125,0.16);color:inherit', '2k');
        bP2000.onclick = function() { setVal('vz_sl_buf', '2000'); renderApp(); };
        bufWrap.appendChild(bP500); bufWrap.appendChild(bP1000); bufWrap.appendChild(bP2000);
        cTop.appendChild(bufWrap);
      var lvlMode = getStr('vz_lvl_mode', 'ALL');
          var bMode = el('button', 'border:1px solid rgba(59,130,246,0.4);border-radius:6px;padding:2px 6px;font-size:8.5px;font-weight:900;cursor:pointer;background:rgba(59,130,246,0.14);color:#60A5FA', lvlMode === 'CORE' ? 'Fokus ✎' : 'Semua ✎');
          bMode.onclick = function() { setVal('vz_lvl_mode', lvlMode === 'CORE' ? 'ALL' : 'CORE'); renderApp(); };
          cTop.appendChild(bMode);
       
        cleanCard.appendChild(cTop);

        var cleanRows = new Array(
          { name: 'Resistance 2 (R2)', val: r2.toFixed(dec2), slRef: r2, c: '#EF4444' },
          { name: 'Supply / Bearish OB', val: (high - ob).toFixed(dec2) + ' - ' + high.toFixed(dec2), slRef: high, c: '#EF4444' },
          { name: 'Resistance 1 (R1)', val: r1.toFixed(dec2), slRef: r1, c: '#EF4444' },
          { name: 'Intraday VWAP', val: vwap.toFixed(dec2), slRef: vwap, c: '#F59E0B' },
          { name: 'Pivot Point (PP)', val: pp.toFixed(dec2), slRef: pp, c: '#F59E0B' },
          { name: 'Equilibrium (50%)', val: eq.toFixed(dec2), slRef: eq, c: '#38BDF8' },
          { name: 'Fibo 38.2% (' + (isBull ? 'Bull' : 'Bear') + ')', val: f38.toFixed(dec2), slRef: f38, c: '#38BDF8' },
          { name: 'Fibo 61.8% (Golden)', val: f61.toFixed(dec2), slRef: f61, c: '#38BDF8' },
          { name: 'Support 1 (S1)', val: s1.toFixed(dec2), slRef: s1, c: '#10B981' },
          { name: 'Demand / Bullish OB', val: low.toFixed(dec2) + ' - ' + (low + ob).toFixed(dec2), slRef: low, c: '#10B981' },
          { name: 'Support 2 (S2)', val: s2.toFixed(dec2), slRef: s2, c: '#10B981' }
        );

        for (var cr = 0; cr < cleanRows.length; cr++) {
          (function(item) {
            if (lvlMode === 'CORE' && (item.name.indexOf('R2') !== -1 || item.name.indexOf('S2') !== -1 || item.name.indexOf('VWAP') !== -1 || item.name.indexOf('38.2%') !== -1)) return;
            var rowEl = el('div', 'display:grid;grid-template-columns:1fr 78px 108px;align-items:center;gap:4px;padding:6px 0;border-bottom:1px dashed ' + borderCol);
            rowEl.appendChild(el('span', 'font-size:10.5px;font-weight:800;color:' + item.c, item.name));

            var diffPts = Math.round((item.slRef - entry) * ptM);
            var totalSl = Math.max(10, Math.abs(diffPts) + bufPts);
            var isSell = item.slRef > entry;
            var btnSl = el('button', 'width:100%;border:none;border-radius:6px;padding:4px 0;font-size:8.5px;font-weight:900;cursor:pointer;text-align:center;background:' + (isSell ? 'rgba(239,68,68,0.16)' : 'rgba(16,185,129,0.16)') + ';color:' + (isSell ? '#EF4444' : '#10B981'), isSell ? 'SL SELL →' : 'SL BUY →');
            btnSl.onclick = function() {
            var dNum = ptM === 100 ? 2 : (ptM === 1000 ? 3 : 5);
            var exactSl = (isSell ? (item.slRef + (bufPts / ptM)) : (item.slRef - (bufPts / ptM))).toFixed(dNum);
            if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(exactSl); }
            setVal(KEYS.SL, String(totalSl)); setVal(KEYS.TAB, 'guard'); renderApp();
            vzToast((isSell ? 'SL SELL ' : 'SL BUY ') + exactSl + ' disalin! (' + totalSl + ' pts)', false);
          };
            rowEl.appendChild(btnSl);

            var rBox = el('div', 'text-align:right');
            rBox.appendChild(el('div', 'font-size:11px;font-weight:900', item.val));
            rBox.appendChild(el('div', 'font-size:8.5px;font-weight:800;opacity:0.65', (diffPts >= 0 ? '+' : '') + diffPts + ' pts'));
            rowEl.appendChild(rBox);
            cleanCard.appendChild(rowEl);
          })(cleanRows.slice(cr, cr + 1).pop());
        }
        wrap.appendChild(cleanCard);

    }


    else if (tab === 'jurnal') {
      var list = loadTrades();
      var jSub = getStr(KEYS.JSUB, 'ringkasan');

      var subBar = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:4px;border-radius:12px;background:' + bgCard + ';border:1px solid ' + borderCol);
      var subDefs = new Array({ k: 'ringkasan', lbl: L.subSum }, { k: 'kalender', lbl: L.subCal }, { k: 'riwayat', lbl: L.subHist });

      for (var sb = 0; sb < subDefs.length; sb++) {
        (function(sd) {
          var on = jSub === sd.k;
          var b = el('button', 'border:none;padding:8px 4px;border-radius:9px;font-size:11px;font-weight:800;cursor:pointer;background:' + (on ? '#2563EB' : 'transparent') + ';color:' + (on ? '#fff' : fgMain), sd.lbl);
          b.onclick = function() { setVal(KEYS.JSUB, sd.k); renderApp(); };
          subBar.appendChild(b);
        })(subDefs.slice(sb, sb + 1).pop());
      }
      wrap.appendChild(subBar);
      if (jSub === 'ringkasan') {
        var pFilt = getStr('vz_sum_period', 'all');
        var pBar = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:5px;padding:4px;border-radius:12px;background:' + bgCard + ';border:1px solid ' + borderCol);
        var pOpts = [
          { k: 'all', l: { id: 'Semua', en: 'All', ja: '全期間', zh: '全部', ru: 'Все', es: 'Todo' } },
          { k: 'month', l: { id: 'Bulan Ini', en: 'Month', ja: '今月', zh: '本月', ru: 'Месяц', es: 'Mes' } },
          { k: 'week', l: { id: 'Minggu Ini', en: 'Week', ja: '今週', zh: '本周', ru: 'Неделя', es: 'Semana' } },
          { k: 'day', l: { id: 'Hari Ini', en: 'Day', ja: '今日', zh: '今日', ru: 'День', es: 'Hoy' } }
        ];
        for (var pi = 0; pi < pOpts.length; pi++) {
          (function(po) {
            var isP = pFilt === po.k;
            var pb = el('button', 'border:none;border-radius:8px;padding:6px 4px;font-size:10px;font-weight:900;cursor:pointer;background:' + (isP ? '#2563EB' : 'transparent') + ';color:' + (isP ? '#FFFFFF' : fgMain), po.l[langCode] || po.l.en);
            pb.onclick = function() { setVal('vz_sum_period', po.k); renderApp(); };
            pBar.appendChild(pb);
          })(pOpts[pi]);
        }
        wrap.appendChild(pBar);

        var nowD = new Date();
        var yStr = String(nowD.getFullYear());
        var mStr = ('0' + (nowD.getMonth() + 1)).slice(-2);
        var dStr = ('0' + nowD.getDate()).slice(-2);
        var todayIso = yStr + '-' + mStr + '-' + dStr;
        var monthIso = yStr + '-' + mStr;
        var weekAgoMs = nowD.getTime() - (7 * 86400000);

        if (pFilt !== 'all') {
          var filtered = [];
          for (var fi = 0; fi < list.length; fi++) {
            var tr = list[fi];
            var dt = String(tr.date || tr.time || '');
            if (pFilt === 'day' && dt.indexOf(todayIso) === 0) filtered.push(tr);
            else if (pFilt === 'month' && dt.indexOf(monthIso) === 0) filtered.push(tr);
            else if (pFilt === 'week') {
              var pMs = Date.parse(dt.slice(0, 10));
              if (!isNaN(pMs) && pMs >= weekAgoMs) filtered.push(tr);
            }
          }
          list = filtered;
        }

        var sWin = 0, sLoss = 0, sGrossW = 0, sGrossL = 0, sNet = 0;
        for (var si = 0; si < list.length; si++) {
          var pv = parseFloat(list[si].pnl || list[si].profit || 0);
          sNet += pv;
          if (pv > 0) { sWin++; sGrossW += pv; }
          else if (pv < 0) { sLoss++; sGrossL += Math.abs(pv); }
        }
        var totT = sWin + sLoss;
        var winRate = totT > 0 ? Math.round((sWin / totT) * 100) : 0;
        var pfVal = sGrossL > 0 ? (sGrossW / sGrossL).toFixed(2) : (sGrossW > 0 ? '99.9' : '0.00');
        var edgeIdx = totT > 0 ? Math.min(99, Math.round((winRate * 0.55) + (Math.min(parseFloat(pfVal), 4) * 11))) : 0;
        var stLbl = sNet > 0.5 ? 'NET PROFIT' : (sNet < -0.5 ? 'NET LOSS' : 'BEP / FLAT');
        var stCol = sNet > 0.5 ? '#10B981' : (sNet < -0.5 ? '#EF4444' : '#F59E0B');

        var instCard = el('div', 'padding:12px;border-radius:14px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;flex-direction:column;gap:8px');
        var iTop = el('div', 'display:flex;justify-content:space-between;align-items:center');
        var eTitle = { id: '🏅 INSTITUTIONAL EDGE INDEX', en: '🏅 INSTITUTIONAL EDGE INDEX', ja: '🏅 機関エッジ指数', zh: '🏅 机构优势指数', ru: '🏅 ИНДЕКС ПРЕИМУЩЕСТВА', es: '🏅 ÍNDICE DE VENTAJA' };
        iTop.appendChild(el('span', 'font-size:10px;font-weight:900;opacity:0.75', eTitle[langCode] || eTitle.en));
        var btnShare = el('button', 'border:none;border-radius:8px;padding:4px 9px;font-size:9.5px;font-weight:900;cursor:pointer;background:linear-gradient(135deg,#2563EB,#10B981);color:#FFFFFF', '📤 Share IG / WA');
                btnShare.onclick = function() {
          var cv = document.createElement('canvas');
          cv.width = 1080; cv.height = 1440;
          var cx = cv.getContext('2d');
          var bgG = cx.createLinearGradient(0, 0, 1080, 1440);
          bgG.addColorStop(0, '#04070F'); bgG.addColorStop(0.5, '#0B1324'); bgG.addColorStop(1, '#050914');
          cx.fillStyle = bgG; cx.fillRect(0, 0, 1080, 1440);

          var radG = cx.createRadialGradient(540, 380, 40, 540, 380, 480);
          radG.addColorStop(0, sNet >= 0 ? 'rgba(16,185,129,0.22)' : 'rgba(239,68,68,0.22)');
          radG.addColorStop(1, 'rgba(4,7,15,0)');
          cx.fillStyle = radG; cx.fillRect(0, 0, 1080, 1440);

          cx.strokeStyle = 'rgba(56,189,248,0.28)'; cx.lineWidth = 3;
          cx.strokeRect(48, 48, 984, 1344);

          cx.fillStyle = '#38BDF8';
          cx.beginPath(); cx.moveTo(95, 105); cx.lineTo(118, 105); cx.lineTo(134, 148); cx.lineTo(154, 105); cx.lineTo(174, 105); cx.lineTo(138, 182); cx.lineTo(126, 182); cx.closePath(); cx.fill();
          cx.fillStyle = '#10B981';
          cx.beginPath(); cx.moveTo(148, 105); cx.lineTo(198, 105); cx.lineTo(164, 162); cx.lineTo(198, 162); cx.lineTo(198, 182); cx.lineTo(140, 182); cx.lineTo(174, 125); cx.lineTo(148, 125); cx.closePath(); cx.fill();

          cx.fillStyle = '#FFFFFF'; cx.font = '900 40px sans-serif';
          cx.fillText('VELTZ', 218, 145);
          cx.fillStyle = '#64748B'; cx.font = 'bold 20px sans-serif';
          cx.fillText('INSTITUTIONAL RISK & JOURNAL', 218, 175);

          cx.fillStyle = 'rgba(16,185,129,0.16)';
          cx.fillRect(710, 110, 275, 52);
          cx.fillStyle = '#10B981'; cx.font = 'bold 20px sans-serif';
          cx.fillText('● VERIFIED (' + pFilt.toUpperCase() + ')', 732, 143);

          cx.fillStyle = '#94A3B8'; cx.font = 'bold 22px sans-serif';
          cx.fillText('CUMULATIVE NET PERFORMANCE', 95, 275);
          cx.fillStyle = stCol; cx.font = '900 112px monospace';
          cx.fillText((sNet >= 0 ? '+$' : '-$') + Math.abs(sNet).toFixed(2), 95, 395);

          var boxes = new Array(
            { t: 'EDGE INDEX', v: edgeIdx + ' / 100', c: '#38BDF8' },
            { t: 'WIN RATE', v: winRate + '% (' + sWin + '/' + totT + ')', c: '#FFFFFF' },
            { t: 'PROFIT FACTOR', v: pfVal, c: '#10B981' }
          );
          for (var bi = 0; bi < 3; bi++) {
            var bx = 95 + (bi * 305);
            cx.fillStyle = 'rgba(255,255,255,0.05)';
            cx.fillRect(bx, 445, 280, 118);
            cx.strokeStyle = 'rgba(255,255,255,0.12)'; cx.lineWidth = 2;
            cx.strokeRect(bx, 445, 280, 118);
            cx.fillStyle = '#94A3B8'; cx.font = 'bold 19px sans-serif';
            cx.fillText(boxes[bi].t, bx + 22, 488);
            cx.fillStyle = boxes[bi].c; cx.font = '900 34px sans-serif';
            cx.fillText(boxes[bi].v, bx + 22, 538);
          }

                    // 1. EQUITY GROWTH CURVE DENGAN GRID & SKALA ANGKA PROP-FIRM
          cx.fillStyle = 'rgba(255,255,255,0.03)';
          cx.fillRect(95, 600, 890, 390);
          cx.fillStyle = '#94A3B8'; cx.font = 'bold 18px sans-serif';
          cx.fillText('EQUITY GROWTH CURVE', 120, 635);

          var pts = new Array(0), acc = 0;
          pts.push(0);
          for (var ci = list.length - 1; ci >= 0; ci--) { acc += parseFloat(list[ci].pnl || list[ci].profit || 0); pts.push(acc); }
          var minP = Math.min.apply(null, pts), maxP = Math.max.apply(null, pts);
          var spanP = Math.max(1, maxP - minP);
          var midP = (maxP + minP) / 2;

          var yLevels = new Array(
            { y: 680, v: maxP },
            { y: 812, v: midP },
            { y: 945, v: minP }
          );
          for (var gi = 0; gi < yLevels.length; gi++) {
            cx.strokeStyle = 'rgba(148,163,184,0.16)'; cx.lineWidth = 1.5;
            cx.beginPath(); cx.moveTo(215, yLevels[gi].y); cx.lineTo(950, yLevels[gi].y); cx.stroke();
            cx.fillStyle = '#64748B'; cx.font = 'bold 17px monospace';
            var yVal = yLevels[gi].v;
            cx.fillText((yVal >= 0 ? '+$' : '-$') + Math.round(Math.abs(yVal)), 118, yLevels[gi].y + 5);
          }

          var areaG = cx.createLinearGradient(0, 680, 0, 955);
          areaG.addColorStop(0, 'rgba(16,185,129,0.40)'); areaG.addColorStop(1, 'rgba(16,185,129,0.02)');
          cx.beginPath();
          for (var k = 0; k < pts.length; k++) {
            var px = 225 + (k / Math.max(1, pts.length - 1)) * 715;
            var py = 945 - ((pts[k] - minP) / spanP) * 265;
            if (k === 0) { cx.moveTo(px, 955); cx.lineTo(px, py); } else cx.lineTo(px, py);
          }
          cx.lineTo(940, 955); cx.closePath(); cx.fillStyle = areaG; cx.fill();

          cx.beginPath(); cx.strokeStyle = '#10B981'; cx.lineWidth = 7;
          for (var k2 = 0; k2 < pts.length; k2++) {
            var px2 = 225 + (k2 / Math.max(1, pts.length - 1)) * 715;
            var py2 = 945 - ((pts[k2] - minP) / spanP) * 265;
            if (k2 === 0) cx.moveTo(px2, py2); else cx.lineTo(px2, py2);
          }
          cx.stroke();

          for (var k3 = 0; k3 < pts.length; k3++) {
            var px3 = 225 + (k3 / Math.max(1, pts.length - 1)) * 715;
            var py3 = 945 - ((pts[k3] - minP) / spanP) * 265;
            cx.beginPath(); cx.arc(px3, py3, k3 === pts.length - 1 ? 10 : 6, 0, Math.PI * 2);
            cx.fillStyle = k3 === pts.length - 1 ? '#38BDF8' : '#10B981'; cx.fill();
            cx.lineWidth = 3; cx.strokeStyle = '#04070F'; cx.stroke();
          }

          // 2. EXECUTION P/L HISTOGRAM PROPORSIONAL + GARIS BASELINE
          cx.fillStyle = 'rgba(255,255,255,0.03)';
          cx.fillRect(95, 1020, 890, 255);
          cx.fillStyle = '#94A3B8'; cx.font = 'bold 18px sans-serif';
          cx.fillText('EXECUTION P/L HISTOGRAM', 120, 1055);

          var baseLineY = 1210;
          cx.strokeStyle = 'rgba(148,163,184,0.25)'; cx.lineWidth = 2;
          cx.beginPath(); cx.moveTo(120, baseLineY); cx.lineTo(955, baseLineY); cx.stroke();

          var recBars = list.slice(0, 10).reverse();
          var maxB = 1;
          for (var mb = 0; mb < recBars.length; mb++) {
            var av = Math.abs(parseFloat(recBars[mb].pnl || recBars[mb].profit || 0));
            if (av > maxB) maxB = av;
          }
          var slotW = 810 / Math.max(1, recBars.length);
          for (var bi2 = 0; bi2 < recBars.length; bi2++) {
            var bv = parseFloat(recBars[bi2].pnl || recBars[bi2].profit || 0);
            var bh = Math.max(12, (Math.abs(bv) / maxB) * 115);
            var bx2 = 135 + (bi2 * slotW) + (slotW * 0.22);
            var bw2 = slotW * 0.56;
            if (bv >= 0) {
              var byTop = baseLineY - bh;
              cx.fillStyle = '#10B981';
              cx.fillRect(bx2, byTop, bw2, bh);
              cx.font = 'bold 16px monospace';
              cx.fillText('+$' + Math.round(bv), bx2, byTop - 8);
            } else {
              var negH = Math.max(14, Math.min(42, bh));
              cx.fillStyle = '#EF4444';
              cx.fillRect(bx2, baseLineY + 2, bw2, negH);
              cx.font = 'bold 16px monospace';
              cx.fillText('-$' + Math.round(Math.abs(bv)), bx2, baseLineY + negH + 20);
            }
          }


          cx.fillStyle = '#64748B'; cx.font = 'bold 21px sans-serif';
          cx.fillText('VELTZ • DISCIPLINED EXECUTION & RISK SYSTEM', 95, 1335);
          cx.fillStyle = '#38BDF8'; cx.font = 'bold 21px sans-serif';
          cx.fillText('veltz.app', 885, 1335);

          cv.toBlob(function(blob) {
            if (!blob) return;
            var file = new File([blob], 'veltz-institutional-card.png', { type: 'image/png' });
            if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
              navigator.share({ files: [file], title: 'VeltZ Verified Performance', text: 'VeltZ Performance: ' + (sNet >= 0 ? '+$' : '-$') + Math.abs(sNet).toFixed(2) }).catch(function() {});
            } else {
              var a = document.createElement('a');
              a.href = URL.createObjectURL(blob); a.download = 'veltz-institutional-card.png'; a.click();
              vzToast('Institutional Card saved! Ready for IG / WA', false);
            }
          });
        };

        iTop.appendChild(btnShare);
        instCard.appendChild(iTop);
        var expLbl = { id: '📤 Ekspor', en: '📤 Export', ja: '📤 エクスポート', zh: '📤 导出', ru: '📤 Экспорт', es: '📤 Exportar' };
        btnShare.textContent = expLbl[langCode] || expLbl.en;
        btnShare.onclick = function() {
          var cv = document.createElement('canvas');
          cv.width = 1080; cv.height = 1920;
          var cx = cv.getContext('2d');
          function rRect(x, y, w, h, r) {
            cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r);
            cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r);
            cx.arcTo(x, y, x + w, y, r); cx.closePath();
          }

          var bgG = cx.createLinearGradient(0, 0, 1080, 1920);
          bgG.addColorStop(0, '#050811'); bgG.addColorStop(0.5, '#0B1324'); bgG.addColorStop(1, '#060B17');
          cx.fillStyle = bgG; cx.fillRect(0, 0, 1080, 1920);

          var glow = cx.createRadialGradient(540, 560, 40, 540, 560, 560);
          glow.addColorStop(0, sNet >= 0 ? 'rgba(16,185,129,0.22)' : 'rgba(239,68,68,0.22)');
          glow.addColorStop(1, 'rgba(5,8,17,0)');
          cx.fillStyle = glow; cx.fillRect(0, 0, 1080, 1920);

          rRect(48, 170, 984, 1540, 40);
          cx.fillStyle = 'rgba(255,255,255,0.02)'; cx.fill();
          cx.strokeStyle = 'rgba(255,255,255,0.10)'; cx.lineWidth = 2; cx.stroke();

          cx.fillStyle = '#38BDF8';
          cx.beginPath(); cx.moveTo(98, 240); cx.lineTo(122, 240); cx.lineTo(138, 284); cx.lineTo(158, 240); cx.lineTo(178, 240); cx.lineTo(142, 318); cx.lineTo(130, 318); cx.closePath(); cx.fill();
          cx.fillStyle = '#10B981';
          cx.beginPath(); cx.moveTo(152, 240); cx.lineTo(202, 240); cx.lineTo(168, 298); cx.lineTo(202, 298); cx.lineTo(202, 318); cx.lineTo(144, 318); cx.lineTo(178, 260); cx.lineTo(152, 260); cx.closePath(); cx.fill();

          cx.fillStyle = '#FFFFFF'; cx.font = '900 42px sans-serif';
          cx.fillText('VELTZ', 224, 282);
          cx.fillStyle = '#64748B'; cx.font = 'bold 20px sans-serif';
          cx.fillText('TRADE JOURNAL & RISK', 224, 312);

          rRect(725, 246, 255, 52, 26);
          cx.fillStyle = 'rgba(16,185,129,0.15)'; cx.fill();
          cx.fillStyle = '#10B981'; cx.font = 'bold 20px sans-serif';
          cx.fillText('● VERIFIED (' + pFilt.toUpperCase() + ')', 752, 279);

          cx.fillStyle = '#94A3B8'; cx.font = 'bold 23px sans-serif';
          cx.fillText('NET PORTFOLIO PERFORMANCE', 98, 445);
          cx.fillStyle = stCol; cx.font = '900 124px sans-serif';
          cx.fillText((sNet >= 0 ? '+$' : '-$') + Math.abs(sNet).toFixed(2), 94, 575);

          var boxes = new Array(
            { t: 'EDGE INDEX', v: edgeIdx + ' / 100', c: '#38BDF8' },
            { t: 'WIN RATE', v: winRate + '% (' + sWin + '/' + totT + ')', c: '#FFFFFF' },
            { t: 'PROFIT FACTOR', v: pfVal, c: '#10B981' }
          );
          for (var bi = 0; bi < 3; bi++) {
            var bx = 98 + (bi * 303);
            rRect(bx, 645, 282, 132, 22);
            cx.fillStyle = 'rgba(255,255,255,0.045)'; cx.fill();
            cx.strokeStyle = 'rgba(255,255,255,0.10)'; cx.lineWidth = 1.5; cx.stroke();
            cx.fillStyle = '#94A3B8'; cx.font = 'bold 19px sans-serif';
            cx.fillText(boxes[bi].t, bx + 24, 692);
            cx.fillStyle = boxes[bi].c; cx.font = '900 35px sans-serif';
            cx.fillText(boxes[bi].v, bx + 24, 748);
          }

          rRect(98, 825, 884, 740, 28);
          cx.fillStyle = 'rgba(255,255,255,0.025)'; cx.fill();
          cx.strokeStyle = 'rgba(255,255,255,0.08)'; cx.lineWidth = 1.5; cx.stroke();

          var pts = new Array(0), acc = 0;
          pts.push(0);
          for (var ci = list.length - 1; ci >= 0; ci--) { acc += parseFloat(list[ci].pnl || list[ci].profit || 0); pts.push(acc); }
          var minP = Math.min.apply(null, pts), maxP = Math.max.apply(null, pts);
          var spanP = Math.max(1, maxP - minP);
          var midP = (maxP + minP) / 2;

          var yLevels = new Array(
            { y: 925, v: maxP },
            { y: 1185, v: midP },
            { y: 1445, v: minP }
          );
          for (var gi = 0; gi < yLevels.length; gi++) {
            cx.strokeStyle = 'rgba(148,163,184,0.14)'; cx.lineWidth = 1.5;
            cx.beginPath(); cx.moveTo(230, yLevels[gi].y); cx.lineTo(940, yLevels[gi].y); cx.stroke();
            cx.fillStyle = '#64748B'; cx.font = 'bold 19px monospace';
            var yVal = yLevels[gi].v;
            cx.fillText((yVal >= 0 ? '+$' : '-$') + Math.round(Math.abs(yVal)), 122, yLevels[gi].y + 6);
          }

          var coords = new Array(0);
          for (var k = 0; k < pts.length; k++) {
            coords.push({
              x: 240 + (k / Math.max(1, pts.length - 1)) * 685,
              y: 1445 - ((pts[k] - minP) / spanP) * 520
            });
          }

          var areaG = cx.createLinearGradient(0, 910, 0, 1520);
          areaG.addColorStop(0, 'rgba(16,185,129,0.36)'); areaG.addColorStop(1, 'rgba(16,185,129,0)');
          cx.beginPath();
          cx.moveTo(coords[0].x, 1515);
          cx.lineTo(coords[0].x, coords[0].y);
          for (var i = 0; i < coords.length - 1; i++) {
            var xc = (coords[i].x + coords[i + 1].x) / 2;
            var yc = (coords[i].y + coords[i + 1].y) / 2;
            cx.quadraticCurveTo(coords[i].x, coords[i].y, xc, yc);
          }
          var lastPt = coords[coords.length - 1];
          cx.lineTo(lastPt.x, lastPt.y);
          cx.lineTo(lastPt.x, 1515);
          cx.closePath(); cx.fillStyle = areaG; cx.fill();

          cx.beginPath(); cx.strokeStyle = '#10B981'; cx.lineWidth = 9; cx.lineCap = 'round';
          cx.moveTo(coords[0].x, coords[0].y);
          for (var j = 0; j < coords.length - 1; j++) {
            var xc2 = (coords[j].x + coords[j + 1].x) / 2;
            var yc2 = (coords[j].y + coords[j + 1].y) / 2;
            cx.quadraticCurveTo(coords[j].x, coords[j].y, xc2, yc2);
          }
          cx.lineTo(lastPt.x, lastPt.y);
          cx.stroke();

          cx.beginPath(); cx.arc(lastPt.x, lastPt.y, 20, 0, Math.PI * 2);
          cx.fillStyle = 'rgba(16,185,129,0.28)'; cx.fill();
          cx.beginPath(); cx.arc(lastPt.x, lastPt.y, 10, 0, Math.PI * 2);
          cx.fillStyle = '#38BDF8'; cx.fill();
          cx.lineWidth = 3.5; cx.strokeStyle = '#FFFFFF'; cx.stroke();

          cx.fillStyle = '#64748B'; cx.font = 'bold 21px sans-serif';
          cx.fillText('VELTZ • DISCIPLINED EXECUTION & RISK', 98, 1645);
          cx.fillStyle = '#38BDF8'; cx.font = 'bold 21px sans-serif';
          cx.fillText('veltz.app', 892, 1645);

                    var uiExp = {
            id: { t: '✨ PRATINJAU STORY (9:16)', s: '💾 Simpan PNG', c: 'Tutup', ok: 'Kartu Story 9:16 berhasil disimpan!' },
            en: { t: '✨ STORY PREVIEW (9:16)', s: '💾 Save PNG', c: 'Close', ok: '9:16 Story Card exported!' },
            ja: { t: '✨ ストーリープレビュー (9:16)', s: '💾 PNG保存', c: '閉じる', ok: '9:16ストーリー画像を保存しました！' },
            zh: { t: '✨ 快拍报告预览 (9:16)', s: '💾 保存图片', c: '关闭', ok: '9:16 快拍报告已导出！' },
            ru: { t: '✨ ПРЕВЬЮ ИСТОРИИ (9:16)', s: '💾 Сохранить PNG', c: 'Закрыть', ok: 'Карточка 9:16 сохранена!' },
            es: { t: '✨ VISTA PREVIA (9:16)', s: '💾 Guardar PNG', c: 'Cerrar', ok: '¡Tarjeta 9:16 exportada!' }
          };
          var txE = uiExp[langCode] || uiExp.en;
          var dataUrl = cv.toDataURL('image/png');

          var ov = el('div', 'position:fixed;inset:0;z-index:99999;background:rgba(4,7,15,0.82);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:16px');
          var box = el('div', 'width:100%;max-width:320px;border-radius:20px;padding:14px;background:' + bgCard + ';border:1px solid rgba(56,189,248,0.35);box-shadow:0 20px 50px rgba(0,0,0,0.6);display:flex;flex-direction:column;gap:10px;align-items:center');
          box.appendChild(el('div', 'font-size:11px;font-weight:900;letter-spacing:0.5px;color:#38BDF8', txE.t));

          var imgEl = document.createElement('img');
          imgEl.src = dataUrl;
          imgEl.style.cssText = 'width:100%;max-height:58vh;object-fit:contain;border-radius:14px;border:1px solid ' + borderCol;
          box.appendChild(imgEl);

          var btnRow = el('div', 'width:100%;display:grid;grid-template-columns:1fr 1fr;gap:8px');
          var bClose = el('button', 'border:none;border-radius:10px;padding:9px;font-size:11px;font-weight:800;cursor:pointer;background:' + (isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)') + ';color:' + fgMain, txE.c);
          bClose.onclick = function() { if (ov.parentNode) ov.parentNode.removeChild(ov); };

          var bSave = el('button', 'border:none;border-radius:10px;padding:9px;font-size:11px;font-weight:900;cursor:pointer;background:linear-gradient(135deg,#2563EB,#10B981);color:#FFFFFF', txE.s);
          bSave.onclick = function() {
            var a = document.createElement('a');
            a.href = dataUrl; a.download = 'veltz-story-9x16.png'; a.click();
            vzToast(txE.ok, false);
            if (ov.parentNode) ov.parentNode.removeChild(ov);
          };

          btnRow.appendChild(bClose);
          btnRow.appendChild(bSave);
          box.appendChild(btnRow);
          ov.appendChild(box);
          ov.onclick = function(e) { if (e.target === ov && ov.parentNode) ov.parentNode.removeChild(ov); };
          document.body.appendChild(ov);
        };

        var iMid = el('div', 'display:flex;justify-content:space-between;align-items:center');
        iMid.appendChild(el('span', 'font-size:22px;font-weight:900;color:#2563EB', edgeIdx + ' / 100'));
        var dotsBox = el('div', 'display:flex;align-items:center;gap:5px');
        var last5 = list.slice(-5);
        for (var di = 0; di < last5.length; di++) {
          var dp = parseFloat(last5[di].pnl || last5[di].profit || 0);
          dotsBox.appendChild(el('span', 'width:9px;height:9px;border-radius:50%;display:inline-block;background:' + (dp > 0 ? '#10B981' : (dp < 0 ? '#EF4444' : '#94A3B8'))));
        }
        dotsBox.appendChild(el('span', 'margin-left:6px;padding:2px 7px;border-radius:6px;font-size:9px;font-weight:900;background:rgba(16,185,129,0.14);color:' + stCol, stLbl));
        iMid.appendChild(dotsBox);
        instCard.appendChild(iMid);

        var iBot = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding-top:6px;border-top:1px solid ' + borderCol + ';font-size:10px');
                var c1 = el('div', ''); c1.appendChild(el('div', 'opacity:0.65;font-size:9px', 'WIN RATE')); c1.appendChild(el('div', 'font-weight:900', winRate + '% (' + sWin + '/' + totT + ')'));
        var c2 = el('div', ''); c2.appendChild(el('div', 'opacity:0.65;font-size:9px', 'PROFIT FACTOR')); c2.appendChild(el('div', 'font-weight:900', pfVal));
        var c3 = el('div', 'text-align:right'); c3.appendChild(el('div', 'opacity:0.65;font-size:9px', 'NET P/L')); c3.appendChild(el('div', 'font-weight:900;color:' + stCol, (sNet >= 0 ? '+$' : '-$') + Math.abs(sNet).toFixed(2)));
        iBot.appendChild(c1); iBot.appendChild(c2); iBot.appendChild(c3);
        instCard.appendChild(iBot);

        wrap.appendChild(instCard);
      }

              var wins = 0, losses = 0, grossW = 0, grossL = 0, net = 0, peak = 0, maxDD = 0, tilt = 0, swapTotal = 0, tradeOnlyCount = 0;
        var pts = new Array(); pts.push(0);
        var dayMap = {};

        for (var idx = list.length - 1; idx >= 0; idx--) {
          var item = list.slice(idx, idx + 1).pop();
          var v = parseFloat(item.pnl) || 0;
          var isSwapItem = String(item.pair || '').indexOf('SWAP') !== -1 || String(item.note || '').indexOf('Broker Fee') !== -1;
          net += v;
          if (isSwapItem) {
            swapTotal += v;
          } else {
            tradeOnlyCount++;
            pts.push(net);
            if (net > peak) peak = net;
            if ((peak - net) > maxDD) maxDD = peak - net;
            if (item.type === 'WIN') { wins++; grossW += Math.abs(v); }
            else if (item.type === 'LOSS') { losses++; grossL += Math.abs(v); }
            if (item.tilt) tilt++;
          }
          dayMap[item.date] = (dayMap[item.date] || 0) + v;
        }

        var wr = (wins + losses) > 0 ? Math.round((wins / (wins + losses)) * 100) : 0;
        var pf = grossL > 0 ? (grossW / grossL) : (grossW > 0 ? 9.99 : 0);

        var score = tradeOnlyCount > 0 ? Math.max(10, Math.min(99, Math.round((wr * 0.65) + (Math.min(parseFloat(pf), 3) * 12) - (tilt * 5)))) : 0;

        if (jSub === 'ringkasan') {
          var sMap = {};
        for (var ei = 0; ei < list.length; ei++) {
          var eIt = list[ei];
          if (!eIt || String(eIt.pair || '').indexOf('SWAP') !== -1) continue;
          var sn = eIt.session || 'Lainnya';
          if (!sMap[sn]) sMap[sn] = { pnl: 0, w: 0, tot: 0 };
          var ep = parseFloat(eIt.pnl) || 0;
          sMap[sn].pnl += ep; sMap[sn].tot++;
          if (ep > 0) sMap[sn].w++;
        }
        var bestS = null, leakS = null;
        for (var sk in sMap) {
          if (!sMap.hasOwnProperty(sk)) continue;
          if (!bestS || sMap[sk].pnl > sMap[bestS].pnl) bestS = sk;
          if (!leakS || sMap[sk].pnl < sMap[leakS].pnl) leakS = sk;
        }
        if (bestS) {
          var edCard = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:8px');
          var bObj = sMap[bestS], bWr = Math.round((bObj.w / bObj.tot) * 100);
          var cBest = el('div', 'padding:10px 12px;border-radius:14px;background:' + bgCard + ';border:1px solid rgba(16,185,129,0.35)');
          cBest.appendChild(el('div', 'font-size:9px;font-weight:900;color:#10B981', '🔥 SESI PALING CUAN'));
          cBest.appendChild(el('div', 'font-size:13px;font-weight:900;margin-top:2px', bestS + ' (' + bWr + '% WR)'));
          cBest.appendChild(el('div', 'font-size:10px;font-weight:800;color:#10B981', '+$' + bObj.pnl.toFixed(2) + ' (' + bObj.tot + ' trx)'));
          edCard.appendChild(cBest);
          var lObj = sMap[leakS], lWr = Math.round((lObj.w / lObj.tot) * 100);
          var isNeg = lObj.pnl < 0;
          var cLeak = el('div', 'padding:10px 12px;border-radius:14px;background:' + bgCard + ';border:1px solid ' + (isNeg ? 'rgba(239,68,68,0.35)' : borderCol));
          cLeak.appendChild(el('div', 'font-size:9px;font-weight:900;color:' + (isNeg ? '#EF4444' : '#F59E0B'), isNeg ? '⚠️ TITIK BOCOR' : '📊 SESI TERENDAH'));
          cLeak.appendChild(el('div', 'font-size:13px;font-weight:900;margin-top:2px', leakS + ' (' + lWr + '% WR)'));
          cLeak.appendChild(el('div', 'font-size:10px;font-weight:800;color:' + (isNeg ? '#EF4444' : 'inherit'), (lObj.pnl >= 0 ? '+$' : '-$') + Math.abs(lObj.pnl).toFixed(2) + ' (' + lObj.tot + ' trx)'));
          edCard.appendChild(cLeak);
          wrap.appendChild(edCard);
        }
          var initBal = parseFloat(getStr(KEYS.BAL, '500')) || 500;
          var curEqBal = initBal + net;
          var balCard = el('div', 'padding:12px 14px;border-radius:16px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;justify-content:space-between;align-items:center');
          var bLeft = el('div', 'cursor:pointer');
          bLeft.appendChild(el('div', 'font-size:9px;font-weight:900;opacity:0.6;letter-spacing:0.5px', 'SALDO AWAL (KETUK UBAH) ✎'));
          bLeft.appendChild(el('div', 'font-size:15px;font-weight:900;margin-top:2px', '$' + initBal.toFixed(2)));
          bLeft.onclick = function() {
            var ovB = el('div', 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.68);display:flex;align-items:center;justify-content:center;padding:16px');
            var bxB = el('div', 'width:100%;max-width:300px;background:' + bgCard + ';border:1px solid ' + borderCol + ';border-radius:16px;padding:16px;display:flex;flex-direction:column;gap:10px');
            bxB.appendChild(el('div', 'font-size:13px;font-weight:900', 'Atur Saldo Awal / Deposit ($)'));
            var inB = el('input', 'width:100%;padding:10px;border-radius:10px;border:1px solid ' + borderCol + ';background:rgba(125,125,125,0.08);color:inherit;font-size:14px;font-weight:900;box-sizing:border-box');
            inB.type = 'number'; inB.step = '0.01'; inB.value = initBal.toFixed(2);
            bxB.appendChild(inB);
            var rB = el('div', 'display:flex;justify-content:flex-end;gap:8px');
            var cB = el('button', 'border:none;border-radius:9px;padding:8px 12px;font-size:11px;font-weight:900;background:rgba(125,125,125,0.14);color:inherit', 'BATAL');
            var sB = el('button', 'border:none;border-radius:9px;padding:8px 14px;font-size:11px;font-weight:900;background:#10B981;color:#fff', 'SIMPAN');
            cB.onclick = function() { document.body.removeChild(ovB); };
            sB.onclick = function() {
              var nv = parseFloat(inB.value);
              if (!isNaN(nv) && nv >= 0) { setVal(KEYS.BAL, nv.toFixed(2)); document.body.removeChild(ovB); renderApp(); }
            };
            rB.appendChild(cB); rB.appendChild(sB); bxB.appendChild(rB); ovB.appendChild(bxB); document.body.appendChild(ovB);
            inB.focus();
          };
          var bRight = el('div', 'text-align:right');
          bRight.appendChild(el('div', 'font-size:9px;font-weight:900;opacity:0.6;letter-spacing:0.5px', 'SALDO AKHIR (NET)'));
          bRight.appendChild(el('div', 'font-size:16px;font-weight:900;margin-top:2px;color:' + (curEqBal >= initBal ? '#10B981' : '#EF4444'), '$' + curEqBal.toFixed(2)));
          if (swapTotal !== 0) {
            bRight.appendChild(el('div', 'font-size:9.5px;font-weight:800;color:#F59E0B;margin-top:2px', 'Biaya Swap/Komisi: ' + (swapTotal >= 0 ? '+$' : '-$') + Math.abs(swapTotal).toFixed(2)));
          }
          balCard.appendChild(bLeft); balCard.appendChild(bRight);
          wrap.appendChild(balCard);

          var scCard = el('div', 'padding:14px;border-radius:18px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;justify-content:space-between;align-items:center');
          var scL = el('div');
          scL.appendChild(el('div', 'font-size:10px;font-weight:900;opacity:0.65;letter-spacing:0.4px', L.discSc || 'SKOR KONSISTENSI DISIPLIN'));
          scL.appendChild(el('div', 'font-size:24px;font-weight:900;margin-top:2px;color:' + (score >= 70 ? '#10B981' : (score >= 45 ? '#F59E0B' : '#EF4444')), score + ' / 100'));
          var scR = el('div', 'text-align:right');
          scR.appendChild(el('div', 'font-size:9.5px;font-weight:900;opacity:0.65', L.recSh || 'PERISAI PEMULIHAN'));
          scR.appendChild(el('div', 'font-size:13px;font-weight:900;margin-top:2px;color:' + (maxDD > 0 ? '#EF4444' : '#10B981'), 'DD: -$' + maxDD.toFixed(2)));
          scCard.appendChild(scL); scCard.appendChild(scR);
          wrap.appendChild(scCard);

        var mGrid = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:8px');
        var mets = new Array(
          { l: 'NET P/L', v: (net >= 0 ? '+' : '') + net.toFixed(2), c: net >= 0 ? '#10B981' : '#EF4444' },
          { l: 'WIN RATE', v: wr + '% (' + wins + 'W/' + losses + 'L)', c: fgMain },
          { l: 'PROFIT FACTOR', v: grossL > 0 ? pf.toFixed(2) : (grossW > 0 ? '∞' : '0.00'), c: '#60A5FA' }
        );
        for (var m = 0; m < mets.length; m++) {
          var mt = mets.slice(m, m + 1).pop();
          var mc = el('div', 'padding:10px;border-radius:12px;background:' + bgCard + ';border:1px solid ' + borderCol);
          mc.appendChild(el('div', 'font-size:9px;font-weight:800;opacity:0.65', mt.l));
          mc.appendChild(el('div', 'font-size:14px;font-weight:900;color:' + mt.c, mt.v));
          mGrid.appendChild(mc);
        }
        
        // 1. EQUITY CURVE PRO (Area Gradient + Grid + Label Nilai)
        var eqCard = el('div', 'padding:14px;border-radius:14px;background:' + bgCard + ';border:1px solid ' + borderCol);
        var eqHdr = el('div', 'display:flex;justify-content:space-between;align-items:center;margin-bottom:8px');
        eqHdr.appendChild(el('span', 'font-size:10px;font-weight:800;opacity:0.75', '📈 EQUITY CURVE (GROWTH)'));
        eqHdr.appendChild(el('span', 'font-size:11px;font-weight:900;color:' + (net >= 0 ? '#10B981' : '#EF4444'), (net >= 0 ? '+$' : '-$') + Math.abs(net).toFixed(2)));
        eqCard.appendChild(eqHdr);

        if (pts.length < 2) {
          eqCard.appendChild(el('div', 'text-align:center;padding:18px;font-size:11px;opacity:0.6', 'Kurva pertumbuhan akan muncul setelah input transaksi'));
        } else {
          var min = Math.min.apply(null, pts), max = Math.max.apply(null, pts), spn = (max - min) || 1;
          var crd = new Array();
          var dotsHtml = '';
          var colLine = net >= 0 ? '#10B981' : '#EF4444';
          for (var pt = 0; pt < pts.length; pt++) {
            var pv = pts.slice(pt, pt + 1).pop();
            var cx = ((pt / (pts.length - 1)) * 260 + 28).toFixed(1);
            var cy = (78 - (((pv - min) / spn) * 58)).toFixed(1);
            crd.push(cx + ',' + cy);
            dotsHtml += '<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="' + colLine + '" />';
          }
          var areaPts = '28,85 ' + crd.join(' ') + ' 288,85';
          var sBox = el('div');
          sBox.innerHTML =
            '<svg viewBox="0 0 300 96" style="width:100%;height:96px;display:block">' +
              '<defs><linearGradient id="eqGrad" x1="0" y1="0" x2="0" y2="1">' +
                '<stop offset="0%" stop-color="' + colLine + '" stop-opacity="0.32" />' +
                '<stop offset="100%" stop-color="' + colLine + '" stop-opacity="0.0" />' +
              '</linearGradient></defs>' +
              '<line x1="28" y1="20" x2="288" y2="20" stroke="rgba(148,163,184,0.15)" stroke-dasharray="3,3" />' +
              '<line x1="28" y1="52" x2="288" y2="52" stroke="rgba(148,163,184,0.15)" stroke-dasharray="3,3" />' +
              '<line x1="28" y1="84" x2="288" y2="84" stroke="rgba(148,163,184,0.15)" />' +
              '<text x="2" y="23" fill="#94A3B8" font-size="8" font-weight="bold">$' + max.toFixed(0) + '</text>' +
              '<text x="2" y="86" fill="#94A3B8" font-size="8" font-weight="bold">$' + min.toFixed(0) + '</text>' +
              '<polygon fill="url(#eqGrad)" points="' + areaPts + '" />' +
              '<polyline fill="none" stroke="' + colLine + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="' + crd.join(' ') + '" />' +
              dotsHtml +
            '</svg>';
          eqCard.appendChild(sBox);
                  sBox.style.position = 'relative';
        var tipGlass = el('div', 'display:none;position:absolute;top:2px;left:50%;transform:translateX(-50%);padding:5px 10px;border-radius:10px;font-size:10px;font-weight:800;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);background:' + (isDark ? 'rgba(15,23,42,0.78)' : 'rgba(255,255,255,0.82)') + ';border:1px solid rgba(56,189,248,0.45);box-shadow:0 8px 20px rgba(0,0,0,0.18);pointer-events:none;white-space:nowrap;z-index:10');
        sBox.appendChild(tipGlass);
        var svgEl = sBox.querySelector('svg');
        if (svgEl) {
          var revList = list.slice().reverse();
          var handleCurveTouch = function(ev) {
            var rect = svgEl.getBoundingClientRect();
            var clientX = ev.touches && ev.touches[0] ? ev.touches[0].clientX : ev.clientX;
            var relX = ((clientX - rect.left) / rect.width) * 300;
            var idxPt = Math.round(((relX - 28) / 264) * (pts.length - 1));
            idxPt = Math.max(0, Math.min(pts.length - 1, idxPt));
            var eqVal = pts[idxPt] || 0;
            var trInfo = idxPt === 0 ? null : revList[idxPt - 1];
            var startLbl = { id: 'Saldo Awal', en: 'Start Balance', ja: '開始残高', zh: '初始净值', ru: 'Начало', es: 'Inicio' };
            if (!trInfo) {
              tipGlass.textContent = '● ' + (startLbl[langCode] || startLbl.en) + ': $0.00';
            } else {
              var pOne = parseFloat(trInfo.pnl || 0);
              tipGlass.textContent = '#' + idxPt + ' ' + (trInfo.pair || '') + ' (' + (pOne >= 0 ? '+$' : '-$') + Math.abs(pOne).toFixed(2) + ') → ' + (eqVal >= 0 ? '+$' : '-$') + Math.abs(eqVal).toFixed(2);
            }
            tipGlass.style.display = 'block';
          };
          svgEl.addEventListener('pointerdown', handleCurveTouch);
          svgEl.addEventListener('pointermove', handleCurveTouch);
          svgEl.addEventListener('touchstart', handleCurveTouch, { passive: true });
          svgEl.addEventListener('touchmove', handleCurveTouch, { passive: true });
        }

        }
        wrap.appendChild(eqCard);

                if (list.length > 0) {
          var smartCard = el('div', 'padding:14px;border-radius:16px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;flex-direction:column;gap:8px');
          var sHdr = el('div', 'display:flex;justify-content:space-between;align-items:center');
               var grpMode = getStr('vz_bar_grp', 'trade');

          var gTitleMap = {
            trade: { id: '📊 P/L PER TRANSAKSI', en: '📊 P/L PER TRADE', ja: '📊 トレード別損益', zh: '📊 单笔盈亏分布', ru: '📊 P/L ПО СДЕЛКАМ', es: '📊 P/L POR TRADE' },
            day:   { id: '📊 P/L HARIAN (7 HARI)', en: '📊 DAILY P/L (7 DAYS)', ja: '📊 日別損益 (7日間)', zh: '📊 每日盈亏 (7天)', ru: '📊 P/L ПО ДНЯМ', es: '📊 P/L DIARIO' },
            week:  { id: '📊 P/L MINGGUAN (W1–W4)', en: '📊 WEEKLY P/L (W1–W4)', ja: '📊 週別損益 (W1–W4)', zh: '📊 每周盈亏 (W1–W4)', ru: '📊 P/L ПО НЕДЕЛЯМ', es: '📊 P/L SEMANAL' },
            month: { id: '📊 P/L BULANAN', en: '📊 MONTHLY P/L', ja: '📊 月別損益', zh: '📊 每月盈亏', ru: '📊 P/L ПО МЕСЯЦАМ', es: '📊 P/L MENSUAL' }
          };
          sHdr.appendChild(el('span', 'font-size:10px;font-weight:800;opacity:0.75', (gTitleMap[grpMode][langCode] || gTitleMap[grpMode].en)));
          var barTip = el('span', 'font-size:10px;font-weight:900;color:#38BDF8', '');
          sHdr.appendChild(barTip);
          smartCard.appendChild(sHdr);
        var gTabs = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:3px;border-radius:9px;background:' + (isDark ? 'rgba(255,255,255,0.04)' : 'rgba(15,23,42,0.04)'));
        var gOpts = new Array(
          { k: 'trade', l: { id: 'Trade', en: 'Trade', ja: '取引別', zh: '单笔', ru: 'Сделки', es: 'Trade' } },
          { k: 'day',   l: { id: 'Harian', en: 'Daily', ja: '日別', zh: '按日', ru: 'День', es: 'Diario' } },
          { k: 'week',  l: { id: 'Mingguan', en: 'Weekly', ja: '週別', zh: '按周', ru: 'Неделя', es: 'Semanal' } },
          { k: 'month', l: { id: 'Bulanan', en: 'Monthly', ja: '月別', zh: '按月', ru: 'Месяц', es: 'Mensual' } }
        );
        for (var gi2 = 0; gi2 < gOpts.length; gi2++) {
          (function(go) {
            var isG = grpMode === go.k;
            var gb = el('button', 'border:none;border-radius:7px;padding:4px 2px;font-size:9px;font-weight:900;cursor:pointer;background:' + (isG ? '#2563EB' : 'transparent') + ';color:' + (isG ? '#FFFFFF' : fgMain), go.l[langCode] || go.l.en);
            gb.onclick = function() { setVal('vz_bar_grp', go.k); renderApp(); };
            gTabs.appendChild(gb);
          })(gOpts[gi2]);
        }
        smartCard.appendChild(gTabs);

          var buckets = new Array(0), bMap = {};
          var revT = list.slice().reverse();
          var dayNames = { id: ['Min','Sen','Sel','Rab','Kam','Jum','Sab'], en: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'], ja: ['日','月','火','水','木','金','土'], zh: ['日','一','二','三','四','五','六'], ru: ['Вс','Пн','Вт','Ср','Чт','Пт','Сб'], es: ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'] };
          var monNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

          for (var bi = 0; bi < revT.length; bi++) {
            var item = revT[bi];
            var pnlV = parseFloat(item.pnl || item.profit || 0);
            var dRaw = String(item.date || item.time || '');
            var dObj = new Date(dRaw.slice(0, 10) + 'T12:00:00');
            var key = '', lbl = '';
            if (grpMode === 'trade') {
              key = 't_' + bi; lbl = '#' + (bi + 1);
            } else if (grpMode === 'day') {
              key = dRaw.slice(0, 10) || ('d_' + bi);
              lbl = !isNaN(dObj.getTime()) ? ((dayNames[langCode] || dayNames.en)[dObj.getDay()]) : dRaw.slice(8, 10);
            } else if (grpMode === 'week') {
              var dayNum = !isNaN(dObj.getTime()) ? dObj.getDate() : 1;
              var wk = Math.min(4, Math.ceil(dayNum / 7));
              key = dRaw.slice(0, 7) + '_W' + wk; lbl = 'W' + wk;
            } else {
              key = dRaw.slice(0, 7) || ('m_' + bi);
              var mIdx2 = !isNaN(dObj.getTime()) ? dObj.getMonth() : 0;
              lbl = monNames[mIdx2] || dRaw.slice(5, 7);
            }
            if (!bMap[key]) { bMap[key] = { key: key, lbl: lbl, val: 0, cnt: 0 }; buckets.push(bMap[key]); }
            bMap[key].val += pnlV;
            bMap[key].cnt += 1;
          }
          if (buckets.length > 8) buckets = buckets.slice(-8);

          var maxB = 1, sumAbs = 0;
          for (var k = 0; k < buckets.length; k++) {
            var av = Math.abs(buckets[k].val);
            if (av > maxB) maxB = av;
            sumAbs += av;
          }
          var avgB = buckets.length > 0 ? (sumAbs / buckets.length) : 0;
          var avgPct = Math.min(92, Math.round((avgB / maxB) * 52));

          var chartArea = el('div', 'position:relative;display:grid;grid-template-columns:repeat(' + buckets.length + ',1fr);gap:6px;align-items:end;height:96px;padding-top:16px');
          var avgLine = el('div', 'position:absolute;left:0;right:0;bottom:' + (avgPct + 18) + 'px;border-top:1px dashed rgba(56,189,248,0.45);pointer-events:none');
          chartArea.appendChild(avgLine);

          for (var bIdx = 0; bIdx < buckets.length; bIdx++) {
            (function(bk) {
              var isPos = bk.val >= 0;
              var hPx = Math.max(10, Math.round((Math.abs(bk.val) / maxB) * 54));
              var colWrap = el('div', 'display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer');
              colWrap.appendChild(el('span', 'font-size:8.5px;font-weight:900;font-family:monospace;color:' + (isPos ? '#10B981' : '#EF4444'), (isPos ? '+' : '-') + Math.round(Math.abs(bk.val))));
              colWrap.appendChild(el('div', 'width:70%;max-width:26px;height:' + hPx + 'px;border-radius:5px;background:' + (isPos ? '#10B981' : '#EF4444') + ';transition:transform 0.15s'));
              colWrap.appendChild(el('span', 'font-size:8.5px;font-weight:800;opacity:0.65', bk.lbl));
              colWrap.onclick = function() {
                barTip.textContent = bk.lbl + ': ' + (isPos ? '+$' : '-$') + Math.abs(bk.val).toFixed(2) + ' (' + bk.cnt + 'x)';
              };
              chartArea.appendChild(colWrap);
            })(buckets[bIdx]);
          }
          smartCard.appendChild(chartArea);
          wrap.appendChild(smartCard);
        }
        if (false) {

        // 2. GRAFIK BATANG P/L PER TRADE (Gaya TradeZella)
        
          var barCard = el('div', 'padding:14px;border-radius:14px;background:' + bgCard + ';border:1px solid ' + borderCol);
          barCard.appendChild(el('div', 'font-size:10px;font-weight:800;opacity:0.75;margin-bottom:10px', '📊 P/L PER TRADE'));
          var recent = list.slice(0, 10).reverse();
          var maxAbs = 1;
          for (var r1 = 0; r1 < recent.length; r1++) {
            var a = Math.abs(recent.slice(r1, r1 + 1).pop().pnl);
            if (a > maxAbs) maxAbs = a;
          }
          var bRow = el('div', 'display:grid;grid-template-columns:repeat(' + recent.length + ',1fr);gap:6px;align-items:center;height:110px;padding:6px 0');
          for (var r2 = 0; r2 < recent.length; r2++) {
            var trItem = recent.slice(r2, r2 + 1).pop();
            var isWin = trItem.pnl >= 0;
            var pct = Math.max(14, Math.round((Math.abs(trItem.pnl) / maxAbs) * 100));
            var bCol = isWin ? '#10B981' : '#EF4444';

            var colWrap = el('div', 'display:flex;flex-direction:column;height:100%;justify-content:center;align-items:center');
            var topHalf = el('div', 'flex:1;width:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;border-bottom:1px solid rgba(148,163,184,0.25);padding-bottom:2px');
            var botHalf = el('div', 'flex:1;width:100%;display:flex;flex-direction:column;justify-content:flex-start;align-items:center;padding-top:2px');

            if (isWin) {
              topHalf.appendChild(el('span', 'font-size:8px;font-weight:800;color:#10B981;margin-bottom:2px', '+' + Math.round(trItem.pnl)));
              topHalf.appendChild(el('div', 'width:68%;max-width:24px;height:' + pct + '%;background:' + bCol + ';border-radius:4px 4px 0 0'));
            } else {
              botHalf.appendChild(el('div', 'width:68%;max-width:24px;height:' + pct + '%;background:' + bCol + ';border-radius:0 0 4px 4px'));
              botHalf.appendChild(el('span', 'font-size:8px;font-weight:800;color:#EF4444;margin-top:2px', String(Math.round(trItem.pnl))));
            }
            colWrap.appendChild(topHalf);
            colWrap.appendChild(botHalf);
            bRow.appendChild(colWrap);
          }
          barCard.appendChild(bRow);
          wrap.appendChild(barCard);

          // 3. PERFORMANCE BY SESSION (Gaya Myfxbook Horizontal Bar)
          var sessTotals = { Asia: 0, London: 0, 'New York': 0 };
          for (var sIdx = 0; sIdx < list.length; sIdx++) {
            var sIt = list.slice(sIdx, sIdx + 1).pop();
            sessTotals[sIt.session] = (sessTotals[sIt.session] || 0) + sIt.pnl;
          }
          var sCard = el('div', 'padding:14px;border-radius:14px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;flex-direction:column;gap:8px');
          sCard.appendChild(el('div', 'font-size:10px;font-weight:800;opacity:0.75', '🌐 SESSION PERFORMANCE'));
          var sNames = new Array('Asia', 'London', 'New York');
          var maxSess = 1;
          for (var sn = 0; sn < sNames.length; sn++) {
            var sv = Math.abs(sessTotals[sNames.slice(sn, sn + 1).pop()] || 0);
            if (sv > maxSess) maxSess = sv;
          }
          for (var sn2 = 0; sn2 < sNames.length; sn2++) {
            var sName = sNames.slice(sn2, sn2 + 1).pop();
            var valS = sessTotals[sName] || 0;
            var wPct = Math.min(100, Math.round((Math.abs(valS) / maxSess) * 100));
            var cBar = valS >= 0 ? '#10B981' : '#EF4444';

            var line = el('div', 'display:flex;flex-direction:column;gap:3px');
            var topL = el('div', 'display:flex;justify-content:space-between;font-size:11px;font-weight:800');
            topL.appendChild(el('span', '', 'Sesi ' + sName));
            topL.appendChild(el('span', 'color:' + cBar, (valS >= 0 ? '+$' : '-$') + Math.abs(valS).toFixed(2)));
            var track = el('div', 'width:100%;height:7px;border-radius:6px;background:rgba(148,163,184,0.14);overflow:hidden');
            track.appendChild(el('div', 'width:' + wPct + '%;height:100%;background:' + cBar + ';border-radius:6px'));
            line.appendChild(topL);
            line.appendChild(track);
            sCard.appendChild(line);
          }
          wrap.appendChild(sCard);
        }

      }

                else if (jSub === 'kalender') {
        var cCard = el('div', 'padding:12px;border-radius:14px;background:' + bgCard + ';border:1px solid ' + borderCol);
        var curD = new Date();
        var calYm = getStr('tg_cal_ym', curD.getFullYear() + '-' + ('0' + (curD.getMonth() + 1)).slice(-2));
        var ymParts = calYm.split('-');
        var yr = parseInt(ymParts[0], 10) || curD.getFullYear();
        var mo = (parseInt(ymParts[1], 10) || (curD.getMonth() + 1)) - 1;
        var mNames = new Array('Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des');

        var cHdr = el('div', 'display:flex;justify-content:space-between;align-items:center;margin-bottom:8px');
        cHdr.appendChild(el('span', 'font-size:10px;font-weight:800;opacity:0.75', '📅 DAILY P/L CALENDAR'));
        var navM = el('div', 'display:flex;align-items:center;gap:6px');
        var btnPrevM = el('button', 'border:none;border-radius:6px;padding:3px 9px;font-size:11px;font-weight:900;cursor:pointer;background:rgba(148,163,184,0.18);color:' + fgMain, '◀');
        var lblM = el('span', 'font-size:11px;font-weight:900;min-width:66px;text-align:center', mNames[mo] + ' ' + yr);
        var btnNextM = el('button', 'border:none;border-radius:6px;padding:3px 9px;font-size:11px;font-weight:900;cursor:pointer;background:rgba(148,163,184,0.18);color:' + fgMain, '▶');
        btnPrevM.onclick = function() {
          var pM = mo === 0 ? 11 : mo - 1, pY = mo === 0 ? yr - 1 : yr;
          setVal('tg_cal_ym', pY + '-' + ('0' + (pM + 1)).slice(-2)); renderApp();
        };
        btnNextM.onclick = function() {
          var nM = mo === 11 ? 0 : mo + 1, nY = mo === 11 ? yr + 1 : yr;
          setVal('tg_cal_ym', nY + '-' + ('0' + (nM + 1)).slice(-2)); renderApp();
        };
        navM.appendChild(btnPrevM); navM.appendChild(lblM); navM.appendChild(btnNextM);
        cHdr.appendChild(navM);
        cCard.appendChild(cHdr);

        var calGrid = el('div', 'display:grid;grid-template-columns:repeat(7,1fr);gap:5px;text-align:center');
        var days = new Date(yr, mo + 1, 0).getDate();
        var selDay = getStr('tg_cal_sel', curD.toISOString().slice(0, 10));
        for (var d = 1; d <= days; d++) {
          (function(dayNum) {
            var dKey = yr + '-' + ('0' + (mo + 1)).slice(-2) + '-' + ('0' + dayNum).slice(-2);
            var sum = dayMap[dKey];
            var bgC = 'rgba(148,163,184,0.1)', fgC = fgMain, sTxt = '-';
            if (typeof sum === 'number') {
              if (sum > 5) { bgC = 'rgba(16,185,129,0.22)'; fgC = '#10B981'; sTxt = '+' + Math.round(sum); }
              else if (sum < 0) { bgC = 'rgba(239,68,68,0.22)'; fgC = '#EF4444'; sTxt = String(Math.round(sum)); }
              else { bgC = 'rgba(37,99,235,0.22)'; fgC = '#60A5FA'; sTxt = 'BEP'; }
            }
            var isSel = selDay === dKey;
            var cell = el('div', 'background:' + bgC + ';border-radius:8px;padding:5px 2px;font-size:10px;cursor:pointer;border:' + (isSel ? '1.5px solid #3B82F6' : '1px solid transparent'));
            cell.appendChild(el('div', 'opacity:0.65;font-weight:700', String(dayNum)));
            cell.appendChild(el('div', 'color:' + fgC + ';font-weight:900;margin-top:2px', sTxt));
            cell.onclick = function() { setVal('tg_cal_sel', dKey); renderApp(); };
            calGrid.appendChild(cell);
          })(d);
        }
        cCard.appendChild(calGrid);
        wrap.appendChild(cCard);

        // RINCIAN TRANSAKSI PADA TANGGAL YANG DIKLIK
        var dayTrades = new Array();
        var dayNet = 0;
        for (var dt = 0; dt < list.length; dt++) {
          var trD = list.slice(dt, dt + 1).pop();
          if (trD.date === selDay) {
            dayTrades.push(trD);
            dayNet += trD.pnl;
          }
        }
        var detCard = el('div', 'padding:12px;border-radius:14px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;flex-direction:column;gap:6px');
        var detHdr = el('div', 'display:flex;justify-content:space-between;align-items:center');
        detHdr.appendChild(el('span', 'font-size:10px;font-weight:800;opacity:0.75', '📋 DETAIL ' + selDay + ' (' + dayTrades.length + ' TRADE)'));
        if (dayTrades.length > 0) {
          detHdr.appendChild(el('span', 'font-size:11px;font-weight:900;color:' + (dayNet >= 0 ? '#10B981' : '#EF4444'), (dayNet >= 0 ? '+$' : '-$') + Math.abs(dayNet).toFixed(2)));
        }
        detCard.appendChild(detHdr);
        if (dayTrades.length === 0) {
          detCard.appendChild(el('div', 'font-size:11px;opacity:0.6;text-align:center;padding:8px', 'Tidak ada transaksi pada tanggal ini'));
        } else {
          for (var j2 = 0; j2 < dayTrades.length; j2++) {
            var it2 = dayTrades.slice(j2, j2 + 1).pop();
            var r2 = el('div', 'display:flex;justify-content:space-between;align-items:center;padding:6px 8px;border-radius:8px;background:rgba(148,163,184,0.08)');
            var l2 = el('div');
            l2.appendChild(el('div', 'font-size:11px;font-weight:800', it2.pair));
            l2.appendChild(el('div', 'font-size:9px;opacity:0.65', 'Sesi ' + it2.session));
            r2.appendChild(l2);
            r2.appendChild(el('div', 'font-size:11px;font-weight:900;color:' + (it2.pnl >= 0 ? '#10B981' : '#EF4444'), (it2.pnl >= 0 ? '+' : '') + it2.pnl.toFixed(2) + ' USD'));
            detCard.appendChild(r2);
          }
        }
        wrap.appendChild(detCard);

    }  else if (jSub === 'riwayat') {
        var btnGrid = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:8px');

        var lblImp = el('label', 'background:#2563EB;color:#fff;padding:10px;border-radius:10px;font-size:11px;font-weight:800;text-align:center;cursor:pointer', '📥 Import MT5');
        var fInp = document.createElement('input'); fInp.type = 'file'; fInp.accept = '*/*'; fInp.style.display = 'none';
        fInp.onchange = function() {
          if (fInp.files.length > 0) {
            var rd = new FileReader();
            rd.onload = function(e) { alert('Berhasil mengimpor ' + parseMT5Html(e.target.result) + ' transaksi!'); renderApp(); };
            rd.readAsText(fInp.files.item(0));
          }
        };
        lblImp.appendChild(fInp);

        var bPaste = el('button', 'background:#0284C7;color:#fff;border:none;padding:10px;border-radius:10px;font-size:11px;font-weight:800;cursor:pointer', '📋 Paste MT5');
                         bPaste.onclick = function() {
          var ov = el('div', 'position:fixed;inset:0;background:rgba(0,0,0,0.65);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;z-index:9999');
          var box = el('div', 'width:100%;max-width:400px;background:' + bgCard + ';color:' + fgMain + ';border:1px solid ' + borderCol + ';border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:12px;box-shadow:0 20px 40px rgba(0,0,0,0.4)');
          box.appendChild(el('div', 'font-size:13px;font-weight:900', '📋 ' + L.pPrompt));
          var ta = el('textarea', 'width:100%;height:120px;border-radius:12px;padding:10px;font-size:11px;font-family:monospace;resize:none;outline:none;background:' + (isDark ? '#0F172A' : '#F8FAFC') + ';color:' + fgMain + ';border:1px solid ' + borderCol);
          ta.placeholder = 'XAUUSD • SELL 0.13 ...';
          box.appendChild(ta);
          var btnRow = el('div', 'display:flex;gap:8px;justify-content:flex-end');
          var bCan = el('button', 'border:none;border-radius:10px;padding:8px 14px;font-size:11px;font-weight:800;cursor:pointer;background:rgba(148,163,184,0.18);color:' + fgMain, L.mCan);
          var bOk = el('button', 'border:none;border-radius:10px;padding:8px 16px;font-size:11px;font-weight:800;cursor:pointer;background:#2563EB;color:#FFFFFF', L.mImp);
          bCan.onclick = function() { document.body.removeChild(ov); };
                  bOk.onclick = function() {
          var raw = ta.value;
          if (!raw) return;
          var items = parseMT5Text(raw);
                     var safeItems = new Array();
          for (var si = 0; si < items.length; si++) {
            var sIt = items[si];
            var numV = Math.abs(parseFloat(sIt.val));
            if (isNaN(numV) || numV > 1500) continue;
            if (sIt.time && sIt.time.indexOf(':') !== -1) {
              var tp = sIt.time.split(':');
              var hh = parseInt(tp[0], 10);
              var mm = tp[1] || '00';
              var moNum = sIt.date ? parseInt(sIt.date.split('-')[1], 10) : 12;
              var addH = (moNum >= 3 && moNum <= 10) ? 4 : 5;
              if (!isNaN(hh)) {
                var wibH = (hh + addH) % 24;
                sIt.time = (wibH < 10 ? '0' : '') + wibH + ':' + mm;
                sIt.session = (wibH >= 6 && wibH < 15) ? 'Asia' : ((wibH >= 15 && wibH < 20) ? 'London' : ((wibH >= 20) ? 'Overlap' : 'NY'));
              }
            }
            safeItems.push(sIt);
          }
          items = safeItems;
         
          if (items.length === 0) { vzToast('Format MT5 tidak terbaca', true); return; }
          var cleanOld = new Array();
          var curList = loadTrades();
          for (var z = 0; z < curList.length; z++) {
            var oldIt = curList[z];
            if (oldIt && parseFloat(oldIt.pnl) !== 0) cleanOld.push(oldIt);
          }
          saveTrades(cleanOld);
          var added = 0;
          for (var k = items.length - 1; k >= 0; k--) {
            var it = items[k];
            var isDup = false;
            var latestList = loadTrades();
            for (var c = 0; c < latestList.length; c++) {
              var ex = latestList[c];
              if (ex.date === it.date && ex.time === it.time && Math.abs(parseFloat(ex.pnl) - it.val) < 0.001) { isDup = true; break; }
            }
            if (!isDup) {
              addTrade(it.pair, it.val, it.session, it.date, it.time, 'MT5-' + it.date + '-' + it.time + '-' + k);
              added++;
            }
          }
          document.body.removeChild(ov);
          renderApp();
          vzToast('+' + added + ' MT5 imported!', false);
        };

          btnRow.appendChild(bCan); btnRow.appendChild(bOk);
          box.appendChild(btnRow); ov.appendChild(box); document.body.appendChild(ov);
          ta.focus();
        };

               
                var bMan = el('button', 'background:rgba(16,185,129,0.14);color:#10B981;border:1px solid rgba(16,185,129,0.28);border-radius:11px;padding:10px;font-size:11px;font-weight:900;cursor:pointer', L.bMan || '+ Catat Manual');
        bMan.onclick = function() {
          var ov = el('div', 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.68);display:flex;align-items:center;justify-content:center;padding:16px');
          var box = el('div', 'width:100%;max-width:340px;background:' + bgCard + ';border:1px solid ' + borderCol + ';border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:10px');
          box.appendChild(el('div', 'font-size:13px;font-weight:900', L.mManT || '+ Catat P/L & Swap Manual'));

          var isNeg = false, catMode = 'MANUAL';
          var signRow = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:6px');
          var bPlus = el('button', 'border:none;border-radius:10px;padding:8px;font-size:11px;font-weight:900;cursor:pointer;background:#10B981;color:#fff', '+ PROFIT');
          var bMin = el('button', 'border:1px solid ' + borderCol + ';border-radius:10px;padding:8px;font-size:11px;font-weight:900;cursor:pointer;background:transparent;color:#EF4444', '- LOSS / SWAP');
          bPlus.onclick = function() { isNeg = false; bPlus.style.background = '#10B981'; bPlus.style.color = '#fff'; bMin.style.background = 'transparent'; bMin.style.color = '#EF4444'; };
          bMin.onclick = function() { isNeg = true; bMin.style.background = '#EF4444'; bMin.style.color = '#fff'; bPlus.style.background = 'transparent'; bPlus.style.color = '#10B981'; };
          signRow.appendChild(bPlus); signRow.appendChild(bMin);
          box.appendChild(signRow);

          var catRow = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:6px');
          var bCatTr = el('button', 'border:none;border-radius:10px;padding:7px;font-size:10px;font-weight:900;cursor:pointer;background:#2563EB;color:#fff', 'TRADE MANUAL');
          var bCatSw = el('button', 'border:1px solid ' + borderCol + ';border-radius:10px;padding:7px;font-size:10px;font-weight:900;cursor:pointer;background:transparent;color:#F59E0B', 'SWAP / KOMISI');
          bCatTr.onclick = function() { catMode = 'MANUAL'; bCatTr.style.background = '#2563EB'; bCatTr.style.color = '#fff'; bCatSw.style.background = 'transparent'; bCatSw.style.color = '#F59E0B'; };
          bCatSw.onclick = function() {
            catMode = 'SWAP / KOMISI';
            bCatSw.style.background = '#F59E0B'; bCatSw.style.color = '#fff';
            bCatTr.style.background = 'transparent'; bCatTr.style.color = '#2563EB';
            bMin.onclick();
          };
          catRow.appendChild(bCatTr); catRow.appendChild(bCatSw);
          box.appendChild(catRow);

          var inp = el('input', 'width:100%;padding:10px 12px;border-radius:11px;border:1px solid ' + borderCol + ';background:rgba(125,125,125,0.08);color:inherit;font-size:14px;font-weight:900;box-sizing:border-box');
          inp.type = 'number'; inp.step = '0.01'; inp.placeholder = 'Contoh: 31.68';
          box.appendChild(inp);

          var dInp = el('input', 'width:100%;padding:8px 12px;border-radius:10px;border:1px solid ' + borderCol + ';background:rgba(125,125,125,0.08);color:inherit;font-size:12px;font-weight:800;box-sizing:border-box');
          dInp.type = 'date'; dInp.value = new Date().toISOString().slice(0, 10);
          box.appendChild(dInp);

          var btnRow = el('div', 'display:flex;justify-content:flex-end;gap:8px;margin-top:4px');
          var bCan = el('button', 'border:none;border-radius:10px;padding:8px 12px;font-size:11px;font-weight:900;cursor:pointer;background:rgba(125,125,125,0.14);color:inherit', L.mCan || 'BATAL');
          var bOk = el('button', 'border:none;border-radius:10px;padding:8px 14px;font-size:11px;font-weight:900;cursor:pointer;background:#10B981;color:#fff', L.mSave || 'SIMPAN');
          bCan.onclick = function() { document.body.removeChild(ov); };
          bOk.onclick = function() {
            var rawVal = Math.abs(parseFloat(inp.value));
            if (!isNaN(rawVal) && rawVal > 0) {
              var finalPnl = isNeg ? -rawVal : rawVal;
              var pickDate = dInp.value || new Date().toISOString().slice(0, 10);
              var labelTxt = catMode === 'SWAP / KOMISI' ? 'SWAP / KOMISI' : (getStr(KEYS.PAIR, 'XAUUSD') + ' (MANUAL)');
              addTrade(labelTxt, finalPnl, catMode === 'SWAP / KOMISI' ? 'Broker Fee' : 'Manual Entry', pickDate, '23:59', 'MAN-' + Date.now());
              document.body.removeChild(ov);
              renderApp();
            }
          };
          btnRow.appendChild(bCan); btnRow.appendChild(bOk);
          box.appendChild(btnRow); ov.appendChild(box);
          document.body.appendChild(ov);
          inp.focus();
        };




        var bRst = el('button', 'background:rgba(239,68,68,0.18);color:#EF4444;border:none;padding:10px;border-radius:10px;font-size:11px;font-weight:800;cursor:pointer', 'Reset');
                                bRst.onclick = function() {
                    vzConfirm(L.mRstT || 'Hapus seluruh riwayat transaksi?', L, bgCard, '#0F172A', borderCol, function() {

            saveTrades(new Array());
            renderApp();
            vzToast('Riwayat transaksi dihapus', false);
          });
        };



        btnGrid.appendChild(lblImp); btnGrid.appendChild(bPaste);
        btnGrid.appendChild(bMan); btnGrid.appendChild(bRst);
        wrap.appendChild(btnGrid);

        var rCard = el('div', 'padding:12px;border-radius:14px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;flex-direction:column;gap:6px');
                var limVal = parseInt(getStr('tg_hist_lim', '15'), 10) || 15;
        var rHdr = el('div', 'display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px');
        rHdr.appendChild(el('span', 'font-size:10px;font-weight:800;opacity:0.75', 'TRADE HISTORY' + ' (' + list.length + ')'));
        var limBox = el('div', 'display:flex;gap:4px');
        var limOpts = new Array(15, 30, 50, 100, 9999);
        for (var lo = 0; lo < limOpts.length; lo++) {
          (function(optN) {
            var isActL = limVal === optN;
            var lb = el('button', 'border:none;border-radius:6px;padding:2px 6px;font-size:9px;font-weight:800;cursor:pointer;background:' + (isActL ? '#3B82F6' : 'rgba(148,163,184,0.16)') + ';color:' + (isActL ? '#FFFFFF' : fgMain), optN === 9999 ? 'ALL' : String(optN));
            lb.onclick = function() { setVal('tg_hist_lim', String(optN)); renderApp(); };
            limBox.appendChild(lb);
          })(limOpts.slice(lo, lo + 1).pop());
        }
        rHdr.appendChild(limBox);
        rCard.appendChild(rHdr);

        if (list.length === 0) {
          rCard.appendChild(el('div', 'text-align:center;padding:14px;font-size:11px;opacity:0.6', L.jEmpty));
        } else {
                    var show = list.slice(0, limVal);
          for (var ri = 0; ri < show.length; ri++) {
            (function(it, idxItem) {
              var col = it.type === 'LOSS' ? '#EF4444' : '#10B981';
              var row = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:6px;padding:8px 0;border-bottom:1px dashed ' + borderCol);
              var lf = el('div', 'flex:1;min-width:0');
              lf.appendChild(el('div', 'font-size:11px;font-weight:900', it.pair));
              lf.appendChild(el('div', 'font-size:9px;opacity:0.65;margin-top:2px', it.date + ' • ' + (it.time || '') + ' • Sesi ' + (it.session || '')));
              row.appendChild(lf);

              var rt = el('div', 'display:flex;align-items:center;gap:5px');
              var pNum = parseFloat(it.pnl) || 0;
              rt.appendChild(el('span', 'font-size:11px;font-weight:900;color:' + col, (pNum >= 0 ? '+' : '-') + '$' + Math.abs(pNum).toFixed(2)));

              var bEd = el('button', 'border:none;border-radius:6px;padding:4px 6px;font-size:9.5px;cursor:pointer;background:rgba(59,130,246,0.15);color:#3B82F6', '✏️');
              bEd.onclick = function() {
                var ovE = el('div', 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.7);display:flex;align-items:center;justify-content:center;padding:16px');
                var bxE = el('div', 'width:100%;max-width:300px;background:' + bgCard + ';border:1px solid ' + borderCol + ';border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:8px');
                bxE.appendChild(el('div', 'font-size:12px;font-weight:900', 'Edit ' + it.pair));
                var inpP = el('input', 'padding:8px;border-radius:8px;border:1px solid ' + borderCol + ';background:rgba(125,125,125,0.1);color:inherit;font-size:12px;font-weight:800');
                inpP.type = 'number'; inpP.step = '0.01'; inpP.value = String(pNum);
                var selS = el('select', 'padding:8px;border-radius:8px;border:1px solid ' + borderCol + ';background:' + bgCard + ';color:inherit;font-size:11.5px;font-weight:800');
                var sList = new Array('Asia', 'London', 'Overlap', 'NY');
                for (var sl = 0; sl < sList.length; sl++) {
                  var op = el('option', '', sList[sl]); op.value = sList[sl];
                  if (it.session === sList[sl]) op.selected = true;
                  selS.appendChild(op);
                }
                var rB = el('div', 'display:flex;justify-content:flex-end;gap:6px');
                var bBtl = el('button', 'border:none;border-radius:7px;padding:6px 10px;font-size:10px;font-weight:900;background:rgba(125,125,125,0.16);color:inherit', 'BATAL');
                var bSmp = el('button', 'border:none;border-radius:7px;padding:6px 12px;font-size:10px;font-weight:900;background:#10B981;color:#fff', 'SIMPAN');
                bBtl.onclick = function() { document.body.removeChild(ovE); };
                bSmp.onclick = function() {
                  var nv = parseFloat(inpP.value);
                  if (!isNaN(nv)) {
                    var allT = loadTrades();
                    allT[idxItem].pnl = nv;
                    allT[idxItem].type = nv >= 0 ? 'WIN' : 'LOSS';
                    allT[idxItem].session = selS.value;
                    saveTrades(allT); document.body.removeChild(ovE); renderApp(); vzToast('Transaksi diperbarui', false);
                  }
                };
                rB.appendChild(bBtl); rB.appendChild(bSmp);
                bxE.appendChild(inpP); bxE.appendChild(selS); bxE.appendChild(rB);
                ovE.appendChild(bxE); document.body.appendChild(ovE);
              };

              var bDl = el('button', 'border:none;border-radius:6px;padding:4px 6px;font-size:9.5px;cursor:pointer;background:rgba(239,68,68,0.15);color:#EF4444', '🗑️');
              bDl.onclick = function() {
                var allT = loadTrades();
                allT.splice(idxItem, 1);
                saveTrades(allT); renderApp(); vzToast('Transaksi dihapus', false);
              };

              rt.appendChild(bEd); rt.appendChild(bDl);
              row.appendChild(rt);
              rCard.appendChild(row);
            })(show.slice(ri, ri + 1).pop(), ri);
          }

        }
                wrap.appendChild(rCard);

        var bkCard = el('div', 'padding:12px;border-radius:14px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;flex-direction:column;gap:8px');
        bkCard.appendChild(el('div', 'font-size:10px;font-weight:800;opacity:0.75', '💾 BACKUP & RESTORE DATA'));
        var bkRow = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:8px');
        var bExp = el('button', 'border:none;border-radius:10px;padding:9px;font-size:11px;font-weight:800;cursor:pointer;background:rgba(37,99,235,0.16);color:#3B82F6', '📤 Copy Backup');
        var bImpBk = el('button', 'border:none;border-radius:10px;padding:9px;font-size:11px;font-weight:800;cursor:pointer;background:rgba(16,185,129,0.16);color:#10B981', '📥 Restore Data');
        bExp.onclick = function() {
          var payload = JSON.stringify({ bal: getStr(KEYS.BAL, '1000'), list: loadTrades() });
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(payload);
          vzToast('Backup copied to clipboard!', false);
        };
        bImpBk.onclick = function() {
          var ov = el('div', 'position:fixed;inset:0;background:rgba(0,0,0,0.65);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;z-index:9999');
          var box = el('div', 'width:100%;max-width:380px;background:' + bgCard + ';color:' + fgMain + ';border:1px solid ' + borderCol + ';border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:12px');
          box.appendChild(el('div', 'font-size:13px;font-weight:900', '📥 Paste Backup JSON'));
          var ta = el('textarea', 'width:100%;height:100px;border-radius:12px;padding:10px;font-size:10px;font-family:monospace;resize:none;outline:none;background:' + (isDark ? '#0F172A' : '#F8FAFC') + ';color:' + fgMain + ';border:1px solid ' + borderCol);
          box.appendChild(ta);
          var rBtn = el('div', 'display:flex;gap:8px;justify-content:flex-end');
          var bNo = el('button', 'border:none;border-radius:10px;padding:8px 14px;font-size:11px;font-weight:800;cursor:pointer;background:rgba(148,163,184,0.18);color:' + fgMain, L.mCan);
          var bYes = el('button', 'border:none;border-radius:10px;padding:8px 16px;font-size:11px;font-weight:800;cursor:pointer;background:#10B981;color:#FFFFFF', 'RESTORE');
          bNo.onclick = function() { document.body.removeChild(ov); };
          bYes.onclick = function() {
            try {
              var obj = JSON.parse(ta.value);
              if (obj && Array.isArray(obj.list)) {
                saveTrades(obj.list);
                if (obj.bal) setVal(KEYS.BAL, String(obj.bal));
                document.body.removeChild(ov); renderApp();
                vzToast('Restored ' + obj.list.length + ' trades!', false);
              }
            } catch (e) { vzToast('Invalid backup format.', true); }
          };
          rBtn.appendChild(bNo); rBtn.appendChild(bYes);
          box.appendChild(rBtn); ov.appendChild(box); document.body.appendChild(ov);
        };
        bkRow.appendChild(bExp); bkRow.appendChild(bImpBk);
        bkCard.appendChild(bkRow);
        wrap.appendChild(bkCard);
      }
    }

          if (tab === 'news') {
        var cBal = parseFloat(getStr('vz_comp_bal', '100')) || 100;
        var cRiskP = parseFloat(getStr('vz_comp_risk', '35')) || 35;
        var cTpP = parseFloat(getStr('vz_comp_tpp', '70')) || 70;
        var cSl = Math.max(1, parseFloat(getStr('vz_comp_sl', '80')) || 80);
        var cSplits = parseInt(getStr('vz_comp_splits', '2'), 10) || 2;
        var cDurVal = Math.max(1, parseInt(getStr('vz_comp_dur_v', '30'), 10) || 30);
        var cDurUnit = getStr('vz_comp_dur_u', 'D');
        var gPair = String(getStr(KEYS.PAIR, 'XAUUSD'));
        var pipVal = gPair.indexOf('JPY') !== -1 ? 0.65 : (gPair.indexOf('BTC') !== -1 ? 0.1 : 10.0);

        var topPlan = el('div', 'display:flex;justify-content:space-between;align-items:center;padding:2px 2px');
        topPlan.appendChild(el('span', 'font-size:10px;font-weight:900;opacity:0.75', 'TABEL COMPOUNDING (' + gPair + ')'));
        var bFf = el('a', 'text-decoration:none;border:1px solid rgba(59,130,246,0.35);border-radius:8px;padding:4px 9px;font-size:9.5px;font-weight:900;background:rgba(59,130,246,0.14);color:#3B82F6', '🌐 Kalender FF ↗');
        bFf.href = 'https://forexfactory.com';
        bFf.target = '_blank';
        topPlan.appendChild(bFf);
        wrap.appendChild(topPlan);

        var ctrlCard = el('div', 'padding:12px;border-radius:16px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;flex-direction:column;gap:9px');
        var grid4 = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:8px');

        function makePlanBox(lblTxt, valNum, stepStr, onSaveFn) {
          var box = el('div', 'padding:8px 10px;border-radius:11px;border:1px solid ' + borderCol + ';background:rgba(125,125,125,0.06);display:flex;flex-direction:column;gap:3px');
          box.appendChild(el('span', 'font-size:9px;font-weight:900;opacity:0.65', lblTxt));
          var inp = el('input', 'width:100%;border:none;background:transparent;color:inherit;font-size:14px;font-weight:900;outline:none');
          inp.type = 'number'; inp.step = stepStr; inp.value = String(valNum);
          inp.onchange = function() { var v = parseFloat(inp.value); if (!isNaN(v) && v > 0) { onSaveFn(v); renderApp(); } };
          box.appendChild(inp);
          return box;
        }

        grid4.appendChild(makePlanBox('MODAL AWAL', cBal, '1', function(v) { setVal('vz_comp_bal', String(v)); }));
        grid4.appendChild(makePlanBox('RISK HARIAN (%)', cRiskP, '0.5', function(v) { setVal('vz_comp_risk', String(v)); }));
        grid4.appendChild(makePlanBox('TARGET TP (%)', cTpP, '0.5', function(v) { setVal('vz_comp_tpp', String(v)); }));
        grid4.appendChild(makePlanBox('SL (PIPS)', cSl, '1', function(v) { setVal('vz_comp_sl', String(v)); }));
        ctrlCard.appendChild(grid4);

        var spRow = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:6px');
        spRow.appendChild(el('span', 'font-size:10px;font-weight:900;opacity:0.7', 'PECAH POSISI:'));
        var spBtns = el('div', 'display:flex;gap:5px');
        var spOpts = new Array(1, 2, 3);
        for (var si = 0; si < spOpts.length; si++) {
          (function(sv) {
            var actS = cSplits === sv;
            var bs = el('button', 'border:none;border-radius:8px;padding:5px 10px;font-size:10px;font-weight:900;cursor:pointer;background:' + (actS ? '#10B981' : 'rgba(125,125,125,0.14)') + ';color:' + (actS ? '#fff' : 'inherit'), sv + 'x Entry');
            bs.onclick = function() { setVal('vz_comp_splits', String(sv)); renderApp(); };
            spBtns.appendChild(bs);
          })(spOpts.slice(si, si + 1).pop());
        }
        spRow.appendChild(spBtns);
        ctrlCard.appendChild(spRow);

        var dRow = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:6px');
        dRow.appendChild(el('span', 'font-size:10px;font-weight:900;opacity:0.7', 'DURASI:'));
        var dRight = el('div', 'display:flex;align-items:center;gap:4px');
        var inpDur = el('input', 'width:46px;padding:4px 6px;border-radius:7px;border:1px solid ' + borderCol + ';background:rgba(125,125,125,0.08);color:inherit;font-size:11px;font-weight:900;text-align:center');
        inpDur.type = 'number'; inpDur.min = '1'; inpDur.max = '365'; inpDur.value = String(cDurVal);
        inpDur.onchange = function() { var v = parseInt(inpDur.value, 10); if (!isNaN(v) && v >= 1) { setVal('vz_comp_dur_v', String(Math.min(365, v))); renderApp(); } };
        dRight.appendChild(inpDur);

        var unitOpts = new Array({ u: 'D', lb: 'HARI' }, { u: 'M', lb: 'BULAN' }, { u: 'Y', lb: 'TAHUN' });
        for (var ui = 0; ui < unitOpts.length; ui++) {
          (function(uObj) {
            var actU = cDurUnit === uObj.u;
            var bu = el('button', 'border:none;border-radius:7px;padding:5px 7px;font-size:9px;font-weight:900;cursor:pointer;background:' + (actU ? '#2563EB' : 'rgba(125,125,125,0.14)') + ';color:' + (actU ? '#fff' : 'inherit'), uObj.lb);
            bu.onclick = function() {
              var defV = uObj.u === 'D' ? 30 : (uObj.u === 'M' ? 6 : 1);
              setVal('vz_comp_dur_u', uObj.u);
              setVal('vz_comp_dur_v', String(defV));
              renderApp();
            };
            dRight.appendChild(bu);
          })(unitOpts.slice(ui, ui + 1).pop());
        }
        dRow.appendChild(dRight);
        ctrlCard.appendChild(dRow);
        wrap.appendChild(ctrlCard);

        var totalDays = cDurUnit === 'D' ? cDurVal : (cDurUnit === 'M' ? cDurVal * 20 : cDurVal * 240);
        var groupByMonth = totalDays > 45;
        var simBal = cBal, prevStepBal = cBal;
        var simRows = new Array();
        for (var day = 1; day <= totalDays; day++) {
          var riskAmt = (simBal * cRiskP) / 100;
          var tpAmt = (simBal * cTpP) / 100;
          var totLot = Math.max(0.01 * cSplits, riskAmt / (cSl * pipVal));
          var lotPerEntry = Math.max(0.01, Math.floor((totLot / cSplits) * 100) / 100);
          var actualTotLot = lotPerEntry * cSplits;
          var tpPipsReq = Math.round(tpAmt / (actualTotLot * pipVal));
          var startStep = simBal;
          simBal += tpAmt;
          if (!groupByMonth || day % 20 === 0 || day === totalDays) {
            var stepIdx = groupByMonth ? Math.ceil(day / 20) : day;
            var stepPrefix = groupByMonth ? 'B-' : 'H-';
            var dispModal = groupByMonth ? prevStepBal : startStep;
            var dispRisk = groupByMonth ? ((prevStepBal * cRiskP) / 100) : riskAmt;
            var dispTp = groupByMonth ? (simBal - prevStepBal) : tpAmt;
            simRows.push({
              lbl: stepPrefix + stepIdx,
              modal: dispModal,
              risk: dispRisk,
              tp: dispTp,
              lot: lotPerEntry.toFixed(2),
              tpPips: tpPipsReq
            });
            prevStepBal = simBal;
          }
        }
        var totalGain = simBal - cBal;

        var sumCard = el('div', 'padding:13px 14px;border-radius:16px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;justify-content:space-between;align-items:center');
        var sLeft = el('div');
        sLeft.appendChild(el('div', 'font-size:9px;font-weight:900;opacity:0.6', 'MODAL AWAL • ' + cSplits + 'x ENTRY (SL ' + cSl + ')'));
        sLeft.appendChild(el('div', 'font-size:15px;font-weight:900;margin-top:2px', cBal.toLocaleString('en-US', { maximumFractionDigits: 2 })));
        sLeft.appendChild(el('div', 'font-size:9.5px;font-weight:800;opacity:0.7;margin-top:2px', 'Risk ' + cRiskP + '% • Target +' + cTpP + '%/H'));
        var sRight = el('div', 'text-align:right');
        sRight.appendChild(el('div', 'font-size:9px;font-weight:900;opacity:0.6', 'SALDO AKHIR (' + totalDays + ' HARI)'));
        sRight.appendChild(el('div', 'font-size:16px;font-weight:900;margin-top:2px;color:#10B981', simBal.toLocaleString('en-US', { maximumFractionDigits: 0 })));
        sRight.appendChild(el('div', 'font-size:9.5px;font-weight:800;color:#10B981;margin-top:2px', '+' + totalGain.toLocaleString('en-US', { maximumFractionDigits: 0 }) + ' Net'));
        sumCard.appendChild(sLeft); sumCard.appendChild(sRight);
        wrap.appendChild(sumCard);

        var tblCard = el('div', 'padding:10px;border-radius:16px;background:' + bgCard + ';border:1px solid ' + borderCol + ';overflow-x:auto');
        var tblInner = el('div', 'min-width:340px;display:flex;flex-direction:column;gap:4px');
        var tHdr = el('div', 'display:grid;grid-template-columns:36px 1fr 64px 68px 54px 52px;padding-bottom:6px;border-bottom:1px solid ' + borderCol + ';font-size:8.5px;font-weight:900;opacity:0.65');
        tHdr.appendChild(el('span', '', groupByMonth ? 'BLN' : 'HARI'));
        tHdr.appendChild(el('span', '', 'MODAL'));
        tHdr.appendChild(el('span', '', 'RISK ' + cRiskP + '%'));
        tHdr.appendChild(el('span', '', 'TP ' + cTpP + '%'));
        tHdr.appendChild(el('span', 'text-align:right', 'LOT/' + cSplits + 'x'));
        tHdr.appendChild(el('span', 'text-align:right', 'TP PIP'));
        tblInner.appendChild(tHdr);

        for (var sr = 0; sr < simRows.length; sr++) {
          var rObj = simRows[sr];
          var rLine = el('div', 'display:grid;grid-template-columns:36px 1fr 64px 68px 54px 52px;align-items:center;padding:5px 0;border-bottom:1px dashed ' + borderCol + ';font-size:10.5px');
          rLine.appendChild(el('span', 'font-weight:900;opacity:0.75', rObj.lbl));
          rLine.appendChild(el('span', 'font-weight:900', rObj.modal.toLocaleString('en-US', { maximumFractionDigits: 0 })));
          rLine.appendChild(el('span', 'font-weight:800;color:#EF4444', rObj.risk.toLocaleString('en-US', { maximumFractionDigits: 0 })));
          rLine.appendChild(el('span', 'font-weight:800;color:#10B981', '+' + rObj.tp.toLocaleString('en-US', { maximumFractionDigits: 0 })));
          rLine.appendChild(el('span', 'font-weight:900;text-align:right;color:#38BDF8', rObj.lot));
          rLine.appendChild(el('span', 'font-weight:900;text-align:right;color:#F59E0B', rObj.tpPips));
          tblInner.appendChild(rLine);
        }
        tblCard.appendChild(tblInner);
        wrap.appendChild(tblCard);
      }
          if (tab === 'news') {
        while (wrap.children.length > 1) wrap.removeChild(wrap.lastChild);
        var cBal = parseFloat(getStr('vz_c_bal', '100')) || 100;
        var cRate = parseFloat(getStr('vz_c_rate', '10')) || 10;
        var cRisk = parseFloat(getStr('vz_c_risk', '5')) || 5;
        var cRiskMode = getStr('vz_c_rmode', 'USD');
        var cSl = Math.max(1, parseFloat(getStr('vz_c_sl', '80')) || 80);
        var cSplits = parseInt(getStr('vz_c_splits', '2'), 10) || 2;
        var cY = Math.max(0, parseInt(getStr('vz_c_y', '0'), 10) || 0);
        var cM = Math.max(0, parseInt(getStr('vz_c_m', '1'), 10) || 0);
        var cD = Math.max(0, parseInt(getStr('vz_c_d', '0'), 10) || 0);
        var cWknd = getStr('vz_c_wknd', 'NO');
        var cReinv = parseFloat(getStr('vz_c_reinv', '100')) || 100;
        var cStart = getStr('vz_c_start', new Date().toISOString().slice(0, 10));
        var gPair = String(getStr(KEYS.PAIR, 'XAUUSD'));
        var pipVal = gPair.indexOf('JPY') !== -1 ? 0.65 : (gPair.indexOf('BTC') !== -1 ? 0.1 : 10.0);

        var topPlan = el('div', 'display:flex;justify-content:space-between;align-items:center;padding:2px 2px');
        topPlan.appendChild(el('span', 'font-size:10px;font-weight:900;opacity:0.75', 'DAILY COMPOUND PLAN (' + gPair + ')'));
        var bFf = el('a', 'text-decoration:none;border:1px solid rgba(59,130,246,0.35);border-radius:8px;padding:4px 9px;font-size:9.5px;font-weight:900;background:rgba(59,130,246,0.14);color:#3B82F6', '🌐 Kalender FF ↗');
        bFf.href = 'https://forexfactory.com'; bFf.target = '_blank';
        topPlan.appendChild(bFf);
        wrap.appendChild(topPlan);

        var ctrlCard = el('div', 'padding:12px;border-radius:16px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;flex-direction:column;gap:9px');
        function mkInpBox(lbl, val, step, fn) {
          var b = el('div', 'padding:7px 9px;border-radius:10px;border:1px solid ' + borderCol + ';background:rgba(125,125,125,0.06);display:flex;flex-direction:column;gap:2px');
          b.appendChild(el('span', 'font-size:8.5px;font-weight:900;opacity:0.65', lbl));
          var i = el('input', 'width:100%;border:none;background:transparent;color:inherit;font-size:13px;font-weight:900;outline:none');
          i.type = 'number'; i.step = step; i.value = String(val);
          i.onchange = function() { var v = parseFloat(i.value); if (!isNaN(v) && v >= 0) { fn(v); renderApp(); } };
          b.appendChild(i); return b;
        }

        var gTop2 = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:7px');
        gTop2.appendChild(mkInpBox('MODAL AWAL ($)', cBal, '1', function(v) { if (v > 0) setVal('vz_c_bal', String(v)); }));
        gTop2.appendChild(mkInpBox('TARGET RATE (% / HARI)', cRate, '0.5', function(v) { if (v > 0) setVal('vz_c_rate', String(v)); }));
        ctrlCard.appendChild(gTop2);

        var gMid2 = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:7px');
        var rBox = el('div', 'padding:7px 9px;border-radius:10px;border:1px solid ' + borderCol + ';background:rgba(125,125,125,0.06);display:flex;flex-direction:column;gap:2px');
        var rTop = el('div', 'display:flex;justify-content:space-between;align-items:center');
        rTop.appendChild(el('span', 'font-size:8.5px;font-weight:900;opacity:0.65', 'RISK HARIAN'));
        var bRm = el('button', 'border:none;border-radius:5px;padding:1px 5px;font-size:8px;font-weight:900;cursor:pointer;background:rgba(239,68,68,0.16);color:#EF4444', cRiskMode === 'USD' ? 'TETAP ($)' : 'PERSEN (%)');
        bRm.onclick = function() { setVal('vz_c_rmode', cRiskMode === 'USD' ? 'PCT' : 'USD'); renderApp(); };
        rTop.appendChild(bRm); rBox.appendChild(rTop);
        var rInp = el('input', 'width:100%;border:none;background:transparent;color:inherit;font-size:13px;font-weight:900;outline:none');
        rInp.type = 'number'; rInp.step = '0.5'; rInp.value = String(cRisk);
        rInp.onchange = function() { var v = parseFloat(rInp.value); if (!isNaN(v) && v > 0) { setVal('vz_c_risk', String(v)); renderApp(); } };
        rBox.appendChild(rInp); gMid2.appendChild(rBox);
        gMid2.appendChild(mkInpBox('SL (PIPS)', cSl, '1', function(v) { if (v > 0) setVal('vz_c_sl', String(v)); }));
        ctrlCard.appendChild(gMid2);

        var gYmd = el('div', 'display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px');
        gYmd.appendChild(mkInpBox('YEARS', cY, '1', function(v) { setVal('vz_c_y', String(Math.floor(v))); }));
        gYmd.appendChild(mkInpBox('MONTHS', cM, '1', function(v) { setVal('vz_c_m', String(Math.floor(v))); }));
        gYmd.appendChild(mkInpBox('DAYS', cD, '1', function(v) { setVal('vz_c_d', String(Math.floor(v))); }));
        ctrlCard.appendChild(gYmd);

        var optRow1 = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:6px');
        optRow1.appendChild(el('span', 'font-size:9.5px;font-weight:900;opacity:0.7', 'OPEN POSISI:'));
        var spWrap = el('div', 'display:flex;gap:4px');
        var spArr = new Array(1, 2, 3);
        for (var si = 0; si < spArr.length; si++) {
          (function(sv) {
            var act = cSplits === sv;
            var b = el('button', 'border:none;border-radius:7px;padding:4px 9px;font-size:9.5px;font-weight:900;cursor:pointer;background:' + (act ? '#10B981' : 'rgba(125,125,125,0.14)') + ';color:' + (act ? '#fff' : 'inherit'), sv + 'x Pos');
            b.onclick = function() { setVal('vz_c_splits', String(sv)); renderApp(); };
            spWrap.appendChild(b);
          })(spArr.slice(si, si + 1).pop());
        }
        optRow1.appendChild(spWrap); ctrlCard.appendChild(optRow1);

        var optRow2 = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:6px');
        var wkWrap = el('div', 'display:flex;align-items:center;gap:4px');
        wkWrap.appendChild(el('span', 'font-size:9px;font-weight:900;opacity:0.7', 'WEEKEND:'));
        var bWk = el('button', 'border:none;border-radius:7px;padding:4px 8px;font-size:9px;font-weight:900;cursor:pointer;background:' + (cWknd === 'YES' ? '#F59E0B' : 'rgba(125,125,125,0.14)') + ';color:' + (cWknd === 'YES' ? '#fff' : 'inherit'), cWknd === 'YES' ? 'Yes (30H/Bln)' : 'No (20H/Bln)');
        bWk.onclick = function() { setVal('vz_c_wknd', cWknd === 'YES' ? 'NO' : 'YES'); renderApp(); };
        wkWrap.appendChild(bWk);

        var riWrap = el('div', 'display:flex;align-items:center;gap:4px');
        riWrap.appendChild(el('span', 'font-size:9px;font-weight:900;opacity:0.7', 'REINVEST:'));
        var bRi = el('button', 'border:none;border-radius:7px;padding:4px 8px;font-size:9px;font-weight:900;cursor:pointer;background:rgba(37,99,235,0.16);color:#3B82F6', cReinv + '%');
        bRi.onclick = function() { var nxt = cReinv === 100 ? 75 : (cReinv === 75 ? 50 : 100); setVal('vz_c_reinv', String(nxt)); renderApp(); };
        riWrap.appendChild(bRi);
        optRow2.appendChild(wkWrap); optRow2.appendChild(riWrap); ctrlCard.appendChild(optRow2);

        var dtRow = el('div', 'display:flex;justify-content:space-between;align-items:center');
        dtRow.appendChild(el('span', 'font-size:9.5px;font-weight:900;opacity:0.7', 'START DATE:'));
        var dtInp = el('input', 'padding:4px 8px;border-radius:8px;border:1px solid ' + borderCol + ';background:rgba(125,125,125,0.08);color:inherit;font-size:11px;font-weight:800');
        dtInp.type = 'date'; dtInp.value = cStart;
        dtInp.onchange = function() { if (dtInp.value) { setVal('vz_c_start', dtInp.value); renderApp(); } };
        dtRow.appendChild(dtInp); ctrlCard.appendChild(dtRow);
        wrap.appendChild(ctrlCard);

        var dPerM = cWknd === 'YES' ? 30 : 20, dPerY = cWknd === 'YES' ? 365 : 240;
        var totalDays = Math.max(1, (cY * dPerY) + (cM * dPerM) + cD);
        var groupMonthly = totalDays > 60;
        var simBal = cBal, withdrawnTot = 0, prevStepBal = cBal;
        var simRows = new Array();
        var baseDate = new Date(cStart + 'T00:00:00');
        if (isNaN(baseDate.getTime())) baseDate = new Date();

        for (var day = 1; day <= totalDays; day++) {
          var dayProfit = (simBal * cRate) / 100;
          var reinvAmt = (dayProfit * cReinv) / 100;
          var wdAmt = dayProfit - reinvAmt;
          var riskUsd = cRiskMode === 'USD' ? cRisk : ((simBal * cRisk) / 100);
          var totLot = Math.max(0.01 * cSplits, riskUsd / (cSl * pipVal));
          var lotEach = Math.max(0.01, Math.floor((totLot / cSplits) * 100) / 100);
          var tpPips = Math.round(dayProfit / (lotEach * cSplits * pipVal));
          var startStep = simBal;
          simBal += reinvAmt; withdrawnTot += wdAmt;

          if (!groupMonthly || day % dPerM === 0 || day === totalDays) {
            var curDt = new Date(baseDate.getTime() + (day * 86400000));
            var dtLbl = groupMonthly ? ('Bln-' + Math.ceil(day / dPerM)) : (curDt.toISOString().slice(5, 10));
            simRows.push({ lbl: dtLbl, modal: groupMonthly ? prevStepBal : startStep, risk: riskUsd, tp: groupMonthly ? (simBal - prevStepBal) : dayProfit, lot: lotEach.toFixed(2), tpPips: tpPips });
            prevStepBal = simBal;
          }
        }
        var netGain = (simBal - cBal) + withdrawnTot;

        var sumCard = el('div', 'padding:12px 14px;border-radius:16px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;justify-content:space-between;align-items:center');
        var sL = el('div');
        sL.appendChild(el('div', 'font-size:9px;font-weight:900;opacity:0.6', 'MODAL • ' + cSplits + 'x POS (SL ' + cSl + ')'));
        sL.appendChild(el('div', 'font-size:15px;font-weight:900;margin-top:2px', '$' + cBal.toLocaleString('en-US', { maximumFractionDigits: 2 })));
        sL.appendChild(el('div', 'font-size:9px;font-weight:800;opacity:0.7;margin-top:2px', 'Risk: ' + (cRiskMode === 'USD' ? ('$' + cRisk + ' Tetap') : (cRisk + '%')) + ' • ' + totalDays + 'H'));
        var sR = el('div', 'text-align:right');
        sR.appendChild(el('div', 'font-size:9px;font-weight:900;opacity:0.6', 'SALDO AKHIR'));
        sR.appendChild(el('div', 'font-size:16px;font-weight:900;margin-top:2px;color:#10B981', '$' + simBal.toLocaleString('en-US', { maximumFractionDigits: 0 })));
        sR.appendChild(el('div', 'font-size:9px;font-weight:800;color:#10B981;margin-top:2px', '+$' + netGain.toLocaleString('en-US', { maximumFractionDigits: 0 }) + (withdrawnTot > 0 ? (' (WD $' + withdrawnTot.toFixed(0) + ')') : ' Net')));
        sumCard.appendChild(sL); sumCard.appendChild(sR); wrap.appendChild(sumCard);

        var tblCard = el('div', 'padding:10px;border-radius:16px;background:' + bgCard + ';border:1px solid ' + borderCol + ';overflow-x:auto');
        var tblInner = el('div', 'min-width:340px;display:flex;flex-direction:column;gap:4px');
        var tHdr = el('div', 'display:grid;grid-template-columns:44px 1fr 60px 66px 52px 48px;padding-bottom:6px;border-bottom:1px solid ' + borderCol + ';font-size:8.5px;font-weight:900;opacity:0.65');
        tHdr.appendChild(el('span', '', groupMonthly ? 'BLN' : 'TGL')); tHdr.appendChild(el('span', '', 'MODAL')); tHdr.appendChild(el('span', '', 'RISK')); tHdr.appendChild(el('span', '', 'TP +' + cRate + '%')); tHdr.appendChild(el('span', 'text-align:right', 'LOT/' + cSplits + 'x')); tHdr.appendChild(el('span', 'text-align:right', 'TP PIP'));
        tblInner.appendChild(tHdr);

        for (var sr = 0; sr < simRows.length; sr++) {
          var rObj = simRows[sr];
          var rLine = el('div', 'display:grid;grid-template-columns:44px 1fr 60px 66px 52px 48px;align-items:center;padding:5px 0;border-bottom:1px dashed ' + borderCol + ';font-size:10.5px');
          rLine.appendChild(el('span', 'font-weight:900;opacity:0.75', rObj.lbl));
          rLine.appendChild(el('span', 'font-weight:900', rObj.modal.toLocaleString('en-US', { maximumFractionDigits: 0 })));
          rLine.appendChild(el('span', 'font-weight:800;color:#EF4444', rObj.risk.toLocaleString('en-US', { maximumFractionDigits: 1 })));
          rLine.appendChild(el('span', 'font-weight:800;color:#10B981', '+' + rObj.tp.toLocaleString('en-US', { maximumFractionDigits: 0 })));
          rLine.appendChild(el('span', 'font-weight:900;text-align:right;color:#38BDF8', rObj.lot));
          rLine.appendChild(el('span', 'font-weight:900;text-align:right;color:#F59E0B', rObj.tpPips));
          tblInner.appendChild(rLine);
        }
        tblCard.appendChild(tblInner); wrap.appendChild(tblCard);
      }
      if (tab === 'news') {
        while (wrap.children.length > 1) wrap.removeChild(wrap.lastChild);
        var curSym = getStr('vz_dc_cur', '$');
        var pAmt = parseFloat(getStr('vz_dc_prin', '100')) || 100;
        var rPct = parseFloat(getStr('vz_dc_rate', '10')) || 10;
        var rFreq = getStr('vz_dc_freq', 'daily');
        var dY = Math.max(0, parseInt(getStr('vz_dc_y', '0'), 10) || 0);
        var dM = Math.max(0, parseInt(getStr('vz_dc_m', '1'), 10) || 0);
        var dD = Math.max(0, parseInt(getStr('vz_dc_d', '0'), 10) || 0);
        var incWk = getStr('vz_dc_wk', 'YES');
        var reinvP = parseFloat(getStr('vz_dc_reinv', '100')) || 100;
        var contribMode = getStr('vz_dc_cmode', 'NONE');
        var contribAmt = parseFloat(getStr('vz_dc_camt', '50')) || 0;
        var sDate = getStr('vz_dc_sdate', new Date().toISOString().slice(0, 10));

        var topPlan = el('div', 'display:flex;justify-content:space-between;align-items:center;padding:2px 2px');
        topPlan.appendChild(el('span', 'font-size:10.5px;font-weight:900;opacity:0.8', 'DAILY COMPOUND CALCULATOR'));
                var lnkGroup = el('div', 'display:flex;align-items:center;gap:5px');
        var actPairNow = String(getStr(KEYS.PAIR, 'XAUUSD'));
        var bTv = el('a', 'text-decoration:none;border:1px solid rgba(16,185,129,0.35);border-radius:8px;padding:4px 8px;font-size:9px;font-weight:900;background:rgba(16,185,129,0.14);color:#10B981', '📈 ' + actPairNow + ' ↗');
                bTv.href = 'https://tradingview.com'; bTv.target = '_blank';


        var bFf = el('a', 'text-decoration:none;border:1px solid rgba(59,130,246,0.35);border-radius:8px;padding:4px 8px;font-size:9px;font-weight:900;background:rgba(59,130,246,0.14);color:#3B82F6', '🌐 FF ↗');
        bFf.href = 'https://forexfactory.com'; bFf.target = '_blank';
        lnkGroup.appendChild(bTv); lnkGroup.appendChild(bFf);
        topPlan.appendChild(lnkGroup);
wrap.appendChild(topPlan);


        var card = el('div', 'padding:12px;border-radius:16px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;flex-direction:column;gap:10px');

        var curRow = el('div', 'display:flex;flex-direction:column;gap:4px');
        curRow.appendChild(el('span', 'font-size:9.5px;font-weight:800;opacity:0.7', 'Currency:'));
        var curBar = el('div', 'display:grid;grid-template-columns:repeat(5,1fr);gap:4px');
        var syms = new Array('$', '€', '£', '₹', '¥');
        for (var ci = 0; ci < syms.length; ci++) {
          (function(sy) {
            var act = curSym === sy;
            var bc = el('button', 'border:none;border-radius:8px;padding:6px;font-size:12px;font-weight:900;cursor:pointer;background:' + (act ? '#F97316' : 'rgba(125,125,125,0.14)') + ';color:' + (act ? '#fff' : 'inherit'), sy);
            bc.onclick = function() { setVal('vz_dc_cur', sy); renderApp(); };
            curBar.appendChild(bc);
          })(syms.slice(ci, ci + 1).pop());
        }
        curRow.appendChild(curBar); card.appendChild(curRow);

        var pBox = el('div', 'display:flex;flex-direction:column;gap:4px');
        pBox.appendChild(el('span', 'font-size:9.5px;font-weight:800;opacity:0.7', 'Principal amount:'));
        var pWrap = el('div', 'display:flex;align-items:center;border:1px solid ' + borderCol + ';border-radius:10px;overflow:hidden;background:rgba(125,125,125,0.06)');
        pWrap.appendChild(el('span', 'padding:8px 11px;font-size:13px;font-weight:900;background:rgba(125,125,125,0.12)', curSym));
        var pInp = el('input', 'flex:1;padding:8px 10px;border:none;background:transparent;color:inherit;font-size:14px;font-weight:900;outline:none');
        pInp.type = 'number'; pInp.step = '1'; pInp.value = String(pAmt);
        pInp.onchange = function() { var v = parseFloat(pInp.value); if (!isNaN(v) && v > 0) { setVal('vz_dc_prin', String(v)); renderApp(); } };
        pWrap.appendChild(pInp); pBox.appendChild(pWrap); card.appendChild(pBox);

        var rBox = el('div', 'display:flex;flex-direction:column;gap:4px');
        rBox.appendChild(el('span', 'font-size:9.5px;font-weight:800;opacity:0.7', 'Rate (%):'));
        var rGrid = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:6px');
        var rWrap = el('div', 'display:flex;align-items:center;border:1px solid ' + borderCol + ';border-radius:10px;padding:0 10px;background:rgba(125,125,125,0.06)');
        var rInp = el('input', 'width:100%;padding:8px 0;border:none;background:transparent;color:inherit;font-size:14px;font-weight:900;outline:none');
        rInp.type = 'number'; rInp.step = '0.5'; rInp.value = String(rPct);
        rInp.onchange = function() { var v = parseFloat(rInp.value); if (!isNaN(v) && v >= 0) { setVal('vz_dc_rate', String(v)); renderApp(); } };
        rWrap.appendChild(rInp); rWrap.appendChild(el('span', 'font-size:12px;font-weight:900;opacity:0.6', '%'));
        var bFreq = el('button', 'border:1px solid ' + borderCol + ';border-radius:10px;padding:8px 10px;font-size:12px;font-weight:800;cursor:pointer;background:rgba(125,125,125,0.1);color:inherit;text-transform:lowercase', rFreq + ' ▾');
        bFreq.onclick = function() { var nf = rFreq === 'daily' ? 'weekly' : (rFreq === 'weekly' ? 'monthly' : 'daily'); setVal('vz_dc_freq', nf); renderApp(); };
        rGrid.appendChild(rWrap); rGrid.appendChild(bFreq); rBox.appendChild(rGrid); card.appendChild(rBox);

        var ymdGrid = el('div', 'display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px');
        function mkYmd(lbl, val, kName) {
          var w = el('div', 'display:flex;flex-direction:column;gap:3px');
          w.appendChild(el('span', 'font-size:9.5px;font-weight:800;opacity:0.7', lbl));
          var i = el('input', 'width:100%;padding:7px 9px;border-radius:9px;border:1px solid ' + borderCol + ';background:rgba(125,125,125,0.06);color:inherit;font-size:13px;font-weight:900;box-sizing:border-box;outline:none');
          i.type = 'number'; i.min = '0'; i.value = String(val);
          i.onchange = function() { var v = parseInt(i.value, 10); if (!isNaN(v) && v >= 0) { setVal(kName, String(v)); renderApp(); } };
          w.appendChild(i); return w;
        }
        ymdGrid.appendChild(mkYmd('Years:', dY, 'vz_dc_y'));
        ymdGrid.appendChild(mkYmd('Months:', dM, 'vz_dc_m'));
        ymdGrid.appendChild(mkYmd('Days:', dD, 'vz_dc_d'));
        card.appendChild(ymdGrid);

        var wkRiGrid = el('div', 'display:grid;grid-template-columns:1.2fr 1fr;gap:8px');
        var wkCol = el('div', 'display:flex;flex-direction:column;gap:4px');
        wkCol.appendChild(el('span', 'font-size:9px;font-weight:800;opacity:0.7', 'Include all days of week?'));
        var wkBtns = el('div', 'display:grid;grid-template-columns:1fr 1fr;border-radius:9px;overflow:hidden;border:1px solid ' + borderCol);
        var bYes = el('button', 'border:none;padding:7px;font-size:11px;font-weight:900;cursor:pointer;background:' + (incWk === 'YES' ? '#F97316' : 'rgba(125,125,125,0.1)') + ';color:' + (incWk === 'YES' ? '#fff' : 'inherit'), 'Yes');
        var bNo = el('button', 'border:none;padding:7px;font-size:11px;font-weight:900;cursor:pointer;background:' + (incWk === 'NO' ? '#F97316' : 'rgba(125,125,125,0.1)') + ';color:' + (incWk === 'NO' ? '#fff' : 'inherit'), 'No');
        bYes.onclick = function() { setVal('vz_dc_wk', 'YES'); renderApp(); };
        bNo.onclick = function() { setVal('vz_dc_wk', 'NO'); renderApp(); };
        wkBtns.appendChild(bYes); wkBtns.appendChild(bNo); wkCol.appendChild(wkBtns);

        var riCol = el('div', 'display:flex;flex-direction:column;gap:4px');
        riCol.appendChild(el('span', 'font-size:9px;font-weight:800;opacity:0.7', 'Daily reinvest rate'));
        var bRe = el('button', 'border:1px solid ' + borderCol + ';border-radius:9px;padding:7px 9px;font-size:11.5px;font-weight:900;cursor:pointer;background:rgba(125,125,125,0.1);color:inherit', reinvP + '% ▾');
        bRe.onclick = function() { var nr = reinvP === 100 ? 80 : (reinvP === 80 ? 75 : (reinvP === 75 ? 50 : (reinvP === 50 ? 25 : 100))); setVal('vz_dc_reinv', String(nr)); renderApp(); };
        riCol.appendChild(bRe);
        wkRiGrid.appendChild(wkCol); wkRiGrid.appendChild(riCol); card.appendChild(wkRiGrid);

        var cCol = el('div', 'display:flex;flex-direction:column;gap:4px');
        cCol.appendChild(el('span', 'font-size:9px;font-weight:800;opacity:0.7', 'Additional contributions: (optional)'));
        var cTabs = el('div', 'display:grid;grid-template-columns:1fr 1fr 1fr;border-radius:9px;overflow:hidden;border:1px solid ' + borderCol);
        var cOpts = new Array({ k: 'NONE', lb: 'None' }, { k: 'DEP', lb: 'Deposits' }, { k: 'WD', lb: 'Withdrawals' });
        for (var oi = 0; oi < cOpts.length; oi++) {
          (function(co) {
            var act = contribMode === co.k;
            var bc = el('button', 'border:none;padding:7px 4px;font-size:10.5px;font-weight:900;cursor:pointer;background:' + (act ? '#F97316' : 'rgba(125,125,125,0.1)') + ';color:' + (act ? '#fff' : 'inherit'), co.lb);
            bc.onclick = function() { setVal('vz_dc_cmode', co.k); renderApp(); };
            cTabs.appendChild(bc);
          })(cOpts.slice(oi, oi + 1).pop());
        }
        cCol.appendChild(cTabs);
        if (contribMode !== 'NONE') {
          var cInRow = el('div', 'display:flex;align-items:center;gap:6px;margin-top:4px');
          cInRow.appendChild(el('span', 'font-size:10px;font-weight:800;opacity:0.75', (contribMode === 'DEP' ? 'Monthly Deposit (' : 'Monthly Withdrawal (') + curSym + '):'));
          var cInp = el('input', 'width:90px;padding:5px 8px;border-radius:8px;border:1px solid ' + borderCol + ';background:rgba(125,125,125,0.08);color:inherit;font-size:12px;font-weight:900');
          cInp.type = 'number'; cInp.value = String(contribAmt);
          cInp.onchange = function() { var v = parseFloat(cInp.value); if (!isNaN(v) && v >= 0) { setVal('vz_dc_camt', String(v)); renderApp(); } };
          cInRow.appendChild(cInp); cCol.appendChild(cInRow);
        }
        card.appendChild(cCol);

        var dtRow = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:2px');
        var dtLeft = el('div', 'display:flex;flex-direction:column;gap:3px;flex:1');
        var dtLblRow = el('div', 'display:flex;align-items:center;gap:6px');
        dtLblRow.appendChild(el('span', 'font-size:9.5px;font-weight:800;opacity:0.7', 'Start date?'));
        var bToday = el('button', 'border:none;background:transparent;color:#F97316;font-size:9.5px;font-weight:900;text-decoration:underline;cursor:pointer;padding:0', 'today');
        bToday.onclick = function() { setVal('vz_dc_sdate', new Date().toISOString().slice(0, 10)); renderApp(); };
        dtLblRow.appendChild(bToday); dtLeft.appendChild(dtLblRow);
        var dtInp = el('input', 'padding:7px 9px;border-radius:9px;border:1px solid ' + borderCol + ';background:rgba(125,125,125,0.06);color:inherit;font-size:12px;font-weight:800');
        dtInp.type = 'date'; dtInp.value = sDate;
        dtInp.onchange = function() { if (dtInp.value) { setVal('vz_dc_sdate', dtInp.value); renderApp(); } };
        dtLeft.appendChild(dtInp);
        var bCalc = el('button', 'border:none;border-radius:10px;padding:11px 16px;font-size:12px;font-weight:900;cursor:pointer;background:#65A30D;color:#fff;align-self:flex-end', 'Calculate');
        bCalc.onclick = function() { renderApp(); vzToast('Calculated!', false); };
        dtRow.appendChild(dtLeft); dtRow.appendChild(bCalc); card.appendChild(dtRow);
        wrap.appendChild(card);

        var startObj = new Date(sDate + 'T00:00:00');
        if (isNaN(startObj.getTime())) startObj = new Date();
        var endObj = new Date(startObj.getTime());
        endObj.setFullYear(endObj.getFullYear() + dY);
        endObj.setMonth(endObj.getMonth() + dM);
        endObj.setDate(endObj.getDate() + dD);
        var totalCalDays = Math.max(1, Math.round((endObj.getTime() - startObj.getTime()) / 86400000));

        var bal = pAmt, totProfit = 0, totWithdrawn = 0, lastMonth = startObj.getMonth();
        var rows = new Array();
        var stepInterval = totalCalDays > 90 ? 30 : 1;

        for (var d = 1; d <= totalCalDays; d++) {
          var curD = new Date(startObj.getTime() + (d * 86400000));
          var dow = curD.getDay();
          var isWeekend = (dow === 0 || dow === 6);
          if (curD.getMonth() !== lastMonth) {
            if (contribMode === 'DEP') bal += contribAmt;
            else if (contribMode === 'WD') bal = Math.max(0, bal - contribAmt);
            lastMonth = curD.getMonth();
          }
          var dayGain = 0;
          if (incWk === 'YES' || !isWeekend) {
            if (rFreq === 'daily') dayGain = (bal * rPct) / 100;
            else if (rFreq === 'weekly' && d % 7 === 0) dayGain = (bal * rPct) / 100;
            else if (rFreq === 'monthly' && d % 30 === 0) dayGain = (bal * rPct) / 100;
          }
          var reinvPart = (dayGain * reinvP) / 100;
          var wdPart = dayGain - reinvPart;
          bal += reinvPart;
          totProfit += dayGain;
          totWithdrawn += wdPart;

          if (d % stepInterval === 0 || d === totalCalDays) {
            rows.push({
                       dt: curD.getFullYear() + '-' + String(curD.getMonth() + 1).padStart(2, '0') + '-' + String(curD.getDate()).padStart(2, '0'),

              gain: dayGain,
              cumP: totProfit,
              endB: bal
            });
          }
        }

        var resCard = el('div', 'padding:13px 14px;border-radius:16px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;flex-direction:column;gap:8px');
        var resTop = el('div', 'display:flex;justify-content:space-between;align-items:center');
        var rL = el('div');
        rL.appendChild(el('div', 'font-size:9px;font-weight:900;opacity:0.6', 'FINAL BALANCE (' + endObj.toISOString().slice(0, 10) + ')'));
        rL.appendChild(el('div', 'font-size:18px;font-weight:900;margin-top:2px;color:#10B981', curSym + bal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })));
        var rR = el('div', 'text-align:right');
        rR.appendChild(el('div', 'font-size:9px;font-weight:900;opacity:0.6', 'TOTAL PROFIT'));
        rR.appendChild(el('div', 'font-size:14px;font-weight:900;margin-top:2px;color:#F97316', '+' + curSym + totProfit.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })));
        if (totWithdrawn > 0) rR.appendChild(el('div', 'font-size:9px;font-weight:800;opacity:0.75', 'Withdrawn: ' + curSym + totWithdrawn.toFixed(2)));
        resTop.appendChild(rL); resTop.appendChild(rR); resCard.appendChild(resTop);
        wrap.appendChild(resCard);

        var tCard = el('div', 'padding:10px 12px;border-radius:16px;background:' + bgCard + ';border:1px solid ' + borderCol + ';display:flex;flex-direction:column;gap:4px');
        var th = el('div', 'display:grid;grid-template-columns:76px 1fr 1fr 1fr;padding-bottom:6px;border-bottom:1px solid ' + borderCol + ';font-size:8.5px;font-weight:900;opacity:0.65');
        th.appendChild(el('span', '', 'DATE')); th.appendChild(el('span', 'text-right', 'PROFIT')); th.appendChild(el('span', 'text-right', 'TOTAL')); th.appendChild(el('span', 'text-right', 'BALANCE'));
        tCard.appendChild(th);

        for (var ri = 0; ri < rows.length; ri++) {
          var rw = rows[ri];
          var rl = el('div', 'display:grid;grid-template-columns:76px 1fr 1fr 1fr;align-items:center;padding:5px 0;border-bottom:1px dashed ' + borderCol + ';font-size:10px');
          rl.appendChild(el('span', 'font-weight:800;opacity:0.75', rw.dt));
          rl.appendChild(el('span', 'font-weight:800;text-align:right;color:#10B981', '+' + rw.gain.toLocaleString('en-US', { maximumFractionDigits: 1 })));
          rl.appendChild(el('span', 'font-weight:800;text-align:right;color:#F97316', rw.cumP.toLocaleString('en-US', { maximumFractionDigits: 0 })));
          rl.appendChild(el('span', 'font-weight:900;text-align:right', curSym + rw.endB.toLocaleString('en-US', { maximumFractionDigits: 0 })));
          tCard.appendChild(rl);
        }
        wrap.appendChild(tCard);
      }

      root.appendChild(wrap);


        var navBg = isDark ? 'rgba(15,23,42,0.92)' : 'rgba(255,255,255,0.96)';
    var navBorder = isDark ? 'rgba(148,163,184,0.18)' : 'rgba(15,23,42,0.1)';
    var nav = el('div', 'position:fixed;bottom:12px;left:12px;right:12px;max-width:456px;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:6px;border-radius:20px;background:' + navBg + ';backdrop-filter:blur(12px);border:1px solid ' + navBorder + ';box-shadow:0 8px 24px rgba(0,0,0,' + (isDark ? '0.45' : '0.08') + ');z-index:999');
    var navItems = new Array(
      { k: 'guard', ic: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>', lb: L.tGuard },
      { k: 'levels', ic: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="15" y2="12"/><line x1="3" y1="18" x2="19" y2="18"/><circle cx="19" cy="12" r="2"/></svg>', lb: L.tLevels },
      { k: 'jurnal', ic: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>', lb: L.tJurnal },
      { k: 'news', ic: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>', lb: 'Plan' }

    );
    for (var nv = 0; nv < navItems.length; nv++) {
      (function(ni) {
        var active = tab === ni.k;
        var actBg = isDark ? 'rgba(59,130,246,0.22)' : 'rgba(37,99,235,0.12)';
        var actCol = isDark ? '#60A5FA' : '#2563EB';
        var inactCol = isDark ? '#94A3B8' : '#64748B';
        var nb = el('button', 'border:none;border-radius:14px;padding:7px 4px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:10px;font-weight:800;background:' + (active ? actBg : 'transparent') + ';color:' + (active ? actCol : inactCol));
        var icSpan = el('span', 'display:flex;align-items:center;justify-content:center;height:18px');
        icSpan.innerHTML = ni.ic;
        nb.appendChild(icSpan);
        nb.appendChild(el('span', '', ni.lb));
        nb.onclick = function() { setVal(KEYS.TAB, ni.k); renderApp(); };
        nav.appendChild(nb);
      })(navItems.slice(nv, nv + 1).pop());
    }

    root.appendChild(nav);
      // MESIN AUTO-TRANSLATE MENYELURUH (6 BAHASA) + PEMBARUAN PANDUAN
    if (langCode !== 'en' || true) {
      var dictAll = {
        id: {
          'PAIR': 'PASANGAN', 'ENTRY / RUNNING (MT5)': 'ENTRY / HARGA SAAT INI', 'HIGH': 'TERTINGGI (HIGH)', 'LOW': 'TERENDAH (LOW)', 'CLOSE (D1)': 'PENUTUPAN (D1)',
          'GUARD CONSISTENCY SCORE': 'SKOR KONSISTENSI DISIPLIN', 'RECOVERY SHIELD': 'PERISAI PEMULIHAN', 'EQUITY CURVE (GROWTH)': 'KURVA EKUITAS (PERTUMBUHAN)',
          'P/L PER TRADE': 'PROFIT/LOSS PER TRANSAKSI', 'SESSION PERFORMANCE': 'PERFORMA PER SESI', 'DAILY P/L CALENDAR': 'KALENDER HARIAN P/L',
          'TRADE HISTORY': 'RIWAYAT TRANSAKSI', 'BACKUP & RESTORE DATA': 'CADANGKAN & PULIHKAN DATA', 'Copy Backup': 'Salin Backup', 'Restore Data': 'Pulihkan Data',
          'Paste MT5': 'Tempel MT5', '+ Manual Entry': '+ Input Manual', 'Import MT5': 'Impor MT5'
        },
        en: {
          'Des ': 'Dec ', 'Jan ': 'Jan ', 'Feb ': 'Feb ', 'Mar ': 'Mar ', 'Apr ': 'Apr ', 'Mei ': 'May ', 'Jun ': 'Jun ', 'Jul ': 'Jul ', 'Agu ': 'Aug ', 'Sep ': 'Sep ', 'Okt ': 'Oct ', 'Nov ': 'Nov ',
          'Sesi Asia': 'Asian Session', 'Sesi London': 'London Session', 'Sesi New York': 'New York Session'
        },
        ja: {
          'PAIR': '通貨ペア', 'ENTRY / RUNNING (MT5)': 'エントリー / 現在値', 'HIGH': '高値 (HIGH)', 'LOW': '安値 (LOW)', 'CLOSE (D1)': '終値 (D1)',
          'GUARD CONSISTENCY SCORE': '規律一貫性スコア', 'RECOVERY SHIELD': 'リカバリーシールド', 'EQUITY CURVE (GROWTH)': '資産曲線 (推移)',
          'P/L PER TRADE': 'トレード別損益', 'SESSION PERFORMANCE': 'セッション別成績', 'DAILY P/L CALENDAR': '日次損益カレンダー',
          'TRADE HISTORY': '取引履歴', 'BACKUP & RESTORE DATA': 'バックアップと復元', 'Copy Backup': 'バックアップコピー', 'Restore Data': 'データ復元',
          'Paste MT5': 'MT5貼付', '+ Manual Entry': '+ 手動入力', 'Import MT5': 'MT5読込', 'Des ': '12月 ', 'Sesi Asia': 'アジア時間', 'Sesi London': 'ロンドン時間', 'Sesi New York': 'NY時間'
        },
        zh: {
          'PAIR': '交易品种', 'ENTRY / RUNNING (MT5)': '入场 / 当前价格', 'HIGH': '最高价 (HIGH)', 'LOW': '最低价 (LOW)', 'CLOSE (D1)': '收盘价 (D1)',
          'GUARD CONSISTENCY SCORE': '风控纪律评分', 'RECOVERY SHIELD': '回撤保护盾', 'EQUITY CURVE (GROWTH)': '资金净值曲线',
          'P/L PER TRADE': '单笔盈亏分布', 'SESSION PERFORMANCE': '交易时段表现', 'DAILY P/L CALENDAR': '每日盈亏日历',
          'TRADE HISTORY': '历史交易记录', 'BACKUP & RESTORE DATA': '数据备份与恢复', 'Copy Backup': '复制备份', 'Restore Data': '恢复数据',
          'Paste MT5': '粘贴MT5', '+ Manual Entry': '+ 手动录入', 'Import MT5': '导入MT5', 'Des ': '12月 ', 'Sesi Asia': '亚洲盘', 'Sesi London': '伦敦盘', 'Sesi New York': '美盘'
        },
        ru: {
          'PAIR': 'ВАЛЮТНАЯ ПАРА', 'ENTRY / RUNNING (MT5)': 'ВХОД / ТЕКУЩАЯ ЦЕНА', 'HIGH': 'МАКСИМУМ', 'LOW': 'МИНИМУМ', 'CLOSE (D1)': 'ЗАКРЫТИЕ (D1)',
          'GUARD CONSISTENCY SCORE': 'ОЦЕНКА ДИСЦИПЛИНЫ', 'RECOVERY SHIELD': 'ЩИТ ВОССТАНОВЛЕНИЯ', 'EQUITY CURVE (GROWTH)': 'КРИВАЯ КАПИТАЛА',
          'P/L PER TRADE': 'ПРИБЫЛЬ/УБЫТОК ПО СДЕЛКАМ', 'SESSION PERFORMANCE': 'РЕЗУЛЬТАТ ПО СЕССИЯМ', 'DAILY P/L CALENDAR': 'КАЛЕНДАРЬ P/L',
          'TRADE HISTORY': 'ИСТОРИЯ СДЕЛОК', 'BACKUP & RESTORE DATA': 'РЕЗЕРВНОЕ КОПИРОВАНИЕ', 'Copy Backup': 'Копировать бэкап', 'Restore Data': 'Восстановить',
          'Paste MT5': 'Вставить MT5', '+ Manual Entry': '+ Вручную', 'Import MT5': 'Импорт MT5', 'Des ': 'Дек ', 'Sesi Asia': 'Азия', 'Sesi London': 'Лондон', 'Sesi New York': 'Нью-Йорк'
        },
        es: {
          'PAIR': 'PAR / ACTIVO', 'ENTRY / RUNNING (MT5)': 'ENTRADA / PRECIO ACTUAL', 'HIGH': 'MÁXIMO', 'LOW': 'MÍNIMO', 'CLOSE (D1)': 'CIERRE (D1)',
          'GUARD CONSISTENCY SCORE': 'PUNTAJE DE DISCIPLINA', 'RECOVERY SHIELD': 'ESCUDO DE RECUPERACIÓN', 'EQUITY CURVE (GROWTH)': 'CURVA DE CAPITAL',
          'P/L PER TRADE': 'GANANCIA/PÉRDIDA POR TRADE', 'SESSION PERFORMANCE': 'RENDIMIENTO POR SESIÓN', 'DAILY P/L CALENDAR': 'CALENDARIO DIARIO P/L',
          'TRADE HISTORY': 'HISTORIAL DE OPERACIONES', 'BACKUP & RESTORE DATA': 'RESPALDO Y RESTAURACIÓN', 'Copy Backup': 'Copiar Respaldo', 'Restore Data': 'Restaurar',
          'Paste MT5': 'Pegar MT5', '+ Manual Entry': '+ Manual', 'Import MT5': 'Importar MT5', 'Des ': 'Dic ', 'Sesi Asia': 'Sesión Asia', 'Sesi London': 'Sesión Londres', 'Sesi New York': 'Sesión NY'
        }
      };
      var activeMap = dictAll[langCode] || {};
            var sMap = { id: 'JURNAL TRADING & RISIKO', ja: 'トレード日誌 & リスク管理', zh: '交易日志与风险控制', ru: 'ТОРГОВЫЙ ЖУРНАЛ И РИСК', es: 'DIARIO DE TRADING Y RIESGO' };
      var rMap = { id: 'Atur Ulang', ja: 'リセット', zh: '重置', ru: 'Сброс', es: 'Reiniciar' };
      if (sMap[langCode]) activeMap['TRADE JOURNAL & RISK'] = sMap[langCode];
      if (rMap[langCode]) activeMap['Reset'] = rMap[langCode];

      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
      var tNode;
      while ((tNode = walker.nextNode())) {
        var orig = tNode.nodeValue;
        if (!orig || !orig.trim()) continue;
        var updated = orig;
        for (var k in activeMap) {
          if (Object.prototype.hasOwnProperty.call(activeMap, k) && updated.indexOf(k) !== -1) {
            updated = updated.split(k).join(activeMap[k]);
          }
        }
        if (updated !== orig) tNode.nodeValue = updated;
      }
              TR_DICT['disalin ke clipboard!'] = { en: 'copied to clipboard!', ja: 'クリップボードにコピーしました！', zh: '已复制到剪贴板！', ru: 'скопировано в буфер!', es: '¡copiado al portapapeles!' };
        TR_DICT['disalin!'] = { en: 'copied!', ja: 'コピー完了！', zh: '已复制！', ru: 'скопировано!', es: '¡copiado!' };
        TR_DICT['SIAP ENTRY!'] = { en: 'READY TO ENTER!', ja: 'エントリー準備完了！', zh: '准备入场！', ru: 'ГОТОВО К ВХОДУ!', es: '¡LISTO PARA ENTRAR!' };
        TR_DICT['Centang kedua konfirmasi di atas dulu!'] = { en: 'Check both confirmations above first!', ja: '先に上の2つの確認にチェックを入れてください！', zh: '请先勾选上方两项确认！', ru: 'Сначала отметьте оба пункта выше!', es: '¡Marca ambas confirmaciones arriba primero!' };
        TR_DICT['Transaksi diperbarui'] = { en: 'Trade updated', ja: '取引を更新しました', zh: '交易已更新', ru: 'Сделка обновлена', es: 'Operación actualizada' };
        TR_DICT['Transaksi dihapus'] = { en: 'Trade deleted', ja: '取引を削除しました', zh: '交易已删除', ru: 'Сделка удалена', es: 'Operación eliminada' };
        TR_DICT['Saldo Guard disinkronkan ke Jurnal'] = { en: 'Guard balance synced to Journal', ja: 'ガード残高を日誌と同期しました', zh: '风控余额已同步至日志', ru: 'Баланс Guard синхронизирован с журналом', es: 'Saldo Guard sincronizado con el Diario' };
        TR_DICT['DAILY RISK SHIELD (HARI INI)'] = { en: 'DAILY RISK SHIELD (TODAY)', ja: '日次リスクシールド（本日）', zh: '每日风险护盾（今日）', ru: 'ДНЕВНОЙ ЩИТ РИСКА (СЕГОДНЯ)', es: 'ESCUDO DE RIESGO DIARIO (HOY)' };
        TR_DICT['P/L Hari Ini:'] = { en: 'Today P/L:', ja: '本日の損益:', zh: '今日盈亏:', ru: 'P/L за сегодня:', es: 'P/L de Hoy:' };
        TR_DICT['↻ Jurnal'] = { en: '↻ Journal', ja: '↻ 日誌同期', zh: '↻ 同步日志', ru: '↻ Журнал', es: '↻ Diario' };
        TR_DICT['TRADE MANUAL'] = { en: 'MANUAL TRADE', ja: '手動トレード', zh: '手动交易', ru: 'РУЧНАЯ СДЕЛКА', es: 'OPERACIÓN MANUAL' };
        TR_DICT['SWAP / KOMISI'] = { en: 'SWAP / COMMISSION', ja: 'スワップ / 手数料', zh: '隔夜利息 / 手续费', ru: 'СВОП / КОМИССИЯ', es: 'SWAP / COMISIÓN' };
        TR_DICT['Deposits'] = { en: 'Deposits', ja: '追加入金', zh: '追加存款', ru: 'Пополнения', es: 'Depósitos' };
        TR_DICT['Withdrawals'] = { en: 'Withdrawals', ja: '出金', zh: '提取资金', ru: 'Снятия', es: 'Retiros' };
        TR_DICT['today'] = { en: 'today', ja: '今日', zh: '今天', ru: 'сегодня', es: 'hoy' };
        TR_DICT['DATE'] = { en: 'DATE', ja: '日付', zh: '日期', ru: 'ДАТА', es: 'FECHA' };
        TR_DICT['PROFIT'] = { en: 'PROFIT', ja: '利益', zh: '利润', ru: 'ПРИБЫЛЬ', es: 'GANANCIA' };
        TR_DICT['BALANCE'] = { en: 'BALANCE', ja: '残高', zh: '余额', ru: 'БАЛАНС', es: 'SALDO' };
        TR_DICT['Plan'] = { id: 'Rencana', en: 'Plan', ja: 'プラン', zh: '计划', ru: 'План', es: 'Plan' };
                TR_DICT['NET P/L'] = { en: 'NET P/L', ja: '純損益', zh: '净盈亏', ru: 'ЧИСТЫЙ P/L', es: 'P/L NETO' };

        TR_DICT['SALDO AWAL (KETUK UBAH)'] = { en: 'INITIAL BALANCE (TAP TO EDIT)', ja: '初期残高（タップで変更）', zh: '初始余额（点击修改）', ru: 'НАЧ. БАЛАНС (НАЖМИТЕ)', es: 'SALDO INICIAL (TOCAR EDITAR)' };
        TR_DICT['SALDO AKHIR (NET)'] = { en: 'ENDING BALANCE (NET)', ja: '最終純残高 (NET)', zh: '期末净余额 (NET)', ru: 'ИТОГОВЫЙ БАЛАНС (NET)', es: 'SALDO FINAL (NETO)' };
        TR_DICT['Biaya Swap/Komisi:'] = { en: 'Swap/Commission Fee:', ja: 'スワップ/手数料:', zh: '隔夜利息/手续费:', ru: 'Своп/Комиссия:', es: 'Cargo Swap/Comisión:' };
        TR_DICT['SKOR KONSISTENSI DISIPLIN'] = { en: 'DISCIPLINE CONSISTENCY SCORE', ja: '規律一貫性スコア', zh: '纪律一致性评分', ru: 'ИНДЕКС ДИСЦИПЛИНЫ', es: 'PUNTUACIÓN DE DISCIPLINA' };
        TR_DICT['PERISAI PEMULIHAN'] = { en: 'RECOVERY SHIELD', ja: 'リカバリーシールド', zh: '回撤恢复护盾', ru: 'ЩИТ ВОССТАНОВЛЕНИЯ', es: 'ESCUDO DE RECUPERACIÓN' };
        TR_DICT['daily'] = { id: 'harian', en: 'daily', ja: '日次', zh: '每日', ru: 'ежедневно', es: 'diario' };
        TR_DICT['weekly'] = { id: 'mingguan', en: 'weekly', ja: '週次', zh: '每周', ru: 'еженедельно', es: 'semanal' };
        TR_DICT['monthly'] = { id: 'bulanan', en: 'monthly', ja: '月次', zh: '每月', ru: 'ежемесячно', es: 'mensual' };
        TR_DICT['yearly'] = { id: 'tahunan', en: 'yearly', ja: '年次', zh: '每年', ru: 'ежегодно', es: 'anual' };
        TR_DICT['Yes'] = { id: 'Ya', en: 'Yes', ja: 'はい', zh: '是', ru: 'Да', es: 'Sí' };
        TR_DICT['No'] = { id: 'Tidak', en: 'No', ja: 'いいえ', zh: '否', ru: 'Нет', es: 'No' };
        TR_DICT['None'] = { id: 'Tidak ada', en: 'None', ja: 'なし', zh: '无', ru: 'Нет', es: 'Ninguno' };
        TR_DICT['WIN RATE'] = { en: 'WIN RATE', ja: '勝率', zh: '胜率', ru: 'ВИНРЕЙТ', es: 'TASA ACIERTO' };
        TR_DICT['Asia ('] = { en: 'Asia (', ja: 'アジア時間 (', zh: '亚洲时段 (', ru: 'Азия (', es: 'Asia (' };
        TR_DICT['London ('] = { en: 'London (', ja: 'ロンドン時間 (', zh: '伦敦时段 (', ru: 'Лондон (', es: 'Londres (' };
        TR_DICT['Overlap ('] = { en: 'Overlap (', ja: '重複コア時間 (', zh: '重叠时段 (', ru: 'Перекрытие (', es: 'Solapamiento (' };
        TR_DICT['New York ('] = { en: 'New York (', ja: 'NY時間 (', zh: '纽约时段 (', ru: 'Нью-Йорк (', es: 'Nueva York (' };

        if (!window._vzToastWrapped && typeof vzToast === 'function') {
          var origToast = vzToast;
          vzToast = function(msg, isErr) {
            var lc = localStorage.getItem('tg2_lang') || 'id';
            origToast(trAll6(String(msg || ''), lc), isErr);
          };
          window._vzToastWrapped = true;
        }
        sweepLang6();
        if (!window._vzObs6) {
          window._vzObs6 = new MutationObserver(function() { sweepLang6(); });
          window._vzObs6.observe(document.body, { childList: true, subtree: true });
        }
        if (btnGuide) {
          btnGuide.onclick = function() {
            var lc = localStorage.getItem('tg2_lang') || 'id';
            var gList = GUIDE_6[lc] || GUIDE_6.id;
            var titles = { id: '📘 PANDUAN LENGKAP VELTZ', en: '📘 VELTZ COMPLETE GUIDE', ja: '📘 VELTZ 完全操作ガイド', zh: '📘 VELTZ 完整使用指南', ru: '📘 ПОЛНОЕ РУКОВОДСТВО VELTZ', es: '📘 GUÍA COMPLETA DE VELTZ' };
            var ovG = el('div', 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.78);display:flex;align-items:center;justify-content:center;padding:14px');
            var bxG = el('div', 'width:100%;max-width:360px;max-height:82vh;overflow-y:auto;background:' + bgCard + ';border:1px solid ' + borderCol + ';border-radius:16px;padding:16px;display:flex;flex-direction:column;gap:10px');
            var topG = el('div', 'display:flex;justify-content:space-between;align-items:center');
            topG.appendChild(el('div', 'font-size:13px;font-weight:900;color:#60A5FA', titles[lc] || titles.id));
            var clsG = el('button', 'border:none;border-radius:8px;padding:4px 9px;font-size:11px;font-weight:900;cursor:pointer;background:rgba(239,68,68,0.18);color:#EF4444', '✕');
            clsG.onclick = function() { document.body.removeChild(ovG); };
            topG.appendChild(clsG); bxG.appendChild(topG);
            for (var gi = 0; gi < gList.length; gi++) {
              var sec = el('div', 'padding:10px 12px;border-radius:12px;background:rgba(125,125,125,0.08);border:1px solid ' + borderCol);
              sec.appendChild(el('div', 'font-size:11px;font-weight:900;color:#10B981;margin-bottom:4px', gList[gi][0]));
              var bd = el('div', 'font-size:10px;line-height:1.55;opacity:0.88;white-space:pre-line', gList[gi][1]);
              sec.appendChild(bd); bxG.appendChild(sec);
            }
            ovG.appendChild(bxG); document.body.appendChild(ovG);
          };
        }

}

 }
  renderApp();
  setInterval(function() {
    var cb = document.getElementById('v2ClockBadge');
    if (cb) {
      var L = LANGS[getStr(KEYS.LANG, 'id')] || LANGS.id;
      cb.textContent = getClock(L);
    }
  }, 1000);
})();
