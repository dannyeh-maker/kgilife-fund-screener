import type { Config, Context } from "@netlify/edge-functions";

interface FundRecord {
  code: string;
  name: string;
  type: "國內" | "ETF" | "類全委" | "境外";
  curr: string;
  freq: "月配" | "季配" | "半年配" | "年配" | "日配";
  inc: string;
  nav10y: number;
  total10y: number;
  y1: number;
  y3: number;
  status: string;
  note?: string;
}

const FUNDS: FundRecord[] = [
  // A. 國內投信基金 (6)
  { code: "ACCS04", name: "景順全球科技基金", type: "國內", curr: "台幣", freq: "年配", inc: "1996/11/18", nav10y: 442.63, total10y: 449.08, y1: 13.67, y3: 90.00, status: "正常" },
  { code: "ACIC1001", name: "野村全球高股息基金季配型新臺幣計價", type: "國內", curr: "台幣", freq: "季配", inc: "2007/10/01", nav10y: 94.91, total10y: 152.03, y1: 25.67, y3: 85.32, status: "正常" },
  { code: "ACIC1801", name: "野村亞太高股息基金季配型新臺幣計價", type: "國內", curr: "台幣", freq: "季配", inc: "2007/10/01", nav10y: 70.66, total10y: 98.32, y1: 26.59, y3: 68.80, status: "正常" },
  { code: "ACDD49", name: "安聯四季雙收入息組合基金-B類型(月配息)-人民幣", type: "國內", curr: "人民幣", freq: "月配", inc: "2015/06/09", nav10y: 45.45, total10y: 85.17, y1: 1.29, y3: 28.61, status: "正常" },
  { code: "ACKY19", name: "元大全球不動產證券化基金(B)-配息型", type: "國內", curr: "台幣", freq: "月配", inc: "2005/06/02", nav10y: 32.67, total10y: 63.48, y1: 16.29, y3: 37.54, status: "正常" },
  { code: "ACTI27", name: "聯博亞太多重資產基金-AD類型(新台幣)", type: "國內", curr: "台幣", freq: "月配", inc: "2014/11/27", nav10y: 21.47, total10y: 95.49, y1: 21.21, y3: 76.77, status: "正常" },

  // B. ETF (13)
  { code: "0052.TW", name: "富邦台灣科技指數證券投資信託基金", type: "ETF", curr: "台幣", freq: "年配", inc: "2006/08/28", nav10y: 828.36, total10y: 1190.38, y1: 60.52, y3: 246.98, status: "正常" },
  { code: "QQQ", name: "邱比－那斯達克100指數基金(QQQ)", type: "ETF", curr: "美元", freq: "季配", inc: "1999/03/10", nav10y: 461.54, total10y: 506.51, y1: 5.55, y3: 72.37, status: "正常" },
  { code: "0050.TW", name: "元大台灣卓越50指數基金", type: "ETF", curr: "台幣", freq: "半年配", inc: "2003/06/25", nav10y: 442.33, total10y: 639.35, y1: 58.13, y3: 214.65, status: "正常" },
  { code: "006208.TW", name: "富邦台灣采吉50證券投資信託基金", type: "ETF", curr: "台幣", freq: "半年配", inc: "2012/06/22", nav10y: 435.35, total10y: 659.20, y1: 58.43, y3: 215.74, status: "正常" },
  { code: "VOO", name: "Vanguard S&P 500 ETF", type: "ETF", curr: "美元", freq: "季配", inc: "2010/09/07", nav10y: 229.89, total10y: 290.66, y1: 7.59, y3: 65.65, status: "正常" },
  { code: "SPY", name: "SPDR標普500指數ETF", type: "ETF", curr: "美元", freq: "季配", inc: "1993/01/22", nav10y: 229.45, total10y: 287.86, y1: 7.53, y3: 65.31, status: "正常" },
  { code: "DIA", name: "鑽石－道瓊工業指數基金(DIA)", type: "ETF", curr: "美元", freq: "月配", inc: "1998/01/14", nav10y: 164.05, total10y: 220.08, y1: 7.48, y3: 46.67, status: "正常" },
  { code: "VT", name: "Vanguard全世界股票ETF", type: "ETF", curr: "美元", freq: "季配", inc: "2008/06/24", nav10y: 148.70, total10y: 208.56, y1: 8.56, y3: 61.38, status: "正常" },
  { code: "0056.TW", name: "元大台灣高股息基金", type: "ETF", curr: "台幣", freq: "季配", inc: "2007/12/13", nav10y: 109.83, total10y: 331.66, y1: 46.96, y3: 86.60, status: "正常" },
  { code: "IEV", name: "ISHARES歐洲ETF", type: "ETF", curr: "美元", freq: "半年配", inc: "2000/07/25", nav10y: 87.07, total10y: 150.60, y1: 8.04, y3: 50.97, status: "正常" },
  { code: "83188.HK", name: "華夏滬深300指數ETF", type: "ETF", curr: "人民幣", freq: "年配", inc: "2012/07/17", nav10y: 16.13, total10y: 14.21, y1: -11.82, y3: 16.99, status: "正常" },
  { code: "83118.HK", name: "嘉實MSCI中國A股指數ETF", type: "ETF", curr: "人民幣", freq: "年配", inc: "2012/10/12", nav10y: 11.03, total10y: 5.27, y1: -12.05, y3: 9.01, status: "正常" },
  { code: "82822.HK", name: "CSOP富時中國A50ETF", type: "ETF", curr: "人民幣", freq: "年配", inc: "2012/08/28", nav10y: 9.96, total10y: 8.32, y1: -15.89, y3: 7.91, status: "正常" },

  // C. 類全委帳戶 (2)
  { code: "TFFD", name: "瀚亞享富全權委託管理帳戶(美元)", type: "類全委", curr: "美元", freq: "年配", inc: "2012/05/15", nav10y: 53.53, total10y: 80.97, y1: 2.29, y3: 24.09, status: "正常", note: "10年累計提減 9 次（$2.7988/單位），淨值 10.20→15.66" },
  { code: "TFSJ", name: "瀚亞享鑫全權委託管理帳戶(美元)", type: "類全委", curr: "美元", freq: "月配", inc: "2015/09/07", nav10y: 3.13, total10y: 64.72, y1: -1.24, y3: 11.80, status: "正常", note: "10年累計提減 120 次（$5.7160/單位），淨值 9.28→9.57" },

  // D. 境外基金 (59)
  { code: "JFZ72", name: "摩根基金－美國企業成長基金 - JPM 美國企業成長(美元)－A股(分派)", type: "境外", curr: "美元", freq: "年配", inc: "2000/10/20", nav10y: 360.68, total10y: 370.01, y1: -8.45, y3: 46.63, status: "正常" },
  { code: "FLZ07", name: "富蘭克林高科技基金美元A股", type: "境外", curr: "美元", freq: "年配", inc: "1968/01/01", nav10y: 275.15, total10y: 350.32, y1: -5.61, y3: 56.20, status: "正常" },
  { code: "TLZ55", name: "安聯東方入息基金-A配息類股(美元)", type: "境外", curr: "美元", freq: "年配", inc: "2003/11/03", nav10y: 183.21, total10y: 203.01, y1: 7.50, y3: 51.31, status: "正常" },
  { code: "FTZ29", name: "富達基金—義大利基金 (A股歐元)", type: "境外", curr: "歐元", freq: "年配", inc: "1990/10/01", nav10y: 180.30, total10y: 205.76, y1: 15.14, y3: 70.77, status: "正常" },
  { code: "MAM14", name: "宏利環球基金-印度股票基金AA股", type: "境外", curr: "美元", freq: "年配", inc: "2006/11/30", nav10y: 179.27, total10y: 181.81, y1: 5.50, y3: 24.14, status: "正常" },
  { code: "MAM08", name: "宏利環球基金-美國股票基金AA股", type: "境外", curr: "美元", freq: "年配", inc: "2007/11/19", nav10y: 174.46, total10y: 176.88, y1: 4.07, y3: 42.10, status: "正常" },
  { code: "FTZ25", name: "富達基金—南歐基金 (A股歐元)", type: "境外", curr: "歐元", freq: "年配", inc: "1990/10/01", nav10y: 166.81, total10y: 179.65, y1: 17.99, y3: 97.78, status: "正常" },
  { code: "FTZ08", name: "富達基金—日本股票ESG基金(A股日圓)", type: "境外", curr: "日圓", freq: "年配", inc: "1990/10/01", nav10y: 166.78, total10y: 168.18, y1: 15.02, y3: 54.40, status: "正常" },
  { code: "FTZ66", name: "富達基金—全球金融服務基金 (A股歐元)", type: "境外", curr: "歐元", freq: "年配", inc: "2000/09/01", nav10y: 149.27, total10y: 156.78, y1: 13.49, y3: 60.94, status: "正常" },
  { code: "PLZ01", name: "霸菱亞洲增長基金-A類美元配息型", type: "境外", curr: "美元", freq: "年配", inc: "1987/02/03", nav10y: 145.43, total10y: 148.28, y1: 12.42, y3: 69.27, status: "正常" },
  { code: "GSF06", name: "晉達環球策略基金─環球策略股票基金C收益股份", type: "境外", curr: "美元", freq: "年配", inc: "2000/06/30", nav10y: 141.88, total10y: 144.61, y1: 4.95, y3: 55.34, status: "正常" },
  { code: "FTZ27", name: "富達基金—德國基金 (A股歐元)", type: "境外", curr: "歐元", freq: "年配", inc: "1990/10/01", nav10y: 126.74, total10y: 131.87, y1: 10.13, y3: 55.20, status: "正常" },
  { code: "TLZ57", name: "安聯全球永續發展基金-A配息類股(美元)", type: "境外", curr: "美元", freq: "年配", inc: "2003/01/02", nav10y: 121.59, total10y: 138.19, y1: -1.86, y3: 20.68, status: "正常" },
  { code: "HSZ06", name: "匯豐環球投資基金─印度股票 AD", type: "境外", curr: "美元", freq: "年配", inc: "1996/02/29", nav10y: 116.00, total10y: 117.23, y1: -1.43, y3: 17.52, status: "正常" },
  { code: "PLZ07", name: "霸菱全球新興市場基金-A類美元配息型", type: "境外", curr: "美元", freq: "年配", inc: "1992/02/24", nav10y: 110.03, total10y: 117.30, y1: 12.21, y3: 61.92, status: "正常" },
  { code: "TLZ45", name: "安聯全球生物科技基金-A配息類股(歐元)", type: "境外", curr: "歐元", freq: "年配", inc: "1998/01/09", nav10y: 109.45, total10y: 129.21, y1: 30.18, y3: 67.17, status: "正常" },
  { code: "TLZ06", name: "安聯全球資源基金-A配息類股(歐元)", type: "境外", curr: "歐元", freq: "年配", inc: "1983/07/25", nav10y: 107.30, total10y: 141.18, y1: 12.08, y3: 62.26, status: "正常" },
  { code: "FTZ60", name: "富達基金－歐盟50基金 (A股歐元)", type: "境外", curr: "歐元", freq: "年配", inc: "1996/10/08", nav10y: 105.83, total10y: 169.24, y1: 10.80, y3: 52.12, status: "正常" },
  { code: "JFZ24", name: "摩根基金－歐洲基金 - JPM 歐洲(美元)－A股(分派)", type: "境外", curr: "美元", freq: "年配", inc: "2001/06/01", nav10y: 104.57, total10y: 152.36, y1: 5.40, y3: 49.46, status: "正常" },
  { code: "JFH01", name: "摩根基金－大中華基金 - JPM 大中華(美元)－A股(分派)(已撤銷核備)", type: "境外", curr: "美元", freq: "年配", inc: "2001/05/18", nav10y: 103.43, total10y: 105.00, y1: -5.56, y3: 41.86, status: "已撤銷核備" },
  { code: "FTZ05", name: "富達基金—美國基金 (A股美元)", type: "境外", curr: "美元", freq: "年配", inc: "1990/10/01", nav10y: 93.35, total10y: 94.53, y1: 6.26, y3: 28.08, status: "正常" },
  { code: "FTZ30", name: "富達基金—瑞士基金 (A股瑞士法郎)", type: "境外", curr: "瑞郎", freq: "年配", inc: "1995/02/13", nav10y: 92.13, total10y: 95.21, y1: 20.35, y3: 38.63, status: "正常" },
  { code: "FLZ08", name: "富蘭克林高成長基金A股", type: "境外", curr: "美元", freq: "季配", inc: "1987/01/14", nav10y: 86.99, total10y: 197.66, y1: 8.52, y3: 39.40, status: "正常" },
  { code: "FLZ06", name: "富蘭克林成長基金A股", type: "境外", curr: "美元", freq: "年配", inc: "1948/03/31", nav10y: 84.79, total10y: 252.39, y1: 3.91, y3: 48.84, status: "正常" },
  { code: "FTZ10", name: "富達基金—太平洋基金 (A股美元)", type: "境外", curr: "美元", freq: "年配", inc: "1994/01/10", nav10y: 84.62, total10y: 86.16, y1: 5.26, y3: 50.17, status: "正常" },
  { code: "FTZ23", name: "富達基金—歐洲小型企業基金 (A股歐元)", type: "境外", curr: "歐元", freq: "年配", inc: "1995/12/01", nav10y: 78.73, total10y: 83.60, y1: 9.94, y3: 30.40, status: "正常" },
  { code: "FTZ22", name: "富達基金—歐洲基金 (A股歐元)", type: "境外", curr: "歐元", freq: "年配", inc: "1990/10/01", nav10y: 72.69, total10y: 93.11, y1: 13.02, y3: 43.40, status: "正常" },
  { code: "PLZ49", name: "霸菱歐洲精選信託基金-A類歐元配息型", type: "境外", curr: "歐元", freq: "半年配", inc: "2001/08/15", nav10y: 72.34, total10y: 84.04, y1: 12.58, y3: 29.80, status: "正常" },
  { code: "IOF70", name: "瀚亞投資-全球價值股票基金Admc1(美元穩定月配)", type: "境外", curr: "美元", freq: "月配", inc: "2014/02/14", nav10y: 65.50, total10y: 133.09, y1: 10.69, y3: 63.95, status: "正常" },
  { code: "CTZJ3", name: "景順環球股票收益基金A-穩定月配息股 美元", type: "境外", curr: "美元", freq: "月配", inc: "2014/12/10", nav10y: 61.54, total10y: 177.27, y1: 15.57, y3: 59.66, status: "正常" },
  { code: "PYZF4", name: "施羅德環球基金系列-環球收益股票(美元)A1-月配固定", type: "境外", curr: "美元", freq: "月配", inc: "2005/07/29", nav10y: 57.74, total10y: 116.73, y1: 19.04, y3: 55.20, status: "正常" },
  { code: "SHZN6", name: "貝萊德全球股票收益基金 A6 美元 (穩定配息)", type: "境外", curr: "美元", freq: "月配", inc: "2012/02/01", nav10y: 52.56, total10y: 101.50, y1: 2.61, y3: 33.55, status: "正常" },
  { code: "PLZ11", name: "霸菱大東協基金-A類美元配息型", type: "境外", curr: "美元", freq: "年配", inc: "2008/08/01", nav10y: 51.17, total10y: 66.89, y1: -2.97, y3: 25.27, status: "正常" },
  { code: "FLZ04", name: "富蘭克林公用事業基金美元A1股(暫停申購)", type: "境外", curr: "美元", freq: "季配", inc: "1948/09/30", nav10y: 49.53, total10y: 166.00, y1: 6.47, y3: 60.10, status: "暫停申購" },
  { code: "JFH02", name: "摩根基金－中國基金 - JPM 中國(美元)－A股(分派)", type: "境外", curr: "美元", freq: "年配", inc: "1994/07/04", nav10y: 41.59, total10y: 42.55, y1: -19.50, y3: 12.42, status: "正常" },
  { code: "FLZ36", name: "富蘭克林坦伯頓全球平衡基金美元A(Qdis)股", type: "境外", curr: "美元", freq: "月配", inc: "1994/06/01", nav10y: 37.13, total10y: 94.77, y1: 14.51, y3: 48.62, status: "正常" },
  { code: "FTZ13", name: "富達基金—東協基金 (A股美元)", type: "境外", curr: "美元", freq: "年配", inc: "1990/10/01", nav10y: 31.28, total10y: 49.10, y1: -3.93, y3: 23.28, status: "正常" },
  { code: "FTZ61", name: "富達基金—永續發展全球存股優勢基金 (A股歐元)", type: "境外", curr: "歐元", freq: "年配", inc: "1999/09/01", nav10y: 29.81, total10y: 74.00, y1: 18.90, y3: 51.27, status: "正常" },
  { code: "FLZ28", name: "富蘭克林坦伯頓拉丁美洲基金美元A(Ydis)股(暫停申購)", type: "境外", curr: "美元", freq: "年配", inc: "1991/02/28", nav10y: 23.06, total10y: 62.21, y1: -1.75, y3: 19.81, status: "暫停申購" },
  { code: "TLZ76", name: "安聯歐洲高息股票基金-AM穩定月收類股(美元避險)", type: "境外", curr: "美元", freq: "月配", inc: "2013/10/02", nav10y: 19.86, total10y: 135.88, y1: 23.58, y3: 62.34, status: "正常" },
  { code: "FLZ13", name: "富蘭克林坦伯頓成長基金 A股", type: "境外", curr: "美元", freq: "年配", inc: "1954/11/29", nav10y: 18.98, total10y: 81.22, y1: -0.17, y3: 35.35, status: "正常" },
  { code: "SHZT9", name: "貝萊德全球智慧數據股票入息基金A6 美元", type: "境外", curr: "美元", freq: "月配", inc: "2014/10/08", nav10y: 11.36, total10y: 135.49, y1: 12.57, y3: 51.86, status: "正常" },
  { code: "ALBA4", name: "聯博-新興市場多元收益基金AD月配級別美元", type: "境外", curr: "美元", freq: "月配", inc: "2013/03/21", nav10y: 11.31, total10y: 86.33, y1: 10.24, y3: 59.77, status: "正常" },
  { code: "FTZ31", name: "富達基金-歐洲多重資產收益基金(A股歐元)", type: "境外", curr: "歐元", freq: "年配", inc: "1994/10/17", nav10y: 9.17, total10y: 35.21, y1: 4.53, y3: 20.78, status: "正常" },
  { code: "FLZ12", name: "富蘭克林坦伯頓世界基金A股", type: "境外", curr: "美元", freq: "年配", inc: "1978/01/17", nav10y: 9.07, total10y: 97.20, y1: 1.32, y3: 51.61, status: "正常" },
  { code: "JFZA4", name: "摩根基金－亞太入息基金 - JPM亞太入息(美元)－A股(每月派息)", type: "境外", curr: "美元", freq: "月配", inc: "2012/05/25", nav10y: 5.79, total10y: 63.47, y1: 4.58, y3: 36.09, status: "正常" },
  { code: "FLZ38", name: "富蘭克林坦伯頓美元短期票券基金美元A(Mdis)股", type: "境外", curr: "美元", freq: "月配", inc: "1994/06/01", nav10y: 1.34, total10y: 25.52, y1: 3.69, y3: 13.61, status: "正常" },
  { code: "FLZ11", name: "富蘭克林貨幣市場(暫停申購)", type: "境外", curr: "美元", freq: "日配", inc: "1976/05/01", nav10y: 0.00, total10y: 18.89, y1: 3.32, y3: 12.54, status: "暫停申購" },
  { code: "JFZA5", name: "摩根投資基金－多重收益基金(美元對沖) - A股(每月派息)", type: "境外", curr: "美元", freq: "月配", inc: "2012/08/31", nav10y: -2.73, total10y: 63.77, y1: 5.14, y3: 29.94, status: "正常" },
  { code: "JFZA3", name: "摩根投資基金－多重收益基金(美元對沖) - A股(每季派息)", type: "境外", curr: "美元", freq: "季配", inc: "2012/01/13", nav10y: -3.06, total10y: 64.12, y1: 5.15, y3: 30.00, status: "正常" },
  { code: "FTZ18", name: "富達基金—泰國基金 (A股美元)", type: "境外", curr: "美元", freq: "年配", inc: "1990/10/01", nav10y: -3.18, total10y: 9.97, y1: 14.56, y3: 17.45, status: "正常" },
  { code: "SHZ94", name: "貝萊德環球政府債券基金 A3 美元", type: "境外", curr: "美元", freq: "月配", inc: "2003/09/01", nav10y: -5.03, total10y: 9.65, y1: -1.00, y3: 7.75, status: "正常" },
  { code: "CTZG0", name: "景順亞洲資產配置基金A-月配息股 美元", type: "境外", curr: "美元", freq: "月配", inc: "2013/06/19", nav10y: -5.26, total10y: 14.26, y1: 2.52, y3: 26.63, status: "正常" },
  { code: "SHZM1", name: "貝萊德世界債券基金 A3 美元", type: "境外", curr: "美元", freq: "月配", inc: "2004/04/02", nav10y: -5.64, total10y: 15.33, y1: -0.86, y3: 9.62, status: "正常" },
  { code: "ALBJ2", name: "聯博-全球靈活收益基金AT級別美元", type: "境外", curr: "美元", freq: "月配", inc: "2012/02/03", nav10y: -5.76, total10y: 12.47, y1: -0.15, y3: 8.40, status: "正常" },
  { code: "SHZ98", name: "貝萊德美元非投資等級債券基金 A3 美元(暫停申購)", type: "境外", curr: "美元", freq: "月配", inc: "2003/09/01", nav10y: -6.29, total10y: 52.32, y1: 0.01, y3: 19.58, status: "暫停申購" },
  { code: "SHZ93", name: "貝萊德環球非投資等級債券基金 A3 美元", type: "境外", curr: "美元", freq: "月配", inc: "2007/06/08", nav10y: -6.31, total10y: 50.03, y1: 0.17, y3: 19.97, status: "正常" },
  { code: "SHZL3", name: "貝萊德新興市場債券基金A3美元", type: "境外", curr: "美元", freq: "月配", inc: "2004/10/01", nav10y: -8.08, total10y: 38.06, y1: -0.23, y3: 26.47, status: "正常" },
  { code: "JFZ75", name: "摩根基金-美國複合收益債券基金-A股(分派)", type: "境外", curr: "美元", freq: "年配", inc: "2000/09/15", nav10y: -9.14, total10y: 12.63, y1: -1.83, y3: 8.96, status: "正常" },
];

