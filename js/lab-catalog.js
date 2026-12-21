/* Danh mục toàn bộ thí nghiệm Hóa học & Vật lí cấp 3 — VLCM
   Mỗi thí nghiệm: chú thích đầy đủ + 1 tham số kéo thanh trượt + kết quả tính theo công thức.
   Animation vẽ bằng canvas theo 'kind', không dùng thư viện ngoài. */
(function () {
    function f(x, d) {
        if (d === undefined) d = 2;
        var s = Number(x).toFixed(d); if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, ''); return s.replace('.', ',');
    }
    window.VLCM_LAB_CATALOG = [
        {id:'hoa10-pha-dung-dich',name:'Pha dung dịch NaCl có nồng độ xác định',subject:'Hóa học',grade:'10',kind:'beaker',apparatus:'Cân, cốc thủy tinh, bình định mức 250 mL, đũa thủy tinh.',principle:'Nồng độ mol C = n/V; khối lượng cần cân m = C·V·M (M NaCl = 58,5 g/mol).',steps:'Cân NaCl → hòa tan trong ít nước cất → chuyển vào bình định mức → thêm nước tới vạch 250 mL → lắc đều',observation:'Muối tan hết tạo dung dịch trong suốt, không màu.',safety:'Không dùng nước máy; đọc vạch định mức ngang tầm mắt.',param:{label:'Nồng độ cần pha',min:0.1,max:2,step:0.1,value:0.5,unit:'mol/L'},result:function(v){return `Cần cân <b>${f(v*0.25*58.5)} g NaCl</b> cho 250 mL dung dịch ${f(v,1)} mol/L.`;}},
        {id:'hoa10-chi-thi',name:'Nhận biết acid – base bằng chất chỉ thị',subject:'Hóa học',grade:'10',kind:'color',apparatus:'Ống nghiệm, quỳ tím, phenolphtalein, dung dịch HCl và NaOH loãng.',principle:'Quỳ tím hóa đỏ trong acid, hóa xanh trong base; phenolphtalein hóa hồng trong base.',steps:'Nhỏ dung dịch vào ống nghiệm → thêm vài giọt chỉ thị → quan sát màu',observation:'Acid làm quỳ đỏ, base làm quỳ xanh và phenolphtalein hồng.',safety:'HCl, NaOH gây ăn mòn; đeo kính bảo hộ.',param:{label:'pH của dung dịch',min:0,max:14,step:1,value:7,unit:''},result:function(v){return `pH = ${v}: dung dịch <b>${v<7?'có tính acid':v>7?'có tính base':'trung tính'}</b>, quỳ tím ${v<7?'hóa đỏ':v>7?'hóa xanh':'không đổi màu'}.`;}},
        {id:'hoa10-zn-hcl',name:'Kẽm tác dụng với acid hydrochloric',subject:'Hóa học',grade:'10',kind:'bubbles',apparatus:'Ống nghiệm, viên kẽm, dung dịch HCl 1M, que đóm.',principle:'Zn + 2HCl → ZnCl₂ + H₂↑; 1 mol Zn tạo 1 mol H₂ (24,79 L ở đkc).',steps:'Cho Zn vào ống nghiệm → rót HCl → quan sát bọt khí → đưa que đóm đang cháy tới miệng ống',observation:'Bọt khí sủi mạnh, kẽm tan dần; khí H₂ cháy với tiếng nổ nhỏ.',safety:'H₂ dễ cháy nổ; không dùng lượng lớn, tránh xa ngọn lửa khi thu khí.',param:{label:'Khối lượng Zn',min:0.65,max:6.5,step:0.65,value:1.3,unit:'g'},result:function(v){return `${f(v)} g Zn tạo <b>${f(v/65*24.79)} L H₂</b> ở điều kiện chuẩn.`;}},
        {id:'hoa10-dieu-che-o2',name:'Điều chế oxygen từ KMnO₄',subject:'Hóa học',grade:'10',kind:'bubbles',apparatus:'Ống nghiệm chịu nhiệt, KMnO₄, đèn cồn, chậu nước, ống dẫn khí.',principle:'2KMnO₄ →(t°) K₂MnO₄ + MnO₂ + O₂↑; 2 mol KMnO₄ tạo 1 mol O₂.',steps:'Cho KMnO₄ vào ống nghiệm → đun nóng → thu khí bằng cách đẩy nước → thử bằng que đóm còn tàn đỏ',observation:'Khí không màu thoát ra; que đóm bùng cháy trở lại.',safety:'Ống nghiệm nóng gây bỏng; rút ống dẫn khỏi nước trước khi tắt đèn.',param:{label:'Khối lượng KMnO₄',min:1.58,max:15.8,step:1.58,value:3.16,unit:'g'},result:function(v){return `${f(v)} g KMnO₄ tạo <b>${f(v/158/2*24.79)} L O₂</b> ở điều kiện chuẩn.`;}},
        {id:'hoa10-nhan-biet-halide',name:'Nhận biết ion Cl⁻, Br⁻, I⁻ bằng AgNO₃',subject:'Hóa học',grade:'10',kind:'beaker',apparatus:'Ống nghiệm, dung dịch NaCl, NaBr, NaI, AgNO₃, HNO₃ loãng.',principle:'Ag⁺ + X⁻ → AgX↓: AgCl trắng, AgBr vàng nhạt, AgI vàng đậm.',steps:'Rót từng dung dịch muối vào ống nghiệm → nhỏ AgNO₃ → quan sát màu kết tủa',observation:'Kết tủa trắng (Cl⁻), vàng nhạt (Br⁻), vàng đậm (I⁻).',safety:'AgNO₃ làm đen da; tránh tiếp xúc trực tiếp.',param:{label:'Thể tích NaCl 0,1M',min:5,max:50,step:5,value:25,unit:'mL'},result:function(v){return `Kết tủa AgCl tạo thành: <b>${f(v/1000*0.1*143.5,3)} g</b>.`;}},
        {id:'hoa10-cl2-tay-mau',name:'Tính tẩy màu của nước chlorine',subject:'Hóa học',grade:'10',kind:'color',apparatus:'Bình chứa khí Cl₂, giấy màu ẩm, nước cất.',principle:'Cl₂ + H₂O ⇌ HCl + HClO; HClO có tính oxi hóa mạnh làm mất màu chất hữu cơ.',steps:'Đưa giấy màu ẩm vào bình Cl₂ → quan sát sau vài phút',observation:'Giấy màu nhạt dần rồi mất màu.',safety:'Cl₂ rất độc; chỉ làm trong tủ hút, lượng nhỏ.',param:{label:'Thời gian tiếp xúc',min:1,max:10,step:1,value:5,unit:'phút'},result:function(v){return `Sau ${v} phút, màu giấy <b>${v<3?'nhạt đi rõ rệt':'gần như mất hẳn'}</b> do HClO oxi hóa chất màu.`;}},
        {id:'hoa10-toc-do-nhiet-do',name:'Ảnh hưởng của nhiệt độ đến tốc độ phản ứng',subject:'Hóa học',grade:'10',kind:'beaker',apparatus:'Cốc thủy tinh, dung dịch Na₂S₂O₃, HCl loãng, nhiệt kế, đồng hồ bấm giờ.',principle:'Nhiệt độ tăng làm tăng số va chạm hiệu quả; thường tăng 10 °C tốc độ tăng khoảng 2–4 lần.',steps:'Trộn Na₂S₂O₃ với HCl ở các nhiệt độ khác nhau → bấm giờ đến khi dung dịch đục che mất dấu chữ thập',observation:'Nhiệt độ càng cao, dung dịch càng nhanh đục do lưu huỳnh kết tủa.',safety:'SO₂ sinh ra gây khó thở; làm nơi thoáng khí.',param:{label:'Nhiệt độ dung dịch',min:20,max:60,step:5,value:30,unit:'°C'},result:function(v){return `Ở ${v} °C, tốc độ phản ứng gấp khoảng <b>${f(Math.pow(2,(v-20)/10),1)} lần</b> so với 20 °C (quy tắc gần đúng).`;}},
        {id:'hoa11-can-bang-no2',name:'Cân bằng hóa học NO₂ ⇌ N₂O₄',subject:'Hóa học',grade:'11',kind:'gas',apparatus:'Ống thủy tinh kín chứa NO₂, cốc nước đá, cốc nước nóng.',principle:'2NO₂ (nâu đỏ) ⇌ N₂O₄ (không màu); phản ứng thuận tỏa nhiệt nên làm lạnh cân bằng chuyển dịch sang phải.',steps:'Ngâm ống vào nước đá → quan sát màu → ngâm vào nước nóng → quan sát lại',observation:'Lạnh: màu nâu nhạt dần; nóng: màu nâu đậm trở lại.',safety:'NO₂ độc; ống phải kín, không mở nắp.',param:{label:'Nhiệt độ ống khí',min:0,max:80,step:10,value:20,unit:'°C'},result:function(v){return `Ở ${v} °C màu nâu <b>${v<20?'rất nhạt (nhiều N₂O₄)':v>50?'đậm (nhiều NO₂)':'trung bình'}</b>.`;}},
        {id:'hoa11-ph',name:'Đo pH của dung dịch acid mạnh',subject:'Hóa học',grade:'11',kind:'color',apparatus:'Máy đo pH hoặc giấy pH, dung dịch HCl các nồng độ.',principle:'pH = −log[H⁺]; pha loãng 10 lần thì pH tăng 1 đơn vị.',steps:'Nhúng giấy pH / điện cực vào dung dịch → đọc giá trị → pha loãng và đo lại',observation:'Nồng độ acid càng nhỏ, pH càng gần 7.',safety:'Rửa điện cực bằng nước cất sau mỗi lần đo.',param:{label:'Nồng độ HCl',min:0.001,max:0.1,step:0.001,value:0.01,unit:'mol/L'},result:function(v){return `pH = −log(${v}) = <b>${f(-Math.log10(v))}</b>.`;}},
        {id:'hoa11-chuan-do',name:'Chuẩn độ HCl bằng NaOH',subject:'Hóa học',grade:'11',kind:'beaker',apparatus:'Buret, bình tam giác, pipet 25 mL, phenolphtalein.',principle:'Tại điểm tương đương n(HCl) = n(NaOH); phenolphtalein chuyển hồng nhạt.',steps:'Pipet 25 mL HCl vào bình tam giác → thêm chỉ thị → nhỏ NaOH từ buret, lắc đều → dừng khi hồng nhạt bền',observation:'Dung dịch từ không màu chuyển hồng nhạt tại điểm cuối.',safety:'Đọc buret ngang tầm mắt; gần điểm cuối nhỏ từng giọt.',param:{label:'Thể tích NaOH 0,1M đã dùng',min:0,max:50,step:0.5,value:25,unit:'mL'},result:function(v){return `Nồng độ HCl tính được: <b>${f(v*0.1/25,3)} mol/L</b> (25 mL mẫu).`;}},
        {id:'hoa11-nh3-hcl',name:'Ammonia tác dụng với hydrogen chloride',subject:'Hóa học',grade:'11',kind:'bubbles',apparatus:'Hai đũa thủy tinh, dung dịch NH₃ đặc, HCl đặc.',principle:'NH₃ + HCl → NH₄Cl; khói trắng là các hạt muối NH₄Cl rất nhỏ.',steps:'Nhúng hai đũa vào hai dung dịch → đưa lại gần nhau (không chạm) → quan sát',observation:'Khói trắng xuất hiện giữa hai đầu đũa.',safety:'NH₃ và HCl đặc bốc khói gây kích ứng; làm trong tủ hút.',param:{label:'Khoảng cách hai đũa',min:1,max:10,step:1,value:3,unit:'cm'},result:function(v){return `Ở khoảng cách ${v} cm, khói trắng NH₄Cl <b>${v<=5?'xuất hiện rõ':'khó quan sát, cần đưa gần hơn'}</b>.`;}},
        {id:'hoa11-hno3-cu',name:'Đồng tác dụng với nitric acid đặc',subject:'Hóa học',grade:'11',kind:'bubbles',apparatus:'Ống nghiệm, mảnh đồng, HNO₃ đặc, tủ hút.',principle:'Cu + 4HNO₃(đặc) → Cu(NO₃)₂ + 2NO₂↑ + 2H₂O.',steps:'Cho đồng vào ống nghiệm → rót HNO₃ đặc trong tủ hút → quan sát khí và màu dung dịch',observation:'Khí nâu đỏ NO₂ thoát ra, dung dịch chuyển xanh lam.',safety:'NO₂ rất độc; bắt buộc làm trong tủ hút.',param:{label:'Khối lượng Cu',min:0.64,max:6.4,step:0.64,value:1.28,unit:'g'},result:function(v){return `${f(v)} g Cu tạo <b>${f(v/64*2*24.79)} L NO₂</b> ở điều kiện chuẩn.`;}},
        {id:'hoa11-h2so4-duong',name:'Sulfuric acid đặc với đường',subject:'Hóa học',grade:'11',kind:'flame',apparatus:'Cốc thủy tinh, đường saccharose, H₂SO₄ đặc.',principle:'H₂SO₄ đặc hút nước mạnh, than hóa đường; một phần C bị oxi hóa tạo CO₂, SO₂ làm khối than phồng lên.',steps:'Cho đường vào cốc → rót H₂SO₄ đặc → quan sát',observation:'Đường chuyển đen, khối than phồng xốp dâng lên, tỏa nhiều nhiệt.',safety:'H₂SO₄ đặc cực kì ăn mòn; đeo kính, găng tay, không chạm vào cốc nóng.',param:{label:'Khối lượng đường',min:5,max:50,step:5,value:20,unit:'g'},result:function(v){return `${f(v)} g saccharose chứa khoảng <b>${f(v*144/342,1)} g carbon</b> bị than hóa.`;}},
        {id:'hoa11-so2-tay-mau',name:'Sulfur dioxide làm mất màu nước bromine',subject:'Hóa học',grade:'11',kind:'color',apparatus:'Ống nghiệm, nước bromine, khí SO₂.',principle:'SO₂ + Br₂ + 2H₂O → H₂SO₄ + 2HBr; SO₂ thể hiện tính khử.',steps:'Sục SO₂ vào nước bromine → quan sát màu',observation:'Nước bromine từ vàng cam mất màu dần.',safety:'SO₂, Br₂ độc và ăn mòn; làm trong tủ hút.',param:{label:'Thể tích nước Br₂ 0,01M',min:10,max:100,step:10,value:50,unit:'mL'},result:function(v){return `Cần <b>${f(v/1000*0.01*24.79*1000,1)} mL SO₂</b> ở đkc để làm mất màu hoàn toàn.`;}},
        {id:'hoa11-co2-voi',name:'Carbon dioxide với nước vôi trong',subject:'Hóa học',grade:'11',kind:'beaker',apparatus:'Ống nghiệm, nước vôi trong Ca(OH)₂, ống dẫn khí CO₂.',principle:'CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O; dư CO₂ kết tủa tan thành Ca(HCO₃)₂.',steps:'Sục CO₂ từ từ vào nước vôi → quan sát đục → sục tiếp dư → quan sát trong lại',observation:'Nước vôi đục trắng, sục CO₂ dư thì trong trở lại.',safety:'Không sục quá mạnh làm bắn dung dịch kiềm.',param:{label:'Thể tích CO₂ (đkc)',min:0.1,max:2,step:0.1,value:0.5,unit:'L'},result:function(v){return `Lượng CaCO₃ tối đa tạo thành: <b>${f(v/24.79*100)} g</b> (nếu Ca(OH)₂ dư).`;}},
        {id:'hoa11-methane-chay',name:'Đốt cháy methane',subject:'Hóa học',grade:'11',kind:'flame',apparatus:'Bình chứa CH₄, que đóm, nước vôi trong.',principle:'CH₄ + 2O₂ → CO₂ + 2H₂O; sản phẩm làm đục nước vôi.',steps:'Đốt khí CH₄ ở đầu ống dẫn → úp cốc lạnh phía trên ngọn lửa → dẫn khí vào nước vôi',observation:'Ngọn lửa xanh nhạt, cốc đọng hơi nước, nước vôi đục.',safety:'CH₄ dễ cháy nổ khi trộn với không khí; kiểm tra rò rỉ.',param:{label:'Thể tích CH₄ (đkc)',min:0.5,max:5,step:0.5,value:1,unit:'L'},result:function(v){return `Đốt ${f(v,1)} L CH₄ cần <b>${f(v*2,1)} L O₂</b> và tạo ${f(v,1)} L CO₂ (cùng điều kiện).`;}},
        {id:'hoa11-ethene-br2',name:'Ethylene làm mất màu nước bromine',subject:'Hóa học',grade:'11',kind:'color',apparatus:'Ống nghiệm, nước bromine, khí C₂H₄.',principle:'C₂H₄ + Br₂ → C₂H₄Br₂ (phản ứng cộng vào liên kết đôi).',steps:'Sục C₂H₄ vào nước bromine → lắc nhẹ → quan sát',observation:'Nước bromine mất màu vàng cam.',safety:'Br₂ ăn mòn, độc; tránh hít hơi bromine.',param:{label:'Thể tích C₂H₄ (đkc)',min:0.1,max:1,step:0.1,value:0.25,unit:'L'},result:function(v){return `${f(v)} L C₂H₄ phản ứng vừa đủ với <b>${f(v/24.79*160)} g Br₂</b>.`;}},
        {id:'hoa11-ethyne-agno3',name:'Acetylene với AgNO₃/NH₃',subject:'Hóa học',grade:'11',kind:'beaker',apparatus:'Ống nghiệm, khí C₂H₂, dung dịch AgNO₃ trong NH₃.',principle:'C₂H₂ + 2AgNO₃ + 2NH₃ → Ag₂C₂↓ + 2NH₄NO₃ (alk-1-yne có phản ứng thế H đầu mạch).',steps:'Sục C₂H₂ vào dung dịch thuốc thử → quan sát kết tủa',observation:'Kết tủa vàng nhạt Ag₂C₂ xuất hiện.',safety:'Ag₂C₂ khô dễ nổ; hủy bằng acid loãng sau thí nghiệm, không để khô.',param:{label:'Thể tích C₂H₂ (đkc)',min:0.1,max:1,step:0.1,value:0.5,unit:'L'},result:function(v){return `Kết tủa Ag₂C₂ tạo thành: <b>${f(v/24.79*240)} g</b>.`;}},
        {id:'hoa11-phenol-br2',name:'Phenol tác dụng với nước bromine',subject:'Hóa học',grade:'11',kind:'beaker',apparatus:'Ống nghiệm, dung dịch phenol, nước bromine.',principle:'C₆H₅OH + 3Br₂ → C₆H₂Br₃OH↓ + 3HBr (thế vào vòng thơm hoạt hóa mạnh).',steps:'Nhỏ nước bromine vào dung dịch phenol → lắc → quan sát',observation:'Kết tủa trắng 2,4,6-tribromophenol xuất hiện.',safety:'Phenol độc, gây bỏng da; đeo găng tay.',param:{label:'Khối lượng phenol',min:0.47,max:4.7,step:0.47,value:0.94,unit:'g'},result:function(v){return `${f(v)} g phenol cần <b>${f(v/94*3*160)} g Br₂</b> và tạo ${f(v/94*331)} g kết tủa.`;}},
        {id:'hoa12-ester-hoa',name:'Phản ứng ester hóa',subject:'Hóa học',grade:'12',kind:'flame',apparatus:'Ống nghiệm, ethanol, acetic acid, H₂SO₄ đặc, đèn cồn, cốc nước lạnh.',principle:'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (xúc tác H₂SO₄ đặc, đun nóng).',steps:'Trộn acid + alcohol + vài giọt H₂SO₄ đặc → đun cách thủy → rót vào nước lạnh',observation:'Lớp chất lỏng nhẹ nổi trên mặt nước, mùi thơm trái cây.',safety:'H₂SO₄ đặc ăn mòn; đun cách thủy, không đun trực tiếp.',param:{label:'Thể tích ethanol',min:2,max:20,step:2,value:10,unit:'mL'},result:function(v){return `${v} mL ethanol (≈${f(v*0.789/46,3)} mol) tạo tối đa <b>${f(v*0.789/46*88,1)} g ethyl acetate</b> nếu hiệu suất 100%.`;}},
        {id:'hoa12-xa-phong',name:'Xà phòng hóa chất béo',subject:'Hóa học',grade:'12',kind:'beaker',apparatus:'Cốc thủy tinh, dầu ăn, dung dịch NaOH, bếp đun, NaCl bão hòa.',principle:'Chất béo + 3NaOH → glycerol + 3 muối sodium của acid béo (xà phòng).',steps:'Đun dầu với NaOH, khuấy đều → thêm NaCl bão hòa → lọc lấy xà phòng',observation:'Hỗn hợp sánh lại; xà phòng tách thành lớp rắn nổi lên.',safety:'NaOH nóng gây bỏng; khuấy tránh bắn.',param:{label:'Khối lượng dầu (tristearin)',min:8.9,max:89,step:8.9,value:17.8,unit:'g'},result:function(v){return `${f(v,1)} g tristearin cần <b>${f(v/890*3*40)} g NaOH</b> để xà phòng hóa hoàn toàn.`;}},
        {id:'hoa12-trang-bac',name:'Glucose tráng bạc (Tollens)',subject:'Hóa học',grade:'12',kind:'crystal',apparatus:'Ống nghiệm sạch, dung dịch glucose, thuốc thử Tollens, nồi nước ấm.',principle:'Aldehyde trong glucose khử Ag⁺ thành Ag kim loại bám thành ống nghiệm.',steps:'Trộn glucose với thuốc thử Tollens → ngâm nước ấm 60 °C → quan sát thành ống',observation:'Lớp bạc sáng bóng bám đều thành ống nghiệm.',safety:'Thuốc thử Tollens để lâu dễ nổ; pha mới và hủy ngay sau dùng.',param:{label:'Khối lượng glucose',min:0.9,max:9,step:0.9,value:1.8,unit:'g'},result:function(v){return `${f(v,1)} g glucose tạo tối đa <b>${f(v/180*2*108)} g Ag</b>.`;}},
        {id:'hoa12-tinh-bot-iot',name:'Tinh bột với iodine',subject:'Hóa học',grade:'12',kind:'color',apparatus:'Ống nghiệm, hồ tinh bột, dung dịch iodine, đèn cồn.',principle:'Iodine chui vào xoắn amylose tạo phức màu xanh tím; đun nóng phức bị phá vỡ.',steps:'Nhỏ iodine vào hồ tinh bột → quan sát → đun nóng → để nguội',observation:'Xanh tím đậm; đun nóng mất màu, nguội màu trở lại.',safety:'Cẩn thận ống nghiệm nóng.',param:{label:'Nồng độ hồ tinh bột',min:0.1,max:2,step:0.1,value:1,unit:'g/100mL'},result:function(v){return `Ở nồng độ ${f(v,1)} g/100 mL, màu xanh tím <b>${v<0.3?'nhạt':'đậm và rõ'}</b>.`;}},
        {id:'hoa12-biuret',name:'Nhận biết protein bằng phản ứng biuret',subject:'Hóa học',grade:'12',kind:'color',apparatus:'Ống nghiệm, lòng trắng trứng, NaOH, CuSO₄ loãng.',principle:'Liên kết peptide tạo phức với Cu²⁺ trong môi trường kiềm cho màu tím.',steps:'Thêm NaOH vào dung dịch protein → nhỏ vài giọt CuSO₄ → lắc nhẹ',observation:'Dung dịch chuyển màu tím đặc trưng.',safety:'NaOH ăn mòn; không nhỏ thừa CuSO₄ gây màu xanh che mất màu tím.',param:{label:'Thể tích lòng trắng trứng',min:1,max:10,step:1,value:5,unit:'mL'},result:function(v){return `${v} mL lòng trắng trứng chứa khoảng <b>${f(v*0.11,2)} g protein</b> cho phản ứng màu tím.`;}},
        {id:'hoa12-na-nuoc',name:'Sodium tác dụng với nước',subject:'Hóa học',grade:'12',kind:'bubbles',apparatus:'Chậu nước, mẩu Na nhỏ, phenolphtalein, kẹp gắp.',principle:'2Na + 2H₂O → 2NaOH + H₂↑; phản ứng tỏa nhiệt mạnh.',steps:'Thả mẩu Na nhỏ vào chậu nước có phenolphtalein → quan sát',observation:'Na nóng chảy thành giọt tròn chạy trên mặt nước, sủi bọt, nước hóa hồng.',safety:'Na phản ứng dữ dội, dễ cháy; chỉ dùng mẩu rất nhỏ, đeo kính bảo hộ.',param:{label:'Khối lượng Na',min:0.23,max:2.3,step:0.23,value:0.46,unit:'g'},result:function(v){return `${f(v)} g Na tạo <b>${f(v/23/2*24.79)} L H₂</b> ở đkc và ${f(v/23*40)} g NaOH.`;}},
        {id:'hoa12-al-naoh',name:'Nhôm tác dụng với dung dịch NaOH',subject:'Hóa học',grade:'12',kind:'bubbles',apparatus:'Ống nghiệm, lá nhôm, dung dịch NaOH.',principle:'2Al + 2NaOH + 2H₂O → 2NaAlO₂ + 3H₂↑ (Al là kim loại lưỡng tính).',steps:'Cho lá Al vào NaOH → quan sát bọt khí và lá nhôm tan dần',observation:'Bọt khí H₂ thoát ra, nhôm tan tạo dung dịch trong.',safety:'H₂ dễ cháy; NaOH ăn mòn.',param:{label:'Khối lượng Al',min:0.27,max:2.7,step:0.27,value:0.54,unit:'g'},result:function(v){return `${f(v)} g Al tạo <b>${f(v/27*1.5*24.79)} L H₂</b> ở điều kiện chuẩn.`;}},
        {id:'hoa12-fe-cuso4',name:'Sắt đẩy đồng khỏi dung dịch CuSO₄',subject:'Hóa học',grade:'12',kind:'crystal',apparatus:'Cốc thủy tinh, đinh sắt sạch, dung dịch CuSO₄.',principle:'Fe + CuSO₄ → FeSO₄ + Cu; Fe hoạt động hóa học mạnh hơn Cu.',steps:'Ngâm đinh sắt vào CuSO₄ → quan sát sau 10–15 phút',observation:'Lớp đồng đỏ bám trên đinh, màu xanh lam của dung dịch nhạt dần.',safety:'Rửa tay sau thí nghiệm; muối đồng độc với thủy sinh.',param:{label:'Khối lượng Fe phản ứng',min:0.56,max:5.6,step:0.56,value:1.12,unit:'g'},result:function(v){return `${f(v)} g Fe đẩy ra <b>${f(v/56*64)} g Cu</b>.`;}},
        {id:'hoa12-dien-phan-cuso4',name:'Điện phân dung dịch CuSO₄',subject:'Hóa học',grade:'12',kind:'electrolysis',apparatus:'Bình điện phân, điện cực graphite, nguồn điện một chiều, dung dịch CuSO₄.',principle:'Cathode: Cu²⁺ + 2e⁻ → Cu; anode: 2H₂O → O₂ + 4H⁺ + 4e⁻.',steps:'Lắp mạch điện phân → đóng điện → quan sát hai điện cực',observation:'Đồng đỏ bám ở cathode, bọt khí O₂ ở anode, màu xanh nhạt dần.',safety:'Không để hai điện cực chạm nhau gây chập mạch.',param:{label:'Cường độ dòng điện',min:0.5,max:5,step:0.5,value:2,unit:'A'},result:function(v){return `Điện phân 30 phút với I = ${f(v,1)} A thu được <b>${f(v*1800/(2*96500)*64)} g Cu</b> (định luật Faraday).`;}},
        {id:'hoa12-pin-zn-cu',name:'Pin điện hóa Zn – Cu (Daniell)',subject:'Hóa học',grade:'12',kind:'circuit',apparatus:'Cốc ZnSO₄, cốc CuSO₄, lá Zn, lá Cu, cầu muối, vôn kế.',principle:'Zn bị oxi hóa ở anode, Cu²⁺ bị khử ở cathode; E°pin ≈ 1,10 V.',steps:'Nhúng lá Zn vào ZnSO₄, lá Cu vào CuSO₄ → nối cầu muối → đo hiệu điện thế',observation:'Vôn kế chỉ khoảng 1,1 V; lá Zn mòn dần, Cu bám thêm lên lá Cu.',safety:'Tránh đổ dung dịch muối kim loại ra môi trường.',param:{label:'Số pin mắc nối tiếp',min:1,max:5,step:1,value:1,unit:'pin'},result:function(v){return `${v} pin Daniell mắc nối tiếp cho hiệu điện thế khoảng <b>${f(v*1.1)} V</b>.`;}},
        {id:'hoa12-phuc-cu-nh3',name:'Tạo phức tetraamminecopper(II)',subject:'Hóa học',grade:'12',kind:'color',apparatus:'Ống nghiệm, dung dịch CuSO₄, dung dịch NH₃.',principle:'Cu²⁺ + 4NH₃ → [Cu(NH₃)₄]²⁺ màu xanh lam đậm; ít NH₃ tạo kết tủa Cu(OH)₂ trước.',steps:'Nhỏ NH₃ từ từ vào CuSO₄ → quan sát kết tủa → nhỏ dư NH₃',observation:'Kết tủa xanh nhạt xuất hiện rồi tan thành dung dịch xanh lam đậm.',safety:'NH₃ bốc hơi kích ứng; làm nơi thoáng khí.',param:{label:'Thể tích NH₃ 1M (cho 25 mL CuSO₄ 0,1M)',min:0,max:20,step:1,value:10,unit:'mL'},result:function(v){return `Cần tối thiểu <b>10 mL NH₃ 1M</b> để tạo phức hoàn toàn; bạn đang dùng ${v} mL → ${v<10?'chưa đủ, còn kết tủa':'đủ/dư, dung dịch xanh lam đậm'}.`;}},
        {id:'hoa12-cromat',name:'Cân bằng chromate – dichromate',subject:'Hóa học',grade:'12',kind:'color',apparatus:'Ống nghiệm, dung dịch K₂CrO₄, HCl loãng, NaOH loãng.',principle:'2CrO₄²⁻ (vàng) + 2H⁺ ⇌ Cr₂O₇²⁻ (da cam) + H₂O.',steps:'Nhỏ acid vào dung dịch chromate → quan sát → nhỏ base trở lại',observation:'Acid: vàng → da cam; base: da cam → vàng.',safety:'Hợp chất Cr(VI) độc, gây ung thư; đeo găng tay, thu gom chất thải riêng.',param:{label:'pH dung dịch',min:1,max:13,step:1,value:7,unit:''},result:function(v){return `Ở pH = ${v}, dung dịch chủ yếu chứa <b>${v<6?'Cr₂O₇²⁻ màu da cam':'CrO₄²⁻ màu vàng'}</b>.`;}},
        {id:'hoa12-an-mon',name:'Ăn mòn điện hóa của sắt',subject:'Hóa học',grade:'12',kind:'beaker',apparatus:'Đĩa petri, đinh sắt, dung dịch NaCl, K₃[Fe(CN)₆], phenolphtalein.',principle:'Fe bị oxi hóa thành Fe²⁺ ở anode; O₂ bị khử tạo OH⁻ ở cathode trong môi trường điện li.',steps:'Đặt đinh sắt trong agar chứa NaCl + chất chỉ thị → quan sát sau vài phút',observation:'Vùng xanh đậm (Fe²⁺) quanh thân đinh, vùng hồng (OH⁻) ở đầu/mũi đinh.',safety:'Rửa tay sau khi tiếp xúc muối sắt.',param:{label:'Nồng độ NaCl',min:0.1,max:3,step:0.1,value:1,unit:'%'},result:function(v){return `Nồng độ NaCl ${f(v,1)}%: ăn mòn <b>${v<0.5?'chậm':v<2?'rõ rệt':'rất nhanh'}</b> do độ dẫn điện của môi trường tăng.`;}},
        {id:'hoa12-nhiet-phan-caco3',name:'Nhiệt phân calcium carbonate',subject:'Hóa học',grade:'12',kind:'flame',apparatus:'Ống nghiệm chịu nhiệt, CaCO₃, đèn cồn, nước vôi trong.',principle:'CaCO₃ →(t° cao) CaO + CO₂↑.',steps:'Đun mạnh CaCO₃ → dẫn khí vào nước vôi trong',observation:'Nước vôi đục do CO₂; chất rắn còn lại là CaO.',safety:'CaO + nước tỏa nhiệt, gây bỏng; ống nghiệm rất nóng.',param:{label:'Khối lượng CaCO₃',min:1,max:10,step:1,value:5,unit:'g'},result:function(v){return `Nung ${f(v,1)} g CaCO₃ thu được <b>${f(v*56/100)} g CaO</b> và ${f(v/100*24.79)} L CO₂ ở đkc.`;}},
        {id:'li10-roi-tu-do',name:'Đo gia tốc rơi tự do',subject:'Vật lí',grade:'10',kind:'drop',apparatus:'Giá đỡ, vật rơi, cổng quang điện, đồng hồ đo thời gian.',principle:'Vật rơi tự do: h = ½gt² nên g = 2h/t² ≈ 9,8 m/s².',steps:'Thả vật từ độ cao h → đo thời gian rơi → tính g → lặp lại nhiều lần lấy trung bình',observation:'Thời gian rơi tăng theo căn bậc hai của độ cao.',safety:'Đệm xốp dưới điểm rơi, tránh vật rơi vào chân.',param:{label:'Độ cao thả vật',min:0.2,max:2,step:0.1,value:1,unit:'m'},result:function(v){return `Thời gian rơi lí thuyết: <b>${f(Math.sqrt(2*v/9.8),3)} s</b>; vận tốc chạm đất ${f(Math.sqrt(2*9.8*v),1)} m/s.`;}},
        {id:'li10-thang-deu',name:'Chuyển động thẳng đều trên máng nghiêng nhẹ',subject:'Vật lí',grade:'10',kind:'wave',apparatus:'Máng khí / xe lăn, thước, đồng hồ bấm giờ.',principle:'Chuyển động thẳng đều: v = s/t không đổi theo thời gian.',steps:'Đẩy xe nhẹ → đo quãng đường trong các khoảng thời gian bằng nhau',observation:'Quãng đường đi được trong mỗi giây gần bằng nhau.',safety:'Giữ máng sạch để giảm ma sát.',param:{label:'Quãng đường xe đi',min:0.5,max:5,step:0.5,value:2,unit:'m'},result:function(v){return `Nếu xe đi ${f(v,1)} m trong 4 s thì vận tốc <b>${f(v/4)} m/s</b>.`;}},
        {id:'li10-nem-ngang',name:'Chuyển động ném ngang',subject:'Vật lí',grade:'10',kind:'drop',apparatus:'Máng cong, viên bi, giấy than, thước đo.',principle:'Ném ngang: tầm xa L = v₀√(2h/g); thời gian rơi chỉ phụ thuộc độ cao.',steps:'Cho bi lăn khỏi máng ở độ cao h → đánh dấu điểm chạm đất → đo tầm xa',observation:'Bi vẽ quỹ đạo parabol, chạm đất cách chân máng một khoảng L.',safety:'Chắn khu vực bi rơi.',param:{label:'Độ cao ném (v₀ = 2 m/s)',min:0.2,max:2,step:0.1,value:0.8,unit:'m'},result:function(v){return `Tầm xa dự đoán: <b>${f(2*Math.sqrt(2*v/9.8))} m</b>, thời gian rơi ${f(Math.sqrt(2*v/9.8),3)} s.`;}},
        {id:'li10-ma-sat',name:'Đo hệ số ma sát trượt',subject:'Vật lí',grade:'10',kind:'spring',apparatus:'Khối gỗ, lực kế, mặt phẳng ngang, quả cân.',principle:'Khi kéo đều: F = F_ms = μN = μmg nên μ = F/(mg).',steps:'Kéo khối gỗ trượt đều bằng lực kế → đọc lực → thêm quả cân và lặp lại',observation:'Lực kéo tỉ lệ với trọng lượng của khối gỗ.',safety:'Kéo ngang, đều tay để số chỉ ổn định.',param:{label:'Lực kéo đo được (m = 0,5 kg)',min:0.5,max:5,step:0.1,value:1.5,unit:'N'},result:function(v){return `Hệ số ma sát μ = ${f(v,1)}/(0,5·9,8) = <b>${f(v/4.9,3)}</b>.`;}},
        {id:'li10-hooke',name:'Định luật Hooke của lò xo',subject:'Vật lí',grade:'10',kind:'spring',apparatus:'Giá đỡ, lò xo, quả cân, thước thẳng.',principle:'Trong giới hạn đàn hồi: F = k|Δl|.',steps:'Treo quả cân tăng dần → đo độ dãn → vẽ đồ thị F–Δl',observation:'Độ dãn tỉ lệ thuận với lực treo.',safety:'Không treo quá nặng làm lò xo biến dạng vĩnh viễn.',param:{label:'Khối lượng treo (k = 50 N/m)',min:0.1,max:1,step:0.1,value:0.4,unit:'kg'},result:function(v){return `Độ dãn Δl = mg/k = <b>${f(v*9.8/50*100,1)} cm</b>.`;}},
        {id:'li10-hop-luc',name:'Tổng hợp hai lực đồng quy',subject:'Vật lí',grade:'10',kind:'magnet',apparatus:'Bảng lực, hai lực kế, dây treo, thước đo góc.',principle:'Hợp lực tuân theo quy tắc hình bình hành: F² = F₁² + F₂² + 2F₁F₂cosα.',steps:'Kéo hai lực kế theo hai phương → ghi độ lớn và góc → dựng hình bình hành',observation:'Hợp lực là đường chéo hình bình hành dựng từ hai lực thành phần.',safety:'Kéo nhẹ nhàng, tránh tuột dây.',param:{label:'Góc giữa hai lực (F₁ = F₂ = 3 N)',min:0,max:180,step:10,value:60,unit:'°'},result:function(v){return `Hợp lực F = <b>${f(Math.sqrt(18+18*Math.cos(v*Math.PI/180)))} N</b>.`;}},
        {id:'li10-moment',name:'Moment lực và cân bằng đòn bẩy',subject:'Vật lí',grade:'10',kind:'pendulum',apparatus:'Thanh đòn bẩy, quả cân, thước đo cánh tay đòn.',principle:'Cân bằng khi tổng moment theo chiều kim đồng hồ bằng ngược chiều: F₁d₁ = F₂d₂.',steps:'Treo quả cân hai bên điểm tựa → dịch chuyển đến khi thanh cân bằng → đo cánh tay đòn',observation:'Bên nặng hơn phải đặt gần điểm tựa hơn.',safety:'Cố định điểm tựa chắc chắn.',param:{label:'Cánh tay đòn bên trái (F₁ = 2 N, F₂ = 4 N)',min:10,max:50,step:5,value:30,unit:'cm'},result:function(v){return `Để cân bằng, quả 4 N đặt cách điểm tựa <b>${f(2*v/4,1)} cm</b>.`;}},
        {id:'li10-dong-luong',name:'Bảo toàn động lượng trong va chạm',subject:'Vật lí',grade:'10',kind:'wave',apparatus:'Máng khí, hai xe lăn, cổng quang điện.',principle:'Trong hệ kín, tổng động lượng trước và sau va chạm bằng nhau: m₁v₁ + m₂v₂ = (m₁+m₂)v (va chạm mềm).',steps:'Cho xe 1 chuyển động đâm vào xe 2 đứng yên, dính vào nhau → đo vận tốc sau va chạm',observation:'Hai xe chuyển động cùng nhau với vận tốc nhỏ hơn ban đầu.',safety:'Đệm cuối máng tránh xe văng ra.',param:{label:'Vận tốc xe 1 (m₁ = m₂ = 0,5 kg)',min:0.2,max:2,step:0.1,value:1,unit:'m/s'},result:function(v){return `Vận tốc sau va chạm mềm: <b>${f(v/2)} m/s</b>.`;}},
        {id:'li10-cong-suat',name:'Đo công suất của người chạy cầu thang',subject:'Vật lí',grade:'10',kind:'drop',apparatus:'Cầu thang, thước đo chiều cao, đồng hồ bấm giờ, cân.',principle:'Công suất P = A/t = mgh/t.',steps:'Cân khối lượng → đo chiều cao cầu thang → bấm giờ chạy lên → tính P',observation:'Người chạy càng nhanh, công suất càng lớn.',safety:'Khởi động kĩ, bám tay vịn, không chen lấn.',param:{label:'Thời gian chạy (m = 50 kg, h = 3 m)',min:2,max:10,step:0.5,value:5,unit:'s'},result:function(v){return `Công suất trung bình: <b>${f(50*9.8*3/v,0)} W</b>.`;}},
        {id:'li10-rong-roc',name:'Hiệu suất của ròng rọc / mặt phẳng nghiêng',subject:'Vật lí',grade:'10',kind:'spring',apparatus:'Mặt phẳng nghiêng, vật nặng, lực kế, thước.',principle:'Hiệu suất H = A_có ích/A_toàn phần = Ph/(F·l).',steps:'Kéo vật lên mặt phẳng nghiêng bằng lực kế → đo F, l, h → tính hiệu suất',observation:'Lực kéo nhỏ hơn trọng lượng nhưng quãng đường kéo dài hơn; H < 100% do ma sát.',safety:'Cố định mặt phẳng nghiêng không trượt.',param:{label:'Lực kéo (P = 10 N, h = 0,3 m, l = 1 m)',min:2,max:10,step:0.5,value:4,unit:'N'},result:function(v){return `Hiệu suất H = 10·0,3/(${f(v,1)}·1) = <b>${f(300/v,0)}%</b>.`;}},
        {id:'li11-lo-xo-dao-dong',name:'Dao động của con lắc lò xo',subject:'Vật lí',grade:'11',kind:'spring',apparatus:'Lò xo, quả nặng, giá đỡ, đồng hồ bấm giờ.',principle:'Chu kì T = 2π√(m/k), không phụ thuộc biên độ (dao động nhỏ).',steps:'Kéo quả nặng lệch khỏi vị trí cân bằng → thả → đo thời gian 10 dao động',observation:'Vật dao động quanh vị trí cân bằng, chu kì tăng khi khối lượng tăng.',safety:'Tránh lò xo bật vào mặt khi tháo lắp.',param:{label:'Khối lượng vật (k = 40 N/m)',min:0.1,max:1,step:0.05,value:0.4,unit:'kg'},result:function(v){return `Chu kì T = 2π√(${f(v)}/40) = <b>${f(2*Math.PI*Math.sqrt(v/40))} s</b>.`;}},
        {id:'li11-con-lac-don',name:'Chu kì con lắc đơn',subject:'Vật lí',grade:'11',kind:'pendulum',apparatus:'Dây treo, quả nặng, giá đỡ, thước, đồng hồ bấm giờ.',principle:'T = 2π√(L/g); đo T suy ra g = 4π²L/T².',steps:'Treo con lắc dài L → lệch góc nhỏ rồi thả → đo thời gian 20 dao động',observation:'Chu kì tăng theo căn bậc hai chiều dài dây.',safety:'Góc lệch ban đầu nhỏ hơn 10°.',param:{label:'Chiều dài dây',min:0.2,max:2,step:0.1,value:1,unit:'m'},result:function(v){return `Chu kì T = <b>${f(2*Math.PI*Math.sqrt(v/9.8))} s</b>.`;}},
        {id:'li11-song-dung',name:'Sóng dừng trên dây',subject:'Vật lí',grade:'11',kind:'wave',apparatus:'Dây đàn hồi, máy phát tần số, thước.',principle:'Sóng dừng khi L = kλ/2 (hai đầu cố định); bụng sóng dao động mạnh, nút đứng yên.',steps:'Bật máy phát → tăng dần tần số đến khi xuất hiện bụng/nút rõ → đếm số bụng',observation:'Dây rung thành các múi sóng cố định vị trí.',safety:'Không chạm vào dây khi đang rung mạnh.',param:{label:'Tần số (dây dài 1 m, v = 40 m/s)',min:10,max:100,step:5,value:40,unit:'Hz'},result:function(v){return `Bước sóng λ = v/f = <b>${f(40/v)} m</b>; số bụng sóng k = 2L/λ = ${f(2*v/40,0)}.`;}},
        {id:'li11-song-am',name:'Đo tốc độ truyền âm bằng ống cộng hưởng',subject:'Vật lí',grade:'11',kind:'wave',apparatus:'Ống cộng hưởng, âm thoa, thước, bình nước.',principle:'Cộng hưởng khi cột khí dài λ/4, 3λ/4...; v = λf ≈ 343 m/s ở 20 °C.',steps:'Gõ âm thoa đặt miệng ống → hạ mực nước đến khi nghe to nhất → đo chiều dài cột khí',observation:'Âm thanh to rõ tại các vị trí cộng hưởng.',safety:'Gõ âm thoa nhẹ, tránh làm vỡ ống thủy tinh.',param:{label:'Tần số âm thoa',min:256,max:1024,step:64,value:440,unit:'Hz'},result:function(v){return `Bước sóng λ = 343/${v} = <b>${f(343/v,3)} m</b>; cột khí cộng hưởng đầu tiên dài ${f(343/v/4*100,1)} cm.`;}},
        {id:'li11-tu-dien',name:'Tụ điện và điện dung',subject:'Vật lí',grade:'11',kind:'circuit',apparatus:'Tụ điện, nguồn, vôn kế, điện kế / cảm biến điện tích.',principle:'Điện dung C = Q/U; năng lượng W = ½CU².',steps:'Nạp điện cho tụ ở các hiệu điện thế khác nhau → đo điện tích → vẽ đồ thị Q–U',observation:'Điện tích tỉ lệ thuận với hiệu điện thế.',safety:'Xả điện tụ trước khi tháo mạch.',param:{label:'Hiệu điện thế nạp (C = 100 µF)',min:1,max:12,step:1,value:6,unit:'V'},result:function(v){return `Điện tích Q = CU = <b>${f(100*v,0)} µC</b>; năng lượng W = ${f(0.5*100e-6*v*v*1000,2)} mJ.`;}},
        {id:'li11-ohm',name:'Định luật Ohm',subject:'Vật lí',grade:'11',kind:'circuit',apparatus:'Nguồn, điện trở, ampe kế, vôn kế, biến trở.',principle:'I = U/R; đồ thị I–U là đường thẳng qua gốc tọa độ.',steps:'Thay đổi U bằng biến trở → ghi cặp giá trị U, I → vẽ đồ thị',observation:'Cường độ dòng điện tỉ lệ thuận với hiệu điện thế.',safety:'Không vượt quá giới hạn đo của ampe kế.',param:{label:'Hiệu điện thế (R = 10 Ω)',min:1,max:12,step:1,value:6,unit:'V'},result:function(v){return `Cường độ dòng điện I = ${v}/10 = <b>${f(v/10)} A</b>.`;}},
        {id:'li11-mac-noi-tiep',name:'Điện trở mắc nối tiếp và song song',subject:'Vật lí',grade:'11',kind:'circuit',apparatus:'Hai điện trở 10 Ω và 20 Ω, nguồn, ampe kế, vôn kế.',principle:'Nối tiếp: R = R₁+R₂; song song: 1/R = 1/R₁+1/R₂.',steps:'Mắc nối tiếp đo R tương đương → mắc song song đo lại → so sánh lí thuyết',observation:'Nối tiếp điện trở lớn hơn từng cái; song song nhỏ hơn điện trở nhỏ nhất.',safety:'Kiểm tra mạch trước khi đóng điện.',param:{label:'Hiệu điện thế nguồn',min:2,max:12,step:1,value:6,unit:'V'},result:function(v){return `Nối tiếp: I = <b>${f(v/30,3)} A</b>; song song: I = <b>${f(v/(20/3),3)} A</b> (R₁=10 Ω, R₂=20 Ω).`;}},
        {id:'li11-cong-suat-dien',name:'Công suất và điện năng tiêu thụ',subject:'Vật lí',grade:'11',kind:'circuit',apparatus:'Bóng đèn, nguồn, ampe kế, vôn kế, đồng hồ.',principle:'P = UI; điện năng A = Pt (1 kWh = 3,6·10⁶ J).',steps:'Mắc đèn với ampe kế nối tiếp, vôn kế song song → đọc U, I → tính P',observation:'Đèn sáng mạnh hơn khi công suất lớn hơn.',safety:'Không chạm vào bóng đèn nóng.',param:{label:'Thời gian thắp đèn (P = 60 W)',min:0.5,max:10,step:0.5,value:2,unit:'giờ'},result:function(v){return `Điện năng tiêu thụ: <b>${f(60*v/1000,3)} kWh</b>.`;}},
        {id:'li11-tu-truong-day',name:'Từ trường của dòng điện thẳng (thí nghiệm Oersted)',subject:'Vật lí',grade:'11',kind:'magnet',apparatus:'Dây dẫn thẳng, kim nam châm, nguồn điện, biến trở.',principle:'Dòng điện sinh ra từ trường; đường sức là các đường tròn quanh dây, chiều theo quy tắc nắm tay phải.',steps:'Đặt kim nam châm dưới dây song song → đóng điện → quan sát kim lệch',observation:'Kim nam châm lệch khỏi hướng Bắc – Nam khi có dòng điện.',safety:'Dòng điện lớn làm dây nóng; đóng điện trong thời gian ngắn.',param:{label:'Cường độ dòng điện',min:1,max:10,step:1,value:5,unit:'A'},result:function(v){return `Cảm ứng từ cách dây 2 cm: B = 2·10⁻⁷·I/r = <b>${f(2e-7*v/0.02*1e6,0)} µT</b>.`;}},
        {id:'li11-luc-tu',name:'Lực từ tác dụng lên dây dẫn mang dòng điện',subject:'Vật lí',grade:'11',kind:'magnet',apparatus:'Nam châm chữ U, dây dẫn treo, nguồn điện.',principle:'F = BIl·sinα; chiều lực theo quy tắc bàn tay trái.',steps:'Đặt dây giữa hai cực nam châm → cho dòng điện chạy → quan sát dây bị đẩy',observation:'Dây lệch về một phía; đảo chiều dòng điện thì lệch ngược lại.',safety:'Cố định nam châm chắc chắn.',param:{label:'Cường độ dòng điện (B = 0,1 T, l = 0,1 m)',min:1,max:10,step:1,value:4,unit:'A'},result:function(v){return `Lực từ F = BIl = <b>${f(0.1*v*0.1,3)} N</b> (dây vuông góc đường sức).`;}},
        {id:'li11-cam-ung',name:'Hiện tượng cảm ứng điện từ',subject:'Vật lí',grade:'11',kind:'magnet',apparatus:'Cuộn dây, nam châm thẳng, điện kế nhạy.',principle:'Dòng điện cảm ứng xuất hiện khi từ thông qua cuộn dây biến thiên (định luật Faraday).',steps:'Đưa nam châm vào / rút ra khỏi cuộn dây → quan sát kim điện kế',observation:'Kim lệch khi nam châm chuyển động, đứng yên khi nam châm đứng yên; đưa nhanh lệch mạnh hơn.',safety:'Không để nam châm va đập làm hỏng cuộn dây.',param:{label:'Thời gian đưa nam châm vào',min:0.1,max:2,step:0.1,value:0.5,unit:'s'},result:function(v){return `Đưa vào trong ${f(v,1)} s: suất điện động cảm ứng <b>${v<0.5?'lớn, kim lệch mạnh':'nhỏ hơn, kim lệch yếu'}</b> (tỉ lệ nghịch với thời gian).`;}},
        {id:'li11-khuc-xa',name:'Khúc xạ ánh sáng qua bản thủy tinh',subject:'Vật lí',grade:'11',kind:'lens',apparatus:'Bản thủy tinh bán trụ, nguồn sáng, thước đo góc.',principle:'Định luật Snell: n₁sin i = n₂sin r.',steps:'Chiếu tia sáng tới mặt phẳng với các góc tới khác nhau → đo góc khúc xạ',observation:'Tia sáng gãy khúc tại mặt phân cách, lệch về phía pháp tuyến khi vào thủy tinh.',safety:'Không nhìn trực tiếp vào nguồn laser.',param:{label:'Góc tới i (n thủy tinh = 1,5)',min:0,max:80,step:5,value:45,unit:'°'},result:function(v){return `Góc khúc xạ r = arcsin(sin${v}°/1,5) = <b>${f(Math.asin(Math.sin(v*Math.PI/180)/1.5)*180/Math.PI,1)}°</b>.`;}},
        {id:'li11-thau-kinh',name:'Ảnh qua thấu kính hội tụ',subject:'Vật lí',grade:'11',kind:'lens',apparatus:'Thấu kính hội tụ f = 10 cm, vật sáng, màn, thước quang học.',principle:'1/f = 1/d + 1/d\'; độ phóng đại k = −d\'/d.',steps:'Đặt vật ở các khoảng cách d khác nhau → dịch màn đến khi ảnh rõ → đo d\'',observation:'Vật ngoài tiêu cự cho ảnh thật ngược chiều; càng gần tiêu điểm ảnh càng lớn và xa.',safety:'Cầm thấu kính ở mép, tránh xước mặt kính.',param:{label:'Khoảng cách vật d (f = 10 cm)',min:12,max:50,step:2,value:20,unit:'cm'},result:function(v){return `Khoảng cách ảnh d' = <b>${f(10*v/(v-10),1)} cm</b>; độ phóng đại |k| = ${f(10/(v-10))}.`;}},
        {id:'li11-lang-kinh',name:'Tán sắc ánh sáng qua lăng kính',subject:'Vật lí',grade:'11',kind:'lens',apparatus:'Lăng kính thủy tinh, nguồn sáng trắng, màn hứng.',principle:'Chiết suất phụ thuộc màu sắc: tia tím lệch nhiều nhất, tia đỏ ít nhất.',steps:'Chiếu chùm sáng trắng hẹp qua lăng kính → hứng quang phổ trên màn',observation:'Dải màu liên tục đỏ – cam – vàng – lục – lam – chàm – tím.',safety:'Làm trong phòng tối để thấy rõ quang phổ.',param:{label:'Góc chiết quang lăng kính',min:30,max:70,step:5,value:60,unit:'°'},result:function(v){return `Góc lệch cực tiểu tăng theo góc chiết quang; ở ${v}° quang phổ <b>${v<45?'hẹp, các màu sát nhau':'trải rộng, tách màu rõ'}</b>.`;}},
        {id:'li12-boyle',name:'Định luật Boyle (đẳng nhiệt)',subject:'Vật lí',grade:'12',kind:'gas',apparatus:'Xi lanh kín có pít-tông, áp kế, thước đo thể tích.',principle:'Ở nhiệt độ không đổi: pV = hằng số.',steps:'Nén khí từ từ, ghi p và V ở nhiều vị trí → kiểm tra tích pV',observation:'Thể tích giảm thì áp suất tăng, tích pV gần không đổi.',safety:'Nén chậm để nhiệt độ không đổi; không nén quá giới hạn áp kế.',param:{label:'Thể tích khí (p₁ = 1 atm, V₁ = 60 mL)',min:20,max:60,step:5,value:30,unit:'mL'},result:function(v){return `Áp suất p = 1·60/${v} = <b>${f(60/v)} atm</b>.`;}},
        {id:'li12-charles',name:'Định luật Charles (đẳng áp)',subject:'Vật lí',grade:'12',kind:'gas',apparatus:'Ống thủy tinh chứa khí, nhiệt kế, chậu nước nóng, thước.',principle:'Ở áp suất không đổi: V/T = hằng số (T tính bằng Kelvin).',steps:'Đun nóng khí từ từ → ghi V và T → vẽ đồ thị V–T',observation:'Thể tích tăng tỉ lệ với nhiệt độ tuyệt đối.',safety:'Cẩn thận nước nóng gây bỏng.',param:{label:'Nhiệt độ khí (V₁ = 100 mL ở 300 K)',min:300,max:450,step:10,value:360,unit:'K'},result:function(v){return `Thể tích V = 100·${v}/300 = <b>${f(100*v/300,1)} mL</b>.`;}},
        {id:'li12-nhiet-dung',name:'Đo nhiệt dung riêng của nước / kim loại',subject:'Vật lí',grade:'12',kind:'flame',apparatus:'Nhiệt lượng kế, cân, nhiệt kế, miếng kim loại, bếp đun.',principle:'Nhiệt lượng thu vào bằng nhiệt lượng tỏa ra: m₁c₁Δt₁ = m₂c₂Δt₂.',steps:'Đun nóng kim loại → thả vào nước trong nhiệt lượng kế → đo nhiệt độ cân bằng',observation:'Nhiệt độ nước tăng, kim loại nguội dần đến cân bằng nhiệt.',safety:'Gắp kim loại nóng bằng kẹp, không dùng tay.',param:{label:'Khối lượng nước (nhiệt lượng thu 4200 J)',min:50,max:500,step:50,value:200,unit:'g'},result:function(v){return `Độ tăng nhiệt độ của nước: Δt = 4200/(${f(v/1000,2)}·4200) = <b>${f(4200/(v/1000*4200),1)} °C</b>.`;}},
        {id:'li12-nong-chay',name:'Nhiệt nóng chảy của nước đá',subject:'Vật lí',grade:'12',kind:'beaker',apparatus:'Nhiệt lượng kế, nước đá, cân, nhiệt kế, nguồn nhiệt.',principle:'Nhiệt lượng nóng chảy Q = λm (λ của nước đá ≈ 3,4·10⁵ J/kg).',steps:'Cấp nhiệt đều cho nước đá 0 °C → đo khối lượng đá tan theo thời gian',observation:'Nhiệt độ giữ nguyên 0 °C trong suốt quá trình nóng chảy.',safety:'Lau khô đá trước khi cân để giảm sai số.',param:{label:'Khối lượng nước đá tan',min:10,max:200,step:10,value:50,unit:'g'},result:function(v){return `Nhiệt lượng cần cung cấp: Q = <b>${f(v/1000*3.4e5,0)} J</b>.`;}},
        {id:'li12-rlc',name:'Cộng hưởng điện trong mạch RLC nối tiếp',subject:'Vật lí',grade:'12',kind:'circuit',apparatus:'Cuộn cảm, tụ điện, điện trở, máy phát tần số, ampe kế.',principle:'Cộng hưởng khi f = 1/(2π√LC); khi đó I cực đại, Z = R.',steps:'Thay đổi tần số nguồn → ghi I → tìm tần số cho I lớn nhất',observation:'Cường độ dòng điện đạt cực đại tại tần số cộng hưởng.',safety:'Không tăng điện áp quá giới hạn tụ điện.',param:{label:'Điện dung (L = 0,1 H)',min:1,max:100,step:1,value:10,unit:'µF'},result:function(v){return `Tần số cộng hưởng f = <b>${f(1/(2*Math.PI*Math.sqrt(0.1*v*1e-6)),0)} Hz</b>.`;}},
        {id:'li12-bien-ap',name:'Máy biến áp',subject:'Vật lí',grade:'12',kind:'circuit',apparatus:'Máy biến áp thí nghiệm, nguồn xoay chiều, hai vôn kế.',principle:'U₂/U₁ = N₂/N₁ (máy biến áp lí tưởng).',steps:'Cấp điện áp xoay chiều vào cuộn sơ cấp → đo U₁, U₂ → thay đổi số vòng dây',observation:'Tăng số vòng thứ cấp thì điện áp thứ cấp tăng tỉ lệ.',safety:'Chỉ dùng điện áp thấp của phòng thí nghiệm, không nối điện lưới trực tiếp.',param:{label:'Số vòng cuộn thứ cấp (N₁ = 200, U₁ = 12 V)',min:100,max:1000,step:100,value:400,unit:'vòng'},result:function(v){return `Điện áp thứ cấp U₂ = 12·${v}/200 = <b>${f(12*v/200,1)} V</b>.`;}},
        {id:'li12-giao-thoa',name:'Giao thoa ánh sáng Young',subject:'Vật lí',grade:'12',kind:'wave',apparatus:'Nguồn laser, khe Young, màn hứng, thước.',principle:'Khoảng vân i = λD/a; vân sáng cách đều nhau.',steps:'Chiếu laser qua hai khe hẹp → hứng hệ vân trên màn → đo khoảng vân',observation:'Vân sáng – tối xen kẽ đều đặn, vân trung tâm sáng nhất.',safety:'Tuyệt đối không nhìn trực tiếp vào tia laser.',param:{label:'Khoảng cách màn D (λ = 650 nm, a = 0,5 mm)',min:0.5,max:3,step:0.1,value:1.5,unit:'m'},result:function(v){return `Khoảng vân i = λD/a = <b>${f(650e-9*v/0.5e-3*1000)} mm</b>.`;}},
        {id:'li12-quang-dien',name:'Hiện tượng quang điện',subject:'Vật lí',grade:'12',kind:'circuit',apparatus:'Tế bào quang điện, đèn UV, nguồn, điện kế.',principle:'Electron bật ra khi hf ≥ A (công thoát); tăng cường độ sáng làm tăng dòng quang điện bão hòa.',steps:'Chiếu UV vào cathode → đo dòng quang điện → chắn sáng / đổi bước sóng',observation:'Có dòng điện khi chiếu sáng đủ ngắn bước sóng; tắt sáng dòng mất ngay.',safety:'UV gây hại mắt và da; che chắn nguồn UV.',param:{label:'Bước sóng ánh sáng (A = 2,3 eV)',min:300,max:700,step:10,value:400,unit:'nm'},result:function(v){return `Năng lượng photon E = 1240/${v} = <b>${f(1240/v)} eV</b> → ${1240/v>=2.3?'gây được quang điện':'không gây quang điện (E < A)'}.`;}},
        {id:'li12-phong-xa',name:'Định luật phóng xạ và chu kì bán rã (mô phỏng)',subject:'Vật lí',grade:'12',kind:'crystal',apparatus:'Mô phỏng máy tính / xúc xắc tượng trưng hạt nhân, đồng hồ.',principle:'Số hạt còn lại N = N₀·(1/2)^(t/T); sau mỗi chu kì bán rã còn một nửa.',steps:'Gieo xúc xắc tượng trưng phân rã qua nhiều lượt → đếm số hạt còn lại → vẽ đồ thị',observation:'Số hạt giảm theo hàm mũ, không bao giờ về đúng 0 trong mô hình lí tưởng.',safety:'Không dùng nguồn phóng xạ thật ở trường phổ thông; chỉ mô phỏng.',param:{label:'Số chu kì bán rã đã qua',min:0,max:6,step:1,value:2,unit:'chu kì'},result:function(v){return `Phần hạt nhân còn lại: <b>${f(100*Math.pow(0.5,v),2)}%</b> so với ban đầu.`;}},
        {id:'li12-quang-pho',name:'Quang phổ vạch của nguyên tố',subject:'Vật lí',grade:'12',kind:'lens',apparatus:'Đèn hơi sodium / hydrogen, máy quang phổ, lăng kính.',principle:'Mỗi nguyên tố phát quang phổ vạch đặc trưng riêng (Na: vạch vàng 589 nm).',steps:'Đốt muối kim loại / bật đèn hơi → quan sát vạch màu qua máy quang phổ',observation:'Các vạch màu rời rạc trên nền tối, vị trí đặc trưng cho nguyên tố.',safety:'Không nhìn lâu vào đèn sáng mạnh.',param:{label:'Bước sóng vạch sáng',min:400,max:700,step:10,value:589,unit:'nm'},result:function(v){return `Vạch ${v} nm thuộc vùng <b>${v<450?'tím–lam':v<520?'lam–lục':v<600?'vàng–cam':'đỏ'}</b> của quang phổ nhìn thấy.`;}}
    ];

    function noAccent(s) {
        return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
    }

    /* Lưới nút thí nghiệm nhóm theo môn; bấm nút gọi onOpen(item).
       data-name chứa tên thường + không dấu để lọc tìm kiếm. */
    window.renderLabCatalog = function (container, onOpen) {
        if (!container) return;
        container.innerHTML = '';
        ['Hóa học', 'Vật lí'].forEach(function (subject) {
            var list = window.VLCM_LAB_CATALOG.filter(function (it) { return it.subject === subject; });
            if (!list.length) return;
            var subj = document.createElement('details');
            subj.className = 'vlab-menu-subject';
            subj.open = subject === 'Hóa học';
            var sum = document.createElement('summary');
            sum.textContent = (subject === 'Hóa học' ? '🧪 ' : '⚛️ ') + subject + ' (' + list.length + ')';
            subj.appendChild(sum);
            ['10', '11', '12'].forEach(function (grade) {
                var items = list.filter(function (it) { return it.grade === grade; });
                if (!items.length) return;
                var g = document.createElement('details');
                g.className = 'vlab-menu-grade';
                g.open = grade === '10';
                var gs = document.createElement('summary');
                gs.textContent = 'Lớp ' + grade + ' (' + items.length + ')';
                g.appendChild(gs);
                items.forEach(function (it) {
                    var b = document.createElement('button');
                    b.type = 'button';
                    b.className = 'vlab-cat-item';
                    b.dataset.name = it.name.toLowerCase() + ' ' + noAccent(it.name) + ' lop ' + it.grade + ' ' + noAccent(subject);
                    b.textContent = it.name;
                    b.addEventListener('click', function () {
                        container.querySelectorAll('.vlab-cat-item.active').forEach(function (x) { x.classList.remove('active'); });
                        b.classList.add('active');
                        if (onOpen) onOpen(it);
                    });
                    g.appendChild(b);
                });
                subj.appendChild(g);
            });
            container.appendChild(subj);
        });
    };

    /* Vẽ animation theo kind; ratio = vị trí thanh trượt 0..1 để đổi mức độ hiện tượng.
       Phong cách minh họa khoa học: bối cảnh bàn thí nghiệm, dụng cụ đầy đủ,
       kính trong suốt có highlight, chất lỏng gradient, bọt/hơi chuyển động theo t. */
    function draw(ctx, W, H, kind, t, ratio, itemId) {
        var cx = W / 2, i, x, y;
        var TABLE = H - 42;
        ratio = Math.max(0, Math.min(1, ratio));

        /* ---------- nền + mặt bàn + bóng đổ ---------- */
        var bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#f4f9ff'); bg.addColorStop(0.72, '#e8f2fd'); bg.addColorStop(1, '#dbeafe');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(255,255,255,.5)';
        for (i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(60 + i * 130, 46 + (i % 2) * 22, 26, 0, 7); ctx.fill(); }
        var tg = ctx.createLinearGradient(0, TABLE, 0, H);
        tg.addColorStop(0, '#b08968'); tg.addColorStop(0.12, '#9c6644'); tg.addColorStop(1, '#7f5539');
        ctx.fillStyle = tg; ctx.fillRect(0, TABLE, W, H - TABLE);
        ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(0, TABLE, W, 3);
        ctx.strokeStyle = 'rgba(90,55,25,.35)'; ctx.lineWidth = 1.5;
        for (i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(0, TABLE + i * 11); ctx.lineTo(W, TABLE + i * 11); ctx.stroke(); }

        function shadow(sx, sw) {
            var g = ctx.createRadialGradient(sx, TABLE + 8, 4, sx, TABLE + 8, sw / 2);
            g.addColorStop(0, 'rgba(30,41,59,.35)'); g.addColorStop(1, 'rgba(30,41,59,0)');
            ctx.save(); ctx.translate(sx, TABLE + 8); ctx.scale(1, 0.22); ctx.translate(-sx, -(TABLE + 8));
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, TABLE + 8, sw / 2, 0, 7); ctx.fill(); ctx.restore();
        }
        function label(txt, lx, ly, color, size, align) {
            ctx.font = 'bold ' + (size || 13) + 'px system-ui';
            ctx.textAlign = align || 'center'; ctx.fillStyle = color || '#334155';
            ctx.fillText(txt, lx, ly); ctx.textAlign = 'left';
        }
        function rnd(n) { var v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); }

        /* ---------- kính + chất lỏng ---------- */
        function beakerGlass(bx, by, bw, bh) {
            ctx.beginPath();
            ctx.moveTo(bx - 6, by); ctx.lineTo(bx + 4, by + bh - 10);
            ctx.quadraticCurveTo(bx + 6, by + bh, bx + 18, by + bh);
            ctx.lineTo(bx + bw - 18, by + bh);
            ctx.quadraticCurveTo(bx + bw - 6, by + bh, bx + bw - 4, by + bh - 10);
            ctx.lineTo(bx + bw + 6, by);
            ctx.strokeStyle = 'rgba(71,105,140,.9)'; ctx.lineWidth = 3.5; ctx.stroke();
            ctx.beginPath(); ctx.ellipse(cxOf(bx, bw), by, bw / 2 + 6, 7, 0, 0, 7);
            ctx.strokeStyle = 'rgba(71,105,140,.55)'; ctx.lineWidth = 2.5; ctx.stroke();
            /* highlight kính */
            ctx.beginPath();
            ctx.moveTo(bx + 16, by + 22); ctx.lineTo(bx + 24, by + bh - 34);
            ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(bx + bw - 26, by + 30); ctx.lineTo(bx + bw - 20, by + bh - 60);
            ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 4; ctx.stroke();
            ctx.lineCap = 'butt';
            /* vạch chia độ */
            ctx.fillStyle = 'rgba(71,105,140,.65)';
            for (var k = 1; k <= 4; k++) ctx.fillRect(bx + bw - 36, by + bh - k * bh / 5, k % 2 ? 16 : 24, 2.5);
        }
        function cxOf(bx, bw) { return bx + bw / 2; }
        function liquidIn(bx, by, bw, bh, frac, cTop, cBot, swirl) {
            var lh = bh * frac, ly = by + bh - lh;
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(bx, by); ctx.lineTo(bx + 6, by + bh - 8);
            ctx.quadraticCurveTo(bx + 8, by + bh, bx + 18, by + bh);
            ctx.lineTo(bx + bw - 18, by + bh);
            ctx.quadraticCurveTo(bx + bw - 8, by + bh, bx + bw - 6, by + bh - 8);
            ctx.lineTo(bx + bw, by); ctx.closePath(); ctx.clip();
            var g = ctx.createLinearGradient(0, ly, 0, by + bh);
            g.addColorStop(0, cTop); g.addColorStop(1, cBot);
            ctx.fillStyle = g;
            ctx.beginPath(); ctx.moveTo(bx - 4, by + bh + 4); ctx.lineTo(bx - 4, ly);
            for (x = bx - 4; x <= bx + bw + 4; x += 8)
                ctx.lineTo(x, ly + Math.sin(x * 0.055 + t * 3.2) * 2.6);
            ctx.lineTo(bx + bw + 4, by + bh + 4); ctx.closePath(); ctx.fill();
            /* mặt thoáng sáng */
            ctx.beginPath();
            for (x = bx + 6; x <= bx + bw - 6; x += 8) {
                y = ly + Math.sin(x * 0.055 + t * 3.2) * 2.6;
                x === bx + 6 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
            }
            ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 2.5; ctx.stroke();
            if (swirl) { /* vệt màu xoáy lan dần */
                for (var s = 0; s < 5; s++) {
                    var ph = (t * 0.35 + s * 0.2) % 1;
                    ctx.beginPath();
                    ctx.ellipse(cxOf(bx, bw) + Math.sin(t + s * 2) * bw * 0.18,
                        ly + 14 + ph * (lh - 26), 16 + ph * bw * 0.3, 7 + ph * 12,
                        Math.sin(t * 0.7 + s) * 0.4, 0, 7);
                    ctx.fillStyle = 'rgba(255,255,255,' + (0.16 * (1 - ph)) + ')'; ctx.fill();
                }
            }
            ctx.restore();
            return ly;
        }
        function risingBubbles(bx, topY, bw, botY, n, speed, tint) {
            for (var b = 0; b < n; b++) {
                var span = Math.max(20, botY - topY - 14);
                var prog = (rnd(b * 3 + 1) + t * speed * (0.5 + rnd(b * 7) * 0.9) / span * 22) % 1;
                var bxPos = bx + 16 + rnd(b * 13 + 2) * (bw - 32) + Math.sin(t * 4 + b * 2.4) * 3;
                var byPos = botY - 8 - prog * span;
                var r = (2 + rnd(b * 17) * 4.5) * (0.55 + prog * 0.75);
                var fade = prog > 0.92 ? (1 - prog) / 0.08 : 1;
                ctx.beginPath(); ctx.arc(bxPos, byPos, r, 0, 7);
                ctx.fillStyle = 'rgba(255,255,255,' + (0.28 * fade) + ')'; ctx.fill();
                ctx.strokeStyle = (tint || 'rgba(255,255,255,') + (0.85 * fade) + ')';
                ctx.lineWidth = 1.4; ctx.stroke();
                ctx.beginPath(); ctx.arc(bxPos - r * 0.35, byPos - r * 0.35, r * 0.3, 0, 7);
                ctx.fillStyle = 'rgba(255,255,255,' + (0.9 * fade) + ')'; ctx.fill();
            }
        }
        function vapor(vx, vy, n, spread, tint) {
            for (var v = 0; v < n; v++) {
                var prog = (rnd(v * 11 + 5) + t * 0.16 * (0.7 + rnd(v * 3))) % 1;
                var px = vx + Math.sin(t * 1.6 + v * 2.2 + prog * 5) * spread * prog + (rnd(v * 19) - 0.5) * spread;
                var py = vy - prog * 105;
                var r = 7 + prog * 24;
                var g = ctx.createRadialGradient(px, py, 1, px, py, r);
                g.addColorStop(0, (tint || 'rgba(148,184,220,') + (0.34 * (1 - prog)) + ')');
                g.addColorStop(1, (tint || 'rgba(148,184,220,') + '0)');
                ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, r, 0, 7); ctx.fill();
            }
        }
        function dropper(dx, dy, dropColor) {
            ctx.save(); ctx.translate(dx, dy); ctx.rotate(0.32);
            ctx.fillStyle = '#334155';
            ctx.beginPath(); ctx.ellipse(0, -52, 15, 20, 0, 0, 7); ctx.fill();
            ctx.fillStyle = 'rgba(190,225,250,.55)';
            ctx.fillRect(-6, -36, 12, 74);
            ctx.strokeStyle = 'rgba(71,105,140,.9)'; ctx.lineWidth = 2.5; ctx.strokeRect(-6, -36, 12, 74);
            ctx.fillStyle = dropColor; ctx.fillRect(-4.5, -8, 9, 42);
            ctx.beginPath(); ctx.moveTo(-6, 38); ctx.lineTo(0, 58); ctx.lineTo(6, 38); ctx.closePath();
            ctx.fillStyle = 'rgba(190,225,250,.7)'; ctx.fill(); ctx.stroke();
            ctx.restore();
            var prog = (t * 0.85) % 1;
            if (prog < 0.72) {
                var ddx = dx + 18, ddy = dy + 52 + prog * prog * 66;
                ctx.beginPath();
                ctx.moveTo(ddx, ddy - 8);
                ctx.quadraticCurveTo(ddx + 6, ddy + 2, ddx, ddy + 7);
                ctx.quadraticCurveTo(ddx - 6, ddy + 2, ddx, ddy - 8);
                ctx.fillStyle = dropColor; ctx.fill();
            }
        }
        function flask(bx, by, bw, bh) { /* bình tam giác */
            ctx.beginPath();
            ctx.moveTo(cxOf(bx, bw) - 17, by); ctx.lineTo(cxOf(bx, bw) - 17, by + bh * 0.34);
            ctx.lineTo(bx + 6, by + bh - 8); ctx.quadraticCurveTo(bx + 8, by + bh, bx + 20, by + bh);
            ctx.lineTo(bx + bw - 20, by + bh);
            ctx.quadraticCurveTo(bx + bw - 8, by + bh, bx + bw - 6, by + bh - 8);
            ctx.lineTo(cxOf(bx, bw) + 17, by + bh * 0.34); ctx.lineTo(cxOf(bx, bw) + 17, by);
            ctx.strokeStyle = 'rgba(71,105,140,.9)'; ctx.lineWidth = 3.5; ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(bx + bw * 0.3, by + bh * 0.55); ctx.lineTo(bx + 26, by + bh - 26);
            ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.stroke();
            ctx.lineCap = 'butt';
        }

        if (kind === 'beaker' || kind === 'color' || kind === 'bubbles') {
            var bw = 200, bh = 218, bx = cx - bw / 2, by = TABLE - bh;
            shadow(cx, 270);
            var hue = Math.round(205 - ratio * 205);
            var cTop = kind === 'color' ? 'hsla(' + hue + ',88%,74%,.92)' : 'rgba(125,211,252,.9)';
            var cBot = kind === 'color' ? 'hsla(' + hue + ',86%,' + Math.round(58 - ratio * 16) + '%,.96)'
                                        : 'rgba(2,132,199,' + (0.55 + ratio * 0.4) + ')';
            var ly = liquidIn(bx, by, bw, bh, 0.42 + ratio * 0.42, cTop, cBot, kind === 'color');
            if (kind === 'bubbles') {
                risingBubbles(bx, ly, bw, by + bh, Math.round(14 + ratio * 30), 1 + ratio * 2.2);
                vapor(cx, ly - 6, 7, 46);
                /* viên chất rắn ở đáy tan dần */
                ctx.fillStyle = '#cbd5e1';
                for (i = 0; i < 6; i++) {
                    var sw2 = 20 - ratio * 13;
                    ctx.beginPath();
                    ctx.ellipse(bx + 42 + i * 24, by + bh - 9, sw2 / 2, 6 - ratio * 3, 0, 0, 7); ctx.fill();
                }
            }
            beakerGlass(bx, by, bw, bh);
            if (kind !== 'bubbles')
                dropper(cx + 88, by - 66, kind === 'color' ? 'hsla(' + hue + ',88%,55%,.95)' : 'rgba(2,132,199,.95)');
            label(kind === 'bubbles' ? 'Khí thoát ra ↑' : 'Cốc thủy tinh', cx, TABLE + 30, '#fff7ed', 13);
        }

        else if (kind === 'flame') {
            shadow(cx, 300);
            /* vật được đun: cốc trên kiềng */
            var fbw = 170, fbh = 118, fbx = cx - fbw / 2, fby = TABLE - 196;
            var fly = liquidIn(fbx, fby, fbw, fbh, 0.62, 'rgba(253,224,171,.95)',
                               'rgba(217,119,6,' + (0.45 + ratio * 0.5) + ')', false);
            risingBubbles(fbx, fly, fbw, fby + fbh, Math.round(4 + ratio * 22), 0.6 + ratio * 1.8);
            beakerGlass(fbx, fby, fbw, fbh);
            vapor(cx, fby - 4, Math.round(3 + ratio * 8), 40);
            /* kiềng ba chân */
            ctx.strokeStyle = '#475569'; ctx.lineWidth = 6; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(cx - 92, fby + fbh + 8); ctx.lineTo(cx + 92, fby + fbh + 8); ctx.stroke();
            [-78, 78].forEach(function (dx) {
                ctx.beginPath(); ctx.moveTo(cx + dx * 0.82, fby + fbh + 8);
                ctx.lineTo(cx + dx, TABLE); ctx.stroke();
            });
            ctx.lineCap = 'butt';
            /* ngọn lửa nhiều lớp uốn */
            var baseY = TABLE - 34, fh = 52 + ratio * 66;
            var layers = [
                ['rgba(234,88,12,.55)', 1], ['rgba(249,115,22,.8)', 0.78],
                ['rgba(250,204,21,.92)', 0.55], ['rgba(254,249,195,.97)', 0.33],
                ['rgba(96,165,250,.85)', 0.2]
            ];
            layers.forEach(function (L, li) {
                var wob = Math.sin(t * 8.5 + li * 1.7) * (9 - li * 1.6) + Math.sin(t * 15 + li) * 3;
                var fw = 66 * L[1] * (0.8 + ratio * 0.4), fhh = fh * L[1] * (1 + Math.sin(t * 11 + li * 2) * 0.07);
                ctx.beginPath();
                ctx.moveTo(cx - fw / 2, baseY);
                ctx.bezierCurveTo(cx - fw * 0.62, baseY - fhh * 0.45, cx - fw * 0.18 + wob * 0.5, baseY - fhh * 0.78, cx + wob, baseY - fhh);
                ctx.bezierCurveTo(cx + fw * 0.2 + wob * 0.5, baseY - fhh * 0.72, cx + fw * 0.62, baseY - fhh * 0.42, cx + fw / 2, baseY);
                ctx.closePath(); ctx.fillStyle = L[0]; ctx.fill();
            });
            /* tia lửa nhỏ */
            for (i = 0; i < 10; i++) {
                var prog = (rnd(i * 7 + 3) + t * (0.5 + rnd(i))) % 1;
                ctx.beginPath();
                ctx.arc(cx + Math.sin(i * 2.6 + t * 3) * 26 * prog, baseY - fh * 0.7 - prog * 46, 2.2 * (1 - prog) + 0.6, 0, 7);
                ctx.fillStyle = 'rgba(251,191,36,' + (0.9 * (1 - prog)) + ')'; ctx.fill();
            }
            /* đèn cồn */
            var lg = ctx.createLinearGradient(cx - 44, 0, cx + 44, 0);
            lg.addColorStop(0, 'rgba(186,230,253,.65)'); lg.addColorStop(0.5, 'rgba(224,242,254,.9)'); lg.addColorStop(1, 'rgba(125,211,252,.6)');
            ctx.beginPath();
            ctx.moveTo(cx - 16, baseY + 2); ctx.lineTo(cx - 44, TABLE - 8);
            ctx.quadraticCurveTo(cx - 46, TABLE, cx - 34, TABLE);
            ctx.lineTo(cx + 34, TABLE); ctx.quadraticCurveTo(cx + 46, TABLE, cx + 44, TABLE - 8);
            ctx.lineTo(cx + 16, baseY + 2); ctx.closePath();
            ctx.fillStyle = lg; ctx.fill();
            ctx.strokeStyle = 'rgba(71,105,140,.9)'; ctx.lineWidth = 3; ctx.stroke();
            ctx.fillStyle = 'rgba(56,189,248,.55)';
            ctx.beginPath(); ctx.ellipse(cx, TABLE - 7, 38, 6, 0, 0, Math.PI); ctx.fill();
            ctx.fillStyle = '#78350f'; ctx.fillRect(cx - 4, baseY - 4, 8, 10); /* bấc */
            label('Đèn cồn', cx + 96, TABLE - 8, '#fff7ed', 13, 'left');
        }

        else if (kind === 'electrolysis') {
            shadow(cx, 360);
            var bw2 = 268, bh2 = 208, bx2 = cx - bw2 / 2, by2 = TABLE - bh2;
            var ly2 = liquidIn(bx2, by2, bw2, bh2, 0.82, 'rgba(147,197,253,.9)',
                               'rgba(29,78,216,' + (0.75 - ratio * 0.42) + ')', false);
            /* bọt hai cực, anode nhanh gấp đôi */
            risingBubbles(cx - 104, ly2, 44, by2 + bh2 - 26, Math.round(8 + ratio * 16), 1.4);
            risingBubbles(cx + 60, ly2, 44, by2 + bh2 - 26, Math.round(16 + ratio * 26), 2.6);
            beakerGlass(bx2, by2, bw2, bh2);
            /* điện cực */
            [-82, 82].forEach(function (dx, idx) {
                var ex = cx + dx;
                var eg = ctx.createLinearGradient(ex - 11, 0, ex + 11, 0);
                if (idx === 0) { eg.addColorStop(0, '#92400e'); eg.addColorStop(0.5, '#d97706'); eg.addColorStop(1, '#92400e'); }
                else { eg.addColorStop(0, '#64748b'); eg.addColorStop(0.5, '#cbd5e1'); eg.addColorStop(1, '#64748b'); }
                ctx.fillStyle = eg; ctx.fillRect(ex - 11, by2 - 52, 22, bh2 + 18);
                ctx.strokeStyle = 'rgba(51,65,85,.7)'; ctx.lineWidth = 2; ctx.strokeRect(ex - 11, by2 - 52, 22, bh2 + 18);
                if (idx === 0) { /* lớp kim loại bám cathode dày dần */
                    var coat = 2 + ratio * 9;
                    ctx.fillStyle = 'rgba(180,83,9,.92)';
                    ctx.fillRect(ex - 11 - coat, ly2 + 8, coat, by2 + bh2 - ly2 - 16);
                    ctx.fillRect(ex + 11, ly2 + 8, coat, by2 + bh2 - ly2 - 16);
                    for (i = 0; i < 14; i++) {
                        ctx.beginPath();
                        ctx.arc(ex - 13 - coat + rnd(i * 3) * (26 + coat * 2), ly2 + 18 + rnd(i * 7) * (bh2 - 80), 2.4, 0, 7);
                        ctx.fillStyle = 'rgba(251,191,36,.85)'; ctx.fill();
                    }
                }
                label(idx === 0 ? 'Cathode (−)' : 'Anode (+)', ex, by2 - 64, idx === 0 ? '#92400e' : '#475569', 13.5);
            });
            /* dây nối + nguồn pin */
            ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 3.5;
            ctx.beginPath(); ctx.moveTo(cx + 82, by2 - 52); ctx.quadraticCurveTo(cx + 150, 34, cx + 44, 40); ctx.stroke();
            ctx.strokeStyle = '#1e293b';
            ctx.beginPath(); ctx.moveTo(cx - 82, by2 - 52); ctx.quadraticCurveTo(cx - 150, 34, cx - 44, 40); ctx.stroke();
            ctx.fillStyle = '#1e3a8a';
            ctx.beginPath(); ctx.roundRect(cx - 46, 24, 92, 34, 8); ctx.fill();
            ctx.fillStyle = '#facc15'; ctx.fillRect(cx - 46, 24, 30, 34);
            label('−', cx - 31, 48, '#1e293b', 17); label('NGUỒN', cx + 16, 46, '#fff', 12.5);
            label('+', cx + 58, 48, '#dc2626', 16);
            label('Bình điện phân', cx, TABLE + 30, '#fff7ed', 13);
        }

        else if (kind === 'crystal' && itemId === 'hoa12-trang-bac') {
            /* Glucose tráng bạc: ống nghiệm ngâm nồi nước ấm, lớp Ag gương bám thành ống */
            shadow(cx, 340);
            /* nồi nước ấm */
            var potW = 330, potH = 128, potX = cx - potW / 2, potY = TABLE - potH;
            var wg = ctx.createLinearGradient(0, potY + 26, 0, TABLE);
            wg.addColorStop(0, 'rgba(125,211,252,.85)'); wg.addColorStop(1, 'rgba(2,132,199,.75)');
            ctx.fillStyle = wg;
            ctx.beginPath();
            ctx.moveTo(potX + 8, potY + 26); ctx.lineTo(potX + 26, TABLE - 6);
            ctx.quadraticCurveTo(potX + 28, TABLE, potX + 44, TABLE);
            ctx.lineTo(potX + potW - 44, TABLE);
            ctx.quadraticCurveTo(potX + potW - 28, TABLE, potX + potW - 26, TABLE - 6);
            ctx.lineTo(potX + potW - 8, potY + 26); ctx.closePath(); ctx.fill();
            risingBubbles(potX + 30, potY + 30, potW - 60, TABLE - 8, 16, 0.9);
            ctx.strokeStyle = '#64748b'; ctx.lineWidth = 6; ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(potX, potY + 22); ctx.lineTo(potX + 24, TABLE - 4);
            ctx.moveTo(potX + potW, potY + 22); ctx.lineTo(potX + potW - 24, TABLE - 4);
            ctx.moveTo(potX - 4, potY + 22); ctx.lineTo(potX + potW + 4, potY + 22);
            ctx.stroke(); ctx.lineCap = 'butt';
            ctx.strokeStyle = '#475569'; ctx.lineWidth = 7;
            ctx.beginPath(); ctx.arc(potX - 12, potY + 52, 15, Math.PI * 0.4, Math.PI * 1.5); ctx.stroke();
            ctx.beginPath(); ctx.arc(potX + potW + 12, potY + 52, 15, -Math.PI * 0.5, Math.PI * 0.6); ctx.stroke();
            vapor(cx - 110, potY + 18, 5, 34); vapor(cx + 112, potY + 18, 5, 34);
            label('Nồi nước ấm ~60 °C', potX + 6, potY + 6, '#0369a1', 13, 'left');

            /* ống nghiệm */
            var tubeW = 86, tubeTop = 58, tubeBot = TABLE - 34, tx = cx - tubeW / 2;
            function tubePath(inset) {
                var a = tx + inset, b = tx + tubeW - inset, bot = tubeBot - inset;
                ctx.beginPath();
                ctx.moveTo(a, tubeTop); ctx.lineTo(a, bot - tubeW / 2 + inset);
                ctx.arc(cx, bot - tubeW / 2 + inset, tubeW / 2 - inset, Math.PI, 0, true);
                ctx.lineTo(b, tubeTop); ctx.closePath();
            }
            /* dung dịch glucose + Tollens trong ống */
            ctx.save(); tubePath(4); ctx.clip();
            var sg = ctx.createLinearGradient(0, tubeTop + 70, 0, tubeBot);
            sg.addColorStop(0, 'rgba(254,249,195,.95)'); sg.addColorStop(1, 'rgba(253,224,71,.85)');
            ctx.fillStyle = sg; ctx.fillRect(tx, tubeTop + 72, tubeW, tubeBot - tubeTop);
            /* lớp bạc bám thành ống: phủ dần từ đáy lên theo ratio */
            var cover = 0.1 + ratio * 0.9;
            var coatTop = tubeBot - (tubeBot - tubeTop - 76) * cover;
            var ag = ctx.createLinearGradient(tx, 0, tx + tubeW, 0);
            ag.addColorStop(0, '#94a3b8'); ag.addColorStop(0.28, '#f8fafc');
            ag.addColorStop(0.52, '#cbd5e1'); ag.addColorStop(0.76, '#ffffff'); ag.addColorStop(1, '#94a3b8');
            ctx.fillStyle = ag; ctx.globalAlpha = 0.55 + ratio * 0.45;
            ctx.fillRect(tx, coatTop, tubeW, tubeBot - coatTop);
            ctx.globalAlpha = 1;
            /* vệt sáng gương + lấp lánh trên lớp Ag */
            ctx.fillStyle = 'rgba(255,255,255,.85)';
            ctx.fillRect(tx + 14, coatTop + 8, 9, tubeBot - coatTop - 30);
            ctx.fillRect(tx + tubeW - 26, coatTop + 20, 5, tubeBot - coatTop - 56);
            for (i = 0; i < 18; i++) {
                var tw2 = 0.5 + 0.5 * Math.sin(t * 3.6 + i * 2.7);
                if (tw2 < 0.6) continue;
                var spx = tx + 10 + rnd(i * 13 + 4) * (tubeW - 20);
                var spy = coatTop + 12 + rnd(i * 17 + 6) * Math.max(16, tubeBot - coatTop - 30);
                var sr2 = 3 + tw2 * 6;
                ctx.strokeStyle = 'rgba(255,255,255,' + tw2 + ')'; ctx.lineWidth = 1.8;
                ctx.beginPath();
                ctx.moveTo(spx - sr2, spy); ctx.lineTo(spx + sr2, spy);
                ctx.moveTo(spx, spy - sr2); ctx.lineTo(spx, spy + sr2); ctx.stroke();
            }
            ctx.restore();
            tubePath(0);
            ctx.strokeStyle = 'rgba(71,105,140,.95)'; ctx.lineWidth = 3.5; ctx.stroke();
            ctx.beginPath(); ctx.ellipse(cx, tubeTop, tubeW / 2, 7, 0, 0, 7);
            ctx.strokeStyle = 'rgba(71,105,140,.6)'; ctx.lineWidth = 2.5; ctx.stroke();
            /* nhãn lớp Ag */
            var lyAg = Math.max(tubeTop + 96, coatTop + 44);
            ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(tx + tubeW - 6, lyAg); ctx.lineTo(tx + tubeW + 42, lyAg - 16); ctx.stroke();
            label('Lớp Ag (gương bạc)', tx + tubeW + 48, lyAg - 12, '#475569', 13.5, 'left');
            label('Glucose + Tollens', tx - 14, tubeTop + 92, '#a16207', 13, 'right');
            label('Bạc bám thành ống nghiệm thành lớp gương sáng', cx, TABLE + 30, '#fff7ed', 13);
        }

        else if (kind === 'crystal' && itemId === 'hoa12-fe-cuso4') {
            /* Sắt đẩy đồng: đinh Fe ngâm CuSO4, lớp Cu đỏ cam bám dày dần, dung dịch nhạt màu */
            shadow(cx, 320);
            var bw4 = 280, bh4 = 216, bx4 = cx - bw4 / 2, by4 = TABLE - bh4;
            var blueA = 0.92 - ratio * 0.55;
            var ly4 = liquidIn(bx4, by4, bw4, bh4, 0.8,
                'rgba(96,165,250,' + blueA + ')', 'rgba(29,78,216,' + blueA + ')', false);
            risingBubbles(bx4, ly4, bw4, TABLE - 8, 7, 0.45);
            beakerGlass(bx4, by4, bw4, bh4);

            /* đinh sắt cắm chéo: đầu đinh trên miệng cốc, mũi chạm gần đáy */
            var hx = cx - 66, hy = by4 - 42;              /* đầu đinh */
            var tipx = cx + 58, tipy = TABLE - 26;         /* mũi đinh */
            var dxn = tipx - hx, dyn = tipy - hy, lenN = Math.hypot(dxn, dyn);
            var ux = dxn / lenN, uy = dyn / lenN, nx = -uy, ny = ux;
            function nailSeg(f0, f1, halfW, fill) {
                var ax = hx + dxn * f0, ay = hy + dyn * f0;
                var bx5 = hx + dxn * f1, by5 = hy + dyn * f1;
                ctx.beginPath();
                ctx.moveTo(ax + nx * halfW, ay + ny * halfW);
                ctx.lineTo(bx5 + nx * halfW * (f1 >= 1 ? 0.12 : 1), by5 + ny * halfW * (f1 >= 1 ? 0.12 : 1));
                ctx.lineTo(bx5 - nx * halfW * (f1 >= 1 ? 0.12 : 1), by5 - ny * halfW * (f1 >= 1 ? 0.12 : 1));
                ctx.lineTo(ax - nx * halfW, ay - ny * halfW);
                ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
                ctx.strokeStyle = 'rgba(51,65,85,.55)'; ctx.lineWidth = 1.6; ctx.stroke();
            }
            /* thân đinh Fe xám */
            var feG = ctx.createLinearGradient(hx - 14, hy, hx + 14, hy + 30);
            feG.addColorStop(0, '#cbd5e1'); feG.addColorStop(0.5, '#94a3b8'); feG.addColorStop(1, '#64748b');
            nailSeg(0, 1, 10, feG);
            /* lớp Cu bám từ mũi đinh lan dần lên theo ratio, dày dần */
            var submerged = 0.34; /* phần đinh ngập trong dung dịch bắt đầu từ đây */
            var cuFrom = 1 - (1 - submerged) * (0.18 + ratio * 0.82);
            var cuG = ctx.createLinearGradient(hx - 16, hy, hx + 16, hy + 34);
            cuG.addColorStop(0, '#fdba74'); cuG.addColorStop(0.45, '#ea580c'); cuG.addColorStop(1, '#9a3412');
            nailSeg(cuFrom, 1, 10 + ratio * 6, cuG);
            /* bề mặt Cu xù xì: hạt nhỏ bám quanh đoạn đã phủ */
            for (i = 0; i < 46; i++) {
                var f6 = cuFrom + rnd(i * 7 + 2) * (1 - cuFrom);
                var gx = hx + dxn * f6 + nx * (rnd(i * 11) - 0.5) * (20 + ratio * 12);
                var gy = hy + dyn * f6 + ny * (rnd(i * 11) - 0.5) * (20 + ratio * 12);
                ctx.beginPath(); ctx.arc(gx, gy, 2 + rnd(i * 13) * (2.4 + ratio * 2.6), 0, 7);
                ctx.fillStyle = i % 3 ? 'rgba(234,88,12,.9)' : 'rgba(194,65,12,.95)'; ctx.fill();
            }
            /* đầu đinh */
            ctx.save(); ctx.translate(hx, hy); ctx.rotate(Math.atan2(uy, ux));
            ctx.fillStyle = '#64748b'; ctx.fillRect(-7, -24, 13, 48);
            ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(-7, -24, 13, 9);
            ctx.strokeStyle = 'rgba(51,65,85,.7)'; ctx.lineWidth = 2; ctx.strokeRect(-7, -24, 13, 48);
            ctx.restore();
            label('Đinh Fe', hx - 16, hy - 30, '#475569', 13.5, 'right');
            var cuLabX = hx + dxn * 0.86, cuLabY = hy + dyn * 0.86;
            ctx.strokeStyle = '#9a3412'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(cuLabX + 12, cuLabY); ctx.lineTo(cuLabX + 58, cuLabY - 22); ctx.stroke();
            label('Lớp Cu đỏ cam', cuLabX + 62, cuLabY - 18, '#9a3412', 13.5, 'left');
            label('Dung dịch CuSO₄' + (ratio > 0.45 ? ' (đã nhạt màu)' : ''), bx4 + 12, ly4 + 24, '#eff6ff', 13, 'left');
            label('Fe đẩy Cu ra khỏi dung dịch, đồng bám trên đinh', cx, TABLE + 30, '#fff7ed', 13);
        }

        else if (kind === 'crystal' && itemId === 'li12-phong-xa') {
            /* Phóng xạ: lưới hạt nhân phân rã dần + tia α/β/γ + đường cong N(t) */
            var halfLives = ratio * 6;
            var remain = Math.pow(0.5, halfLives);
            /* khung lưới hạt nhân bên trái */
            var gx0 = 56, gy0 = 64, cols = 8, rows = 7, gap = 42;
            ctx.fillStyle = 'rgba(255,255,255,.72)';
            ctx.beginPath(); ctx.roundRect(gx0 - 26, gy0 - 40, cols * gap + 22, rows * gap + 58, 16); ctx.fill();
            ctx.strokeStyle = 'rgba(100,116,139,.5)'; ctx.lineWidth = 2; ctx.stroke();
            label('Các hạt nhân', gx0 + cols * gap / 2 - 12, gy0 - 16, '#334155', 13.5);
            var aliveCount = 0;
            for (i = 0; i < cols * rows; i++) {
                var px2 = gx0 + (i % cols) * gap, py2 = gy0 + Math.floor(i / cols) * gap;
                var alive = rnd(i * 3 + 9) < remain;
                if (alive) aliveCount++;
                var pulse = alive ? 1 + Math.sin(t * 3 + i) * 0.06 : 1;
                var ng = ctx.createRadialGradient(px2 - 5, py2 - 5, 2, px2, py2, 15 * pulse);
                if (alive) { ng.addColorStop(0, '#c4b5fd'); ng.addColorStop(0.6, '#7c3aed'); ng.addColorStop(1, '#4c1d95'); }
                else { ng.addColorStop(0, '#e2e8f0'); ng.addColorStop(1, '#94a3b8'); }
                ctx.beginPath(); ctx.arc(px2, py2, 14 * pulse, 0, 7);
                ctx.fillStyle = ng; ctx.fill();
                ctx.strokeStyle = alive ? 'rgba(76,29,149,.7)' : 'rgba(100,116,139,.55)';
                ctx.lineWidth = 1.6; ctx.stroke();
                if (alive) { /* proton/neutron tượng trưng */
                    ctx.fillStyle = 'rgba(255,255,255,.85)';
                    [[-5, -3], [5, -5], [0, 5]].forEach(function (o) {
                        ctx.beginPath(); ctx.arc(px2 + o[0], py2 + o[1], 3.1, 0, 7); ctx.fill();
                    });
                }
            }
            /* tia α β γ bay ra từ vài hạt nhân */
            var rays = [
                { sym: 'α', color: '#dc2626', seed: 5, ang: -0.7 },
                { sym: 'β', color: '#2563eb', seed: 23, ang: 0.25 },
                { sym: 'γ', color: '#d97706', seed: 41, ang: -1.25 }
            ];
            rays.forEach(function (ray, ri) {
                var srcI = ray.seed % (cols * rows);
                var sx3 = gx0 + (srcI % cols) * gap, sy3 = gy0 + Math.floor(srcI / cols) * gap;
                for (var k2 = 0; k2 < 3; k2++) {
                    var prog2 = (t * 0.55 + k2 / 3 + ri * 0.21) % 1;
                    var dist = 20 + prog2 * 105;
                    var rx = sx3 + Math.cos(ray.ang) * dist;
                    var ry = sy3 + Math.sin(ray.ang) * dist + (ri === 2 ? Math.sin(prog2 * 22) * 5 : 0);
                    ctx.beginPath(); ctx.arc(rx, ry, ri === 0 ? 5.5 : 3.6, 0, 7);
                    ctx.fillStyle = ray.color; ctx.globalAlpha = 1 - prog2 * 0.75; ctx.fill(); ctx.globalAlpha = 1;
                    if (k2 === 0) label(ray.sym, rx + 12, ry - 8, ray.color, 16, 'left');
                }
                ctx.strokeStyle = ray.color; ctx.globalAlpha = 0.35; ctx.lineWidth = 2;
                ctx.setLineDash([4, 5]);
                ctx.beginPath(); ctx.moveTo(sx3, sy3);
                ctx.lineTo(sx3 + Math.cos(ray.ang) * 118, sy3 + Math.sin(ray.ang) * 118); ctx.stroke();
                ctx.setLineDash([]); ctx.globalAlpha = 1;
            });
            label('Còn ' + aliveCount + '/' + (cols * rows) + ' hạt (' +
                  Math.round(remain * 100) + '%)', gx0 + cols * gap / 2 - 12, gy0 + rows * gap + 14, '#4c1d95', 13.5);

            /* đường cong số hạt còn lại bên phải */
            var ax0 = 448, ay0 = 292, aw = 138, ah = 196;
            ctx.fillStyle = 'rgba(255,255,255,.72)';
            ctx.beginPath(); ctx.roundRect(ax0 - 34, ay0 - ah - 42, aw + 56, ah + 84, 16); ctx.fill();
            ctx.strokeStyle = 'rgba(100,116,139,.5)'; ctx.lineWidth = 2; ctx.stroke();
            ctx.strokeStyle = '#475569'; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.moveTo(ax0, ay0 - ah); ctx.lineTo(ax0, ay0); ctx.lineTo(ax0 + aw, ay0); ctx.stroke();
            ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]);
            for (i = 1; i <= 3; i++) {
                ctx.beginPath(); ctx.moveTo(ax0, ay0 - ah * Math.pow(0.5, i));
                ctx.lineTo(ax0 + aw * i / 6, ay0 - ah * Math.pow(0.5, i)); ctx.stroke();
            }
            ctx.setLineDash([]);
            ctx.beginPath();
            for (i = 0; i <= 60; i++) {
                var fx = i / 60, fy = Math.pow(0.5, fx * 6);
                var cxp = ax0 + fx * aw, cyp = ay0 - fy * ah;
                i ? ctx.lineTo(cxp, cyp) : ctx.moveTo(cxp, cyp);
            }
            ctx.strokeStyle = '#7c3aed'; ctx.lineWidth = 3.5; ctx.stroke();
            var mxp = ax0 + ratio * aw, myp = ay0 - remain * ah;
            ctx.strokeStyle = 'rgba(220,38,38,.65)'; ctx.lineWidth = 1.8; ctx.setLineDash([4, 4]);
            ctx.beginPath(); ctx.moveTo(mxp, ay0); ctx.lineTo(mxp, myp); ctx.lineTo(ax0, myp); ctx.stroke();
            ctx.setLineDash([]);
            ctx.beginPath(); ctx.arc(mxp, myp, 6.5, 0, 7);
            ctx.fillStyle = '#dc2626'; ctx.fill();
            ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.stroke();
            label('N', ax0 - 12, ay0 - ah - 8, '#334155', 14, 'right');
            label('N₀', ax0 - 8, ay0 - ah + 5, '#475569', 12, 'right');
            label('t/T', ax0 + aw - 4, ay0 + 22, '#334155', 13);
            label('N = N₀·(1/2)^(t/T)', ax0 + aw / 2, ay0 - ah - 24, '#4c1d95', 13);
            label('Sau mỗi chu kì bán rã, số hạt còn lại giảm một nửa', cx, TABLE + 30, '#fff7ed', 13);
        }

        else if (kind === 'crystal') { /* fallback: cụm tinh thể chung */
            shadow(cx, 320);
            /* cốc dung dịch bão hòa */
            var bw3 = 300, bh3 = 150, bx3 = cx - bw3 / 2, by3 = TABLE - bh3;
            var ly3 = liquidIn(bx3, by3, bw3, bh3, 0.78, 'rgba(196,181,253,.75)', 'rgba(109,40,217,.5)', false);
            beakerGlass(bx3, by3, bw3, bh3);
            /* cụm tinh thể mọc từ đáy, lớn dần theo ratio */
            var grow = 0.35 + ratio * 0.85;
            var shards = [
                [-96, 0.62, -0.34, '#7c3aed'], [-58, 0.95, -0.16, '#8b5cf6'], [-16, 1.25, 0.02, '#a78bfa'],
                [26, 1.05, 0.14, '#7c3aed'], [64, 0.8, 0.3, '#38bdf8'], [100, 0.52, 0.44, '#60a5fa'],
                [-38, 0.55, -0.42, '#38bdf8'], [48, 0.6, 0.4, '#c084fc']
            ];
            shards.forEach(function (sh, si) {
                var shH = 128 * sh[1] * grow * (1 + Math.sin(t * 1.4 + si) * 0.012);
                var shW = 34 * sh[1] * (0.7 + grow * 0.45);
                var baseX = cx + sh[0], baseY = TABLE - 8, tilt = sh[2];
                var tipX = baseX + Math.sin(tilt) * shH, tipY = baseY - Math.cos(tilt) * shH;
                var mx = baseX + Math.sin(tilt) * shH * 0.62, my = baseY - Math.cos(tilt) * shH * 0.62;
                var px = Math.cos(tilt), py = Math.sin(tilt);
                var facets = [
                    [sh[3], [[baseX - px * shW / 2, baseY - py * shW / 2], [mx - px * shW / 2, my - py * shW / 2], [tipX, tipY], [mx, my], [baseX, baseY]]],
                    ['rgba(255,255,255,.45)', [[baseX, baseY], [mx, my], [tipX, tipY], [mx + px * shW / 2, my + py * shW / 2], [baseX + px * shW / 2, baseY + py * shW / 2]]]
                ];
                facets.forEach(function (fc) {
                    ctx.beginPath();
                    fc[1].forEach(function (pt, pi) { pi ? ctx.lineTo(pt[0], pt[1]) : ctx.moveTo(pt[0], pt[1]); });
                    ctx.closePath(); ctx.fillStyle = fc[0]; ctx.globalAlpha = 0.92; ctx.fill(); ctx.globalAlpha = 1;
                    ctx.strokeStyle = 'rgba(76,29,149,.55)'; ctx.lineWidth = 1.6; ctx.stroke();
                });
                /* cạnh sáng giữa */
                ctx.beginPath(); ctx.moveTo(baseX, baseY); ctx.lineTo(tipX, tipY);
                ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 2; ctx.stroke();
            });
            /* lấp lánh */
            for (i = 0; i < 16; i++) {
                var tw = 0.5 + 0.5 * Math.sin(t * 3.4 + i * 2.39);
                if (tw < 0.55) continue;
                var sx = cx - 130 + rnd(i * 13 + 1) * 260;
                var sy = TABLE - 30 - rnd(i * 17 + 2) * 150 * grow;
                var sr = 4 + tw * 8;
                ctx.strokeStyle = 'rgba(255,255,255,' + (tw * 0.95) + ')'; ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(sx - sr, sy); ctx.lineTo(sx + sr, sy);
                ctx.moveTo(sx, sy - sr); ctx.lineTo(sx, sy + sr);
                ctx.moveTo(sx - sr * 0.6, sy - sr * 0.6); ctx.lineTo(sx + sr * 0.6, sy + sr * 0.6);
                ctx.moveTo(sx + sr * 0.6, sy - sr * 0.6); ctx.lineTo(sx - sr * 0.6, sy + sr * 0.6);
                ctx.stroke();
            }
            risingBubbles(bx3, ly3, bw3, TABLE - 6, 8, 0.5);
            label('Tinh thể mọc dần trong dung dịch bão hòa', cx, TABLE + 30, '#fff7ed', 13);
        }

        else if (kind === 'spring') {
            shadow(cx - 40, 260);
            /* giá đỡ */
            ctx.strokeStyle = '#475569'; ctx.lineWidth = 8; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(150, TABLE); ctx.lineTo(150, 52); ctx.lineTo(430, 52); ctx.stroke();
            ctx.fillStyle = '#334155'; ctx.fillRect(96, TABLE - 8, 150, 10);
            ctx.lineCap = 'butt';
            /* dao động */
            var amp = 16 + ratio * 46, om = 2.6 + ratio * 1.6;
            var disp = Math.cos(t * om) * amp;
            var topY = 56, restLen = 150, botY = topY + restLen + disp;
            var sx2 = 330;
            /* thước đo bên cạnh */
            ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillRect(452, 60, 34, 240);
            ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2; ctx.strokeRect(452, 60, 34, 240);
            ctx.fillStyle = '#64748b';
            for (i = 0; i <= 12; i++) ctx.fillRect(452, 60 + i * 20, i % 2 ? 12 : 20, 2);
            label('cm', 469, 52, '#475569', 12);
            /* lò xo xoắn zigzag cuộn */
            var coils = 11;
            ctx.beginPath(); ctx.moveTo(sx2, topY);
            for (i = 0; i <= coils * 2; i++) {
                var yy = topY + (botY - topY) * i / (coils * 2);
                var xx = sx2 + (i % 2 ? 30 : -30) * (i === 0 || i === coils * 2 ? 0 : 1);
                ctx.lineTo(xx, yy);
            }
            ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
            ctx.beginPath(); ctx.moveTo(sx2, topY);
            for (i = 0; i <= coils * 2; i++) {
                var yy2 = topY + (botY - topY) * i / (coils * 2);
                var xx2 = sx2 + (i % 2 ? 30 : -30) * (i === 0 || i === coils * 2 ? 0 : 1);
                ctx.lineTo(xx2 - 3, yy2 - 2);
            }
            ctx.strokeStyle = 'rgba(147,197,253,.8)'; ctx.lineWidth = 2; ctx.stroke();
            /* quả nặng */
            var mg = ctx.createLinearGradient(sx2 - 42, 0, sx2 + 42, 0);
            mg.addColorStop(0, '#7c2d12'); mg.addColorStop(0.35, '#ea580c'); mg.addColorStop(0.55, '#fdba74'); mg.addColorStop(1, '#9a3412');
            ctx.fillStyle = mg;
            ctx.beginPath(); ctx.roundRect(sx2 - 44, botY, 88, 62, 10); ctx.fill();
            ctx.strokeStyle = 'rgba(124,45,18,.8)'; ctx.lineWidth = 2.5; ctx.stroke();
            ctx.fillStyle = 'rgba(255,255,255,.55)';
            ctx.beginPath(); ctx.ellipse(sx2 - 24, botY + 14, 12, 6, -0.5, 0, 7); ctx.fill();
            label('m', sx2, botY + 40, '#fff', 20);
            /* vạch vị trí cân bằng + mũi tên chỉ */
            ctx.setLineDash([6, 6]); ctx.strokeStyle = 'rgba(220,38,38,.75)'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(210, topY + restLen + 31); ctx.lineTo(452, topY + restLen + 31); ctx.stroke();
            ctx.setLineDash([]);
            label('VTCB', 222, topY + restLen + 22, '#dc2626', 12, 'left');
            ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(414, botY + 31); ctx.lineTo(446, botY + 31); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(446, botY + 31); ctx.lineTo(436, botY + 25); ctx.lineTo(436, botY + 37); ctx.closePath();
            ctx.fillStyle = '#dc2626'; ctx.fill();
        }

        else if (kind === 'lens') {
            /* trục chính */
            var axisY = 196;
            ctx.strokeStyle = 'rgba(71,85,105,.8)'; ctx.lineWidth = 2; ctx.setLineDash([10, 7]);
            ctx.beginPath(); ctx.moveTo(26, axisY); ctx.lineTo(W - 26, axisY); ctx.stroke(); ctx.setLineDash([]);
            /* vật sáng mũi tên */
            var objX = 118, objH = 92, lensX = 318, f = 96;
            ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 6; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(objX, axisY); ctx.lineTo(objX, axisY - objH); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(objX, axisY - objH - 4); ctx.lineTo(objX - 11, axisY - objH + 16);
            ctx.lineTo(objX + 11, axisY - objH + 16); ctx.closePath(); ctx.fillStyle = '#dc2626'; ctx.fill();
            ctx.lineCap = 'butt';
            label('Vật AB', objX, axisY + 30, '#b91c1c', 13.5);
            /* ảnh thật ngược chiều: 1/f = 1/d + 1/d' */
            var d = lensX - objX, dp = 1 / (1 / f - 1 / d), imgX = lensX + dp, imgH = objH * dp / d;
            /* tia sáng chuyển động: chấm sáng chạy dọc tia */
            var rays = [
                [[objX, axisY - objH], [lensX, axisY - objH], [imgX, axisY + imgH]],
                [[objX, axisY - objH], [lensX, axisY], [imgX, axisY + imgH]],
                [[objX, axisY - objH], [lensX, axisY + imgH], [imgX, axisY + imgH]]
            ];
            rays.forEach(function (ray, ri) {
                ctx.beginPath();
                ray.forEach(function (pt, pi) { pi ? ctx.lineTo(pt[0], pt[1]) : ctx.moveTo(pt[0], pt[1]); });
                ctx.strokeStyle = ['rgba(245,158,11,.95)', 'rgba(14,165,233,.95)', 'rgba(168,85,247,.9)'][ri];
                ctx.lineWidth = 3; ctx.stroke();
                /* hạt sáng chạy */
                for (var s = 0; s < 3; s++) {
                    var prog = (t * 0.45 + s / 3 + ri * 0.13) % 1;
                    var segLens = [Math.hypot(ray[1][0] - ray[0][0], ray[1][1] - ray[0][1]),
                                   Math.hypot(ray[2][0] - ray[1][0], ray[2][1] - ray[1][1])];
                    var dist = prog * (segLens[0] + segLens[1]), px2, py2;
                    if (dist < segLens[0]) { var u = dist / segLens[0]; px2 = ray[0][0] + (ray[1][0] - ray[0][0]) * u; py2 = ray[0][1] + (ray[1][1] - ray[0][1]) * u; }
                    else { var u2 = (dist - segLens[0]) / segLens[1]; px2 = ray[1][0] + (ray[2][0] - ray[1][0]) * u2; py2 = ray[1][1] + (ray[2][1] - ray[1][1]) * u2; }
                    ctx.beginPath(); ctx.arc(px2, py2, 4.5, 0, 7);
                    ctx.fillStyle = '#fef08a'; ctx.fill();
                    ctx.strokeStyle = 'rgba(217,119,6,.9)'; ctx.lineWidth = 1.5; ctx.stroke();
                }
            });
            /* thấu kính lồi */
            var lg2 = ctx.createLinearGradient(lensX - 20, 0, lensX + 20, 0);
            lg2.addColorStop(0, 'rgba(125,211,252,.35)'); lg2.addColorStop(0.5, 'rgba(224,242,254,.85)'); lg2.addColorStop(1, 'rgba(125,211,252,.35)');
            ctx.beginPath();
            ctx.moveTo(lensX, axisY - 128);
            ctx.quadraticCurveTo(lensX + 34, axisY, lensX, axisY + 128);
            ctx.quadraticCurveTo(lensX - 34, axisY, lensX, axisY - 128);
            ctx.closePath(); ctx.fillStyle = lg2; ctx.fill();
            ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 3.5; ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(lensX - 12, axisY - 92); ctx.quadraticCurveTo(lensX - 22, axisY, lensX - 12, axisY + 70);
            ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineCap = 'butt';
            /* chân đế */
            ctx.strokeStyle = '#475569'; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.moveTo(lensX, axisY + 128); ctx.lineTo(lensX, TABLE); ctx.stroke();
            ctx.fillStyle = '#334155'; ctx.fillRect(lensX - 52, TABLE - 6, 104, 8);
            shadow(lensX, 150);
            /* tiêu điểm F, F' và quang tâm O */
            [[lensX - f, 'F'], [lensX + f, "F'"], [lensX, 'O']].forEach(function (pt) {
                ctx.beginPath(); ctx.arc(pt[0], axisY, 5, 0, 7);
                ctx.fillStyle = '#1d4ed8'; ctx.fill();
                label(pt[1], pt[0], axisY + 30, '#1d4ed8', 14);
            });
            /* ảnh */
            ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 6; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(imgX, axisY); ctx.lineTo(imgX, axisY + imgH); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(imgX, axisY + imgH + 4); ctx.lineTo(imgX - 11, axisY + imgH - 16);
            ctx.lineTo(imgX + 11, axisY + imgH - 16); ctx.closePath(); ctx.fillStyle = '#16a34a'; ctx.fill();
            ctx.lineCap = 'butt';
            label("Ảnh A'B'", imgX, axisY + imgH + 34 > TABLE - 8 ? axisY - 16 : axisY + imgH + 34, '#15803d', 13.5);
            label('Thấu kính hội tụ', lensX, 44, '#0369a1', 14);
        }

        else if (kind === 'circuit') {
            shadow(cx, 420);
            var x1 = 110, x2 = W - 110, y1 = 86, y2 = TABLE - 54;
            var glow = 0.15 + ratio * 0.85;
            /* dây nối */
            ctx.strokeStyle = '#334155'; ctx.lineWidth = 5; ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(x1, y2); ctx.lineTo(x1, y1); ctx.lineTo(x2 - 44, y1);
            ctx.moveTo(x2 + 44, y1); ctx.lineTo(x2, y1); ctx.lineTo(x2, y2); ctx.lineTo(cx + 52, y2);
            ctx.moveTo(cx - 52, y2); ctx.lineTo(x1, y2);
            ctx.stroke();
            /* electron chạy dọc mạch */
            var path = [[x1, y2], [x1, y1], [x2, y1], [x2, y2], [x1, y2]];
            var segL = [], total = 0;
            for (i = 0; i < 4; i++) { var L = Math.hypot(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1]); segL.push(L); total += L; }
            for (i = 0; i < 22; i++) {
                var dist = ((i / 22 + t * (0.05 + ratio * 0.16)) % 1) * total, acc = 0, px3 = x1, py3 = y2;
                for (var s2 = 0; s2 < 4; s2++) {
                    if (dist <= acc + segL[s2]) {
                        var u3 = (dist - acc) / segL[s2];
                        px3 = path[s2][0] + (path[s2 + 1][0] - path[s2][0]) * u3;
                        py3 = path[s2][1] + (path[s2 + 1][1] - path[s2][1]) * u3;
                        break;
                    }
                    acc += segL[s2];
                }
                ctx.beginPath(); ctx.arc(px3, py3, 5, 0, 7);
                ctx.fillStyle = '#38bdf8'; ctx.fill();
                ctx.strokeStyle = '#0369a1'; ctx.lineWidth = 1.5; ctx.stroke();
                label('−', px3, py3 + 4, '#fff', 10);
            }
            /* bóng đèn */
            var bulbX = x2, bulbY = y1;
            var halo = ctx.createRadialGradient(bulbX, bulbY, 6, bulbX, bulbY, 60 + glow * 70);
            halo.addColorStop(0, 'rgba(253,224,71,' + (0.75 * glow) + ')');
            halo.addColorStop(1, 'rgba(253,224,71,0)');
            ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(bulbX, bulbY, 60 + glow * 70, 0, 7); ctx.fill();
            ctx.save(); ctx.translate(bulbX, bulbY); ctx.rotate(Math.PI / 2);
            ctx.beginPath(); ctx.arc(0, -16, 34, 0, 7);
            ctx.fillStyle = 'rgba(254,249,195,' + (0.35 + glow * 0.65) + ')'; ctx.fill();
            ctx.strokeStyle = '#92400e'; ctx.lineWidth = 3.5; ctx.stroke();
            ctx.strokeStyle = glow > 0.4 ? '#f59e0b' : '#a8a29e'; ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(-12, 12); ctx.lineTo(-6, -16); ctx.lineTo(0, -4); ctx.lineTo(6, -16); ctx.lineTo(12, 12);
            ctx.stroke();
            ctx.fillStyle = '#78716c'; ctx.fillRect(-13, 14, 26, 18);
            ctx.strokeStyle = '#57534e'; ctx.lineWidth = 2;
            for (i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-13, 19 + i * 5); ctx.lineTo(13, 19 + i * 5); ctx.stroke(); }
            ctx.restore();
            label('Đèn', bulbX, bulbY - 62, '#92400e', 13.5);
            /* công tắc */
            ctx.fillStyle = '#1e293b';
            ctx.beginPath(); ctx.arc(x1, (y1 + y2) / 2 + 34, 6, 0, 7); ctx.fill();
            ctx.beginPath(); ctx.arc(x1, (y1 + y2) / 2 - 34, 6, 0, 7); ctx.fill();
            ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 5; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(x1, (y1 + y2) / 2 + 34);
            ctx.lineTo(x1 + (ratio > 0.04 ? 0 : 30), (y1 + y2) / 2 - 34); ctx.stroke(); ctx.lineCap = 'butt';
            label('Khóa K', x1 - 8, (y1 + y2) / 2 + 4, '#334155', 12.5, 'right');
            /* nguồn pin */
            ctx.fillStyle = '#1e3a8a';
            ctx.beginPath(); ctx.roundRect(cx - 52, y2 - 22, 104, 44, 9); ctx.fill();
            ctx.fillStyle = '#facc15'; ctx.fillRect(cx - 52, y2 - 22, 34, 44);
            label('−', cx - 35, y2 + 7, '#1e293b', 18);
            label('PIN', cx + 18, y2 + 6, '#fff', 14);
            label('+', cx + 66, y2 + 7, '#dc2626', 17);
            /* ampe kế */
            ctx.beginPath(); ctx.arc(cx - 130, y1, 27, 0, 7);
            ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = '#334155'; ctx.lineWidth = 3.5; ctx.stroke();
            var needle = -2.2 + ratio * 2.6 + Math.sin(t * 7) * 0.02;
            ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(cx - 130, y1);
            ctx.lineTo(cx - 130 + Math.cos(needle) * 20, y1 + Math.sin(needle) * 20); ctx.stroke();
            label('A', cx - 130, y1 + 20, '#334155', 13);
        }

        else if (kind === 'magnet') {
            /* mạt sắt quanh nam châm */
            for (i = 0; i < 90; i++) {
                var mxp = 60 + rnd(i * 3 + 1) * (W - 120);
                var myp = 56 + rnd(i * 7 + 2) * (TABLE - 96);
                var dxm = mxp - cx, dym = myp - 190;
                var ang = Math.atan2(dym, dxm) + Math.PI / 2 + Math.sin(t * 2 + i) * 0.06;
                var near = Math.max(0, 1 - Math.hypot(dxm, dym) / 330);
                ctx.save(); ctx.translate(mxp, myp); ctx.rotate(ang);
                ctx.fillStyle = 'rgba(71,85,105,' + (0.25 + near * 0.65) + ')';
                ctx.fillRect(-5, -1.2, 10, 2.4); ctx.restore();
            }
            /* đường sức cong có mũi tên chạy */
            [-1, 1].forEach(function (side) {
                for (var k = 0; k < 4; k++) {
                    var spread = 44 + k * 40;
                    ctx.beginPath();
                    ctx.moveTo(cx + 92, 190);
                    ctx.bezierCurveTo(cx + 190, 190 - side * spread * 0.4,
                                      cx - 190, 190 - side * spread * 1.9,
                                      cx - 92, 190);
                    ctx.strokeStyle = 'rgba(37,99,235,' + (0.5 - k * 0.09) + ')';
                    ctx.lineWidth = 2.5; ctx.stroke();
                    /* mũi tên chạy dọc đường sức (xấp xỉ bằng điểm trên bezier) */
                    var prog = (t * 0.22 + k * 0.24 + (side > 0 ? 0.5 : 0)) % 1;
                    var p0 = [cx + 92, 190], p1 = [cx + 190, 190 - side * spread * 0.4],
                        p2 = [cx - 190, 190 - side * spread * 1.9], p3 = [cx - 92, 190];
                    function bez(u, a, b, c, d2) {
                        var w = 1 - u;
                        return w * w * w * a + 3 * w * w * u * b + 3 * w * u * u * c + u * u * u * d2;
                    }
                    var axp = bez(prog, p0[0], p1[0], p2[0], p3[0]);
                    var ayp = bez(prog, p0[1], p1[1], p2[1], p3[1]);
                    var axp2 = bez(Math.min(1, prog + 0.02), p0[0], p1[0], p2[0], p3[0]);
                    var ayp2 = bez(Math.min(1, prog + 0.02), p0[1], p1[1], p2[1], p3[1]);
                    var aa = Math.atan2(ayp2 - ayp, axp2 - axp);
                    ctx.save(); ctx.translate(axp, ayp); ctx.rotate(aa);
                    ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(-6, -5); ctx.lineTo(-6, 5); ctx.closePath();
                    ctx.fillStyle = 'rgba(37,99,235,.9)'; ctx.fill(); ctx.restore();
                }
            });
            shadow(cx, 260);
            /* nam châm thanh */
            var mw = 196, mh = 58, mx2 = cx - mw / 2, my2 = 190 - mh / 2;
            var ng = ctx.createLinearGradient(0, my2, 0, my2 + mh);
            ng.addColorStop(0, '#fca5a5'); ng.addColorStop(0.45, '#ef4444'); ng.addColorStop(1, '#b91c1c');
            ctx.fillStyle = ng; ctx.fillRect(mx2 + mw / 2, my2, mw / 2, mh);
            var sg = ctx.createLinearGradient(0, my2, 0, my2 + mh);
            sg.addColorStop(0, '#93c5fd'); sg.addColorStop(0.45, '#3b82f6'); sg.addColorStop(1, '#1d4ed8');
            ctx.fillStyle = sg; ctx.fillRect(mx2, my2, mw / 2, mh);
            ctx.strokeStyle = 'rgba(30,41,59,.65)'; ctx.lineWidth = 3; ctx.strokeRect(mx2, my2, mw, mh);
            ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(mx2 + 6, my2 + 6, mw - 12, 12);
            label('S', cx - mw / 4, 190 + 11, '#fff', 30);
            label('N', cx + mw / 4, 190 + 11, '#fff', 30);
            /* kim nam châm lệch dao động tắt dần */
            var nx = cx + 196, ny = TABLE - 66;
            ctx.beginPath(); ctx.arc(nx, ny, 40, 0, 7);
            ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.fill();
            ctx.strokeStyle = '#475569'; ctx.lineWidth = 3.5; ctx.stroke();
            for (i = 0; i < 12; i++) {
                var ta = i * Math.PI / 6;
                ctx.beginPath();
                ctx.moveTo(nx + Math.cos(ta) * 33, ny + Math.sin(ta) * 33);
                ctx.lineTo(nx + Math.cos(ta) * 38, ny + Math.sin(ta) * 38);
                ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2; ctx.stroke();
            }
            var swing = Math.sin(t * 3.2) * Math.exp(-((t % 6) / 2.4)) * 0.9 - 0.5 + ratio * 0.4;
            ctx.save(); ctx.translate(nx, ny); ctx.rotate(swing);
            ctx.beginPath(); ctx.moveTo(30, 0); ctx.lineTo(-6, -7); ctx.lineTo(-6, 7); ctx.closePath();
            ctx.fillStyle = '#dc2626'; ctx.fill();
            ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(6, -7); ctx.lineTo(6, 7); ctx.closePath();
            ctx.fillStyle = '#2563eb'; ctx.fill();
            ctx.restore();
            ctx.beginPath(); ctx.arc(nx, ny, 5, 0, 7); ctx.fillStyle = '#334155'; ctx.fill();
            label('Kim nam châm', nx, ny + 58, '#fff7ed', 12.5);
            /* đinh sắt bị hút */
            for (i = 0; i < 5; i++) {
                var nailX = cx + 118 + i * 22, nailY = TABLE - 16 - (i % 2) * 7 + Math.sin(t * 9 + i * 2) * (1 + ratio * 2);
                ctx.save(); ctx.translate(nailX, nailY); ctx.rotate(-0.5 - i * 0.12);
                ctx.fillStyle = '#64748b'; ctx.fillRect(-2, -14, 4, 20);
                ctx.fillRect(-7, -17, 14, 5); ctx.restore();
            }
        }

        else if (kind === 'wave') {
            /* nguồn sóng: loa / cần rung */
            shadow(86, 130);
            ctx.fillStyle = '#334155'; ctx.fillRect(52, TABLE - 96, 26, 96);
            ctx.beginPath();
            ctx.moveTo(78, TABLE - 84); ctx.lineTo(128, TABLE - 122); ctx.lineTo(128, TABLE - 40); ctx.lineTo(78, TABLE - 66);
            ctx.closePath();
            var wg = ctx.createLinearGradient(78, 0, 128, 0);
            wg.addColorStop(0, '#1d4ed8'); wg.addColorStop(1, '#38bdf8');
            ctx.fillStyle = wg; ctx.fill(); ctx.strokeStyle = '#1e3a8a'; ctx.lineWidth = 3; ctx.stroke();
            for (i = 0; i < 3; i++) {
                var rp = (t * 0.9 + i / 3) % 1;
                ctx.beginPath(); ctx.arc(134, TABLE - 81, 12 + rp * 46, -0.85, 0.85);
                ctx.strokeStyle = 'rgba(2,132,199,' + (0.75 * (1 - rp)) + ')';
                ctx.lineWidth = 3.5; ctx.stroke();
            }
            label('Nguồn sóng', 86, TABLE + 30, '#fff7ed', 12.5);
            /* mặt nước / dây sóng */
            var baseY2 = 178, amp2 = 30 + ratio * 52, lam = 150 - ratio * 62, fr = 1.1 + ratio * 1.7;
            var wgrad = ctx.createLinearGradient(0, baseY2 - amp2, 0, TABLE);
            wgrad.addColorStop(0, 'rgba(125,211,252,.55)'); wgrad.addColorStop(1, 'rgba(2,132,199,.28)');
            ctx.beginPath(); ctx.moveTo(140, TABLE);
            for (x = 140; x <= W - 24; x += 5) {
                y = baseY2 + Math.sin((x - 140) / lam * Math.PI * 2 - t * fr * Math.PI * 2) * amp2;
                ctx.lineTo(x, y);
            }
            ctx.lineTo(W - 24, TABLE); ctx.closePath(); ctx.fillStyle = wgrad; ctx.fill();
            ctx.beginPath();
            for (x = 140; x <= W - 24; x += 5) {
                y = baseY2 + Math.sin((x - 140) / lam * Math.PI * 2 - t * fr * Math.PI * 2) * amp2;
                x === 140 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
            }
            ctx.strokeStyle = '#0369a1'; ctx.lineWidth = 4; ctx.stroke();
            /* các hạt dao động tại chỗ (đường đứt nét dọc chứng tỏ không trôi theo sóng) */
            for (i = 0; i < 9; i++) {
                var hx = 176 + i * 50;
                var hy = baseY2 + Math.sin((hx - 140) / lam * Math.PI * 2 - t * fr * Math.PI * 2) * amp2;
                ctx.setLineDash([4, 5]); ctx.strokeStyle = 'rgba(100,116,139,.55)'; ctx.lineWidth = 1.8;
                ctx.beginPath(); ctx.moveTo(hx, baseY2 - amp2 - 8); ctx.lineTo(hx, baseY2 + amp2 + 8); ctx.stroke();
                ctx.setLineDash([]);
                var bg2 = ctx.createRadialGradient(hx - 3, hy - 3, 1, hx, hy, 11);
                bg2.addColorStop(0, '#fecaca'); bg2.addColorStop(1, '#dc2626');
                ctx.beginPath(); ctx.arc(hx, hy, 10, 0, 7); ctx.fillStyle = bg2; ctx.fill();
                ctx.strokeStyle = '#991b1b'; ctx.lineWidth = 2; ctx.stroke();
            }
            /* mũi tên truyền sóng */
            ctx.strokeStyle = '#0369a1'; ctx.lineWidth = 3.5;
            ctx.beginPath(); ctx.moveTo(W - 150, 64); ctx.lineTo(W - 52, 64); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(W - 44, 64); ctx.lineTo(W - 62, 55); ctx.lineTo(W - 62, 73); ctx.closePath();
            ctx.fillStyle = '#0369a1'; ctx.fill();
            label('Sóng truyền đi →', W - 100, 48, '#0369a1', 13.5);
            label('Hạt chỉ dao động tại chỗ', 330, TABLE + 30, '#fff7ed', 12.5);
        }

        else if (kind === 'drop') {
            /* thước đo độ cao */
            ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.fillRect(120, 40, 44, TABLE - 40);
            ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.5; ctx.strokeRect(120, 40, 44, TABLE - 40);
            ctx.fillStyle = '#475569'; ctx.font = 'bold 11px system-ui'; ctx.textAlign = 'left';
            for (i = 0; i <= 10; i++) {
                var ry = 40 + i * (TABLE - 40) / 10;
                ctx.fillRect(120, ry, i % 2 ? 16 : 26, 2.5);
                if (i % 2 === 0) ctx.fillText(String(10 - i), 140, ry + 4);
            }
            label('m', 142, 32, '#475569', 13);
            /* giá thả */
            ctx.strokeStyle = '#475569'; ctx.lineWidth = 7; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(250, TABLE); ctx.lineTo(250, 52); ctx.lineTo(392, 52); ctx.stroke();
            ctx.lineCap = 'butt';
            ctx.fillStyle = '#334155'; ctx.fillRect(196, TABLE - 8, 130, 10);
            shadow(392, 190);
            /* vật rơi: chu trình rơi + nghỉ */
            var cyc = 2.3, ph = (t % cyc) / cyc;
            var fallT = Math.min(1, ph / 0.62);
            var dropH = TABLE - 96;
            var byy = 78 + fallT * fallT * dropH;
            var ballX = 392;
            /* vệt chuyển động */
            for (i = 1; i <= 7; i++) {
                var pf = Math.max(0, fallT - i * 0.045);
                var vy2 = 78 + pf * pf * dropH;
                ctx.beginPath(); ctx.arc(ballX, vy2, 17 - i * 1.7, 0, 7);
                ctx.fillStyle = 'rgba(220,38,38,' + (0.16 - i * 0.018) + ')'; ctx.fill();
            }
            /* bóng dưới đất lớn dần khi vật gần đất */
            var shScale = 0.45 + fallT * 0.75;
            ctx.save(); ctx.translate(ballX, TABLE + 6); ctx.scale(1, 0.24);
            ctx.beginPath(); ctx.arc(0, 0, 34 * shScale, 0, 7);
            ctx.fillStyle = 'rgba(30,41,59,' + (0.14 + fallT * 0.3) + ')'; ctx.fill(); ctx.restore();
            /* quả bóng */
            var squash = ph > 0.62 && ph < 0.72 ? 1 - Math.sin((ph - 0.62) / 0.1 * Math.PI) * 0.32 : 1;
            ctx.save(); ctx.translate(ballX, byy + (1 - squash) * 17); ctx.scale(2 - squash > 1.3 ? 1.3 : 1 / squash * 0.94 + 0.06, squash);
            var bg3 = ctx.createRadialGradient(-7, -8, 2, 0, 0, 20);
            bg3.addColorStop(0, '#fecaca'); bg3.addColorStop(0.45, '#ef4444'); bg3.addColorStop(1, '#991b1b');
            ctx.beginPath(); ctx.arc(0, 0, 19, 0, 7); ctx.fillStyle = bg3; ctx.fill();
            ctx.strokeStyle = 'rgba(127,29,29,.8)'; ctx.lineWidth = 2.5; ctx.stroke();
            ctx.beginPath(); ctx.arc(-7, -8, 5.5, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill();
            ctx.restore();
            /* vạch độ cao hiện tại */
            ctx.setLineDash([6, 6]); ctx.strokeStyle = 'rgba(220,38,38,.7)'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(164, byy); ctx.lineTo(ballX - 24, byy); ctx.stroke(); ctx.setLineDash([]);
            label('h', 196, byy - 10, '#dc2626', 15);
            /* mũi tên g */
            ctx.strokeStyle = '#1d4ed8'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(ballX + 52, byy - 8); ctx.lineTo(ballX + 52, byy + 42); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(ballX + 52, byy + 52); ctx.lineTo(ballX + 42, byy + 34); ctx.lineTo(ballX + 62, byy + 34);
            ctx.closePath(); ctx.fillStyle = '#1d4ed8'; ctx.fill();
            label('g', ballX + 72, byy + 28, '#1d4ed8', 16);
        }

        else if (kind === 'pendulum') {
            shadow(cx, 330);
            /* giá đỡ */
            ctx.strokeStyle = '#475569'; ctx.lineWidth = 9; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(168, TABLE); ctx.lineTo(168, 54); ctx.lineTo(452, 54); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(452, 54); ctx.lineTo(452, TABLE); ctx.stroke();
            ctx.lineCap = 'butt';
            ctx.fillStyle = '#334155';
            ctx.fillRect(118, TABLE - 8, 120, 10); ctx.fillRect(402, TABLE - 8, 120, 10);
            var pivotX = cx, pivotY = 60, len = 168 + ratio * 62;
            var om2 = Math.sqrt(9.8 / (0.6 + ratio * 1.1)) * 1.55;
            var theta = 0.52 * Math.cos(t * om2);
            var bobX = pivotX + Math.sin(theta) * len, bobY = pivotY + Math.cos(theta) * len;
            /* vệt quỹ đạo mờ */
            for (i = 1; i <= 9; i++) {
                var th2 = 0.52 * Math.cos((t - i * 0.045) * om2);
                ctx.beginPath();
                ctx.arc(pivotX + Math.sin(th2) * len, pivotY + Math.cos(th2) * len, 21 - i * 1.5, 0, 7);
                ctx.fillStyle = 'rgba(245,158,11,' + (0.15 - i * 0.014) + ')'; ctx.fill();
            }
            /* cung quỹ đạo đứt nét + đường cân bằng */
            ctx.setLineDash([5, 7]); ctx.strokeStyle = 'rgba(100,116,139,.6)'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(pivotX, pivotY, len, Math.PI / 2 - 0.56, Math.PI / 2 + 0.56); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(pivotX, pivotY); ctx.lineTo(pivotX, pivotY + len + 34); ctx.stroke();
            ctx.setLineDash([]);
            /* dây + nhãn L */
            ctx.strokeStyle = '#334155'; ctx.lineWidth = 3.5;
            ctx.beginPath(); ctx.moveTo(pivotX, pivotY); ctx.lineTo(bobX, bobY); ctx.stroke();
            label('L', (pivotX + bobX) / 2 + 18, (pivotY + bobY) / 2, '#334155', 15);
            /* góc lệch */
            ctx.beginPath(); ctx.arc(pivotX, pivotY, 52, Math.PI / 2, Math.PI / 2 + theta, theta < 0);
            ctx.strokeStyle = 'rgba(220,38,38,.85)'; ctx.lineWidth = 2.5; ctx.stroke();
            label('α', pivotX + Math.sin(theta / 2) * 68, pivotY + Math.cos(theta / 2) * 68 + 5, '#dc2626', 14);
            /* quả nặng kim loại */
            var bg4 = ctx.createRadialGradient(bobX - 9, bobY - 10, 2, bobX, bobY, 26);
            bg4.addColorStop(0, '#fef3c7'); bg4.addColorStop(0.4, '#f59e0b'); bg4.addColorStop(1, '#92400e');
            ctx.beginPath(); ctx.arc(bobX, bobY, 24, 0, 7); ctx.fillStyle = bg4; ctx.fill();
            ctx.strokeStyle = 'rgba(120,53,15,.85)'; ctx.lineWidth = 2.5; ctx.stroke();
            ctx.beginPath(); ctx.arc(bobX - 9, bobY - 10, 6, 0, 7);
            ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill();
            label('m', bobX, bobY + 6, '#78350f', 15);
            /* trục quay */
            ctx.beginPath(); ctx.arc(pivotX, pivotY, 8, 0, 7);
            ctx.fillStyle = '#1e293b'; ctx.fill();
            ctx.beginPath(); ctx.arc(pivotX - 2.5, pivotY - 2.5, 2.6, 0, 7);
            ctx.fillStyle = '#e2e8f0'; ctx.fill();
        }

        else if (kind === 'gas') {
            shadow(cx, 380);
            var gw = 190 + ratio * 130, gh = 216, gx = cx - gw / 2, gy = TABLE - gh;
            /* thân xi lanh kính */
            var cg = ctx.createLinearGradient(gx, 0, gx + gw, 0);
            cg.addColorStop(0, 'rgba(186,230,253,.35)'); cg.addColorStop(0.5, 'rgba(240,249,255,.12)'); cg.addColorStop(1, 'rgba(125,211,252,.35)');
            ctx.fillStyle = cg; ctx.fillRect(gx, gy, gw, gh);
            /* phân tử va chạm thành + vệt ngắn */
            var speed = 0.55 + ratio * 1.5;
            for (i = 0; i < 30; i++) {
                var spanX = gw - 52, spanY = gh - 36;
                function bounce(seed, tt, span) {
                    var v = Math.abs(((seed + tt) % (span * 2)) - span);
                    return v;
                }
                var mx3 = gx + 18 + bounce(rnd(i * 3 + 1) * 400, t * 74 * speed * (0.7 + rnd(i * 5) * 0.7), spanX);
                var my3 = gy + 18 + bounce(rnd(i * 7 + 2) * 400, t * 63 * speed * (0.7 + rnd(i * 11) * 0.7), spanY);
                var mxPrev = gx + 18 + bounce(rnd(i * 3 + 1) * 400, (t - 0.045) * 74 * speed * (0.7 + rnd(i * 5) * 0.7), spanX);
                var myPrev = gy + 18 + bounce(rnd(i * 7 + 2) * 400, (t - 0.045) * 63 * speed * (0.7 + rnd(i * 11) * 0.7), spanY);
                ctx.strokeStyle = 'rgba(220,38,38,.35)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
                ctx.beginPath(); ctx.moveTo(mxPrev, myPrev); ctx.lineTo(mx3, my3); ctx.stroke(); ctx.lineCap = 'butt';
                var mg2 = ctx.createRadialGradient(mx3 - 2.5, my3 - 2.5, 1, mx3, my3, 8);
                mg2.addColorStop(0, '#fecaca'); mg2.addColorStop(1, '#dc2626');
                ctx.beginPath(); ctx.arc(mx3, my3, 7, 0, 7); ctx.fillStyle = mg2; ctx.fill();
                ctx.strokeStyle = 'rgba(153,27,27,.8)'; ctx.lineWidth = 1.4; ctx.stroke();
            }
            ctx.strokeStyle = 'rgba(71,105,140,.95)'; ctx.lineWidth = 4; ctx.strokeRect(gx, gy, gw, gh);
            ctx.beginPath(); ctx.moveTo(gx + 18, gy + 16); ctx.lineTo(gx + 18, TABLE - 30);
            ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineCap = 'butt';
            /* pít-tông + cần đẩy */
            var px4 = gx + gw - 30;
            var pg = ctx.createLinearGradient(px4, 0, px4 + 30, 0);
            pg.addColorStop(0, '#64748b'); pg.addColorStop(0.5, '#cbd5e1'); pg.addColorStop(1, '#475569');
            ctx.fillStyle = pg; ctx.fillRect(px4, gy - 6, 30, gh + 6);
            ctx.strokeStyle = 'rgba(51,65,85,.8)'; ctx.lineWidth = 2.5; ctx.strokeRect(px4, gy - 6, 30, gh + 6);
            ctx.fillStyle = '#334155';
            ctx.fillRect(px4 + 30, gy + gh / 2 - 7, 52, 14);
            ctx.fillRect(px4 + 78, gy + gh / 2 - 30, 12, 60);
            label('Pít-tông', px4 + 15, gy - 16, '#334155', 13);
            /* nhiệt kế */
            var thx = gx - 52;
            ctx.fillStyle = 'rgba(255,255,255,.9)';
            ctx.beginPath(); ctx.roundRect(thx - 11, gy + 26, 22, 150, 11); ctx.fill();
            ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.5; ctx.stroke();
            var mercury = 24 + ratio * 118;
            ctx.fillStyle = '#dc2626';
            ctx.beginPath(); ctx.roundRect(thx - 4.5, gy + 168 - mercury, 9, mercury, 4.5); ctx.fill();
            ctx.beginPath(); ctx.arc(thx, gy + 188, 17, 0, 7); ctx.fill();
            ctx.beginPath(); ctx.arc(thx - 6, gy + 182, 5, 0, 7);
            ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill();
            label('T', thx, gy + 14, '#b91c1c', 14);
            label('Khí trong xi lanh', cx - 20, TABLE + 30, '#fff7ed', 13);
        }
    }


    /* ---------- Tác dụng của từng dụng cụ / hóa chất ----------
       Từ điển tra theo từ khóa (khớp chuỗi con, mục đặc thù đứng trước mục chung).
       Món không có trong từ điển dùng tác dụng chung theo ngữ cảnh, không để trống. */
    var APPARATUS_ROLES = [
        ['mô phỏng máy tính', 'Thay thế thí nghiệm thật nguy hiểm/không làm được ở trường, cho phép thay đổi thông số và quan sát kết quả an toàn.'],
        ['xúc xắc', 'Tượng trưng cho hạt nhân: mỗi lượt gieo, mặt quy ước xuất hiện nghĩa là hạt nhân đã phân rã.'],
        ['thuốc thử tollens', 'Chứa phức bạc [Ag(NH₃)₂]⁺: bị aldehyde (glucose) khử thành bạc kim loại bám thành ống — thuốc thử nhận biết nhóm –CHO.'],
        ['agno₃ trong nh₃', 'Thuốc thử Tollens: cung cấp Ag⁺ để glucose khử thành lớp bạc gương.'],
        ['phenolphtalein', 'Chất chỉ thị: không màu trong acid/trung tính, chuyển hồng trong base — báo điểm cuối chuẩn độ.'],
        ['quỳ tím', 'Chất chỉ thị: hóa đỏ trong acid, hóa xanh trong base, dùng nhận biết tính acid–base.'],
        ['giấy ph', 'Đổi màu theo pH, so với thang màu để ước lượng pH của dung dịch.'],
        ['máy đo ph', 'Đo chính xác pH của dung dịch bằng điện cực thủy tinh.'],
        ['nước vôi trong', 'Dung dịch Ca(OH)₂: hấp thụ CO₂ tạo kết tủa CaCO₃ làm đục — dùng nhận biết khí CO₂.'],
        ['nước bromine', 'Dung dịch Br₂ vàng cam: bị chất khử / liên kết bội làm mất màu — nhận biết SO₂, alkene, phenol.'],
        ['buret', 'Chứa và nhỏ từng giọt dung dịch chuẩn (NaOH), đọc chính xác thể tích đã dùng khi chuẩn độ.'],
        ['pipet', 'Lấy chính xác một thể tích dung dịch mẫu (25 mL) đưa vào bình tam giác.'],
        ['bình tam giác', 'Chứa dung dịch mẫu khi chuẩn độ, cổ hẹp giúp lắc đều mà không bắn dung dịch ra ngoài.'],
        ['bình định mức', 'Pha dung dịch tới đúng thể tích ghi trên bình nhờ vạch định mức ở cổ bình.'],
        ['bình điện phân', 'Chứa dung dịch điện phân và hai điện cực, nơi xảy ra phản ứng oxi hóa–khử ở hai cực.'],
        ['ống nghiệm chịu nhiệt', 'Chứa chất cần đun nóng mạnh (nhiệt phân, điều chế khí) mà không nứt vỡ.'],
        ['ống thủy tinh kín chứa no₂', 'Giữ khí NO₂ độc không thoát ra ngoài, quan sát màu khí thay đổi theo nhiệt độ.'],
        ['ống thủy tinh chứa khí', 'Chứa mẫu khí để quan sát hiện tượng (màu, phản ứng) một cách an toàn.'],
        ['ống cộng hưởng', 'Cột khí trong ống cộng hưởng với âm thoa khi chiều dài cột bằng bội lẻ của λ/4 — đo bước sóng âm.'],
        ['ống dẫn khí', 'Dẫn khí sinh ra từ ống nghiệm phản ứng sang bình thu / dung dịch nhận biết.'],
        ['ống nghiệm', 'Chứa lượng nhỏ hóa chất để thực hiện phản ứng và quan sát hiện tượng.'],
        ['đĩa petri', 'Chứa môi trường agar và mẫu vật phẳng, quan sát vùng màu quanh đinh sắt khi ăn mòn.'],
        ['chậu nước', 'Chứa nước để thu khí bằng cách đẩy nước hoặc làm môi trường phản ứng (Na + nước).'],
        ['nồi nước ấm', 'Giữ nhiệt độ ổn định khoảng 60 °C cho phản ứng tráng bạc xảy ra đều, lớp bạc bám đẹp.'],
        ['cốc nước đá', 'Làm lạnh nhanh, hạ nhiệt độ để dịch chuyển cân bằng / ngưng tụ hơi.'],
        ['cốc nước nóng', 'Cấp nhiệt gián tiếp (đun cách thủy), tránh đun trực tiếp gây cháy/nứt ống.'],
        ['cốc nước lạnh', 'Làm lạnh và ngưng tụ sản phẩm (ester) tách thành lớp nổi trên mặt nước.'],
        ['cốc znso₄', 'Chứa dung dịch ZnSO₄ — nửa pin anode, nơi lá Zn bị oxi hóa.'],
        ['cốc cuso₄', 'Chứa dung dịch CuSO₄ — nửa pin cathode, nơi Cu²⁺ bị khử thành Cu bám lên lá đồng.'],
        ['cốc thủy tinh', 'Chứa dung dịch/hóa chất, quan sát phản ứng; chịu nhiệt vừa, trong suốt dễ nhìn hiện tượng.'],
        ['bình chứa khí cl₂', 'Chứa sẵn khí chlorine độc để đưa giấy màu ẩm vào thử tính tẩy màu an toàn.'],
        ['bình chứa ch₄', 'Chứa khí methane làm nhiên liệu đốt cháy trong thí nghiệm.'],
        ['bình nước', 'Chứa nước làm môi trường / thu khí / làm lạnh tùy bước thí nghiệm.'],
        ['đèn cồn', 'Nguồn nhiệt đun nóng ống nghiệm, cốc phản ứng.'],
        ['bếp đun', 'Cấp nhiệt đun sôi / đun nóng hỗn hợp phản ứng.'],
        ['nguồn nhiệt', 'Cấp nhiệt cho hệ (đun nóng khí, nước) để khảo sát sự thay đổi theo nhiệt độ.'],
        ['tủ hút', 'Hút khí độc (NO₂, Cl₂, SO₂, NH₃, HCl đặc) ra khỏi phòng, bảo vệ người làm thí nghiệm.'],
        ['giá đỡ', 'Giữ cố định ống nghiệm, lò xo, con lắc… ở vị trí và độ cao cần thiết.'],
        ['kẹp gắp', 'Gắp mẩu chất rắn (Na, kim loại) an toàn, tránh tiếp xúc trực tiếp với tay.'],
        ['đũa thủy tinh', 'Khuấy trộn dung dịch, hoặc chấm dung dịch đưa lại gần nhau cho hơi gặp nhau.'],
        ['que đóm', 'Thử khí: bùng cháy trong O₂, cháy nổ nhỏ với H₂, tắt trong CO₂.'],
        ['cân', 'Cân chính xác khối lượng chất rắn cần lấy theo tính toán.'],
        ['nhiệt kế', 'Đo nhiệt độ của dung dịch / hệ trong quá trình thí nghiệm.'],
        ['nhiệt lượng kế', 'Cách nhiệt để đo nhiệt lượng trao đổi, tính nhiệt dung riêng / nhiệt nóng chảy.'],
        ['đồng hồ bấm giờ', 'Đo khoảng thời gian của quá trình (rơi, dao động, phản ứng) để tính đại lượng cần tìm.'],
        ['đồng hồ đo thời gian', 'Đo thời gian chuyển động chính xác, kết hợp cổng quang điện.'],
        ['đồng hồ', 'Theo dõi thời gian diễn ra quá trình / số lượt mô phỏng.'],
        ['cổng quang điện', 'Cảm biến ghi thời điểm vật đi qua, đo thời gian/vận tốc rất chính xác.'],
        ['thước đo góc', 'Đo góc lệch / góc giữa hai lực / góc khúc xạ.'],
        ['thước đo cánh tay đòn', 'Đo khoảng cách từ điểm tựa tới điểm đặt lực để tính moment.'],
        ['thước đo chiều cao', 'Đo độ cao thả vật / cột chất lỏng.'],
        ['thước đo thể tích', 'Đo thể tích chất lỏng/khí trong xi lanh hoặc ống đo.'],
        ['thước quang học', 'Đo vị trí vật, thấu kính, màn trên băng quang học để tính tiêu cự.'],
        ['thước thẳng', 'Đo chiều dài, độ dãn của lò xo, khoảng cách trên màn.'],
        ['thước đo', 'Đo độ dài/quãng đường trong thí nghiệm.'],
        ['thước', 'Đo chiều dài, khoảng cách, độ dãn phục vụ tính toán.'],
        ['lực kế', 'Đo độ lớn của lực kéo / lực đàn hồi / trọng lượng.'],
        ['ampe kế', 'Mắc nối tiếp để đo cường độ dòng điện qua mạch.'],
        ['vôn kế', 'Mắc song song để đo hiệu điện thế giữa hai điểm.'],
        ['điện kế / cảm biến điện tích', 'Phát hiện và đo điện tích/dòng điện rất nhỏ khi tụ phóng điện.'],
        ['điện kế nhạy', 'Phát hiện dòng điện cảm ứng rất nhỏ, kim lệch cho biết chiều dòng điện.'],
        ['điện kế', 'Phát hiện dòng điện nhỏ và chiều của nó qua độ lệch của kim.'],
        ['nguồn điện một chiều', 'Cấp điện áp một chiều ổn định cho mạch / bình điện phân.'],
        ['nguồn xoay chiều', 'Cấp điện áp xoay chiều cho mạch RLC / máy biến áp.'],
        ['nguồn laser', 'Phát chùm sáng đơn sắc, song song để tạo giao thoa Young rõ nét.'],
        ['nguồn sáng trắng', 'Phát ánh sáng trắng gồm nhiều màu để tán sắc qua lăng kính.'],
        ['nguồn sáng', 'Chiếu sáng vật / tạo chùm tia cho thí nghiệm quang học.'],
        ['đèn hơi sodium / hydrogen', 'Phát quang phổ vạch đặc trưng của nguyên tố để quan sát qua máy quang phổ.'],
        ['đèn uv', 'Phát tia tử ngoại có năng lượng đủ gây hiện tượng quang điện.'],
        ['nguồn', 'Cấp năng lượng điện cho mạch hoạt động.'],
        ['biến trở', 'Thay đổi điện trở để điều chỉnh cường độ dòng điện / điện áp trong mạch.'],
        ['hai điện trở', 'Hai điện trở mẫu mắc nối tiếp/song song để kiểm chứng công thức điện trở tương đương.'],
        ['điện trở', 'Cản trở dòng điện, là vật khảo sát định luật Ohm / công suất tỏa nhiệt.'],
        ['bóng đèn', 'Tải tiêu thụ điện: độ sáng cho biết công suất điện của mạch.'],
        ['tụ điện', 'Tích trữ điện tích và năng lượng điện trường; khảo sát điện dung Q = CU.'],
        ['cuộn cảm', 'Tạo cảm kháng trong mạch xoay chiều, cùng tụ điện gây cộng hưởng RLC.'],
        ['cuộn dây', 'Khi từ thông qua cuộn biến thiên sẽ xuất hiện suất điện động cảm ứng.'],
        ['máy biến áp', 'Biến đổi điện áp xoay chiều nhờ cảm ứng điện từ giữa hai cuộn dây.'],
        ['máy phát tần số', 'Tạo dao động điện có tần số điều chỉnh được để kích thích sóng / cộng hưởng.'],
        ['âm thoa', 'Phát âm có tần số xác định, kích thích cột khí trong ống cộng hưởng.'],
        ['điện cực graphite', 'Dẫn điện vào dung dịch điện phân mà không tham gia phản ứng (điện cực trơ).'],
        ['cầu muối', 'Nối hai nửa pin, cho ion di chuyển để mạch kín và giữ trung hòa điện tích.'],
        ['lá zn', 'Điện cực anode của pin Daniell: Zn bị oxi hóa thành Zn²⁺, giải phóng electron.'],
        ['lá cu', 'Điện cực cathode của pin Daniell: Cu²⁺ nhận electron bám thành Cu lên lá đồng.'],
        ['lá nhôm', 'Kim loại lưỡng tính: tan trong NaOH giải phóng khí H₂.'],
        ['đinh sắt', 'Nguồn Fe: bị Cu²⁺ oxi hóa (đồng bám lên) hoặc bị ăn mòn điện hóa trong môi trường muối.'],
        ['mảnh đồng', 'Kim loại Cu tham gia phản ứng oxi hóa–khử với HNO₃ đặc tạo khí NO₂.'],
        ['viên kẽm', 'Kim loại Zn phản ứng với acid giải phóng khí H₂.'],
        ['mẩu na nhỏ', 'Kim loại kiềm rất hoạt động: phản ứng mãnh liệt với nước tạo NaOH và H₂.'],
        ['miếng kim loại', 'Mẫu vật rắn để đo nhiệt dung riêng qua trao đổi nhiệt với nước.'],
        ['khối gỗ', 'Vật trượt trên mặt phẳng để đo lực ma sát trượt.'],
        ['quả cân', 'Tạo lực kéo/trọng lượng đã biết để khảo sát lò xo, đòn bẩy, ma sát.'],
        ['quả nặng', 'Vật treo tạo dao động / lực căng cho con lắc, lò xo.'],
        ['vật nặng', 'Tạo trọng lượng đã biết tác dụng lên hệ khảo sát.'],
        ['vật rơi', 'Vật thả rơi tự do để đo thời gian rơi và tính g.'],
        ['vật sáng', 'Vật phát/phản xạ ánh sáng đặt trước thấu kính để tạo ảnh.'],
        ['viên bi', 'Vật chuyển động ném ngang / lăn trên máng để khảo sát quỹ đạo.'],
        ['xe lăn', 'Chuyển động gần như không ma sát trên máng để khảo sát chuyển động thẳng, va chạm.'],
        ['máng khí', 'Tạo đệm khí nâng xe, giảm ma sát gần như bằng không cho chuyển động cơ học.'],
        ['máng cong', 'Định hướng viên bi lăn ra theo phương ngang với vận tốc ban đầu xác định.'],
        ['mặt phẳng nghiêng', 'Giảm lực cần kéo vật lên cao, khảo sát hiệu suất máy cơ đơn giản.'],
        ['mặt phẳng ngang', 'Bề mặt cho vật trượt để đo ma sát; phản lực cân bằng trọng lượng.'],
        ['thanh đòn bẩy', 'Thanh cứng quay quanh điểm tựa để khảo sát cân bằng moment lực.'],
        ['bảng lực', 'Mặt phẳng có thước đo góc để kéo hai lực đồng quy và dựng hợp lực.'],
        ['dây đàn hồi', 'Môi trường truyền sóng cơ, tạo sóng dừng khi kích thích đúng tần số.'],
        ['dây dẫn treo', 'Dây dẫn mang dòng điện treo trong từ trường, bị lực từ đẩy lệch.'],
        ['dây dẫn thẳng', 'Dòng điện chạy qua tạo từ trường xung quanh — khảo sát thí nghiệm Oersted.'],
        ['dây treo', 'Treo quả nặng tạo con lắc; chiều dài dây quyết định chu kì dao động.'],
        ['lò xo', 'Vật đàn hồi: độ dãn tỉ lệ lực kéo (Hooke) và tạo dao động điều hòa với vật nặng.'],
        ['nam châm chữ u', 'Tạo từ trường đều giữa hai cực để khảo sát lực từ lên dây dẫn.'],
        ['nam châm thẳng', 'Tạo từ trường; đưa lại gần cuộn dây làm biến thiên từ thông gây cảm ứng điện từ.'],
        ['kim nam châm', 'Chỉ hướng đường sức từ tại vị trí đặt, lệch đi khi có từ trường của dòng điện.'],
        ['thấu kính hội tụ', 'Hội tụ chùm tia song song tại tiêu điểm, tạo ảnh thật/ảo của vật sáng.'],
        ['lăng kính', 'Khúc xạ và tán sắc ánh sáng trắng thành dải màu cầu vồng.'],
        ['bản thủy tinh bán trụ', 'Cho tia sáng khúc xạ tại mặt phẳng, đo góc tới/góc khúc xạ kiểm chứng định luật khúc xạ.'],
        ['khe young', 'Hai khe hẹp tạo hai nguồn sáng kết hợp cho giao thoa ánh sáng.'],
        ['máy quang phổ', 'Tán sắc ánh sáng thành quang phổ để quan sát các vạch màu đặc trưng.'],
        ['tế bào quang điện', 'Cathode phát electron khi chiếu sáng thích hợp — nơi xảy ra hiện tượng quang điện.'],
        ['màn hứng', 'Hứng ảnh / vệt sáng / hệ vân giao thoa để quan sát và đo khoảng vân.'],
        ['màn', 'Hứng ảnh của vật qua thấu kính, dịch chuyển để tìm vị trí ảnh rõ nét.'],
        ['xi lanh', 'Chứa khí, pít-tông thay đổi thể tích để khảo sát định luật Boyle/Charles.'],
        ['pít-tông', 'Nén hoặc giãn khí trong xi lanh, thay đổi thể tích/áp suất của khí.'],
        ['áp kế', 'Đo áp suất khí trong xi lanh/bình kín.'],
        ['cầu thang', 'Độ cao leo đã biết để tính công và công suất của người chạy.'],
        ['giấy than', 'In dấu điểm chạm của viên bi lên giấy trắng khi ném ngang.'],
        ['giấy màu ẩm', 'Chất màu bị HClO (từ Cl₂ + H₂O) oxi hóa làm mất màu — chứng tỏ tính tẩy màu.'],
        ['nước cất', 'Dung môi tinh khiết pha dung dịch, không chứa ion lạ gây sai số.'],
        ['nước đá', 'Giữ nhiệt độ 0 °C / làm lạnh hệ, nguồn nhiệt nóng chảy trong thí nghiệm nhiệt.'],
        ['hồ tinh bột', 'Chứa amylose xoắn: giữ iodine tạo phức màu xanh tím đặc trưng.'],
        ['lòng trắng trứng', 'Chứa protein (albumin) có liên kết peptide cho phản ứng màu biuret.'],
        ['dầu ăn', 'Chất béo (ester của glycerol) bị xà phòng hóa bởi NaOH tạo xà phòng.'],
        ['đường saccharose', 'Carbohydrate bị H₂SO₄ đặc hút nước than hóa thành carbon đen.'],
        ['dung dịch glucose', 'Chất khử chứa nhóm aldehyde: khử Ag⁺ thành bạc kim loại (tráng gương).'],
        ['dung dịch iodine', 'Chứa I₂: tạo màu xanh tím với tinh bột, nhận biết tinh bột.'],
        ['dung dịch phenol', 'Phenol phản ứng thế với nước bromine tạo kết tủa trắng tribromophenol.'],
        ['dung dịch na₂s₂o₃', 'Chất phản ứng với HCl sinh lưu huỳnh kết tủa làm đục dung dịch — đo tốc độ phản ứng.'],
        ['dung dịch k₂cro₄', 'Chứa ion chromate CrO₄²⁻ màu vàng, chuyển thành dichromate da cam trong acid.'],
        ['dung dịch cuso₄', 'Chứa Cu²⁺ màu xanh lam: bị Fe đẩy thành Cu, hoặc bị điện phân thu đồng ở cathode.'],
        ['cuso₄ loãng', 'Cung cấp Cu²⁺ nhận electron ở cathode trong phản ứng biuret / điện phân.'],
        ['dung dịch nacl', 'Môi trường điện li chứa Cl⁻ thúc đẩy ăn mòn điện hóa của sắt.'],
        ['nacl bão hòa', 'Làm giảm độ tan của xà phòng, giúp xà phòng tách ra khỏi hỗn hợp (kết muối).'],
        ['k₃[fe(cn)₆]', 'Thuốc thử nhận biết Fe²⁺: tạo màu xanh đậm tại vùng sắt bị ăn mòn.'],
        ['dung dịch nh₃ đặc', 'Bốc hơi NH₃ gặp hơi HCl tạo khói trắng NH₄Cl.'],
        ['dung dịch nh₃', 'Tạo phức [Cu(NH₃)₄]²⁺ xanh lam đậm với Cu²⁺ khi dùng dư.'],
        ['dung dịch hcl và naoh loãng', 'Hai dung dịch mẫu acid/base để thử màu chất chỉ thị.'],
        ['dung dịch hcl các nồng độ', 'Các mẫu acid nồng độ khác nhau để đo pH và thấy pH phụ thuộc nồng độ.'],
        ['dung dịch hcl 1m', 'Acid phản ứng với Zn giải phóng khí H₂.'],
        ['hcl đặc', 'Bốc hơi HCl gặp NH₃ tạo khói trắng; acid mạnh ăn mòn.'],
        ['hcl loãng', 'Cung cấp H⁺ cho phản ứng: hòa tan kết tủa, dịch chuyển cân bằng, tạo khí.'],
        ['hno₃ đặc', 'Chất oxi hóa mạnh: oxi hóa Cu tạo khí NO₂ nâu đỏ.'],
        ['hno₃ loãng', 'Acid hóa môi trường, ngăn kết tủa Ag₂O/AgOH khi nhận biết ion halide.'],
        ['h₂so₄ đặc', 'Hút nước mạnh, xúc tác ester hóa và than hóa đường; chất oxi hóa khi nóng.'],
        ['dung dịch naoh', 'Base mạnh: trung hòa acid, xà phòng hóa, hòa tan Al, tạo môi trường kiềm.'],
        ['naoh loãng', 'Base loãng: dịch chuyển cân bằng chromate, tạo môi trường kiềm cho phản ứng màu.'],
        ['naoh', 'Base mạnh tham gia trung hòa / xà phòng hóa / tạo kết tủa hydroxide.'],
        ['acetic acid', 'Acid hữu cơ phản ứng ester hóa với ethanol tạo ethyl acetate mùi thơm.'],
        ['ethanol', 'Alcohol phản ứng ester hóa với acetic acid tạo ester.'],
        ['khí c₂h₂', 'Acetylene có H đầu mạch: tạo kết tủa vàng Ag₂C₂ với AgNO₃/NH₃.'],
        ['khí c₂h₄', 'Ethylene có liên kết đôi: cộng Br₂ làm mất màu nước bromine.'],
        ['khí so₂', 'Chất khử: khử Br₂ thành Br⁻ làm mất màu nước bromine.'],
        ['kmno₄', 'Chất oxi hóa bị nhiệt phân giải phóng khí oxygen.'],
        ['caco₃', 'Muối carbonate bị nhiệt phân thành CaO và khí CO₂.'],
        ['agno₃', 'Thuốc thử Ag⁺: tạo kết tủa AgCl/AgBr/AgI nhận biết ion halide.'],
        ['nabr', 'Dung dịch chứa Br⁻ để nhận biết bằng AgNO₃ (kết tủa vàng nhạt).'],
        ['nai', 'Dung dịch chứa I⁻ để nhận biết bằng AgNO₃ (kết tủa vàng đậm).']
    ];

    function apparatusItems(apparatus) {
        /* tách bằng dấu phẩy nhưng không tách trong ngoặc () [] */
        var parts = [], cur = '', depth = 0;
        String(apparatus || '').split('').forEach(function (ch) {
            if (ch === '(' || ch === '[') depth++;
            if (ch === ')' || ch === ']') depth = Math.max(0, depth - 1);
            if (ch === ',' && depth === 0) { parts.push(cur); cur = ''; }
            else cur += ch;
        });
        if (cur.trim()) parts.push(cur);
        return parts.map(function (s) { return s.trim().replace(/\.$/, ''); })
                    .filter(function (s) { return s.length > 0; });
    }
    function apparatusRole(name) {
        var low = name.toLowerCase();
        for (var i = 0; i < APPARATUS_ROLES.length; i++) {
            if (low.indexOf(APPARATUS_ROLES[i][0]) >= 0) return APPARATUS_ROLES[i][1];
        }
        /* tác dụng chung theo ngữ cảnh, không để trống */
        if (low.indexOf('dung dịch') >= 0) return 'Dung dịch chứa chất tham gia phản ứng / chất cần khảo sát trong thí nghiệm.';
        if (low.indexOf('khí') >= 0) return 'Chất khí tham gia phản ứng hoặc sản phẩm khí cần quan sát/nhận biết.';
        if (low.indexOf('cốc') >= 0 || low.indexOf('bình') >= 0) return 'Dụng cụ chứa hóa chất/dung dịch để thực hiện và quan sát phản ứng.';
        if (low.indexOf('ống') >= 0) return 'Dụng cụ chứa hoặc dẫn chất trong quá trình thí nghiệm.';
        if (low.indexOf('máy') >= 0) return 'Thiết bị đo/tạo tín hiệu phục vụ khảo sát đại lượng của thí nghiệm.';
        if (low.indexOf('dây') >= 0) return 'Dẫn điện / treo vật / truyền dao động tùy vai trò trong bố trí thí nghiệm.';
        return 'Dụng cụ/hóa chất cần thiết để bố trí và thực hiện thí nghiệm này.';
    }
    function apparatusRolesHtml(item) {
        var items = apparatusItems(item.apparatus);
        if (!items.length) return '';
        return '<p><b>🧰 Tác dụng của từng dụng cụ / hóa chất:</b></p>' +
            '<ul class="vlab-apparatus-list" style="margin:2px 0 10px 18px;padding:0;line-height:1.55">' +
            items.map(function (name) {
                var shown = name.charAt(0).toUpperCase() + name.slice(1);
                return '<li style="margin:3px 0"><b>' + shown + ':</b> ' + apparatusRole(name) + '</li>';
            }).join('') + '</ul>';
    }

    /* Mở một thí nghiệm: canvas animation + thanh trượt + chú thích bên cạnh.
       Animation tự hủy khi canvas bị gỡ khỏi DOM. */
    window.openLabCatalogItem = function (item, bodyEl) {
        if (!item || !bodyEl) return;
        var p = item.param;
        bodyEl.innerHTML =
            '<div class="vlab-stage"><canvas width="620" height="380" aria-label="Mô phỏng ' + item.name + '"></canvas></div>' +
            '<div class="vlab-controls">' +
                '<h3 class="vlab-item-title">' + (item.subject === 'Hóa học' ? '🧪 ' : '⚛️ ') + item.name +
                    ' <span class="vlab-cat-grade">Lớp ' + item.grade + ' · ' + item.subject + '</span></h3>' +
                '<label>' + p.label + ': <span class="vlab-param-val">' + p.value + '</span> ' + p.unit + '</label>' +
                '<input type="range" class="vlab-param" min="' + p.min + '" max="' + p.max +
                    '" step="' + p.step + '" value="' + p.value + '">' +
                '<div class="vlab-result"></div>' +
                '<div class="vlab-annotation"><h3>📌 Chú thích thí nghiệm</h3>' +
                    '<p><b>Dụng cụ:</b> ' + item.apparatus + '</p>' + apparatusRolesHtml(item) +
                    '<p><b>Nguyên tắc / công thức:</b> ' + item.principle + '</p>' +
                    '<p><b>Các bước:</b> ' + item.steps + '</p>' +
                    '<p><b>Hiện tượng quan sát:</b> ' + item.observation + '</p>' +
                    '<p><b>Lưu ý an toàn:</b> ' + item.safety + '</p>' +
                '</div>' +
            '</div>';
        var canvas = bodyEl.querySelector('canvas');
        var slider = bodyEl.querySelector('.vlab-param');
        var valEl = bodyEl.querySelector('.vlab-param-val');
        var resultEl = bodyEl.querySelector('.vlab-result');
        var value = parseFloat(p.value);
        function ratio() {
            return p.max > p.min ? (value - p.min) / (p.max - p.min) : 0.5;
        }
        function update() {
            valEl.textContent = String(value).replace('.', ',');
            resultEl.innerHTML = item.result(value);
        }
        slider.addEventListener('input', function () {
            value = parseFloat(slider.value);
            update();
        });
        update();
        var start = performance.now();
        (function loop() {
            if (!canvas.isConnected) return; /* canvas đã bị gỡ: dừng animation */
            draw(canvas.getContext('2d'), canvas.width, canvas.height,
                 item.kind, (performance.now() - start) / 1000, ratio(), item.id);
            requestAnimationFrame(loop);
        })();
    };
})();