export default async (request: Request, context: Context) => {
  const url = new URL(request.url);
  const freq = url.searchParams.get("freq");
  const type = url.searchParams.get("type");
  const curr = url.searchParams.get("curr");
  const q = url.searchParams.get("q")?.trim().toLowerCase();
  const excludeClosed = url.searchParams.get("excludeClosed") !== "false";
  const minNav10yRaw = url.searchParams.get("minNav10y");
  const minNav10y = minNav10yRaw !== null ? Number(minNav10yRaw) : -10;
  const sort = url.searchParams.get("sort") ?? "nav10y_desc";

  let items = FUNDS.filter((f) => {
    if (freq && f.freq !== freq) return false;
    if (type && f.type !== type) return false;
    if (curr && f.curr !== curr) return false;
    if (excludeClosed && f.status !== "正常") return false;
    if (!Number.isNaN(minNav10y) && f.nav10y < minNav10y) return false;
    if (q && !`${f.code} ${f.name} ${f.type} ${f.curr} ${f.freq}`.toLowerCase().includes(q)) {
      return false;
    }
    return true;
  });

  items = [...items].sort((a, b) => {
    if (sort === "total10y_desc") return b.total10y - a.total10y;
    if (sort === "y3_desc") return b.y3 - a.y3;
    if (sort === "y1_desc") return b.y1 - a.y1;
    return b.nav10y - a.nav10y;
  });

  return Response.json(
    {
      source: "https://kgilife.moneydj.com/",
      asOf: "2026-12-04",
      basis: "原幣計價",
      totalQualifying: FUNDS.length,
      count: items.length,
      region: context.server?.region ?? null,
      items,
    },
    {
      headers: {
        "cache-control": "public, s-maxage=3600",
        "access-control-allow-origin": "*",
      },
    }
  );
};

export const config: Config = {
  path: "/api/funds",
  method: "GET",
  cache: "manual",
};
